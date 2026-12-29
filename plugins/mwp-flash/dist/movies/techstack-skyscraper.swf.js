const g = globalThis.__MODERN_FLASH_RUNTIME__;
if (!g)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var v;
const e = ((v = g.React) == null ? void 0 : v.default) ?? g.React;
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
const z = e.useEffect, A = e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const d = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const m = globalThis.__MODERN_FLASH_RUNTIME__;
if (!m)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var E;
const M = ((E = m.ReactDOMClient) == null ? void 0 : E.default) ?? m.ReactDOMClient, j = M.createRoot;
M.hydrateRoot;
const R = globalThis.__MODERN_FLASH_RUNTIME__;
if (!R)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const k = R.ReactJSXRuntime;
k.Fragment;
const s = k.jsx, n = k.jsxs, T = globalThis.__MODERN_FLASH_RUNTIME__;
if (!T)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const u = T.gsap, D = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "linear-gradient(165deg, #0F172A 0%, #1E293B 55%, #172554 100%)",
  color: "#F8FAFC",
  borderRadius: "4px",
  border: "1px solid #334155",
  boxSizing: "border-box",
  userSelect: "none",
  fontFamily: 'Georgia, "Charter", serif'
}, C = ({
  autoPlay: a = !0,
  loop: p = !0,
  speed: c = 1,
  headline: r = "Build, publish, ship.",
  tagline: o = "The unified engineering stack behind Modern Publishing.",
  ctaLabel: i = "Explore Techstack",
  href: S = "https://modern-techstack.pro/",
  target: _ = "_blank",
  onComplete: l
}) => {
  const t = A().replace(/:/g, ""), y = d(null), b = d(null), f = d(null), x = d(null), F = d(null);
  return z(() => {
    var w;
    if (!y.current) return;
    if (typeof window < "u" && ((w = window.matchMedia) == null ? void 0 : w.call(window, "(prefers-reduced-motion: reduce)").matches) || !a) {
      if (!a) return;
      l == null || l();
      return;
    }
    const $ = u.context(() => {
      const N = u.timeline({
        onComplete: () => {
          l == null || l();
        }
      }), P = f.current ? Array.from(f.current.querySelectorAll(".tsky-card")) : [];
      N.fromTo(
        b.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      ).fromTo(
        P,
        { x: -16, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.12, ease: "power3.out" },
        "-=0.3"
      ).fromTo(
        x.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.2"
      ), p && u.fromTo(
        F.current,
        { yPercent: -140, opacity: 0 },
        {
          yPercent: 280,
          opacity: 0.35,
          duration: 1.3,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.6
        }
      ), N.timeScale(c);
    }, y);
    return () => {
      $.revert();
    };
  }, [a, p, c, l]), /* @__PURE__ */ n(
    "div",
    {
      ref: y,
      className: `tsky-stage tsky-stage--${t}`,
      role: "region",
      "aria-label": "Techstack Skyscraper: Modern Techstack",
      style: D,
      children: [
        /* @__PURE__ */ s("style", { children: `
        .tsky-stage--${t} .tsky-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 14%, rgba(56, 88, 233, 0.28), transparent 48%),
            radial-gradient(circle at 84% 82%, rgba(250, 204, 21, 0.14), transparent 50%);
          pointer-events: none;
          z-index: 0;
        }
        .tsky-stage--${t} .tsky-sheen {
          position: absolute;
          left: -25%;
          right: -25%;
          height: 70px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.16), transparent);
          transform: rotate(-8deg);
          pointer-events: none;
          z-index: 1;
        }
        .tsky-stage--${t} .tsky-stage-link {
          position: absolute;
          inset: 0;
          z-index: 3;
          text-decoration: none;
        }
        .tsky-stage--${t} .tsky-stage-link:focus-visible {
          outline: 3px solid #FACC15;
          outline-offset: -3px;
        }
        .tsky-stage--${t} .tsky-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: stretch;
          justify-content: space-between;
          padding: 1.25rem 1.05rem;
          box-sizing: border-box;
          gap: 0.75rem;
          pointer-events: none;
        }
        .tsky-stage--${t} .tsky-top {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.4rem;
        }
        .tsky-stage--${t} .tsky-tag {
          display: inline-block;
          background: #3858E9;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 2px;
        }
        .tsky-stage--${t} .tsky-headline {
          margin: 0.25rem 0 0;
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1.15;
          color: #FFFFFF;
        }
        .tsky-stage--${t} .tsky-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.8125rem;
          line-height: 1.38;
          color: #CBD5E1;
        }
        .tsky-stage--${t} .tsky-stack {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
        }
        .tsky-stage--${t} .tsky-card {
          background: rgba(15, 23, 42, 0.72);
          border: 1px solid rgba(148, 163, 184, 0.24);
          border-radius: 4px;
          padding: 0.75rem 0.85rem;
        }
        .tsky-stage--${t} .tsky-card__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.5rem;
          margin-bottom: 0.25rem;
        }
        .tsky-stage--${t} .tsky-card__title {
          font-family: Georgia, serif;
          font-size: 0.9375rem;
          font-weight: 700;
          color: #FFFFFF;
        }
        .tsky-stage--${t} .tsky-card__pill {
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          padding: 2px 6px;
          border-radius: 2px;
          background: rgba(56, 88, 233, 0.35);
          color: #BFDBFE;
          border: 1px solid rgba(96, 165, 250, 0.35);
        }
        .tsky-stage--${t} .tsky-card__copy {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.775rem;
          line-height: 1.38;
          color: #94A3B8;
        }
        .tsky-stage--${t} .tsky-footer {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.45rem;
        }
        .tsky-stage--${t} .tsky-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          width: 100%;
          padding: 0.7rem 1rem;
          border-radius: 4px;
          background: #FACC15;
          color: #0F172A;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9375rem;
          font-weight: 800;
          box-shadow: 0 4px 14px rgba(250, 204, 21, 0.25);
          box-sizing: border-box;
          transition: transform 150ms ease, background-color 150ms ease;
        }
        .tsky-stage--${t} .tsky-stage-link:hover ~ .tsky-inner .tsky-cta {
          background: #FDE047;
          transform: translateY(-1px);
        }
        .tsky-stage--${t} .tsky-sub {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.72rem;
          color: #94A3B8;
          letter-spacing: 0.02em;
        }
      ` }),
        /* @__PURE__ */ s("div", { className: "tsky-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ s("div", { ref: F, className: "tsky-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ s(
          "a",
          {
            className: "tsky-stage-link",
            href: S,
            target: _,
            rel: _ === "_blank" ? "noopener noreferrer" : void 0,
            "aria-label": i
          }
        ),
        /* @__PURE__ */ n("div", { className: "tsky-inner", children: [
          /* @__PURE__ */ n("div", { ref: b, className: "tsky-top", children: [
            /* @__PURE__ */ s("span", { className: "tsky-tag", children: "Modern Techstack" }),
            /* @__PURE__ */ s("h2", { className: "tsky-headline", children: r }),
            /* @__PURE__ */ s("p", { className: "tsky-tagline", children: o })
          ] }),
          /* @__PURE__ */ n("div", { ref: f, className: "tsky-stack", children: [
            /* @__PURE__ */ n("div", { className: "tsky-card", children: [
              /* @__PURE__ */ n("div", { className: "tsky-card__head", children: [
                /* @__PURE__ */ s("span", { className: "tsky-card__title", children: "Modern Flash" }),
                /* @__PURE__ */ s("span", { className: "tsky-card__pill", children: "Stage" })
              ] }),
              /* @__PURE__ */ s("p", { className: "tsky-card__copy", children: "Vector MovieClips and GSAP timelines compiled for the web." })
            ] }),
            /* @__PURE__ */ n("div", { className: "tsky-card", children: [
              /* @__PURE__ */ n("div", { className: "tsky-card__head", children: [
                /* @__PURE__ */ s("span", { className: "tsky-card__title", children: "Modern WordPress" }),
                /* @__PURE__ */ s("span", { className: "tsky-card__pill", children: "Fleet" })
              ] }),
              /* @__PURE__ */ s("p", { className: "tsky-card__copy", children: "Full Site Editing block themes and modular PSR-4 plugins." })
            ] }),
            /* @__PURE__ */ n("div", { className: "tsky-card", children: [
              /* @__PURE__ */ n("div", { className: "tsky-card__head", children: [
                /* @__PURE__ */ s("span", { className: "tsky-card__title", children: "Modern Publishing" }),
                /* @__PURE__ */ s("span", { className: "tsky-card__pill", children: "Books" })
              ] }),
              /* @__PURE__ */ s("p", { className: "tsky-card__copy", children: "EPUB, print-ready PDF, and reader pipelines from one source." })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { ref: x, className: "tsky-footer", children: [
            /* @__PURE__ */ n("span", { className: "tsky-cta", children: [
              /* @__PURE__ */ s("span", { children: i }),
              /* @__PURE__ */ s("span", { "aria-hidden": "true", children: "→" })
            ] }),
            /* @__PURE__ */ s("p", { className: "tsky-sub", children: "modern-techstack.pro" })
          ] })
        ] })
      ]
    }
  );
}, h = {
  id: "techstack-skyscraper",
  name: "Techstack Skyscraper",
  version: "1.0.0",
  description: "300x600 web skyscraper highlighting the Modern Techstack platform (Modern Flash, Modern WordPress, Modern Publishing).",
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
    ctaLabel: "Explore Techstack",
    href: "https://modern-techstack.pro/",
    target: "_blank"
  }
};
function B(a) {
  const p = a.container, c = j(p);
  let r = {
    ...h.defaultProps,
    ...a.props,
    onComplete: () => {
      var i;
      (i = a.onComplete) == null || i.call(a), a.dispatchEvent("flash:complete", { id: h.id });
    }
  };
  const o = (i) => {
    c.render(e.createElement(C, i));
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
        c.unmount();
      } catch (i) {
        console.warn("[TechstackSkyscraperMovie] Error during root unmount:", i);
      }
    },
    setProps(i) {
      r = {
        ...r,
        ...i
      }, o(r);
    }
  };
}
const I = {
  manifest: h,
  mount: B
};
if (typeof window < "u") {
  const a = window;
  a.FlashPlayer && typeof a.FlashPlayer.registerMovie == "function" && a.FlashPlayer.registerMovie(I);
}
export {
  I as default,
  I as definition,
  h as manifest,
  B as mount
};
