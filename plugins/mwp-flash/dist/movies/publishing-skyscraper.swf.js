const k = globalThis.__MODERN_FLASH_RUNTIME__;
if (!k)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var M;
const e = ((M = k.React) == null ? void 0 : M.default) ?? k.React;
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
const A = e.useEffect, j = e.useId;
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
const x = globalThis.__MODERN_FLASH_RUNTIME__;
if (!x)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var P;
const D = ((P = x.ReactDOMClient) == null ? void 0 : P.default) ?? x.ReactDOMClient, I = D.createRoot;
D.hydrateRoot;
const S = globalThis.__MODERN_FLASH_RUNTIME__;
if (!S)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const w = S.ReactJSXRuntime;
w.Fragment;
const t = w.jsx, a = w.jsxs, z = globalThis.__MODERN_FLASH_RUNTIME__;
if (!z)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const p = z.gsap, L = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "linear-gradient(165deg, #1E293B 0%, #0F172A 55%, #1E1B4B 100%)",
  color: "#F8FAFC",
  borderRadius: "4px",
  border: "1px solid #334155",
  boxSizing: "border-box",
  userSelect: "none",
  fontFamily: 'Georgia, "Charter", serif'
}, C = ({
  autoPlay: i = !0,
  loop: y = !0,
  speed: d = 1,
  headline: s = "Read without glare",
  tagline: l = "Paper-like E Ink devices for your library.",
  ctaLabel: n = "E-Ink readers",
  href: B = "http://localhost:8083/e-reader/",
  target: F = "_self",
  onComplete: c
}) => {
  const r = j().replace(/:/g, ""), u = o(null), _ = o(null), f = o(null), g = o(null), h = o(null), E = o(null), R = o(null), v = o(null), m = o(null);
  return A(() => {
    var N;
    if (!u.current) return;
    if (typeof window < "u" && ((N = window.matchMedia) == null ? void 0 : N.call(window, "(prefers-reduced-motion: reduce)").matches) || !i) {
      if (!i) return;
      c == null || c();
      return;
    }
    const T = p.context(() => {
      const $ = p.timeline({
        onComplete: () => {
          c == null || c();
        }
      });
      $.fromTo(
        _.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" }
      ).fromTo(
        f.current,
        { y: 22, opacity: 0, rotate: -5 },
        { y: 0, opacity: 1, rotate: -1.5, duration: 0.75, ease: "power3.out" },
        "-=0.35"
      ).fromTo(
        g.current,
        { scale: 0.82, opacity: 0, rotate: -18, y: -6 },
        { scale: 1, opacity: 1, rotate: 6, y: 0, duration: 0.75, ease: "elastic.out(1, 0.65)" },
        "-=0.4"
      ).fromTo(
        E.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" },
        "-=0.45"
      ).fromTo(
        R.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.4)" },
        "-=0.35"
      ), y && (p.to(f.current, {
        y: -4,
        rotate: 1.5,
        duration: 2.8,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), p.to(g.current, {
        rotate: -4,
        scale: 1.07,
        duration: 2,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), h.current && p.fromTo(
        h.current,
        { scale: 1, opacity: 0.8 },
        {
          scale: 1.35,
          opacity: 0,
          duration: 1.8,
          repeat: -1,
          repeatDelay: 1.2,
          ease: "power2.out"
        }
      ), p.fromTo(
        v.current,
        { yPercent: -140, opacity: 0 },
        {
          yPercent: 280,
          opacity: 0.4,
          duration: 1.2,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.4
        }
      ), m.current && p.fromTo(
        m.current,
        { opacity: 0.14 },
        {
          opacity: 0.42,
          duration: 1.8,
          repeat: -1,
          yoyo: !0,
          ease: "sine.inOut"
        }
      )), $.timeScale(d);
    }, u);
    return () => {
      T.revert();
    };
  }, [i, y, d, c]), /* @__PURE__ */ a(
    "div",
    {
      ref: u,
      className: `psky-stage psky-stage--${r}`,
      role: "region",
      "aria-label": "Publishing Skyscraper: PocketBook E-Reader and Membership",
      style: L,
      children: [
        /* @__PURE__ */ t("style", { children: `
        .psky-stage--${r} .psky-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          padding: 1.25rem 1.125rem;
          box-sizing: border-box;
          gap: 0.75rem;
        }
        .psky-stage--${r} .psky-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 82% 14%, rgba(250, 204, 21, 0.16), transparent 46%),
            radial-gradient(circle at 18% 82%, rgba(56, 88, 233, 0.24), transparent 52%);
          pointer-events: none;
          z-index: 0;
        }
        .psky-stage--${r} .psky-sheen {
          position: absolute;
          left: -25%;
          right: -25%;
          height: 70px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.22), transparent);
          transform: rotate(-8deg);
          pointer-events: none;
          z-index: 1;
        }
        .psky-stage--${r} .psky-top {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.45rem;
        }
        .psky-stage--${r} .psky-tag {
          display: inline-block;
          background: #DC2626;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 2px;
        }
        .psky-stage--${r} .psky-headline {
          margin: 0.5rem 0 0;
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: 0.01em;
          color: #FFFFFF;
        }
        .psky-stage--${r} .psky-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.8125rem;
          line-height: 1.4;
          color: #CBD5E1;
        }
        .psky-stage--${r} .psky-device-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 152px;
          height: 190px;
          flex-shrink: 0;
        }
        .psky-stage--${r} .psky-device {
          width: 136px;
          height: 180px;
          filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.5));
        }
        .psky-stage--${r} .psky-burst {
          position: absolute;
          top: 2px;
          right: -12px;
          width: 84px;
          height: 84px;
          border-radius: 999px;
          background: radial-gradient(circle at 30% 30%, #FDE047, #EAB308);
          color: #0F172A;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          box-shadow: 0 8px 22px rgba(234, 179, 8, 0.45), 0 4px 12px rgba(0, 0, 0, 0.4);
          border: 2.5px solid #FEF08A;
        }
        .psky-stage--${r} .psky-burst__ring {
          position: absolute;
          inset: -3px;
          border-radius: 999px;
          border: 2px solid rgba(253, 224, 71, 0.85);
          pointer-events: none;
        }
        .psky-stage--${r} .psky-burst__label {
          font-size: 10px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .psky-stage--${r} .psky-burst__price {
          font-size: 18px;
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-top: 2px;
        }
        .psky-stage--${r} .psky-bullets {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.8125rem;
          color: #E2E8F0;
          width: 100%;
          text-align: left;
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 4px;
          padding: 0.65rem 0.8rem;
          box-sizing: border-box;
        }
        .psky-stage--${r} .psky-bullets li {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }
        .psky-stage--${r} .psky-bullets li::before {
          content: '✓';
          color: #FDE047;
          font-weight: 800;
          flex-shrink: 0;
        }
        .psky-stage--${r} .psky-footer {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.55rem;
        }
        .psky-stage--${r} .psky-price-row {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .psky-stage--${r} .psky-price-sub {
          font-size: 0.75rem;
          color: #94A3B8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .psky-stage--${r} .psky-price-now {
          font-size: 1.25rem;
          font-weight: 800;
          color: #FDE047;
        }
        .psky-stage--${r} .psky-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          width: 100%;
          padding: 0.65rem 1rem;
          border-radius: 4px;
          background: #FACC15;
          color: #0F172A;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9375rem;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 4px 12px rgba(250, 204, 21, 0.28);
          box-sizing: border-box;
          transition: background-color 150ms ease, transform 150ms ease;
        }
        .psky-stage--${r} {
          cursor: pointer;
        }
        .psky-stage--${r} .psky-stage-link {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: block;
          text-decoration: none;
        }
        .psky-stage--${r}:hover .psky-cta {
          background: #FDE047;
          transform: translateY(-1px);
        }
        .psky-stage--${r} .psky-cta:hover {
          background: #FDE047;
          transform: translateY(-1px);
        }
      ` }),
        /* @__PURE__ */ t("div", { className: "psky-grid-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ t("div", { ref: v, className: "psky-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ t(
          "a",
          {
            className: "psky-stage-link",
            href: B,
            target: F,
            rel: F === "_blank" ? "noopener noreferrer" : void 0,
            "aria-label": n
          }
        ),
        /* @__PURE__ */ a("div", { className: "psky-inner", children: [
          /* @__PURE__ */ a("div", { ref: _, className: "psky-top", children: [
            /* @__PURE__ */ t("span", { className: "psky-tag", children: "E-Ink Readers" }),
            /* @__PURE__ */ t("h2", { className: "psky-headline", children: s }),
            /* @__PURE__ */ t("p", { className: "psky-tagline", children: l })
          ] }),
          /* @__PURE__ */ a("div", { className: "psky-device-wrap", "aria-hidden": "true", children: [
            /* @__PURE__ */ t("div", { ref: f, className: "psky-device", children: /* @__PURE__ */ a("svg", { viewBox: "0 0 136 180", width: "100%", height: "100%", fill: "none", children: [
              /* @__PURE__ */ t("rect", { x: "6", y: "4", width: "124", height: "172", rx: "12", fill: "#0F172A", stroke: "#64748B", strokeWidth: "2.5" }),
              /* @__PURE__ */ t("rect", { x: "17", y: "16", width: "102", height: "130", rx: "3", fill: "#F4F1EA" }),
              /* @__PURE__ */ t(
                "rect",
                {
                  ref: m,
                  x: "17",
                  y: "16",
                  width: "102",
                  height: "130",
                  rx: "3",
                  fill: "#FFFFFF",
                  opacity: "0.2"
                }
              ),
              /* @__PURE__ */ t(
                "text",
                {
                  x: "68",
                  y: "34",
                  textAnchor: "middle",
                  fill: "#1E293B",
                  fontSize: "8.5",
                  fontWeight: "700",
                  fontFamily: "Georgia, serif",
                  children: "MODERN PUBLISHING"
                }
              ),
              /* @__PURE__ */ t("line", { x1: "28", y1: "42", x2: "108", y2: "42", stroke: "#CBD5E1", strokeWidth: "1" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "53", x2: "104", y2: "53", stroke: "#334155", strokeWidth: "2.6", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "64", x2: "108", y2: "64", stroke: "#64748B", strokeWidth: "2", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "74", x2: "101", y2: "74", stroke: "#64748B", strokeWidth: "2", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "84", x2: "108", y2: "84", stroke: "#64748B", strokeWidth: "2", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "94", x2: "92", y2: "94", stroke: "#64748B", strokeWidth: "2", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "108", x2: "106", y2: "108", stroke: "#64748B", strokeWidth: "2", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "28", y1: "118", x2: "98", y2: "118", stroke: "#64748B", strokeWidth: "2", strokeLinecap: "round" }),
              /* @__PURE__ */ t(
                "text",
                {
                  x: "68",
                  y: "137",
                  textAnchor: "middle",
                  fill: "#94A3B8",
                  fontSize: "8",
                  fontFamily: "Georgia, serif",
                  children: "Ch. I · DRM-Free EPUB"
                }
              ),
              /* @__PURE__ */ t("rect", { x: "54", y: "156", width: "28", height: "5", rx: "2.5", fill: "#475569" }),
              /* @__PURE__ */ t("circle", { cx: "105", cy: "158.5", r: "2.5", fill: "#22C55E" })
            ] }) }),
            /* @__PURE__ */ a("div", { ref: g, className: "psky-burst", children: [
              /* @__PURE__ */ t("span", { ref: h, className: "psky-burst__ring", "aria-hidden": "true" }),
              /* @__PURE__ */ t("span", { className: "psky-burst__label", children: "From" }),
              /* @__PURE__ */ t("span", { className: "psky-burst__price", children: "$100" })
            ] })
          ] }),
          /* @__PURE__ */ a("ul", { ref: E, className: "psky-bullets", children: [
            /* @__PURE__ */ t("li", { children: "6″ E Ink Carta · Frontlight" }),
            /* @__PURE__ */ t("li", { children: "DRM-free EPUB & PDF" }),
            /* @__PURE__ */ t("li", { children: "Weeks of battery life" })
          ] }),
          /* @__PURE__ */ a("div", { ref: R, className: "psky-footer", children: [
            /* @__PURE__ */ a("div", { className: "psky-price-row", children: [
              /* @__PURE__ */ t("span", { className: "psky-price-sub", children: "from" }),
              /* @__PURE__ */ t("span", { className: "psky-price-now", children: "$100" })
            ] }),
            /* @__PURE__ */ a("span", { className: "psky-cta", children: [
              /* @__PURE__ */ t("span", { children: n }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "→" })
            ] })
          ] })
        ] })
      ]
    }
  );
}, b = {
  id: "publishing-skyscraper",
  name: "Publishing Skyscraper",
  version: "1.0.0",
  description: "Old-school 300x600 web skyscraper advertising banner for the Modern Publishing e-reader and membership proposition.",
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
    ctaLabel: "E-Ink readers",
    href: "http://localhost:8083/e-reader/",
    target: "_self"
  }
};
function O(i) {
  const y = i.container, d = I(y);
  let s = {
    ...b.defaultProps,
    ...i.props,
    onComplete: () => {
      var n;
      (n = i.onComplete) == null || n.call(i), i.dispatchEvent("flash:complete", { id: b.id });
    }
  };
  const l = (n) => {
    d.render(e.createElement(C, n));
  };
  return l(s), {
    play: () => {
      s = { ...s, autoPlay: !0 }, l(s);
    },
    pause: () => {
      s = { ...s, autoPlay: !1 }, l(s);
    },
    stop: () => {
      s = { ...s, autoPlay: !1 }, l(s);
    },
    destroy: () => {
      try {
        d.unmount();
      } catch (n) {
        console.warn("[PublishingSkyscraperMovie] Error during root unmount:", n);
      }
    },
    setProps(n) {
      s = {
        ...s,
        ...n
      }, l(s);
    }
  };
}
const W = {
  manifest: b,
  mount: O
};
if (typeof window < "u") {
  const i = window;
  i.FlashPlayer && typeof i.FlashPlayer.registerMovie == "function" && i.FlashPlayer.registerMovie(W);
}
export {
  W as definition,
  b as manifest,
  O as mount
};
