const h = globalThis.__MODERN_FLASH_RUNTIME__;
if (!h)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var v;
const e = ((v = h.React) == null ? void 0 : v.default) ?? h.React;
e.Children;
e.Component;
e.Fragment;
e.Profiler;
e.PureComponent;
e.StrictMode;
e.Suspense;
e.cloneElement;
e.createContext;
e.createElement;
e.createRef;
e.forwardRef;
e.isValidElement;
e.lazy;
e.memo;
e.startTransition;
e.use;
e.useActionState;
e.useCallback;
e.useContext;
e.useDebugValue;
e.useDeferredValue;
const N = e.useEffect, P = e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const l = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const w = globalThis.__MODERN_FLASH_RUNTIME__;
if (!w)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var L;
const M = ((L = w.ReactDOMClient) == null ? void 0 : L.default) ?? w.ReactDOMClient, j = M.createRoot;
M.hydrateRoot;
const C = globalThis.__MODERN_FLASH_RUNTIME__;
if (!C)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const b = C.ReactJSXRuntime;
b.Fragment;
const a = b.jsx, c = b.jsxs, S = globalThis.__MODERN_FLASH_RUNTIME__;
if (!S)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const p = S.gsap, D = {
  position: "relative",
  display: "block",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "linear-gradient(175deg, #FFFFFF 0%, #F8FAFC 65%, #EFF6FF 100%)",
  color: "#0F172A",
  borderRadius: "6px",
  border: "1px solid #E2E8F0",
  boxSizing: "border-box",
  userSelect: "none",
  textDecoration: "none",
  cursor: "pointer",
  fontFamily: 'Georgia, "Charter", serif'
}, z = ({
  autoPlay: s = !0,
  loop: u = !0,
  speed: d = 1,
  headline: r = "Modern WordPress",
  tagline: o = "Themes, plugins, Zero Trust.",
  ctaLabel: n = "Get started",
  href: T = "/get-started/",
  target: k = "_self",
  onComplete: i
}) => {
  const t = P().replace(/:/g, ""), f = l(null), y = l(null), g = l(null), x = l(null), _ = l(null), F = l(null);
  return N(() => {
    var R;
    if (!f.current) return;
    if (typeof window < "u" && ((R = window.matchMedia) == null ? void 0 : R.call(window, "(prefers-reduced-motion: reduce)").matches) || !s) {
      if (!s) return;
      i == null || i();
      return;
    }
    const $ = p.context(() => {
      const E = p.timeline({
        onComplete: () => {
          i == null || i();
        }
      });
      E.fromTo(
        y.current,
        { y: 18, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: "power3.out" }
      ).fromTo(
        x.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.35"
      ).fromTo(
        _.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" },
        "-=0.3"
      ), u && (p.to(y.current, {
        y: -5,
        duration: 2.8,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), g.current && p.fromTo(
        g.current,
        { scale: 0.95, opacity: 0.45 },
        {
          scale: 1.32,
          opacity: 0,
          duration: 2.2,
          repeat: -1,
          repeatDelay: 1.1,
          ease: "power2.out"
        }
      ), p.fromTo(
        F.current,
        { yPercent: -140, opacity: 0 },
        {
          yPercent: 280,
          opacity: 0.5,
          duration: 1.3,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.6
        }
      )), E.timeScale(d);
    }, f);
    return () => {
      $.revert();
    };
  }, [s, u, d, i]), /* @__PURE__ */ c(
    "a",
    {
      ref: f,
      className: `wpsky-stage wpsky-stage--${t}`,
      href: T,
      target: k,
      rel: k === "_blank" ? "noopener noreferrer" : void 0,
      "aria-label": `${r} — ${n}`,
      style: D,
      children: [
        /* @__PURE__ */ a("style", { children: `
        .wpsky-stage--${t} {
          transition: border-color 180ms ease, box-shadow 180ms ease;
        }
        .wpsky-stage--${t}:hover {
          border-color: #CBD5E1;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
        }
        .wpsky-stage--${t}:focus-visible {
          outline: 2px solid #3858E9;
          outline-offset: 2px;
        }
        .wpsky-stage--${t} .wpsky-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem 1.5rem;
          box-sizing: border-box;
          gap: 1.75rem;
        }
        .wpsky-stage--${t} .wpsky-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 50% 34%, rgba(56, 88, 233, 0.08), transparent 58%);
          pointer-events: none;
          z-index: 0;
        }
        .wpsky-stage--${t} .wpsky-sheen {
          position: absolute;
          left: -25%;
          right: -25%;
          height: 76px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.65), transparent);
          transform: rotate(-8deg);
          pointer-events: none;
          z-index: 1;
        }
        .wpsky-stage--${t} .wpsky-emblem-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 136px;
          height: 136px;
          flex-shrink: 0;
        }
        .wpsky-stage--${t} .wpsky-glow-ring {
          position: absolute;
          width: 118px;
          height: 118px;
          border-radius: 28px;
          border: 2px solid rgba(56, 88, 233, 0.35);
          pointer-events: none;
        }
        .wpsky-stage--${t} .wpsky-icon {
          width: 116px;
          height: 116px;
          filter: drop-shadow(0 10px 20px rgba(56, 88, 233, 0.18));
        }
        .wpsky-stage--${t} .wpsky-copy {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }
        .wpsky-stage--${t} .wpsky-headline {
          margin: 0;
          font-size: 1.55rem;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #0F172A;
        }
        .wpsky-stage--${t} .wpsky-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9rem;
          line-height: 1.45;
          color: #475569;
        }
        .wpsky-stage--${t} .wpsky-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          width: 100%;
          max-width: 210px;
          padding: 0.78rem 1.25rem;
          border-radius: 4px;
          background: #3858E9;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          box-sizing: border-box;
          transition: background 150ms ease, transform 150ms ease;
        }
        .wpsky-stage--${t}:hover .wpsky-cta {
          background: #2544D2;
          transform: translateY(-1px);
        }
      ` }),
        /* @__PURE__ */ a("div", { className: "wpsky-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ a("div", { ref: F, className: "wpsky-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ c("div", { className: "wpsky-inner", children: [
          /* @__PURE__ */ c("div", { ref: y, className: "wpsky-emblem-wrap", children: [
            /* @__PURE__ */ a("span", { ref: g, className: "wpsky-glow-ring", "aria-hidden": "true" }),
            /* @__PURE__ */ c(
              "svg",
              {
                className: "wpsky-icon",
                viewBox: "0 0 512 512",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-hidden": "true",
                children: [
                  /* @__PURE__ */ a(
                    "path",
                    {
                      d: "M182.4,0 L329.6,0 C393.445986,0 425.368979,0 449.754917,12.4252562 C471.205396,23.354821 488.645179,40.7946044 499.574744,62.245083 C512,86.6310215 512,118.554014 512,182.4 L512,329.6 C512,393.445986 512,425.368979 499.574744,449.754917 C488.645179,471.205396 471.205396,488.645179 449.754917,499.574744 C425.368979,512 393.445986,512 329.6,512 L182.4,512 C118.554014,512 86.6310215,512 62.245083,499.574744 C40.7946044,488.645179 23.354821,471.205396 12.4252562,449.754917 C0,425.368979 0,393.445986 0,329.6 L0,182.4 C0,118.554014 0,86.6310215 12.4252562,62.245083 C23.354821,40.7946044 40.7946044,23.354821 62.245083,12.4252562 C86.6310215,0 118.554014,0 182.4,0 Z",
                      fill: "#3858E9"
                    }
                  ),
                  /* @__PURE__ */ a(
                    "path",
                    {
                      d: "M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",
                      fill: "#FFFFFF"
                    }
                  )
                ]
              }
            )
          ] }),
          /* @__PURE__ */ c("div", { ref: x, className: "wpsky-copy", children: [
            /* @__PURE__ */ a("h2", { className: "wpsky-headline", children: r }),
            /* @__PURE__ */ a("p", { className: "wpsky-tagline", children: o })
          ] }),
          /* @__PURE__ */ c("span", { ref: _, className: "wpsky-cta", children: [
            n,
            " ",
            /* @__PURE__ */ a("span", { "aria-hidden": "true", children: "→" })
          ] })
        ] })
      ]
    }
  );
}, m = {
  id: "wordpress-skyscraper",
  name: "WordPress Skyscraper",
  version: "1.0.0",
  description: "Industry-standard 300x600 IAB Half Page / Large Skyscraper banner for Modern WordPress.",
  author: "Goldlabel°",
  stage: {
    width: 300,
    height: 600,
    aspectRatio: "300/600",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    autoPlay: !0,
    loop: !0,
    speed: 1,
    ctaLabel: "Get started",
    href: "/get-started/",
    target: "_self"
  }
};
function A(s) {
  const u = s.container, d = j(u);
  let r = {
    ...m.defaultProps,
    ...s.props,
    onComplete: () => {
      var n;
      (n = s.onComplete) == null || n.call(s), s.dispatchEvent("flash:complete", { id: m.id });
    }
  };
  const o = (n) => {
    d.render(e.createElement(z, n));
  };
  return o(r), {
    play: () => {
      r = { ...r, autoPlay: !0 }, o(r);
    },
    pause: () => {
      r = { ...r, autoPlay: !1 }, o(r);
    },
    stop: () => {
      r = { ...r, autoPlay: !1 }, o(r);
    },
    destroy: () => {
      try {
        d.unmount();
      } catch (n) {
        console.warn("[WordpressSkyscraperMovie] Error during root unmount:", n);
      }
    },
    setProps(n) {
      r = {
        ...r,
        ...n
      }, o(r);
    }
  };
}
const I = {
  manifest: m,
  mount: A
};
if (typeof window < "u") {
  const s = window;
  s.FlashPlayer && typeof s.FlashPlayer.registerMovie == "function" && s.FlashPlayer.registerMovie(I);
}
export {
  I as definition,
  m as manifest,
  A as mount
};
