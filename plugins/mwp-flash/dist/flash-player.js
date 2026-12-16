var m = Object.defineProperty;
var w = (a, c, t) => c in a ? m(a, c, { enumerable: !0, configurable: !0, writable: !0, value: t }) : a[c] = t;
var h = (a, c, t) => w(a, typeof c != "symbol" ? c + "" : c, t);
const f = /* @__PURE__ */ new Map(), p = {
  /**
   * Register a compiled movie definition into the global runtime.
   */
  register(a) {
    if (!a || !a.manifest || !a.manifest.id) {
      console.warn("[FlashPlayer] Attempted to register invalid movie definition:", a);
      return;
    }
    f.set(a.manifest.id, a);
  },
  /**
   * Retrieve a movie definition by identifier.
   */
  get(a) {
    return f.get(a);
  },
  /**
   * Check whether a movie identifier is registered.
   */
  has(a) {
    return f.has(a);
  },
  /**
   * List all registered movie identifiers.
   */
  list() {
    return Array.from(f.keys());
  },
  /**
   * Clear all registered movies (used in test harnesses).
   */
  clear() {
    f.clear();
  }
}, E = {
  version: "0.7.0",
  registry: p,
  registerMovie(a) {
    p.register(a);
  },
  getMovie(a) {
    return p.get(a);
  }
};
if (typeof window < "u") {
  const a = window;
  a.FlashPlayer = E;
}
const b = `
:host {
  display: block;
  position: relative;
  overflow: hidden;
  user-select: none;
  -webkit-user-select: none;
  touch-action: manipulation;
  background-color: transparent;
  width: 100%;
  height: 100%;
  min-height: 120px;
}

*, *::before, *::after {
  box-sizing: border-box;
}

.flash-stage-viewport {
  width: 100%;
  height: 100%;
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  overscroll-behavior: none;
}

.flash-stage-canvas {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Scale mode: showAll (letterboxed / contain) */
:host([scale-mode="showAll"]) .flash-stage-canvas {
  max-width: 100%;
  max-height: 100%;
}

/* Scale mode: exactFit (stretch 100%) */
:host([scale-mode="exactFit"]) .flash-stage-canvas {
  width: 100% !important;
  height: 100% !important;
}

/* Scale mode: noScale (fixed natural center) */
:host([scale-mode="noScale"]) .flash-stage-canvas {
  width: auto;
  height: auto;
}

.flash-loading-overlay {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background-color: #111318;
  color: #f4f4f5;
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
  font-size: 12px;
  z-index: 50;
  transition: opacity 0.25s ease-out;
  pointer-events: none;
  padding: 16px;
  text-align: center;
}

.flash-loading-overlay.hidden {
  opacity: 0;
  visibility: hidden;
}

.flash-preloader-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 220px;
  max-width: 90%;
}

.flash-preloader-logo {
  display: block;
  height: 48px;
  width: auto;
}

.flash-preloader-track {
  width: 220px;
  max-width: 100%;
  height: 3px;
  background: rgba(255, 255, 255, 0.14);
  border-radius: 999px;
  overflow: hidden;
}

.flash-preloader-fill {
  height: 100%;
  width: 0%;
  background: #f4f4f5;
  border-radius: 999px;
  transition: width 0.12s linear;
}

.flash-preloader-fill.indeterminate {
  width: 40%;
  animation: flash-preloader-slide 1.1s ease-in-out infinite;
}

.flash-preloader-status {
  font-size: 11px;
  color: #a1a1aa;
}

@keyframes flash-preloader-slide {
  0% { transform: translateX(-110%); }
  100% { transform: translateX(260%); }
}

.flash-error-banner {
  padding: 16px 20px;
  background: #18181B;
  border: 1px solid #EF4444;
  border-radius: 6px;
  color: #F87171;
  font-family: monospace;
  font-size: 12px;
  max-width: 90%;
  text-align: center;
}
`;
class g extends HTMLElement {
  constructor() {
    super();
    h(this, "shadow");
    h(this, "viewportEl");
    h(this, "canvasEl");
    h(this, "overlayEl");
    h(this, "preloaderFillEl");
    h(this, "preloaderStatusEl");
    h(this, "activeInstance", null);
    h(this, "activeDefinition", null);
    h(this, "audioCtx", null);
    this.shadow = this.attachShadow({ mode: "open" });
  }
  static get observedAttributes() {
    return [
      "src",
      "movie",
      "width",
      "height",
      "aspect-ratio",
      "scale-mode",
      "background",
      "color",
      "autoplay",
      "loop",
      "speed",
      "sound-enabled",
      "headline",
      "tagline",
      "cta-label",
      "href",
      "target"
    ];
  }
  get definition() {
    return this.activeDefinition;
  }
  connectedCallback() {
    this.renderInitialChrome(), this.applyHostStyles(), this.resolveAndMountMovie();
  }
  disconnectedCallback() {
    this.destroyActiveMovie();
  }
  attributeChangedCallback(t, s, i) {
    s !== i && (t === "src" || t === "movie" ? this.isConnected && this.resolveAndMountMovie() : t === "width" || t === "height" || t === "aspect-ratio" || t === "background" || t === "color" ? this.applyHostStyles() : this.activeInstance && this.activeInstance.setProps(this.collectProps()));
  }
  /**
   * Programmatic API: Load a movie by URL or registered ID.
   */
  async load(t, s) {
    t.includes("/") || t.endsWith(".js") ? this.setAttribute("src", t) : this.setAttribute("movie", t), s && Object.entries(s).forEach(([i, e]) => {
      (typeof e == "string" || typeof e == "number" || typeof e == "boolean") && this.setAttribute(`data-${i}`, String(e));
    }), await this.resolveAndMountMovie();
  }
  /**
   * Programmatic API: Trigger movie playback.
   */
  play() {
    var t;
    (t = this.activeInstance) == null || t.play(), this.dispatchCustomEvent("flash:play");
  }
  /**
   * Programmatic API: Pause movie playback.
   */
  pause() {
    var t;
    (t = this.activeInstance) == null || t.pause(), this.dispatchCustomEvent("flash:pause");
  }
  /**
   * Programmatic API: Stop movie playback and reset to initial state.
   */
  stop() {
    var t;
    (t = this.activeInstance) == null || t.stop(), this.dispatchCustomEvent("flash:stop");
  }
  /**
   * Programmatic API: Dynamically update movie properties.
   */
  setProps(t) {
    var s;
    (s = this.activeInstance) == null || s.setProps(t);
  }
  /**
   * Programmatic API: Clean up the movie instance.
   */
  destroy() {
    this.destroyActiveMovie();
  }
  renderInitialChrome() {
    if (this.shadow.querySelector(".flash-stage-viewport")) return;
    const t = document.createElement("style");
    t.textContent = b, this.viewportEl = document.createElement("div"), this.viewportEl.className = "flash-stage-viewport", this.canvasEl = document.createElement("div"), this.canvasEl.className = "flash-stage-canvas", this.overlayEl = document.createElement("div"), this.overlayEl.className = "flash-loading-overlay hidden", this.overlayEl.innerHTML = `
      <div class="flash-preloader-card" role="status" aria-live="polite">
        <svg class="flash-preloader-logo" viewBox="0 0 365.270812 750" aria-hidden="true">
          <g stroke="none" stroke-width="1" fill="none" fill-rule="evenodd">
            <g>
              <polygon fill="#FFFFFF" points="174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238" />
              <polygon fill="#FFFFFF" points="147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19" />
              <path d="M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z" stroke="#000000" stroke-width="10" fill="#FCFF20" fill-rule="nonzero" />
            </g>
          </g>
        </svg>
        <div class="flash-preloader-track">
          <div class="flash-preloader-fill indeterminate"></div>
        </div>
        <span class="flash-preloader-status">Loading…</span>
      </div>
    `, this.preloaderFillEl = this.overlayEl.querySelector(".flash-preloader-fill"), this.preloaderStatusEl = this.overlayEl.querySelector(".flash-preloader-status"), this.viewportEl.appendChild(this.canvasEl), this.viewportEl.appendChild(this.overlayEl), this.shadow.appendChild(t), this.shadow.appendChild(this.viewportEl);
  }
  applyHostStyles() {
    const t = this.getAttribute("width"), s = this.getAttribute("height"), i = this.getAttribute("aspect-ratio"), e = this.getAttribute("background") || this.getAttribute("color"), o = this.getAttribute("scale-mode") || "showAll";
    t && (this.style.width = t), s && (this.style.height = s), i && (this.style.aspectRatio = i), e && (this.style.backgroundColor = e), this.setAttribute("scale-mode", o);
  }
  collectProps() {
    const t = {};
    return Object.entries({
      headline: "headline",
      tagline: "tagline",
      "cta-label": "ctaLabel",
      href: "href",
      target: "target",
      speed: "speed",
      autoplay: "autoPlay",
      loop: "loop",
      "sound-enabled": "soundEnabled",
      "show-domain-badge": "showDomainBadge"
    }).forEach(([i, e]) => {
      if (this.hasAttribute(i)) {
        const o = this.getAttribute(i);
        o === "" || o === "true" ? t[e] = !0 : o === "false" ? t[e] = !1 : e === "speed" && o !== null ? t[e] = parseFloat(o) || 1 : t[e] = o;
      }
    }), Array.from(this.attributes).forEach((i) => {
      if (i.name.startsWith("data-")) {
        const e = i.name.slice(5).replace(/-([a-z])/g, (o, r) => r.toUpperCase());
        t[e] = i.value;
      }
    }), t;
  }
  async resolveAndMountMovie() {
    var o, r, d, n;
    const t = this.getAttribute("src"), s = this.getAttribute("movie");
    if (!t && !s) return;
    this.destroyActiveMovie(), this.showLoading(!0), this.dispatchCustomEvent("flash:loading", { src: t, movieId: s });
    const i = performance.now(), e = window.__MTS_TELEMETRY_CLIENT__;
    try {
      let l;
      if (s && p.has(s) ? l = p.get(s) : t && (l = await this.loadMovieAsset(t)), !l)
        throw new Error(`Flash Movie could not be resolved from src="${t}" or movie="${s}".`);
      this.activeDefinition = l, this.preloaderFillEl && (this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = "100%"), this.preloaderStatusEl && (this.preloaderStatusEl.textContent = "Loading complete"), await new Promise((v) => setTimeout(v, 250)), this.mountMovie(l), this.showLoading(!1), this.dispatchCustomEvent("flash:loaded", {
        manifest: l.manifest,
        scaleMode: this.getAttribute("scale-mode") || "showAll"
      });
      const u = Math.round(performance.now() - i);
      (r = e == null ? void 0 : e.track) == null || r.call(e, "swf_load", {
        movieId: ((o = l.manifest) == null ? void 0 : o.id) ?? s ?? "unknown",
        loadMs: u
      }), (d = e == null ? void 0 : e.trackVital) == null || d.call(e, "SWF_LOAD_MS", u);
    } catch (l) {
      this.showLoading(!1), this.renderError(l.message), this.dispatchCustomEvent("flash:error", { error: l }), (n = e == null ? void 0 : e.trackError) == null || n.call(e, l, "flash");
    }
  }
  extractFilename(t) {
    try {
      return new URL(t, document.baseURI).pathname.split("/").filter(Boolean).pop() || t;
    } catch {
      return t.split("/").filter(Boolean).pop() || t;
    }
  }
  formatBytes(t) {
    return !Number.isFinite(t) || t <= 0 ? "0B" : t < 1024 ? `${t}B` : t < 1024 * 1024 ? `${parseFloat((t / 1024).toFixed(1))}KB` : `${parseFloat((t / (1024 * 1024)).toFixed(2))}MB`;
  }
  updatePreloader(t, s, i) {
    if (this.overlayEl)
      if (i > 0) {
        const e = Math.min(100, Math.round(s / i * 100));
        this.preloaderFillEl.classList.remove("indeterminate"), this.preloaderFillEl.style.width = `${e}%`, this.preloaderStatusEl.textContent = `Loading ${t} (${this.formatBytes(s)} of ${this.formatBytes(i)})`;
      } else
        this.preloaderFillEl.classList.add("indeterminate"), this.preloaderFillEl.style.width = "", this.preloaderStatusEl.textContent = s > 0 ? `Loading ${t} (${this.formatBytes(s)})` : t ? `Loading ${t}…` : "Loading…";
  }
  async loadMovieAsset(t) {
    const s = new URL(t, document.baseURI).href, i = this.extractFilename(t);
    this.updatePreloader(i, 0, 0);
    try {
      const r = await fetch(s);
      if (!r.ok)
        throw new Error(`Failed to fetch "${t}" (HTTP ${r.status}).`);
      const d = Number(r.headers.get("content-length")) || 0;
      let n = 0;
      if (this.updatePreloader(i, 0, d), r.body) {
        const l = r.body.getReader();
        for (; ; ) {
          const { done: u, value: v } = await l.read();
          if (u) break;
          v && (n += v.byteLength, this.updatePreloader(i, n, d), this.dispatchCustomEvent("flash:progress", {
            filename: i,
            loadedBytes: n,
            totalBytes: d
          }));
        }
      } else
        n = (await r.arrayBuffer()).byteLength, this.updatePreloader(i, n, d || n);
    } catch (r) {
      if (r instanceof Error && r.message.startsWith('Failed to fetch "'))
        throw r;
    }
    const e = await import(
      /* @vite-ignore */
      s
    ), o = e.default || e.FlashMovie || e.definition;
    if (!o || typeof o.mount != "function")
      throw new Error(`Movie module at "${t}" does not export a valid FlashMovieDefinition.`);
    return o;
  }
  mountMovie(t) {
    var o, r;
    const s = this.getAttribute("scale-mode") || "showAll", i = {
      ...t.manifest.defaultProps,
      ...this.collectProps()
    };
    !this.getAttribute("background") && !this.getAttribute("color") && (o = t.manifest.stage) != null && o.backgroundColor && (this.style.backgroundColor = t.manifest.stage.backgroundColor), !this.getAttribute("aspect-ratio") && ((r = t.manifest.stage) != null && r.aspectRatio) && (this.style.aspectRatio = t.manifest.stage.aspectRatio);
    const e = {
      container: this.canvasEl,
      shadowRoot: this.shadow,
      manifest: t.manifest,
      props: i,
      audioContext: this.getAudioContext(),
      scaleMode: s,
      onComplete: () => {
        this.dispatchCustomEvent("flash:complete", { id: t.manifest.id });
      },
      dispatchEvent: (d, n) => {
        this.dispatchCustomEvent(d, n);
      }
    };
    this.activeInstance = t.mount(e);
  }
  destroyActiveMovie() {
    if (this.activeInstance) {
      try {
        this.activeInstance.destroy();
      } catch (t) {
        console.error("[FlashPlayer] Error destroying active movie instance:", t);
      }
      this.activeInstance = null;
    }
    this.canvasEl && (this.canvasEl.innerHTML = ""), this.activeDefinition = null;
  }
  showLoading(t) {
    this.overlayEl && (t ? this.overlayEl.classList.remove("hidden") : this.overlayEl.classList.add("hidden"));
  }
  renderError(t) {
    this.canvasEl && (this.canvasEl.innerHTML = `
      <div class="flash-error-banner" role="alert">
        <strong>Flash Player Error</strong><br />
        <span>${t}</span>
      </div>
    `);
  }
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const t = window.AudioContext || window.webkitAudioContext;
      t && (this.audioCtx = new t());
    }
    return this.audioCtx;
  }
  dispatchCustomEvent(t, s) {
    this.dispatchEvent(
      new CustomEvent(t, {
        bubbles: !0,
        composed: !0,
        detail: s
      })
    );
  }
}
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", g);
typeof window < "u" && !customElements.get("flash-player") && customElements.define("flash-player", g);
export {
  E as FlashPlayerAPI,
  g as FlashPlayerElement,
  p as FlashRegistry,
  E as default
};
