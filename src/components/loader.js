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

export class Od85Loader extends HTMLElement {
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

export default Od85Loader;
