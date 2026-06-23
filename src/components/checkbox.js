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

export class Od85Checkbox extends HTMLElement {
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

export default Od85Checkbox;
