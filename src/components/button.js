import { bindRipple } from "../utils/ripple.js";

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

export class Od85Button extends HTMLElement {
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

export default Od85Button;
