const m = globalThis.__MODERN_FLASH_RUNTIME__;
if (!m)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var M;
const e = ((M = m.React) == null ? void 0 : M.default) ?? m.React;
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
const z = e.useEffect, D = e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const a = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const k = globalThis.__MODERN_FLASH_RUNTIME__;
if (!k)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var $;
const P = (($ = k.ReactDOMClient) == null ? void 0 : $.default) ?? k.ReactDOMClient, j = P.createRoot;
P.hydrateRoot;
const S = globalThis.__MODERN_FLASH_RUNTIME__;
if (!S)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const b = S.ReactJSXRuntime;
b.Fragment;
const t = b.jsx, o = b.jsxs, T = globalThis.__MODERN_FLASH_RUNTIME__;
if (!T)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const p = T.gsap, L = {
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
}, O = ({
  autoPlay: i = !0,
  loop: u = !0,
  speed: d = 1,
  headline: s = "READ WITHOUT THE PHONE",
  tagline: l = "PocketBook Verse Lite + 12 months of books for £149. No lock-in.",
  ctaLabel: n = "Get Started",
  href: B = "/membership/",
  target: w = "_self",
  onComplete: c
}) => {
  const r = D().replace(/:/g, ""), y = a(null), F = a(null), f = a(null), h = a(null), _ = a(null), E = a(null), R = a(null), g = a(null);
  return z(() => {
    var v;
    if (!y.current) return;
    if (typeof window < "u" && ((v = window.matchMedia) == null ? void 0 : v.call(window, "(prefers-reduced-motion: reduce)").matches) || !i) {
      if (!i) return;
      c == null || c();
      return;
    }
    const A = p.context(() => {
      const N = p.timeline({
        onComplete: () => {
          c == null || c();
        }
      });
      N.fromTo(
        F.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: "power2.out" }
      ).fromTo(
        f.current,
        { y: 18, opacity: 0, rotate: -4 },
        { y: 0, opacity: 1, rotate: -1.5, duration: 0.55, ease: "power3.out" },
        "-=0.25"
      ).fromTo(
        h.current,
        { scale: 0.3, opacity: 0, rotate: -20 },
        { scale: 1, opacity: 1, rotate: 6, duration: 0.45, ease: "back.out(1.8)" },
        "-=0.3"
      ).fromTo(
        _.current,
        { y: 10, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.25"
      ).fromTo(
        E.current,
        { scale: 0.94, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.4)" },
        "-=0.2"
      ), u && (p.to(f.current, {
        y: -4,
        rotate: 1.5,
        duration: 2.4,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), p.to(h.current, {
        rotate: -4,
        scale: 1.05,
        duration: 1.4,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), p.fromTo(
        R.current,
        { yPercent: -140, opacity: 0 },
        {
          yPercent: 280,
          opacity: 0.4,
          duration: 1.2,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.4
        }
      ), g.current && p.fromTo(
        g.current,
        { opacity: 0.14 },
        {
          opacity: 0.42,
          duration: 1.8,
          repeat: -1,
          yoyo: !0,
          ease: "sine.inOut"
        }
      )), N.timeScale(d);
    }, y);
    return () => {
      A.revert();
    };
  }, [i, u, d, c]), /* @__PURE__ */ o(
    "div",
    {
      ref: y,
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
          margin: 0;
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
          top: 6px;
          right: -6px;
          width: 68px;
          height: 68px;
          border-radius: 999px;
          background: radial-gradient(circle at 30% 30%, #FDE047, #EAB308);
          color: #0F172A;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
          border: 2px solid #FEF08A;
        }
        .psky-stage--${r} .psky-burst__label {
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .psky-stage--${r} .psky-burst__price {
          font-size: 14px;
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
        .psky-stage--${r} .psky-cta:hover {
          background: #FDE047;
          transform: translateY(-1px);
        }
      ` }),
        /* @__PURE__ */ t("div", { className: "psky-grid-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ t("div", { ref: R, className: "psky-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ o("div", { className: "psky-inner", children: [
          /* @__PURE__ */ o("div", { ref: F, className: "psky-top", children: [
            /* @__PURE__ */ t("span", { className: "psky-tag", children: "PocketBook Verse Lite" }),
            /* @__PURE__ */ t("h2", { className: "psky-headline", children: s }),
            /* @__PURE__ */ t("p", { className: "psky-tagline", children: l })
          ] }),
          /* @__PURE__ */ o("div", { className: "psky-device-wrap", "aria-hidden": "true", children: [
            /* @__PURE__ */ t("div", { ref: f, className: "psky-device", children: /* @__PURE__ */ o("svg", { viewBox: "0 0 136 180", width: "100%", height: "100%", fill: "none", children: [
              /* @__PURE__ */ t("rect", { x: "6", y: "4", width: "124", height: "172", rx: "12", fill: "#0F172A", stroke: "#64748B", strokeWidth: "2.5" }),
              /* @__PURE__ */ t("rect", { x: "17", y: "16", width: "102", height: "130", rx: "3", fill: "#F4F1EA" }),
              /* @__PURE__ */ t(
                "rect",
                {
                  ref: g,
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
            /* @__PURE__ */ o("div", { ref: h, className: "psky-burst", children: [
              /* @__PURE__ */ t("span", { className: "psky-burst__label", children: "All In" }),
              /* @__PURE__ */ t("span", { className: "psky-burst__price", children: "£149" })
            ] })
          ] }),
          /* @__PURE__ */ o("ul", { ref: _, className: "psky-bullets", children: [
            /* @__PURE__ */ t("li", { children: "6″ E Ink Carta · Frontlight" }),
            /* @__PURE__ */ t("li", { children: "12 months of books included" }),
            /* @__PURE__ */ t("li", { children: "No lock-in · Cancel any time" })
          ] }),
          /* @__PURE__ */ o("div", { ref: E, className: "psky-footer", children: [
            /* @__PURE__ */ o("div", { className: "psky-price-row", children: [
              /* @__PURE__ */ t("span", { className: "psky-price-sub", children: "Reader + 12 Months" }),
              /* @__PURE__ */ t("span", { className: "psky-price-now", children: "£149" })
            ] }),
            /* @__PURE__ */ o(
              "a",
              {
                className: "psky-cta",
                href: B,
                target: w,
                rel: w === "_blank" ? "noopener noreferrer" : void 0,
                children: [
                  /* @__PURE__ */ t("span", { children: n }),
                  /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "→" })
                ]
              }
            )
          ] })
        ] })
      ]
    }
  );
}, x = {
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
    href: "/membership/",
    target: "_self"
  }
};
function C(i) {
  const u = i.container, d = j(u);
  let s = {
    ...x.defaultProps,
    ...i.props,
    onComplete: () => {
      var n;
      (n = i.onComplete) == null || n.call(i), i.dispatchEvent("flash:complete", { id: x.id });
    }
  };
  const l = (n) => {
    d.render(e.createElement(O, n));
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
const I = {
  manifest: x,
  mount: C
};
if (typeof window < "u") {
  const i = window;
  i.FlashPlayer && typeof i.FlashPlayer.registerMovie == "function" && i.FlashPlayer.registerMovie(I);
}
export {
  I as definition,
  x as manifest,
  C as mount
};
