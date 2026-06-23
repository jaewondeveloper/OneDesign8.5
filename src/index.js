import "./components/loader.js";
import "./components/button.js";
import "./components/checkbox.js";
import "./components/toggle.js";

import { bindRipple, bindRippleAll } from "./utils/ripple.js";
import { initSettingsScroll } from "./settings-scroll.js";

export { default as Od85Loader } from "./components/loader.js";
export { default as Od85Button } from "./components/button.js";
export { default as Od85Checkbox } from "./components/checkbox.js";
export { default as Od85Toggle } from "./components/toggle.js";
export { bindRipple, bindRippleAll, initSettingsScroll };

/**
 * CSS를 자동으로 로드합니다. 이미 로드된 경우 건너뜁니다.
 * @param {string} [basePath] - onedesign.css가 있는 디렉터리 경로
 */
export function loadStyles(basePath = "./src") {
  const id = "onedesign-85-styles";
  if (document.getElementById(id)) return;

  const link = document.createElement("link");
  link.id = id;
  link.rel = "stylesheet";
  link.href = `${basePath}/onedesign.css`;
  document.head.appendChild(link);
}

/**
 * 모든 OneDesign 8.5 컴포넌트와 유틸리티를 한 번에 초기화합니다.
 */
export function initOneDesign(options = {}) {
  const { loadCss = true, cssPath = "./src", settingsScroll = false, root = document } = options;

  if (loadCss) {
    loadStyles(cssPath);
  }

  if (settingsScroll) {
    return initSettingsScroll({ root });
  }

  bindRippleAll(".od85-card-item, .od85-btn-primary", root);
  return () => {};
}

export default {
  loadStyles,
  initOneDesign,
  initSettingsScroll,
  bindRipple,
  bindRippleAll,
};
