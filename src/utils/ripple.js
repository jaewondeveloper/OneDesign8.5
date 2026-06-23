export function bindRipple(element) {
  const setCoords = (e) => {
    const rect = element.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;

    element.style.setProperty("--x", `${clientX - rect.left}px`);
    element.style.setProperty("--y", `${clientY - rect.top}px`);
  };

  element.addEventListener("mousedown", setCoords);
  element.addEventListener("touchstart", setCoords, { passive: true });
}

export function bindRippleAll(selector = ".od85-card-item, .od85-btn-primary", root = document) {
  root.querySelectorAll(selector).forEach(bindRipple);
}
