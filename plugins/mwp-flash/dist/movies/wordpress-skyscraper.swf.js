const R = globalThis.__MODERN_FLASH_RUNTIME__;
if (!R)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var T;
const e = ((T = R.React) == null ? void 0 : T.default) ?? R.React;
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
const O = e.useEffect, I = e.useId;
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
const v = globalThis.__MODERN_FLASH_RUNTIME__;
if (!v)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var j;
const P = ((j = v.ReactDOMClient) == null ? void 0 : j.default) ?? v.ReactDOMClient, G = P.createRoot;
P.hydrateRoot;
const D = globalThis.__MODERN_FLASH_RUNTIME__;
if (!D)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const M = D.ReactJSXRuntime;
M.Fragment;
const n = M.jsx, f = M.jsxs, A = globalThis.__MODERN_FLASH_RUNTIME__;
if (!A)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const p = A.gsap, H = {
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
}, U = ({
  autoPlay: s = !0,
  loop: y = !0,
  speed: c = 1,
  headline: r = "Modernise your site",
  tagline: o = "",
  ctaLabel: a = "Get started",
  href: z = "/get-started/",
  target: $ = "_self",
  onComplete: i
}) => {
  const t = I().replace(/:/g, ""), w = l(null), m = l(null), h = l(null), k = l(null), b = l(null), L = l(null), S = l(null), C = r.split(" ");
  return O(() => {
    var g;
    if (!w.current) return;
    if (typeof window < "u" && ((g = window.matchMedia) == null ? void 0 : g.call(window, "(prefers-reduced-motion: reduce)").matches) || !s) {
      if (!s) return;
      i == null || i();
      return;
    }
    const F = p.context(() => {
      const d = k.current ? Array.from(k.current.querySelectorAll(".wpsky-char")) : [], u = p.timeline({
        onComplete: () => {
          i == null || i();
        }
      });
      if (u.fromTo(
        m.current,
        { y: 18, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
      ), d.length > 0 && u.fromTo(
        d,
        { y: 14, opacity: 0, scale: 0.88 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.48,
          ease: "back.out(1.5)",
          stagger: 0.032
        },
        "-=0.3"
      ), b.current && u.fromTo(
        b.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.25"
      ), u.fromTo(
        L.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.4)" },
        "-=0.25"
      ), y) {
        if (p.to(m.current, {
          y: -5,
          duration: 2.8,
          repeat: -1,
          yoyo: !0,
          ease: "sine.inOut"
        }), d.length > 0) {
          const N = p.timeline({
            repeat: -1,
            repeatDelay: 3.2,
            delay: 1.4
          });
          N.to(d, {
            y: -6,
            duration: 0.26,
            ease: "sine.out",
            stagger: 0.045
          }).to(
            d,
            {
              y: 0,
              duration: 0.32,
              ease: "sine.inOut",
              stagger: 0.045
            },
            0.26
          ), N.timeScale(c);
        }
        h.current && p.fromTo(
          h.current,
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
          S.current,
          { yPercent: -140, opacity: 0 },
          {
            yPercent: 280,
            opacity: 0.5,
            duration: 1.3,
            ease: "power2.inOut",
            repeat: -1,
            repeatDelay: 3.6
          }
        );
      }
      u.timeScale(c);
    }, w);
    return () => {
      F.revert();
    };
  }, [s, y, c, i]), /* @__PURE__ */ f(
    "a",
    {
      ref: w,
      className: `wpsky-stage wpsky-stage--${t}`,
      href: z,
      target: $,
      rel: $ === "_blank" ? "noopener noreferrer" : void 0,
      "aria-label": `${r} — ${a}`,
      style: H,
      children: [
        /* @__PURE__ */ n("style", { children: `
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
          width: 124px;
          height: 124px;
          border-radius: 9999px;
          border: 1.5px solid rgba(15, 23, 42, 0.14);
          pointer-events: none;
        }
        .wpsky-stage--${t} .wpsky-icon {
          width: 108px;
          height: 72px;
          filter: drop-shadow(0 8px 16px rgba(15, 23, 42, 0.12));
        }
        .wpsky-stage--${t} .wpsky-copy {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }
        .wpsky-stage--${t} .wpsky-headline {
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          column-gap: 0.3em;
          row-gap: 0.1em;
          font-size: clamp(1.3rem, 8.2cqi, 1.55rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.01em;
          color: #0F172A;
        }
        .wpsky-stage--${t} .wpsky-word {
          display: inline-flex;
          white-space: nowrap;
        }
        .wpsky-stage--${t} .wpsky-char {
          display: inline-block;
          will-change: transform, opacity;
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
        /* @__PURE__ */ n("div", { className: "wpsky-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ n("div", { ref: S, className: "wpsky-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ f("div", { className: "wpsky-inner", children: [
          /* @__PURE__ */ f("div", { ref: m, className: "wpsky-emblem-wrap", children: [
            /* @__PURE__ */ n("span", { ref: h, className: "wpsky-glow-ring", "aria-hidden": "true" }),
            /* @__PURE__ */ n(
              "svg",
              {
                className: "wpsky-icon",
                viewBox: "66 113 384 257",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                "aria-hidden": "true",
                children: /* @__PURE__ */ n(
                  "path",
                  {
                    d: "M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",
                    fill: "#0F172A"
                  }
                )
              }
            )
          ] }),
          /* @__PURE__ */ f("div", { className: "wpsky-copy", children: [
            /* @__PURE__ */ n("h2", { ref: k, className: "wpsky-headline", "aria-label": r, children: C.map((x, _) => /* @__PURE__ */ n("span", { className: "wpsky-word", "aria-hidden": "true", children: Array.from(x).map((F, g) => /* @__PURE__ */ n("span", { className: "wpsky-char", children: F }, `${_}-${g}`)) }, `${x}-${_}`)) }),
            o ? /* @__PURE__ */ n("p", { ref: b, className: "wpsky-tagline", children: o }) : null
          ] }),
          /* @__PURE__ */ f("span", { ref: L, className: "wpsky-cta", children: [
            a,
            " ",
            /* @__PURE__ */ n("span", { "aria-hidden": "true", children: "→" })
          ] })
        ] })
      ]
    }
  );
}, E = {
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
function W(s) {
  const y = s.container, c = G(y);
  let r = {
    ...E.defaultProps,
    ...s.props,
    onComplete: () => {
      var a;
      (a = s.onComplete) == null || a.call(s), s.dispatchEvent("flash:complete", { id: E.id });
    }
  };
  const o = (a) => {
    c.render(e.createElement(U, a));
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
      } catch (a) {
        console.warn("[WordpressSkyscraperMovie] Error during root unmount:", a);
      }
    },
    setProps(a) {
      r = {
        ...r,
        ...a
      }, o(r);
    }
  };
}
const B = {
  manifest: E,
  mount: W
};
if (typeof window < "u") {
  const s = window;
  s.FlashPlayer && typeof s.FlashPlayer.registerMovie == "function" && s.FlashPlayer.registerMovie(B);
}
export {
  B as definition,
  E as manifest,
  W as mount
};
