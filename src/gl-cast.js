const WING_L =
  "44.26 32.35 27.72 67.12 43.29 74.9 0 91.93 44.26 0 44.26 32.35";
const WING_R =
  "53.5 32.35 70.04 67.12 54.47 74.9 97.76 91.93 53.5 0 53.5 32.35";
const CORE = "48.64 43.78 58.33 62.94 48.64 67.69 39.47 62.92 48.64 43.78";

const CSS = `
:host {
  display: inline-grid;
  width: var(--gl-size, 24px);
  height: var(--gl-size, 24px);
  line-height: 0;
  color: var(--gl-mark, #110FFF);
}
svg { display: block; width: 100%; height: 100%; overflow: visible; }
.wings, .core, .drop { fill: currentColor; }
.core {
  transform-box: fill-box;
  transform-origin: center;
  animation: receive 1.9s cubic-bezier(.22,1,.36,1) infinite;
}
.drop {
  offset-path: var(--gl-path);
  offset-rotate: 0deg;
  animation: drop 1.9s cubic-bezier(.55,.06,.9,.35) infinite;
}
@keyframes drop {
  0% { offset-distance: 0%; opacity: 0; }
  8% { opacity: 1; }
  52% { offset-distance: 100%; opacity: 1; }
  58% { offset-distance: 100%; opacity: 0; }
  100% { offset-distance: 100%; opacity: 0; }
}
@keyframes receive {
  0%, 48% { transform: scale(1); }
  58% { transform: scale(1.16); }
  72%, 100% { transform: scale(1); }
}
@media (prefers-reduced-motion: reduce) {
  .drop { animation: none; opacity: 0; }
  .core { animation: none; }
}
`;

function svg(compact) {
  const t = compact
    ? "translate(12.4 10.4) scale(0.77)"
    : "translate(14 12) scale(0.74)";
  const drop = compact
    ? "0,-6.8 4.1,1.6 0,3.7 -4.1,1.6"
    : "0,-5.2 3.2,1.2 0,2.9 -3.2,1.2";
  return `
<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
  <g transform="${t}">
    <polygon class="wings" points="${WING_L}"/>
    <polygon class="wings" points="${WING_R}"/>
    <polygon class="core" points="${CORE}"/>
  </g>
  <polygon class="drop" points="${drop}"/>
</svg>`;
}

class GlCast extends HTMLElement {
  static get observedAttributes() {
    return ["size", "compact", "mark", "label"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.#render();
  }

  attributeChangedCallback() {
    if (this.shadowRoot) this.#render();
  }

  #render() {
    const size = Number(this.getAttribute("size") || 24);
    const compact = this.hasAttribute("compact") || size <= 20;
    const mark = this.getAttribute("mark") || "#110FFF";
    const label = this.getAttribute("label") || "Loading";

    this.setAttribute("role", "status");
    this.setAttribute("aria-label", label);
    this.style.setProperty("--gl-size", `${size}px`);
    this.style.setProperty("--gl-mark", mark);
    this.style.setProperty(
      "--gl-path",
      compact ? 'path("M50 13 L50 42")' : 'path("M50 15 L50 43")'
    );

    this.shadowRoot.innerHTML = `<style>${CSS}</style>${svg(compact)}`;
  }
}

if (!customElements.get("gl-cast")) {
  customElements.define("gl-cast", GlCast);
}

export { GlCast };
