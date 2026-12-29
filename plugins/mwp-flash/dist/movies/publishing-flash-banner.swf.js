const x = globalThis.__MODERN_FLASH_RUNTIME__;
if (!x)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var N;
const e = ((N = x.React) == null ? void 0 : N.default) ?? x.React;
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
const D = e.useEffect, S = e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const o = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const y = globalThis.__MODERN_FLASH_RUNTIME__;
if (!y)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var M;
const A = ((M = y.ReactDOMClient) == null ? void 0 : M.default) ?? y.ReactDOMClient, j = A.createRoot;
A.hydrateRoot;
const B = globalThis.__MODERN_FLASH_RUNTIME__;
if (!B)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const F = B.ReactJSXRuntime;
F.Fragment;
const r = F.jsx, n = F.jsxs, T = globalThis.__MODERN_FLASH_RUNTIME__;
if (!T)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const c = T.gsap, q = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "linear-gradient(100deg, #1E293B 0%, #0F172A 58%, #1E1B4B 100%)",
  color: "#F8FAFC",
  borderRadius: "4px",
  border: "1px solid #334155",
  boxSizing: "border-box",
  userSelect: "none",
  fontFamily: 'Georgia, "Charter", serif'
}, C = ({
  autoPlay: s = !0,
  loop: d = !0,
  speed: f = 1,
  headline: a = "Read without glare",
  tagline: l = "Compare paper-like E Ink readers for DRM-free books.",
  ctaLabel: i = "E-Ink readers",
  href: P = "http://localhost:8083/e-reader/",
  target: _ = "_self",
  onComplete: p
}) => {
  const t = S().replace(/:/g, ""), u = o(null), b = o(null), h = o(null), g = o(null), k = o(null), v = o(null), E = o(null), m = o(null);
  return D(() => {
    var R;
    if (!u.current) return;
    if (typeof window < "u" && ((R = window.matchMedia) == null ? void 0 : R.call(window, "(prefers-reduced-motion: reduce)").matches) || !s) {
      if (!s) return;
      p == null || p();
      return;
    }
    const z = c.context(() => {
      const $ = c.timeline({
        onComplete: () => {
          p == null || p();
        }
      });
      $.fromTo(
        b.current,
        { x: -28, opacity: 0, rotate: -6 },
        { x: 0, opacity: 1, rotate: -2, duration: 0.75, ease: "power3.out" }
      ).fromTo(
        h.current,
        { scale: 0.82, opacity: 0, rotate: -18, y: -6 },
        { scale: 1, opacity: 1, rotate: -6, y: 0, duration: 0.75, ease: "elastic.out(1, 0.65)" },
        "-=0.45"
      ).fromTo(
        k.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
        "-=0.55"
      ).fromTo(
        v.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.5)" },
        "-=0.4"
      ), d && (c.to(h.current, {
        rotate: 4,
        scale: 1.07,
        duration: 2,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), g.current && c.fromTo(
        g.current,
        { scale: 1, opacity: 0.8 },
        {
          scale: 1.35,
          opacity: 0,
          duration: 1.8,
          repeat: -1,
          repeatDelay: 1.2,
          ease: "power2.out"
        }
      ), c.to(b.current, {
        y: -2,
        rotate: 1,
        duration: 2.6,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), c.fromTo(
        E.current,
        { xPercent: -140, opacity: 0 },
        {
          xPercent: 280,
          opacity: 0.45,
          duration: 1.1,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.2
        }
      ), m.current && c.fromTo(
        m.current,
        { opacity: 0.15 },
        {
          opacity: 0.45,
          duration: 1.6,
          repeat: -1,
          yoyo: !0,
          ease: "sine.inOut"
        }
      )), $.timeScale(f);
    }, u);
    return () => {
      z.revert();
    };
  }, [s, d, f, p]), /* @__PURE__ */ n(
    "div",
    {
      ref: u,
      className: `pfb-stage pfb-stage--${t}`,
      role: "region",
      "aria-label": "Publishing Flash Banner: E-Reader and Membership Proposition",
      style: q,
      children: [
        /* @__PURE__ */ r("style", { children: `
        .pfb-stage--${t} .pfb-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(0.5rem, 2cqw, 1.5rem);
          padding: 0 clamp(0.625rem, 2.5cqw, 1.75rem);
          box-sizing: border-box;
        }
        .pfb-stage--${t} .pfb-left {
          display: flex;
          align-items: center;
          gap: clamp(0.375rem, 1.2cqw, 0.875rem);
          flex-shrink: 0;
        }
        .pfb-stage--${t} .pfb-device {
          position: relative;
          width: clamp(54px, 7cqw, 78px);
          height: clamp(72px, 9.5cqw, 102px);
          flex-shrink: 0;
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.45));
        }
        .pfb-stage--${t} .pfb-burst {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: clamp(64px, 7.6cqw, 82px);
          height: clamp(64px, 7.6cqw, 82px);
          border-radius: 999px;
          background: radial-gradient(circle at 35% 30%, #FDE047, #EAB308 70%, #CA8A04 100%);
          color: #0F172A;
          border: 2.5px solid #FEF08A;
          box-shadow: 0 6px 18px rgba(234, 179, 8, 0.5);
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          text-align: center;
          flex-shrink: 0;
        }
        .pfb-stage--${t} .pfb-burst__ring {
          position: absolute;
          inset: -3px;
          border-radius: 999px;
          border: 2px solid rgba(253, 224, 71, 0.85);
          pointer-events: none;
        }
        .pfb-stage--${t} .pfb-burst__only {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .pfb-stage--${t} .pfb-burst__price {
          font-size: clamp(15px, 1.9cqw, 20px);
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-top: 2px;
        }
        .pfb-stage--${t} .pfb-copy {
          min-width: 0;
          flex: 1 1 auto;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .pfb-stage--${t} .pfb-badges {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .pfb-stage--${t} .pfb-tag {
          display: inline-block;
          background: #DC2626;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          padding: 2px 7px;
          border-radius: 2px;
        }
        .pfb-stage--${t} .pfb-subtag {
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #FDE047;
        }
        .pfb-stage--${t} .pfb-headline {
          margin: clamp(0.25rem, 0.7cqw, 0.5rem) 0 0;
          font-size: clamp(0.95rem, 2.2cqw, 1.55rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: 0.01em;
          color: #FFFFFF;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pfb-stage--${t} .pfb-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.25cqw, 0.875rem);
          color: #CBD5E1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pfb-stage--${t} .pfb-right {
          display: flex;
          align-items: center;
          gap: clamp(0.5rem, 1.5cqw, 1.125rem);
          flex-shrink: 0;
        }
        .pfb-stage--${t} .pfb-price-box {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1.1;
        }
        .pfb-stage--${t} .pfb-rrp {
          font-size: 11px;
          color: #94A3B8;
          text-decoration: line-through;
        }
        .pfb-stage--${t} .pfb-now {
          font-size: clamp(1.05rem, 1.8cqw, 1.375rem);
          font-weight: 800;
          color: #FDE047;
        }
        .pfb-stage--${t} .pfb-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          padding: clamp(0.5rem, 1.1cqw, 0.7rem) clamp(0.75rem, 1.8cqw, 1.25rem);
          background: linear-gradient(180deg, #FACC15 0%, #EAB308 100%);
          color: #0F172A;
          border: 1px solid #FEF08A;
          border-radius: 4px;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.2cqw, 0.9rem);
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 3px 10px rgba(234, 179, 8, 0.35);
          transition: transform 0.15s ease, filter 0.15s ease;
        }
        .pfb-stage--${t} {
          cursor: pointer;
        }
        .pfb-stage--${t} .pfb-stage-link {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: block;
          text-decoration: none;
        }
        .pfb-stage--${t}:hover .pfb-cta {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .pfb-stage--${t} .pfb-cta:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .pfb-stage--${t} .pfb-cta:focus-visible {
          outline: 3px solid #FFFFFF;
          outline-offset: 2px;
        }
        .pfb-stage--${t} .pfb-sheen {
          position: absolute;
          inset: 0;
          width: 35%;
          background: linear-gradient(
            105deg,
            transparent 0%,
            rgba(255, 255, 255, 0.18) 50%,
            transparent 100%
          );
          pointer-events: none;
          z-index: 1;
        }
        .pfb-stage--${t} .pfb-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 88% 20%, rgba(250, 204, 21, 0.14), transparent 42%),
            radial-gradient(circle at 12% 85%, rgba(56, 88, 233, 0.22), transparent 48%);
          pointer-events: none;
          z-index: 0;
        }
        @container (max-width: 720px) {
          .pfb-stage--${t} .pfb-price-box,
          .pfb-stage--${t} .pfb-subtag {
            display: none;
          }
        }
        @container (max-width: 540px) {
          .pfb-stage--${t} .pfb-copy,
          .pfb-stage--${t} .pfb-burst,
          .pfb-stage--${t} .pfb-price-box {
            display: none;
          }
          .pfb-stage--${t} .pfb-inner {
            justify-content: space-between;
          }
        }
      ` }),
        /* @__PURE__ */ r("div", { className: "pfb-grid-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ r("div", { ref: E, className: "pfb-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ r(
          "a",
          {
            className: "pfb-stage-link",
            href: P,
            target: _,
            rel: _ === "_blank" ? "noopener noreferrer" : void 0,
            "aria-label": i
          }
        ),
        /* @__PURE__ */ n("div", { className: "pfb-inner", children: [
          /* @__PURE__ */ n("div", { className: "pfb-left", children: [
            /* @__PURE__ */ r("div", { ref: b, className: "pfb-device", "aria-hidden": "true", children: /* @__PURE__ */ n("svg", { viewBox: "0 0 80 106", width: "100%", height: "100%", fill: "none", children: [
              /* @__PURE__ */ r("rect", { x: "4", y: "3", width: "72", height: "100", rx: "8", fill: "#0F172A", stroke: "#64748B", strokeWidth: "2" }),
              /* @__PURE__ */ r("rect", { x: "11", y: "10", width: "58", height: "76", rx: "2", fill: "#F4F1EA" }),
              /* @__PURE__ */ r(
                "rect",
                {
                  ref: m,
                  x: "11",
                  y: "10",
                  width: "58",
                  height: "76",
                  rx: "2",
                  fill: "#FFFFFF",
                  opacity: "0.2"
                }
              ),
              /* @__PURE__ */ r("line", { x1: "17", y1: "20", x2: "54", y2: "20", stroke: "#334155", strokeWidth: "2.4", strokeLinecap: "round" }),
              /* @__PURE__ */ r("line", { x1: "17", y1: "28", x2: "62", y2: "28", stroke: "#64748B", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ r("line", { x1: "17", y1: "35", x2: "59", y2: "35", stroke: "#64748B", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ r("line", { x1: "17", y1: "42", x2: "62", y2: "42", stroke: "#64748B", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ r("line", { x1: "17", y1: "49", x2: "50", y2: "49", stroke: "#64748B", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ r("line", { x1: "17", y1: "59", x2: "61", y2: "59", stroke: "#64748B", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ r("line", { x1: "17", y1: "66", x2: "56", y2: "66", stroke: "#64748B", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ r(
                "text",
                {
                  x: "40",
                  y: "79",
                  textAnchor: "middle",
                  fill: "#94A3B8",
                  fontSize: "6.5",
                  fontFamily: "Georgia, serif",
                  children: "p. 142"
                }
              ),
              /* @__PURE__ */ r("rect", { x: "31", y: "91", width: "18", height: "4", rx: "2", fill: "#475569" }),
              /* @__PURE__ */ r("circle", { cx: "62", cy: "93", r: "1.8", fill: "#22C55E" })
            ] }) }),
            /* @__PURE__ */ n("div", { ref: h, className: "pfb-burst", "aria-hidden": "true", children: [
              /* @__PURE__ */ r("span", { ref: g, className: "pfb-burst__ring", "aria-hidden": "true" }),
              /* @__PURE__ */ r("span", { className: "pfb-burst__only", children: "From" }),
              /* @__PURE__ */ r("span", { className: "pfb-burst__price", children: "$100" })
            ] })
          ] }),
          /* @__PURE__ */ n("div", { ref: k, className: "pfb-copy", children: [
            /* @__PURE__ */ n("div", { className: "pfb-badges", children: [
              /* @__PURE__ */ r("span", { className: "pfb-tag", children: "E-Ink Guide" }),
              /* @__PURE__ */ r("span", { className: "pfb-subtag", children: "6 Curated Readers" })
            ] }),
            /* @__PURE__ */ r("h2", { className: "pfb-headline", children: a }),
            /* @__PURE__ */ r("p", { className: "pfb-tagline", children: l })
          ] }),
          /* @__PURE__ */ n("div", { className: "pfb-right", children: [
            /* @__PURE__ */ n("div", { className: "pfb-price-box", "aria-label": "From $100", children: [
              /* @__PURE__ */ r("span", { className: "pfb-rrp", children: "from" }),
              /* @__PURE__ */ r("span", { className: "pfb-now", children: "$100" })
            ] }),
            /* @__PURE__ */ n("span", { ref: v, className: "pfb-cta", children: [
              /* @__PURE__ */ r("span", { children: i }),
              /* @__PURE__ */ r("span", { "aria-hidden": "true", children: "→" })
            ] })
          ] })
        ] })
      ]
    }
  );
}, w = {
  id: "publishing-flash-banner",
  name: "Publishing Flash Banner",
  version: "1.0.0",
  description: "Modern Publishing e-reader and membership proposition banner that compresses cleanly across viewports.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 140,
    aspectRatio: "1200/140",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    autoPlay: !0,
    loop: !0,
    speed: 1,
    ctaLabel: "E-Ink readers",
    href: "http://localhost:8083/e-reader/",
    target: "_self"
  }
};
function L(s) {
  const d = s.container, f = j(d);
  let a = {
    ...w.defaultProps,
    ...s.props,
    onComplete: () => {
      var i;
      (i = s.onComplete) == null || i.call(s), s.dispatchEvent("flash:complete", { id: w.id });
    }
  };
  const l = (i) => {
    f.render(e.createElement(C, i));
  };
  return l(a), {
    play() {
      a = { ...a, autoPlay: !0 }, l(a);
    },
    pause() {
      a = { ...a, autoPlay: !1, loop: !1 }, l(a);
    },
    stop() {
      a = { ...a, autoPlay: !1, loop: !1 }, l(a);
    },
    destroy() {
      try {
        f.unmount();
      } catch (i) {
        console.warn("[PublishingFlashBannerMovie] Error during root unmount:", i);
      }
    },
    setProps(i) {
      a = {
        ...a,
        ...i
      }, l(a);
    }
  };
}
const I = {
  manifest: w,
  mount: L
};
if (typeof window < "u") {
  const s = window;
  s.FlashPlayer && typeof s.FlashPlayer.registerMovie == "function" && s.FlashPlayer.registerMovie(I);
}
export {
  I as definition,
  w as manifest,
  L as mount
};
