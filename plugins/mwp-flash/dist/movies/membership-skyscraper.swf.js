const f = globalThis.__MODERN_FLASH_RUNTIME__;
if (!f)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var $;
const e = (($ = f.React) == null ? void 0 : $.default) ?? f.React;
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
const j = e.useEffect, P = e.useId;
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
const g = globalThis.__MODERN_FLASH_RUNTIME__;
if (!g)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var N;
const M = ((N = g.ReactDOMClient) == null ? void 0 : N.default) ?? g.ReactDOMClient, T = M.createRoot;
M.hydrateRoot;
const S = globalThis.__MODERN_FLASH_RUNTIME__;
if (!S)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const k = S.ReactJSXRuntime;
k.Fragment;
const t = k.jsx, l = k.jsxs, z = globalThis.__MODERN_FLASH_RUNTIME__;
if (!z)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const u = z.gsap, D = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  containerType: "inline-size",
  background: "linear-gradient(165deg, #3858E9 0%, #213FD4 58%, #172A88 100%)",
  color: "#FFFFFF",
  borderRadius: "4px",
  border: "1px solid #4F6EF7",
  boxSizing: "border-box",
  userSelect: "none",
  fontFamily: 'Georgia, "Charter", serif'
}, B = ({
  autoPlay: a = !0,
  loop: m = !0,
  speed: c = 1,
  headline: s = "Publish your work.",
  tagline: n = "A real platform for authors, backed by paying readers.",
  ctaLabel: o = "Become an Author",
  href: p = "/become-an-author/?source=skyscraper",
  target: b = "_self",
  onComplete: i
}) => {
  const r = P().replace(/:/g, ""), y = d(null), F = d(null), _ = d(null), x = d(null), w = d(null);
  return j(() => {
    var v;
    if (!y.current) return;
    if (typeof window < "u" && ((v = window.matchMedia) == null ? void 0 : v.call(window, "(prefers-reduced-motion: reduce)").matches) || !a) {
      if (!a) return;
      i == null || i();
      return;
    }
    const A = u.context(() => {
      const R = u.timeline({
        onComplete: () => {
          i == null || i();
        }
      });
      R.fromTo(
        F.current,
        { y: -14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power2.out" }
      ).fromTo(
        _.current,
        { x: -18, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55, ease: "power3.out" },
        "-=0.3"
      ).fromTo(
        x.current,
        { y: 12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power2.out" },
        "-=0.25"
      ), m && u.fromTo(
        w.current,
        { yPercent: -140, opacity: 0 },
        {
          yPercent: 280,
          opacity: 0.35,
          duration: 1.3,
          ease: "power2.inOut",
          repeat: -1,
          repeatDelay: 3.6
        }
      ), R.timeScale(c);
    }, y);
    return () => {
      A.revert();
    };
  }, [a, m, c, i]), /* @__PURE__ */ l(
    "div",
    {
      ref: y,
      className: `msky-stage msky-stage--${r}`,
      role: "region",
      "aria-label": "Author Membership Skyscraper: Become an Author",
      style: D,
      children: [
        /* @__PURE__ */ t("style", { children: `
        .msky-stage--${r} .msky-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 20% 16%, rgba(255, 255, 255, 0.16), transparent 46%),
            radial-gradient(circle at 82% 78%, rgba(250, 204, 21, 0.14), transparent 50%);
          pointer-events: none;
          z-index: 0;
        }
        .msky-stage--${r} .msky-sheen {
          position: absolute;
          left: -25%;
          right: -25%;
          height: 68px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.16), transparent);
          transform: rotate(-8deg);
          pointer-events: none;
          z-index: 1;
        }
        .msky-stage--${r} .msky-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.15rem 1rem;
          box-sizing: border-box;
          gap: 0.65rem;
        }
        .msky-stage--${r} .msky-top {
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.35rem;
        }
        .msky-stage--${r} .msky-tag {
          display: inline-block;
          background: #FFFFFF;
          color: #213FD4;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 2px;
        }
        .msky-stage--${r} .msky-headline {
          margin: 0.35rem 0 0;
          font-size: 1.4rem;
          font-weight: 700;
          line-height: 1.12;
          color: #FFFFFF;
        }
        .msky-stage--${r} .msky-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.8125rem;
          line-height: 1.35;
          color: #DBEAFE;
        }
        .msky-stage--${r} .msky-tracks {
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          width: 100%;
        }
        .msky-stage--${r} .msky-card {
          width: 100%;
          text-align: left;
          background: rgba(15, 23, 42, 0.28);
          border: 1.5px solid rgba(255, 255, 255, 0.24);
          border-radius: 6px;
          padding: 0.75rem 0.85rem;
          box-sizing: border-box;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .msky-stage--${r} .msky-card--author {
          border-color: rgba(254, 240, 138, 0.65);
          background: rgba(15, 23, 42, 0.36);
        }
        .msky-stage--${r} .msky-card__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 0.4rem;
          margin-bottom: 0.35rem;
        }
        .msky-stage--${r} .msky-card__role {
          font-size: 0.75rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .msky-stage--${r} .msky-card--author .msky-card__role {
          color: #FEF08A;
        }
        .msky-stage--${r} .msky-card--reader .msky-card__role {
          color: #BFDBFE;
        }
        .msky-stage--${r} .msky-card__pill {
          font-size: 10px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.16);
          color: #FFFFFF;
          white-space: nowrap;
        }
        .msky-stage--${r} .msky-card__title {
          margin: 0 0 0.25rem;
          font-family: Georgia, "Charter", serif;
          font-size: 0.96rem;
          font-weight: 700;
          line-height: 1.25;
          color: #FFFFFF;
        }
        .msky-stage--${r} .msky-card__copy {
          margin: 0;
          font-size: 0.77rem;
          line-height: 1.4;
          color: #E0E7FF;
        }
        .msky-stage--${r} .msky-price-band {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          padding: 0.45rem 0.75rem;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.14);
          border: 1px solid rgba(255, 255, 255, 0.35);
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.75rem;
          font-weight: 700;
          color: #FFFFFF;
          margin: 0 auto;
        }
        .msky-stage--${r} .msky-footer {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.45rem;
        }
        .msky-stage--${r} .msky-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          width: 100%;
          padding: 0.65rem 1rem;
          border-radius: 4px;
          background: #FFFFFF;
          color: #213FD4;
          border: 1px solid #E0E7FF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9375rem;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 4px 12px rgba(15, 23, 42, 0.25);
          box-sizing: border-box;
          transition: background-color 150ms ease, transform 150ms ease;
        }
        .msky-stage--${r} {
          cursor: pointer;
        }
        .msky-stage--${r} .msky-stage-link {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: block;
          text-decoration: none;
        }
        .msky-stage--${r}:hover .msky-cta {
          background: #F8FAFC;
          transform: translateY(-1px);
        }
        .msky-stage--${r} .msky-cta:hover {
          background: #F8FAFC;
          transform: translateY(-1px);
        }
        .msky-stage--${r} .msky-sub {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 11px;
          color: #DBEAFE;
          text-align: center;
        }
      ` }),
        /* @__PURE__ */ t("div", { className: "msky-bg", "aria-hidden": "true" }),
        /* @__PURE__ */ t("div", { ref: w, className: "msky-sheen", "aria-hidden": "true" }),
        /* @__PURE__ */ t(
          "a",
          {
            className: "msky-stage-link",
            href: p,
            target: b,
            rel: b === "_blank" ? "noopener noreferrer" : void 0,
            "aria-label": o,
            onClick: () => {
              try {
                const E = JSON.stringify({
                  event: "become_author_click",
                  source: "skyscraper",
                  href: p
                });
                typeof navigator < "u" && typeof navigator.sendBeacon == "function" && navigator.sendBeacon(
                  "/wp-json/mwp-reads/v1/author-intent",
                  new Blob([E], { type: "application/json" })
                ), typeof window < "u" && window.dispatchEvent(
                  new CustomEvent("mwp:author-intent", {
                    detail: { event: "become_author_click", source: "skyscraper", href: p }
                  })
                );
              } catch {
              }
            }
          }
        ),
        /* @__PURE__ */ l("div", { className: "msky-inner", children: [
          /* @__PURE__ */ l("div", { ref: F, className: "msky-top", children: [
            /* @__PURE__ */ t("span", { className: "msky-tag", children: "For Authors" }),
            /* @__PURE__ */ t("h2", { className: "msky-headline", children: s }),
            /* @__PURE__ */ t("p", { className: "msky-tagline", children: n })
          ] }),
          /* @__PURE__ */ t("div", { className: "msky-tracks", children: /* @__PURE__ */ l("div", { ref: _, className: "msky-card msky-card--author", children: [
            /* @__PURE__ */ l("div", { className: "msky-card__head", children: [
              /* @__PURE__ */ t("span", { className: "msky-card__role", children: "Publishing Platform" }),
              /* @__PURE__ */ t("span", { className: "msky-card__pill", children: "70% Royalties" })
            ] }),
            /* @__PURE__ */ t("p", { className: "msky-card__title", children: "A proper home for your books." }),
            /* @__PURE__ */ t("p", { className: "msky-card__copy", children: "Clean editions, EPUB & print-ready formatting, and direct payouts from members." })
          ] }) }),
          /* @__PURE__ */ t("div", { ref: x, className: "msky-footer", children: /* @__PURE__ */ l("span", { className: "msky-cta", children: [
            /* @__PURE__ */ t("span", { children: o }),
            /* @__PURE__ */ t("span", { "aria-hidden": "true", children: "→" })
          ] }) })
        ] })
      ]
    }
  );
}, h = {
  id: "membership-skyscraper",
  name: "Membership Skyscraper",
  version: "1.0.0",
  description: "300x600 web skyscraper separating visitors into Readers (anti-doom-scrolling, less than Netflix) and Authors (publishing platform).",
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
    ctaLabel: "Become an Author",
    href: "/become-an-author/?source=skyscraper",
    target: "_self"
  }
};
function C(a) {
  const m = a.container, c = T(m);
  let s = {
    ...h.defaultProps,
    ...a.props,
    onComplete: () => {
      var o;
      (o = a.onComplete) == null || o.call(a), a.dispatchEvent("flash:complete", { id: h.id });
    }
  };
  const n = (o) => {
    c.render(e.createElement(B, o));
  };
  return n(s), {
    play: () => {
      s = { ...s, autoPlay: !0 }, n(s);
    },
    pause: () => {
      s = { ...s, autoPlay: !1 }, n(s);
    },
    stop: () => {
      s = { ...s, autoPlay: !1 }, n(s);
    },
    destroy: () => {
      try {
        c.unmount();
      } catch (o) {
        console.warn("[MembershipSkyscraperMovie] Error during root unmount:", o);
      }
    },
    setProps(o) {
      s = {
        ...s,
        ...o
      }, n(s);
    }
  };
}
const O = {
  manifest: h,
  mount: C
};
if (typeof window < "u") {
  const a = window;
  a.FlashPlayer && typeof a.FlashPlayer.registerMovie == "function" && a.FlashPlayer.registerMovie(O);
}
export {
  O as definition,
  h as manifest,
  C as mount
};
