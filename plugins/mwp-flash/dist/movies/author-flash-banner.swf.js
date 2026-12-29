const x = globalThis.__MODERN_FLASH_RUNTIME__;
if (!x)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var M;
const e = ((M = x.React) == null ? void 0 : M.default) ?? x.React;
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
const D = e.useEffect, P = e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const i = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const w = globalThis.__MODERN_FLASH_RUNTIME__;
if (!w)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var T;
const j = ((T = w.ReactDOMClient) == null ? void 0 : T.default) ?? w.ReactDOMClient, B = j.createRoot;
j.hydrateRoot;
const q = globalThis.__MODERN_FLASH_RUNTIME__;
if (!q)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const _ = q.ReactJSXRuntime;
_.Fragment;
const t = _.jsx, o = _.jsxs, z = globalThis.__MODERN_FLASH_RUNTIME__;
if (!z)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const f = z.gsap, C = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "linear-gradient(100deg, #3858E9 0%, #213FD4 58%, #172A88 100%)",
  color: "#FFFFFF",
  borderRadius: "4px",
  border: "1px solid #4F6EF7",
  boxSizing: "border-box",
  userSelect: "none",
  fontFamily: 'Georgia, "Charter", serif'
}, O = ({
  autoPlay: n = !0,
  loop: p = !0,
  speed: d = 1,
  headline: r = "Publish your work properly.",
  tagline: l = "A real platform for authors, reaching paying readers who ditched doom-scrolling.",
  ctaLabel: s = "Become an Author",
  href: u = "/become-an-author/?source=hero-banner",
  target: v = "_self",
  onComplete: c
}) => {
  const a = P().replace(/:/g, ""), b = i(null), h = i(null), g = i(null), m = i(null), k = i(null), E = i(null), R = i(null), y = i(null);
  return D(() => {
    var N;
    if (!b.current) return;
    if (typeof window < "u" && ((N = window.matchMedia) == null ? void 0 : N.call(window, "(prefers-reduced-motion: reduce)").matches) || !n) {
      if (!n) return;
      c == null || c();
      return;
    }
    const S = f.context(() => {
      const A = f.timeline({
        onComplete: () => {
          c == null || c();
        }
      });
      A.fromTo(
        h.current,
        { x: -28, opacity: 0, rotate: -6 },
        { x: 0, opacity: 1, rotate: -2, duration: 0.75, ease: "power3.out" }
      ).fromTo(
        g.current,
        { scale: 0.15, opacity: 0, rotate: -35, y: -10 },
        { scale: 1, opacity: 1, rotate: -6, y: 0, duration: 0.95, ease: "elastic.out(1, 0.55)" },
        "-=0.45"
      ).fromTo(
        k.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.65, ease: "power2.out" },
        "-=0.55"
      ).fromTo(
        E.current,
        { scale: 0.9, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: "back.out(1.5)" },
        "-=0.4"
      ), p && (f.to(g.current, {
        rotate: 4,
        scale: 1.07,
        duration: 2,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), m.current && f.fromTo(
        m.current,
        { scale: 0.95, opacity: 0.85 },
        {
          scale: 1.55,
          opacity: 0,
          duration: 1.8,
          repeat: -1,
          repeatDelay: 1.2,
          ease: "power2.out"
        }
      ), f.to(h.current, {
        y: -2,
        rotate: 1,
        duration: 2.6,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      }), f.fromTo(
        R.current,
        { xPercent: -140, opacity: 0 },
        {
          xPercent: 280,
          opacity: 0.4,
          duration: 1.1,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.2
        }
      ), y.current && f.fromTo(
        y.current,
        { opacity: 0.14 },
        {
          opacity: 0.4,
          duration: 1.6,
          repeat: -1,
          yoyo: !0,
          ease: "sine.inOut"
        }
      )), A.timeScale(d);
    }, b);
    return () => {
      S.revert();
    };
  }, [n, p, d, c]), /* @__PURE__ */ o(
    "div",
    {
      ref: b,
      className: `afb-stage afb-stage--${a}`,
      role: "region",
      "aria-label": "Author Flash Banner: Become an Author",
      style: C,
      children: [
        /* @__PURE__ */ t("style", { children: `
        .afb-stage--${a} .afb-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 clamp(0.875rem, 2.5cqw, 2rem);
          box-sizing: border-box;
          gap: clamp(0.65rem, 2cqw, 1.5rem);
        }
        .afb-stage--${a} .afb-left {
          display: flex;
          align-items: center;
          gap: clamp(0.6rem, 1.6cqw, 1.25rem);
          flex-shrink: 0;
        }
        .afb-stage--${a} .afb-book {
          width: clamp(58px, 6.2cqw, 78px);
          height: clamp(76px, 8.2cqw, 102px);
          flex-shrink: 0;
          filter: drop-shadow(0 6px 14px rgba(0, 0, 0, 0.45));
        }
        .afb-stage--${a} .afb-burst {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: clamp(64px, 7cqw, 86px);
          height: clamp(64px, 7cqw, 86px);
          border-radius: 999px;
          background: radial-gradient(circle at 30% 30%, #FEF08A, #FACC15);
          color: #0F172A;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          box-shadow: 0 6px 18px rgba(250, 204, 21, 0.38), 0 2px 8px rgba(0, 0, 0, 0.3);
          border: 2px solid #FEF9C3;
          flex-shrink: 0;
        }
        .afb-stage--${a} .afb-burst__ring {
          position: absolute;
          inset: -3px;
          border-radius: 999px;
          border: 2px solid rgba(254, 240, 138, 0.85);
          pointer-events: none;
        }
        .afb-stage--${a} .afb-burst__only {
          font-size: clamp(8px, 0.9cqw, 10px);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .afb-stage--${a} .afb-burst__price {
          font-size: clamp(16px, 2cqw, 22px);
          font-weight: 900;
          letter-spacing: -0.02em;
        }
        .afb-stage--${a} .afb-copy {
          flex: 1 1 auto;
          min-width: 0;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 0.25rem;
        }
        .afb-stage--${a} .afb-badges {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .afb-stage--${a} .afb-tag {
          display: inline-block;
          background: #FFFFFF;
          color: #213FD4;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(9px, 0.95cqw, 11px);
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 2px 7px;
          border-radius: 2px;
        }
        .afb-stage--${a} .afb-subtag {
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(10px, 1cqw, 12px);
          color: #FEF08A;
          font-weight: 600;
          letter-spacing: 0.02em;
        }
        .afb-stage--${a} .afb-headline {
          margin: 0;
          font-size: clamp(1rem, 2.3cqw, 1.625rem);
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: 0.01em;
          color: #FFFFFF;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .afb-stage--${a} .afb-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.15cqw, 0.9rem);
          color: #DBEAFE;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .afb-stage--${a} .afb-right {
          display: flex;
          align-items: center;
          gap: clamp(0.5rem, 1.5cqw, 1.125rem);
          flex-shrink: 0;
        }
        .afb-stage--${a} .afb-price-box {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1.15;
        }
        .afb-stage--${a} .afb-rrp {
          font-size: 11px;
          color: #BFDBFE;
        }
        .afb-stage--${a} .afb-now {
          font-size: clamp(0.95rem, 1.5cqw, 1.2rem);
          font-weight: 800;
          color: #FFFFFF;
          white-space: nowrap;
        }
        .afb-stage--${a} .afb-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          padding: clamp(0.5rem, 1.1cqw, 0.7rem) clamp(0.75rem, 1.8cqw, 1.25rem);
          background: #FFFFFF;
          color: #213FD4;
          border: 1px solid #E0E7FF;
          border-radius: 4px;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.2cqw, 0.9rem);
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 3px 10px rgba(15, 23, 42, 0.25);
          transition: transform 0.15s ease, background-color 0.15s ease;
        }
        .afb-stage--${a} {
          cursor: pointer;
        }
        .afb-stage--${a} .afb-stage-link {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: block;
          text-decoration: none;
        }
        .afb-stage--${a}:hover .afb-cta {
          transform: translateY(-1px);
          background: #F8FAFC;
        }
        .afb-stage--${a} .afb-cta:hover {
          transform: translateY(-1px);
          background: #F8FAFC;
        }
        .afb-stage--${a} .afb-cta:focus-visible {
          outline: 3px solid #FFFFFF;
          outline-offset: 2px;
        }
        .afb-stage--${a} .afb-sheen {
          position: absolute;
          inset: 0;
          width: 35%;
          background: linear-gradient(
            105deg,
            transparent 0%,
            rgba(255, 255, 255, 0.16) 50%,
            transparent 100%
          );
          pointer-events: none;
          z-index: 1;
        }
        .afb-stage--${a} .afb-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 88% 20%, rgba(255, 255, 255, 0.16), transparent 42%),
            radial-gradient(circle at 12% 85%, rgba(250, 204, 21, 0.16), transparent 48%);
          pointer-events: none;
          z-index: 0;
        }
        @container (max-width: 720px) {
          .afb-stage--${a} .afb-price-box,
          .afb-stage--${a} .afb-subtag {
            display: none;
          }
        }
        @container (max-width: 540px) {
          .afb-stage--${a} .afb-copy,
          .afb-stage--${a} .afb-burst,
          .afb-stage--${a} .afb-price-box {
            display: none;
          }
          .afb-stage--${a} .afb-inner {
            justify-content: space-between;
          }
        }
      ` }),
        /* @__PURE__ */ t("div", { className: "afb-grid-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ t("div", { ref: R, className: "afb-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ t(
          "a",
          {
            className: "afb-stage-link",
            href: u,
            target: v,
            rel: v === "_blank" ? "noopener noreferrer" : void 0,
            "aria-label": s,
            onClick: () => {
              try {
                const $ = JSON.stringify({
                  event: "become_author_click",
                  source: "hero-banner",
                  href: u
                });
                typeof navigator < "u" && typeof navigator.sendBeacon == "function" && navigator.sendBeacon(
                  "/wp-json/mwp-reads/v1/author-intent",
                  new Blob([$], { type: "application/json" })
                ), typeof window < "u" && window.dispatchEvent(
                  new CustomEvent("mwp:author-intent", {
                    detail: { event: "become_author_click", source: "hero-banner", href: u }
                  })
                );
              } catch {
              }
            }
          }
        ),
        /* @__PURE__ */ o("div", { className: "afb-inner", children: [
          /* @__PURE__ */ o("div", { className: "afb-left", children: [
            /* @__PURE__ */ t("div", { ref: h, className: "afb-book", "aria-hidden": "true", children: /* @__PURE__ */ o("svg", { viewBox: "0 0 80 106", width: "100%", height: "100%", fill: "none", children: [
              /* @__PURE__ */ t("rect", { x: "8", y: "6", width: "66", height: "94", rx: "5", fill: "#1E3A8A", stroke: "#93C5FD", strokeWidth: "2" }),
              /* @__PURE__ */ t("rect", { x: "8", y: "6", width: "11", height: "94", rx: "3", fill: "#172554" }),
              /* @__PURE__ */ t("rect", { x: "23", y: "14", width: "44", height: "78", rx: "2", fill: "#FFFFFF" }),
              /* @__PURE__ */ t(
                "rect",
                {
                  ref: y,
                  x: "23",
                  y: "14",
                  width: "44",
                  height: "78",
                  rx: "2",
                  fill: "#FFFFFF",
                  opacity: "0.2"
                }
              ),
              /* @__PURE__ */ t("line", { x1: "29", y1: "26", x2: "60", y2: "26", stroke: "#1E3A8A", strokeWidth: "2.6", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "29", y1: "35", x2: "61", y2: "35", stroke: "#3858E9", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "29", y1: "42", x2: "57", y2: "42", stroke: "#3858E9", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "29", y1: "49", x2: "61", y2: "49", stroke: "#3858E9", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ t("line", { x1: "29", y1: "56", x2: "52", y2: "56", stroke: "#3858E9", strokeWidth: "1.8", strokeLinecap: "round" }),
              /* @__PURE__ */ t("rect", { x: "29", y: "68", width: "28", height: "14", rx: "2", fill: "#3858E9" }),
              /* @__PURE__ */ t(
                "text",
                {
                  x: "43",
                  y: "77.5",
                  textAnchor: "middle",
                  fill: "#FFFFFF",
                  fontSize: "6",
                  fontWeight: "700",
                  fontFamily: "system-ui, sans-serif",
                  children: "AUTHOR"
                }
              )
            ] }) }),
            /* @__PURE__ */ o("div", { ref: g, className: "afb-burst", "aria-hidden": "true", children: [
              /* @__PURE__ */ t("span", { ref: m, className: "afb-burst__ring", "aria-hidden": "true" }),
              /* @__PURE__ */ t("span", { className: "afb-burst__only", children: "Keep" }),
              /* @__PURE__ */ t("span", { className: "afb-burst__price", children: "70%" })
            ] })
          ] }),
          /* @__PURE__ */ o("div", { ref: k, className: "afb-copy", children: [
            /* @__PURE__ */ o("div", { className: "afb-badges", children: [
              /* @__PURE__ */ t("span", { className: "afb-tag", children: "For Authors" }),
              /* @__PURE__ */ t("span", { className: "afb-subtag", children: "Publishing Platform" })
            ] }),
            /* @__PURE__ */ t("h2", { className: "afb-headline", children: r }),
            /* @__PURE__ */ t("p", { className: "afb-tagline", children: l })
          ] }),
          /* @__PURE__ */ o("div", { className: "afb-right", children: [
            /* @__PURE__ */ o("div", { className: "afb-price-box", "aria-label": "Readers pay less than Netflix", children: [
              /* @__PURE__ */ t("span", { className: "afb-rrp", children: "Readers pay" }),
              /* @__PURE__ */ t("span", { className: "afb-now", children: "< Netflix" })
            ] }),
            /* @__PURE__ */ o("span", { ref: E, className: "afb-cta", children: [
              /* @__PURE__ */ t("span", { children: s }),
              /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "→" })
            ] })
          ] })
        ] })
      ]
    }
  );
}, F = {
  id: "author-flash-banner",
  name: "Author Flash Banner",
  version: "1.0.0",
  description: "1200x140 responsive hero banner for Modern Publishing author pages with Become an Author CTA.",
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
    ctaLabel: "Become an Author",
    href: "/become-an-author/?source=hero-banner",
    target: "_self"
  }
};
function L(n) {
  const p = n.container, d = B(p);
  let r = {
    ...F.defaultProps,
    ...n.props,
    onComplete: () => {
      var s;
      (s = n.onComplete) == null || s.call(n), n.dispatchEvent("flash:complete", { id: F.id });
    }
  };
  const l = (s) => {
    d.render(e.createElement(O, s));
  };
  return l(r), {
    play() {
      r = { ...r, autoPlay: !0 }, l(r);
    },
    pause() {
      r = { ...r, autoPlay: !1, loop: !1 }, l(r);
    },
    stop() {
      r = { ...r, autoPlay: !1, loop: !1 }, l(r);
    },
    destroy() {
      try {
        d.unmount();
      } catch (s) {
        console.warn("[AuthorFlashBannerMovie] Error during root unmount:", s);
      }
    },
    setProps(s) {
      r = {
        ...r,
        ...s
      }, l(r);
    }
  };
}
const I = {
  manifest: F,
  mount: L
};
if (typeof window < "u") {
  const n = window;
  n.FlashPlayer && typeof n.FlashPlayer.registerMovie == "function" && n.FlashPlayer.registerMovie(I);
}
export {
  I as definition,
  F as manifest,
  L as mount
};
