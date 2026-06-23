/*! OneDesign 8.5 — 서버 없이 file:// 로 사용 가능 */
(function (global) {
  "use strict";

  var CSS = ":root {\r\n  --od85-blue: #0381fe;\r\n  --od85-blue-hover: #0275e6;\r\n  --od85-blue-active: #0270dd;\r\n  --od85-toggle-on: #1e88ff;\r\n\r\n  --od85-bg: #f2f3f5;\r\n  --od85-bg-alt: #f5f6f8;\r\n  --od85-surface: #ffffff;\r\n  --od85-border: #eaeaea;\r\n  --od85-text: #1a1a1a;\r\n  --od85-text-muted: #767676;\r\n  --od85-checkbox-border: #b0b5bd;\r\n  --od85-checkbox-border-hover: #8a919e;\r\n  --od85-toggle-off: #c2c4c8;\r\n\r\n  --od85-radius-pill: 100px;\r\n  --od85-radius-card: 24px;\r\n\r\n  --od85-font: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\r\n  --od85-max-width: 440px;\r\n\r\n  --od85-ease: cubic-bezier(0.2, 0, 0, 1);\r\n  --od85-ease-bounce: cubic-bezier(0.175, 0.885, 0.32, 1.1);\r\n}\n\n:root {\r\n  --od85-blue: #0381fe;\r\n  --od85-blue-hover: #0275e6;\r\n  --od85-blue-active: #0270dd;\r\n  --od85-toggle-on: #1e88ff;\r\n\r\n  --od85-bg: #f2f3f5;\r\n  --od85-bg-alt: #f5f6f8;\r\n  --od85-surface: #ffffff;\r\n  --od85-border: #eaeaea;\r\n  --od85-text: #1a1a1a;\r\n  --od85-text-muted: #767676;\r\n  --od85-checkbox-border: #b0b5bd;\r\n  --od85-checkbox-border-hover: #8a919e;\r\n  --od85-toggle-off: #c2c4c8;\r\n\r\n  --od85-radius-pill: 100px;\r\n  --od85-radius-card: 24px;\r\n\r\n  --od85-font: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", Arial, sans-serif;\r\n  --od85-max-width: 440px;\r\n\r\n  --od85-ease: cubic-bezier(0.2, 0, 0, 1);\r\n  --od85-ease-bounce: cubic-bezier(0.175, 0.885, 0.32, 1.1);\r\n}\r\n\r\nhtml.od85-page {\r\n  scroll-behavior: auto;\r\n}\r\n\r\nbody.od85-page {\r\n  background-color: var(--od85-bg);\r\n  margin: 0;\r\n  padding: 0;\r\n  font-family: var(--od85-font);\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: center;\r\n  overflow-anchor: none;\r\n}\r\n\r\n.od85-header {\r\n  width: 100%;\r\n  max-width: var(--od85-max-width);\r\n  height: 64px;\r\n  background-color: transparent;\r\n  display: flex;\r\n  align-items: center;\r\n  padding: 0 12px;\r\n  box-sizing: border-box;\r\n  position: sticky;\r\n  top: 0;\r\n  z-index: 10;\r\n  transition: background-color 0.25s ease;\r\n}\r\n\r\n.od85-header.scrolled:not(.compact) {\r\n  background-color: var(--od85-bg);\r\n}\r\n\r\n.od85-header.compact {\r\n  background-color: transparent;\r\n}\r\n\r\n.od85-back-btn {\r\n  width: 48px;\r\n  height: 48px;\r\n  border: none;\r\n  background-color: transparent;\r\n  border-radius: 50%;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  cursor: pointer;\r\n  outline: none;\r\n  -webkit-tap-highlight-color: transparent;\r\n  transition:\r\n    background-color 0.25s ease,\r\n    backdrop-filter 0.25s ease,\r\n    -webkit-backdrop-filter 0.25s ease,\r\n    box-shadow 0.25s ease,\r\n    transform 0.2s var(--od85-ease-bounce);\r\n}\r\n\r\n.od85-header.compact .od85-back-btn {\r\n  background-color: rgba(242, 243, 245, 0.72);\r\n  backdrop-filter: blur(14px);\r\n  -webkit-backdrop-filter: blur(14px);\r\n  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.06);\r\n}\r\n\r\n.od85-back-btn svg {\r\n  width: 24px;\r\n  height: 24px;\r\n  fill: none;\r\n  stroke: var(--od85-text);\r\n  stroke-width: 2;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n}\r\n\r\n.od85-back-btn:active {\r\n  transform: scale(0.88);\r\n}\r\n\r\n.od85-header:not(.compact) .od85-back-btn:active {\r\n  background-color: rgba(0, 0, 0, 0.06);\r\n}\r\n\r\n.od85-header.compact .od85-back-btn:active {\r\n  background-color: rgba(242, 243, 245, 0.9);\r\n}\r\n\r\n.od85-header-title {\r\n  font-size: 20px;\r\n  font-weight: 600;\r\n  color: var(--od85-text);\r\n  margin-left: 8px;\r\n  letter-spacing: -0.3px;\r\n  opacity: 0;\r\n  transition: opacity 0.25s ease;\r\n  pointer-events: none;\r\n  white-space: nowrap;\r\n  overflow: hidden;\r\n  text-overflow: ellipsis;\r\n}\r\n\r\n.od85-header.scrolled:not(.compact) .od85-header-title {\r\n  opacity: 1;\r\n}\r\n\r\n.od85-header.compact .od85-header-title {\r\n  opacity: 0;\r\n}\r\n\r\n.od85-large-title-container {\r\n  width: 100%;\r\n  max-width: var(--od85-max-width);\r\n  padding: 40px 24px 60px;\r\n  box-sizing: border-box;\r\n  background-color: var(--od85-bg);\r\n  display: flex;\r\n  justify-content: center;\r\n  align-items: center;\r\n  transition: opacity 0.25s ease;\r\n}\r\n\r\n.od85-large-title {\r\n  font-size: 30px;\r\n  font-weight: 700;\r\n  color: var(--od85-text);\r\n  margin: 0;\r\n  letter-spacing: -0.5px;\r\n  text-align: center;\r\n}\r\n\r\n.od85-container {\r\n  width: 100%;\r\n  max-width: var(--od85-max-width);\r\n  display: flex;\r\n  flex-direction: column;\r\n  gap: 20px;\r\n  padding: 0 12px;\r\n  box-sizing: border-box;\r\n}\r\n\r\n.od85-card-group {\r\n  width: 100%;\r\n  display: flex;\r\n  flex-direction: column;\r\n  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.02);\r\n  border-radius: var(--od85-radius-card);\r\n}\r\n\r\n.od85-card-item {\r\n  position: relative;\r\n  width: 100%;\r\n  padding: 18px 24px;\r\n  border: none;\r\n  background-color: var(--od85-surface);\r\n  display: flex;\r\n  flex-direction: column;\r\n  align-items: flex-start;\r\n  text-align: left;\r\n  box-sizing: border-box;\r\n  cursor: pointer;\r\n  user-select: none;\r\n  outline: none;\r\n  -webkit-tap-highlight-color: transparent;\r\n  overflow: hidden;\r\n  transition: background-color 0.2s ease;\r\n}\r\n\r\n.od85-item-content {\r\n  display: flex;\r\n  flex-direction: column;\r\n  width: 100%;\r\n  pointer-events: none;\r\n  transition: transform 0.22s var(--od85-ease-bounce);\r\n  transform-origin: center center;\r\n}\r\n\r\n.od85-card-item:active .od85-item-content {\r\n  transform: scale(0.9);\r\n}\r\n\r\n.od85-card-group .od85-card-item:first-child {\r\n  border-top-left-radius: var(--od85-radius-card);\r\n  border-top-right-radius: var(--od85-radius-card);\r\n}\r\n\r\n.od85-card-group .od85-card-item:last-child {\r\n  border-bottom-left-radius: var(--od85-radius-card);\r\n  border-bottom-right-radius: var(--od85-radius-card);\r\n}\r\n\r\n.od85-card-group .od85-card-item:only-child {\r\n  border-radius: var(--od85-radius-card);\r\n}\r\n\r\n.od85-item-title {\r\n  font-size: 16px;\r\n  font-weight: 500;\r\n  color: var(--od85-text);\r\n  line-height: 1.3;\r\n}\r\n\r\n.od85-item-subtitle {\r\n  font-size: 13px;\r\n  color: var(--od85-text-muted);\r\n  margin-top: 4px;\r\n  font-weight: 400;\r\n  line-height: 1.4;\r\n}\r\n\r\n.od85-card-item:not(:last-child)::after {\r\n  content: \"\";\r\n  position: absolute;\r\n  bottom: 0;\r\n  left: 24px;\r\n  right: 24px;\r\n  height: 1px;\r\n  background-color: var(--od85-border);\r\n}\r\n\r\n@media (hover: hover) {\r\n  .od85-card-item:hover {\r\n    background-color: #f9f9f9;\r\n  }\r\n}\r\n\r\n.od85-card-item::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  left: var(--x, 50%);\r\n  top: var(--y, 50%);\r\n  width: 250%;\r\n  padding-bottom: 250%;\r\n  border-radius: 50%;\r\n  background-color: rgba(0, 0, 0, 0.08);\r\n  transform: translate(-50%, -50%) scale(1);\r\n  opacity: 0;\r\n  transition: opacity 0.25s ease;\r\n  pointer-events: none;\r\n}\r\n\r\n.od85-card-item:active::before {\r\n  opacity: 1;\r\n  transform: translate(-50%, -50%) scale(1);\r\n  animation: od85-row-ripple 0.45s cubic-bezier(0.1, 0, 0.2, 1) forwards;\r\n  transition: opacity 0s;\r\n}\r\n\r\n@keyframes od85-row-ripple {\r\n  from {\r\n    transform: translate(-50%, -50%) scale(0);\r\n  }\r\n  to {\r\n    transform: translate(-50%, -50%) scale(1);\r\n  }\r\n}\r\n\r\n.od85-scroll-space-holder {\r\n  height: 0;\r\n  width: 100%;\r\n  pointer-events: none;\r\n  flex-shrink: 0;\r\n}\r\n\r\n.od85-btn-primary {\r\n  position: relative;\r\n  overflow: hidden;\r\n  display: inline-flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  padding: 12px 48px;\r\n  border-radius: var(--od85-radius-pill);\r\n  border: 1px solid rgba(0, 0, 0, 0.05);\r\n  background-color: var(--od85-blue);\r\n  color: #ffffff;\r\n  font-family: var(--od85-font);\r\n  font-size: 15px;\r\n  font-weight: 600;\r\n  letter-spacing: -0.2px;\r\n  cursor: pointer;\r\n  transition: transform 0.28s var(--od85-ease), box-shadow 0.28s ease;\r\n  user-select: none;\r\n  outline: none;\r\n  -webkit-tap-highlight-color: transparent;\r\n}\r\n\r\n.od85-btn-primary::before {\r\n  content: \"\";\r\n  position: absolute;\r\n  left: var(--x, 50%);\r\n  top: var(--y, 50%);\r\n  width: 300%;\r\n  padding-bottom: 300%;\r\n  border-radius: 50%;\r\n  background-color: rgba(0, 0, 0, 0.14);\r\n  transform: translate(-50%, -50%) scale(1);\r\n  opacity: 0;\r\n  transition: opacity 0.3s ease;\r\n  pointer-events: none;\r\n}\r\n\r\n@media (hover: hover) {\r\n  .od85-btn-primary:hover {\r\n    background-color: var(--od85-blue-hover);\r\n  }\r\n}\r\n\r\n.od85-btn-primary:active {\r\n  transform: scale(0.94);\r\n  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);\r\n}\r\n\r\n.od85-btn-primary:active::before {\r\n  opacity: 1;\r\n  transform: translate(-50%, -50%) scale(1);\r\n  animation: od85-ripple-spread 0.45s cubic-bezier(0.1, 0, 0.2, 1) forwards;\r\n  transition: opacity 0s;\r\n}\r\n\r\n@keyframes od85-ripple-spread {\r\n  from {\r\n    transform: translate(-50%, -50%) scale(0);\r\n  }\r\n  to {\r\n    transform: translate(-50%, -50%) scale(1);\r\n  }\r\n}\r\n\r\n.od85-btn-primary:focus-visible {\r\n  box-shadow: 0 0 0 3px rgba(3, 129, 254, 0.4);\r\n}\r\n\r\n.od85-checkbox-container {\r\n  display: inline-block;\r\n  cursor: pointer;\r\n  user-select: none;\r\n  position: relative;\r\n  -webkit-tap-highlight-color: transparent;\r\n}\r\n\r\n.od85-checkbox-container input {\r\n  position: absolute;\r\n  opacity: 0;\r\n  width: 0;\r\n  height: 0;\r\n}\r\n\r\n.od85-checkbox-circle {\r\n  position: relative;\r\n  width: 24px;\r\n  height: 24px;\r\n  background-color: transparent;\r\n  border: 2px solid var(--od85-checkbox-border);\r\n  border-radius: 50%;\r\n  box-sizing: border-box;\r\n  display: flex;\r\n  align-items: center;\r\n  justify-content: center;\r\n  transition:\r\n    background-color 0.25s var(--od85-ease),\r\n    border-color 0.25s var(--od85-ease),\r\n    transform 0.15s var(--od85-ease);\r\n}\r\n\r\n@media (hover: hover) {\r\n  .od85-checkbox-container:hover .od85-checkbox-circle {\r\n    border-color: var(--od85-checkbox-border-hover);\r\n    background-color: rgba(0, 0, 0, 0.03);\r\n  }\r\n\r\n  .od85-checkbox-container input:checked ~ .od85-checkbox-circle:hover {\r\n    background-color: var(--od85-blue-active);\r\n    border-color: var(--od85-blue-active);\r\n  }\r\n}\r\n\r\n.od85-checkbox-container:active .od85-checkbox-circle {\r\n  transform: scale(0.9);\r\n}\r\n\r\n.od85-checkbox-container input:checked ~ .od85-checkbox-circle {\r\n  background-color: var(--od85-blue);\r\n  border-color: var(--od85-blue);\r\n  animation: od85-circle-pop 0.3s var(--od85-ease);\r\n}\r\n\r\n.od85-checkbox-circle svg {\r\n  width: 13px;\r\n  height: 100%;\r\n  fill: none;\r\n  stroke: #ffffff;\r\n  stroke-width: 2;\r\n  stroke-linecap: round;\r\n  stroke-linejoin: round;\r\n  stroke-dasharray: 20;\r\n  stroke-dashoffset: 20;\r\n  transition: stroke-dashoffset 0.22s cubic-bezier(0.3, 0, 0.2, 1) 0.03s;\r\n}\r\n\r\n.od85-checkbox-container input:checked ~ .od85-checkbox-circle svg {\r\n  stroke-dashoffset: 0;\r\n}\r\n\r\n.od85-checkbox-container input:focus-visible ~ .od85-checkbox-circle {\r\n  box-shadow: 0 0 0 3px rgba(3, 129, 254, 0.35);\r\n}\r\n\r\n@keyframes od85-circle-pop {\r\n  0% {\r\n    transform: scale(0.9);\r\n  }\r\n  50% {\r\n    transform: scale(1.05);\r\n  }\r\n  100% {\r\n    transform: scale(1);\r\n  }\r\n}\r\n\r\n.od85-toggle {\r\n  position: relative;\r\n  width: 58px;\r\n  height: 34px;\r\n}\r\n\r\n.od85-toggle input {\r\n  display: none;\r\n}\r\n\r\n.od85-toggle .od85-slider {\r\n  position: relative;\r\n  width: 100%;\r\n  height: 100%;\r\n  border-radius: 999px;\r\n  background: var(--od85-toggle-off);\r\n  cursor: pointer;\r\n  transition: background 0.18s ease;\r\n}\r\n\r\n.od85-toggle .od85-knob {\r\n  position: absolute;\r\n  left: 4px;\r\n  top: 4px;\r\n  width: 26px;\r\n  height: 26px;\r\n  border-radius: 50%;\r\n  background: #fff;\r\n  transition: left 0.18s cubic-bezier(0.4, 0, 0.2, 1);\r\n}\r\n\r\n.od85-toggle.on .od85-slider {\r\n  background: var(--od85-toggle-on);\r\n}";

  function loadStyles() {
    if (document.getElementById("onedesign-85-styles")) return;
    var style = document.createElement("style");
    style.id = "onedesign-85-styles";
    style.textContent = CSS;
    (document.head || document.documentElement).appendChild(style);
  }

function bindRipple(element) {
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

function bindRippleAll(selector = ".od85-card-item, .od85-btn-primary", root = document) {
  root.querySelectorAll(selector).forEach(bindRipple);
}

var Od85Loader;
{
  const TAG = "od85-loader";
  const styles = `
:host {
  display: inline-flex;
  justify-content: center;
  align-items: center;
}

.loader {
  width: 20px;
  height: 20px;
  position: relative;
  transform: scale(var(--size, 2.5));
}

.orbit {
  width: 100%;
  height: 100%;
  position: absolute;
  animation: spin var(--speed, 3s) linear infinite;
}

.orbit i {
  width: 100%;
  height: 100%;
  position: absolute;
  animation: move var(--speed, 3s) ease-in-out infinite;
}

.orbit i::before {
  content: "";
  position: absolute;
  left: 50%;
  top: 50%;
  width: 5px;
  height: 5px;
  border-radius: 50%;
  filter: blur(0.15px);
  transform: translate(-50%, -50%) scale(1);
  animation: pulse var(--speed, 3s) ease-in-out infinite;
}

.orbit i:nth-child(1)::before {
  background: linear-gradient(to bottom, rgba(78, 226, 168, 0.85), rgba(60, 208, 149, 0.85));
}
.orbit i:nth-child(2)::before {
  background: linear-gradient(to bottom, rgba(91, 161, 255, 0.85), rgba(56, 129, 245, 0.85));
}
.orbit i:nth-child(3)::before {
  background: linear-gradient(to bottom, rgba(138, 212, 219, 0.85), rgba(105, 191, 199, 0.85));
}
.orbit i:nth-child(4)::before {
  background: linear-gradient(to bottom, rgba(111, 169, 246, 0.85), rgba(75, 142, 231, 0.85));
}

.orbit i:nth-child(1) { --angle: 0deg; z-index: 2; }
.orbit i:nth-child(2) { --angle: 90deg; }
.orbit i:nth-child(3) { --angle: 180deg; z-index: 2; }
.orbit i:nth-child(4) { --angle: 270deg; }

@keyframes move {
  0%, 5%, 95%, 100% { transform: rotate(var(--angle)) translateY(-0.9px); }
  45%, 65% { transform: rotate(var(--angle)) translateY(-10px); }
}

@keyframes pulse {
  0%, 5% { transform: translate(-50%, -50%) scale(1); }
  25% { transform: translate(-50%, -50%) scale(1.6); }
  45%, 100% { transform: translate(-50%, -50%) scale(1); }
}

@keyframes spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(1080deg); }
}
`;

Od85Loader = class Od85Loader extends HTMLElement {
  static get observedAttributes() {
    return ["size", "speed"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const size = this.getAttribute("size") || "2.5";
    const speed = this.getAttribute("speed") || "3";

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="loader" style="--size:${size};--speed:${speed}s">
        <div class="orbit"><i></i><i></i><i></i><i></i></div>
      </div>
    `;
  }
}
  if (!customElements.get(TAG)) {
    customElements.define(TAG, Od85Loader);
  }
}

var Od85Button;
{
  const TAG = "od85-button";
  const styles = `
:host {
  display: inline-flex;
}

button {
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 12px 48px;
  border-radius: 100px;
  border: 1px solid rgba(0, 0, 0, 0.05);
  background-color: #0381fe;
  color: #ffffff;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  font-size: 15px;
  font-weight: 600;
  letter-spacing: -0.2px;
  cursor: pointer;
  transition: transform 0.28s cubic-bezier(0.2, 0, 0, 1), box-shadow 0.28s ease;
  user-select: none;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}

button::before {
  content: "";
  position: absolute;
  left: var(--x, 50%);
  top: var(--y, 50%);
  width: 300%;
  padding-bottom: 300%;
  border-radius: 50%;
  background-color: rgba(0, 0, 0, 0.14);
  transform: translate(-50%, -50%) scale(1);
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

@media (hover: hover) {
  button:hover {
    background-color: #0275e6;
  }
}

button:active {
  transform: scale(0.94);
  box-shadow: 0 2px 5px rgba(0, 0, 0, 0.15);
}

button:active::before {
  opacity: 1;
  animation: ripple-spread 0.45s cubic-bezier(0.1, 0, 0.2, 1) forwards;
  transition: opacity 0s;
}

@keyframes ripple-spread {
  from { transform: translate(-50%, -50%) scale(0); }
  to { transform: translate(-50%, -50%) scale(1); }
}

button:focus-visible {
  box-shadow: 0 0 0 3px rgba(3, 129, 254, 0.4);
}

button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
`;

Od85Button = class Od85Button extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._button = null;
  }

  static get observedAttributes() {
    return ["disabled"];
  }

  connectedCallback() {
    this.render();
    bindRipple(this._button);
  }

  attributeChangedCallback(name) {
    if (name === "disabled" && this._button) {
      this._button.disabled = this.hasAttribute("disabled");
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <button type="button" part="button" ${this.hasAttribute("disabled") ? "disabled" : ""}>
        <slot></slot>
      </button>
    `;
    this._button = this.shadowRoot.querySelector("button");
  }
}
  if (!customElements.get(TAG)) {
    customElements.define(TAG, Od85Button);
  }
}

var Od85Checkbox;
{
  const TAG = "od85-checkbox";
  const CHECK_SVG = `<svg viewBox="0 0 14 10"><polyline points="1.5 5 5 8.5 12.5 1.5"></polyline></svg>`;

const styles = `
:host {
  display: inline-block;
}

label {
  display: inline-block;
  cursor: pointer;
  user-select: none;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}

input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.circle {
  position: relative;
  width: 24px;
  height: 24px;
  background-color: transparent;
  border: 2px solid #b0b5bd;
  border-radius: 50%;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  justify-content: center;
  transition:
    background-color 0.25s cubic-bezier(0.2, 0, 0, 1),
    border-color 0.25s cubic-bezier(0.2, 0, 0, 1),
    transform 0.15s cubic-bezier(0.2, 0, 0, 1);
}

@media (hover: hover) {
  label:hover .circle {
    border-color: #8a919e;
    background-color: rgba(0, 0, 0, 0.03);
  }
  input:checked ~ .circle:hover {
    background-color: #0270dd;
    border-color: #0270dd;
  }
}

label:active .circle {
  transform: scale(0.9);
}

input:checked ~ .circle {
  background-color: #0381fe;
  border-color: #0381fe;
  animation: circle-pop 0.3s cubic-bezier(0.2, 0, 0, 1);
}

svg {
  width: 13px;
  height: 100%;
  fill: none;
  stroke: #ffffff;
  stroke-width: 2;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-dasharray: 20;
  stroke-dashoffset: 20;
  transition: stroke-dashoffset 0.22s cubic-bezier(0.3, 0, 0.2, 1) 0.03s;
}

input:checked ~ .circle svg {
  stroke-dashoffset: 0;
}

input:focus-visible ~ .circle {
  box-shadow: 0 0 0 3px rgba(3, 129, 254, 0.35);
}

@keyframes circle-pop {
  0% { transform: scale(0.9); }
  50% { transform: scale(1.05); }
  100% { transform: scale(1); }
}
`;

Od85Checkbox = class Od85Checkbox extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._input = null;
  }

  static get observedAttributes() {
    return ["checked", "disabled", "name", "value"];
  }

  get checked() {
    return this._input?.checked ?? false;
  }

  set checked(value) {
    if (this._input) {
      this._input.checked = Boolean(value);
    } else if (value) {
      this.setAttribute("checked", "");
    } else {
      this.removeAttribute("checked");
    }
  }

  connectedCallback() {
    this.render();
    this._input.addEventListener("change", () => {
      this.dispatchEvent(new Event("change", { bubbles: true }));
    });
  }

  attributeChangedCallback(name, _old, value) {
    if (!this._input) return;

    if (name === "checked") {
      this._input.checked = value !== null;
    }
    if (name === "disabled") {
      this._input.disabled = value !== null;
    }
    if (name === "name") {
      this._input.name = value || "";
    }
    if (name === "value") {
      this._input.value = value || "on";
    }
  }

  render() {
    const id = `od85-cb-${Math.random().toString(36).slice(2, 9)}`;

    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <label for="${id}">
        <input
          type="checkbox"
          id="${id}"
          part="input"
          ${this.hasAttribute("checked") ? "checked" : ""}
          ${this.hasAttribute("disabled") ? "disabled" : ""}
          name="${this.getAttribute("name") || ""}"
          value="${this.getAttribute("value") || "on"}"
        />
        <span class="circle" part="circle">${CHECK_SVG}</span>
      </label>
    `;
    this._input = this.shadowRoot.querySelector("input");
  }
}
  if (!customElements.get(TAG)) {
    customElements.define(TAG, Od85Checkbox);
  }
}

var Od85Toggle;
{
  const TAG = "od85-toggle";
  const styles = `
:host {
  display: inline-block;
  -webkit-tap-highlight-color: transparent;
  user-select: none;
}

.toggle {
  position: relative;
  width: 58px;
  height: 34px;
}

input {
  display: none;
}

.slider {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 999px;
  background: #c2c4c8;
  cursor: pointer;
  transition: background 0.18s ease;
}

.knob {
  position: absolute;
  left: 4px;
  top: 4px;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  background: #fff;
  transition: left 0.18s cubic-bezier(0.4, 0, 0.2, 1);
}

.toggle.on .slider {
  background: #1e88ff;
}
`;

Od85Toggle = class Od85Toggle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._toggle = null;
    this._input = null;
    this._knob = null;
    this._dragging = false;
    this._moved = false;
    this._onMove = this._moveDrag.bind(this);
    this._onEnd = this._endDrag.bind(this);
  }

  static get observedAttributes() {
    return ["checked", "disabled"];
  }

  get checked() {
    return this._input?.checked ?? false;
  }

  set checked(value) {
    this._update(Boolean(value));
  }

  connectedCallback() {
    this.render();
    this._bindEvents();
    this._update(this.hasAttribute("checked"));
  }

  disconnectedCallback() {
    document.removeEventListener("mousemove", this._onMove);
    document.removeEventListener("mouseup", this._onEnd);
    document.removeEventListener("touchmove", this._onMove);
    document.removeEventListener("touchend", this._onEnd);
  }

  attributeChangedCallback(name) {
    if (name === "checked" && this._input) {
      this._update(this.hasAttribute("checked"));
    }
    if (name === "disabled" && this._input) {
      this._input.disabled = this.hasAttribute("disabled");
    }
  }

  _update(on) {
    if (!this._input) return;

    this._input.checked = on;
    this._toggle.classList.toggle("on", on);
    this._knob.style.left = on ? "28px" : "4px";

    if (on) {
      this.setAttribute("checked", "");
    } else {
      this.removeAttribute("checked");
    }
  }

  _startDrag(e) {
    if (this.hasAttribute("disabled")) return;

    this._dragging = true;
    this._moved = false;
    this._knob.style.transition = "none";
    e.preventDefault();
  }

  _moveDrag(e) {
    if (!this._dragging) return;

    const rect = this._toggle.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let left = clientX - rect.left - 13;
    left = Math.max(4, Math.min(28, left));

    this._knob.style.left = `${left}px`;
    this._moved = true;
  }

  _endDrag() {
    if (!this._dragging) return;

    this._dragging = false;
    this._knob.style.transition = "left 0.18s cubic-bezier(0.4, 0, 0.2, 1)";

    const left = parseFloat(this._knob.style.left);
    const next = left >= 16;
    this._update(next);
    this.dispatchEvent(new Event("change", { bubbles: true }));

    setTimeout(() => {
      this._moved = false;
    }, 0);
  }

  _bindEvents() {
    this._toggle.addEventListener("click", (e) => {
      if (this._moved || this.hasAttribute("disabled")) {
        e.preventDefault();
        return;
      }
      this._update(!this._input.checked);
      this.dispatchEvent(new Event("change", { bubbles: true }));
    });

    this._knob.addEventListener("mousedown", (e) => this._startDrag(e));
    document.addEventListener("mousemove", this._onMove);
    document.addEventListener("mouseup", this._onEnd);

    this._knob.addEventListener("touchstart", (e) => this._startDrag(e), { passive: false });
    document.addEventListener("touchmove", this._onMove, { passive: false });
    document.addEventListener("touchend", this._onEnd);
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>${styles}</style>
      <div class="toggle" part="toggle">
        <input type="checkbox" part="input" ${this.hasAttribute("disabled") ? "disabled" : ""} />
        <div class="slider">
          <div class="knob" part="knob"></div>
        </div>
      </div>
    `;
    this._toggle = this.shadowRoot.querySelector(".toggle");
    this._input = this.shadowRoot.querySelector("input");
    this._knob = this.shadowRoot.querySelector(".knob");
  }
}
  if (!customElements.get(TAG)) {
    customElements.define(TAG, Od85Toggle);
  }
}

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
function initSettingsScroll(options = {}) {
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

  function initOneDesign(options) {
    options = options || {};
    var settingsScroll = options.settingsScroll === true;
    var root = options.root || document;

    if (options.loadCss !== false) loadStyles();

    if (settingsScroll) return initSettingsScroll({ root: root });

    bindRippleAll(".od85-card-item, .od85-btn-primary", root);
    return function () {};
  }

  global.OneDesign = {
    loadStyles: loadStyles,
    initOneDesign: initOneDesign,
    initSettingsScroll: initSettingsScroll,
    bindRipple: bindRipple,
    bindRippleAll: bindRippleAll,
    Od85Loader: Od85Loader,
    Od85Button: Od85Button,
    Od85Checkbox: Od85Checkbox,
    Od85Toggle: Od85Toggle,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadStyles);
  } else {
    loadStyles();
  }
})(typeof window !== "undefined" ? window : this);
