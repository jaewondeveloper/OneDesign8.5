import { bindRippleAll } from "../utils/ripple.js";

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * One UI 8.5 설정 화면 스크롤 스냅 초기화
 * @param {Object} options
 * @param {HTMLElement} [options.header] - .od85-header 요소
 * @param {HTMLElement} [options.largeTitle] - .od85-large-title-container 요소
 * @param {HTMLElement} [options.firstCardGroup] - 첫 번째 .od85-card-group 요소
 * @param {HTMLElement} [options.scrollHolder] - .od85-scroll-space-holder 요소
 * @param {HTMLElement} [options.root=document] - 검색 루트
 */
export function initSettingsScroll(options = {}) {
  const root = options.root || document;

  const header = options.header || root.querySelector(".od85-header");
  const largeTitleContainer =
    options.largeTitle || root.querySelector(".od85-large-title-container");
  const firstCardGroup =
    options.firstCardGroup || root.querySelector(".od85-card-group");
  const scrollSpaceHolder =
    options.scrollHolder || root.querySelector(".od85-scroll-space-holder");

  if (!header || !largeTitleContainer || !firstCardGroup) {
    console.warn("[OneDesign 8.5] initSettingsScroll: required elements not found");
    return () => {};
  }

  if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
  }

  let collapseScrollY = 0;
  let isSnapping = false;
  let lastScrollY = 0;
  let isUserInteracting = false;
  let gestureStartY = 0;
  let gestureDelta = 0;
  let releaseTimer = null;
  let snapEnabled = false;
  let wheelDeltaAccum = 0;

  function getCollapseScrollY() {
    const headerHeight = header.offsetHeight;
    const firstCardTop = firstCardGroup.getBoundingClientRect().top + window.scrollY;
    return Math.max(0, firstCardTop - headerHeight);
  }

  function updateCollapseScrollY() {
    collapseScrollY = getCollapseScrollY();
  }

  function getMaxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function updateScrollSpaceHolder() {
    if (!scrollSpaceHolder) return;

    scrollSpaceHolder.style.height = "0px";
    updateCollapseScrollY();

    const requiredMaxScroll = collapseScrollY + 96;
    const neededHeight = window.innerHeight + requiredMaxScroll;
    const deficit = neededHeight - document.documentElement.scrollHeight;

    scrollSpaceHolder.style.height = deficit > 0 ? `${deficit}px` : "0px";
    updateCollapseScrollY();
  }

  function updateHeaderVisuals(scrollTop) {
    const progress =
      collapseScrollY > 0 ? Math.min(Math.max(scrollTop / collapseScrollY, 0), 1) : 0;

    header.classList.toggle("scrolled", progress > 0.15);
    header.classList.toggle("compact", scrollTop > collapseScrollY + 1);
    largeTitleContainer.style.opacity = String(1 - progress);
  }

  function animateScrollTo(targetY, duration = 300) {
    if (isSnapping) return Promise.resolve();

    const startY = window.scrollY;
    const distance = targetY - startY;

    if (Math.abs(distance) < 1) {
      updateHeaderVisuals(targetY);
      return Promise.resolve();
    }

    isSnapping = true;
    const startTime = performance.now();

    return new Promise((resolve) => {
      function step(now) {
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = easeOutCubic(t);
        const currentY = startY + distance * eased;

        window.scrollTo(0, currentY);
        updateHeaderVisuals(currentY);
        lastScrollY = currentY;

        if (t < 1) {
          requestAnimationFrame(step);
        } else {
          isSnapping = false;
          resolve();
        }
      }
      requestAnimationFrame(step);
    });
  }

  function beginGesture() {
    snapEnabled = true;
    isUserInteracting = true;
    gestureStartY = window.scrollY;
    gestureDelta = 0;
    wheelDeltaAccum = 0;
    clearTimeout(releaseTimer);
  }

  function scheduleSnapOnRelease() {
    if (!snapEnabled) return;
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(endGesture, 180);
  }

  function getScrollIntent() {
    if (gestureDelta < -3 || wheelDeltaAccum < -8) return -1;
    if (gestureDelta > 3 || wheelDeltaAccum > 8) return 1;
    return 0;
  }

  function handleSnapOnRelease() {
    if (!snapEnabled || isSnapping || isUserInteracting) return;

    const scrollTop = window.scrollY;
    const intent = getScrollIntent();

    if (scrollTop > collapseScrollY + 24) {
      wheelDeltaAccum = 0;
      return;
    }

    if (scrollTop <= collapseScrollY + 16) {
      if (intent < 0) {
        animateScrollTo(0);
        wheelDeltaAccum = 0;
        return;
      }

      if (intent > 0 && scrollTop < collapseScrollY - 2) {
        animateScrollTo(collapseScrollY);
        wheelDeltaAccum = 0;
        return;
      }
    }

    if (scrollTop > 0 && scrollTop < collapseScrollY) {
      const target =
        intent < 0 ? 0 : intent > 0 ? collapseScrollY : scrollTop < collapseScrollY * 0.4 ? 0 : collapseScrollY;
      animateScrollTo(target);
    }

    wheelDeltaAccum = 0;
  }

  function endGesture() {
    if (!snapEnabled) return;
    gestureDelta = window.scrollY - gestureStartY;
    isUserInteracting = false;
    handleSnapOnRelease();
  }

  function onScroll() {
    if (isSnapping) return;

    const scrollTop = window.scrollY;

    if (isUserInteracting) {
      gestureDelta = scrollTop - gestureStartY;
    }

    lastScrollY = scrollTop;
    updateHeaderVisuals(scrollTop);
  }

  function initPage() {
    window.scrollTo(0, 0);
    updateScrollSpaceHolder();

    const startY = Math.min(collapseScrollY, getMaxScrollY());
    window.scrollTo(0, startY);
    lastScrollY = startY;
    updateHeaderVisuals(startY);
  }

  function refreshLayout() {
    const prevScroll = window.scrollY;
    const wasAtCollapse = Math.abs(prevScroll - collapseScrollY) < 24;

    updateScrollSpaceHolder();

    if (wasAtCollapse || prevScroll <= collapseScrollY + 8) {
      const startY = Math.min(collapseScrollY, getMaxScrollY());
      window.scrollTo(0, startY);
      lastScrollY = startY;
      updateHeaderVisuals(startY);
      return;
    }

    const target = Math.min(prevScroll, getMaxScrollY());
    window.scrollTo(0, target);
    lastScrollY = target;
    updateHeaderVisuals(target);
  }

  const onWheel = (e) => {
    snapEnabled = true;
    wheelDeltaAccum += e.deltaY;

    if (!isUserInteracting) {
      gestureStartY = window.scrollY;
      gestureDelta = 0;
      isUserInteracting = true;
    }
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => {
      gestureDelta = window.scrollY - gestureStartY;
      isUserInteracting = false;
      handleSnapOnRelease();
    }, 120);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("touchstart", beginGesture, { passive: true });
  window.addEventListener("mousedown", beginGesture);

  if ("onscrollend" in window) {
    window.addEventListener("scrollend", endGesture, { passive: true });
  } else {
    window.addEventListener("touchend", scheduleSnapOnRelease, { passive: true });
    window.addEventListener("mouseup", scheduleSnapOnRelease);
  }

  window.addEventListener("wheel", onWheel, { passive: true });
  window.addEventListener("resize", refreshLayout);

  initPage();
  window.addEventListener("load", () => {
    initPage();
    requestAnimationFrame(() => {
      requestAnimationFrame(refreshLayout);
    });
  });

  bindRippleAll(".od85-card-item", root);

  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("touchstart", beginGesture);
    window.removeEventListener("mousedown", beginGesture);
    window.removeEventListener("touchend", scheduleSnapOnRelease);
    window.removeEventListener("mouseup", scheduleSnapOnRelease);
    window.removeEventListener("wheel", onWheel);
    window.removeEventListener("resize", refreshLayout);
    clearTimeout(releaseTimer);
  };
}

export default initSettingsScroll;
