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

export class Od85Toggle extends HTMLElement {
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

export default Od85Toggle;
