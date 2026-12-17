const b = globalThis.__MODERN_FLASH_RUNTIME__;
if (!b)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var j;
const e = ((j = b.React) == null ? void 0 : j.default) ?? b.React;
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
const H = e.useEffect;
e.useId;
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
const v = globalThis.__MODERN_FLASH_RUNTIME__;
if (!v)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var I;
const B = ((I = v.ReactDOMClient) == null ? void 0 : I.default) ?? v.ReactDOMClient, U = B.createRoot;
B.hydrateRoot;
const L = globalThis.__MODERN_FLASH_RUNTIME__;
if (!L)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const R = L.ReactJSXRuntime;
R.Fragment;
const t = R.jsx, m = R.jsxs, P = globalThis.__MODERN_FLASH_RUNTIME__;
if (!P)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const Y = P.gsap, l = Y, W = ({
  size: o = 64,
  color: u = "#1D70B8",
  className: y,
  style: r
}) => /* @__PURE__ */ t(
  "svg",
  {
    width: o,
    height: o,
    viewBox: "0 0 64 60",
    fill: u,
    xmlns: "http://www.w3.org/2000/svg",
    className: y,
    style: { display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...r },
    "aria-hidden": "true",
    children: /* @__PURE__ */ m("g", { className: "govuk-logo-crown", children: [
      /* @__PURE__ */ t("circle", { cx: "20", cy: "17.6", r: "3.7" }),
      /* @__PURE__ */ t("circle", { cx: "10.2", cy: "23.5", r: "3.7" }),
      /* @__PURE__ */ t("circle", { cx: "3.7", cy: "33.2", r: "3.7" }),
      /* @__PURE__ */ t("circle", { cx: "31.7", cy: "30.6", r: "3.7" }),
      /* @__PURE__ */ t("circle", { cx: "43.3", cy: "17.6", r: "3.7" }),
      /* @__PURE__ */ t("circle", { cx: "53.2", cy: "23.5", r: "3.7" }),
      /* @__PURE__ */ t("circle", { cx: "59.7", cy: "33.2", r: "3.7" }),
      /* @__PURE__ */ t("path", { d: "M33.1,9.8c.2-.1.3-.3.5-.5l4.6,2.4v-6.8l-4.6,1.5c-.1-.2-.3-.3-.5-.5l1.9-5.9h-6.7l1.9,5.9c-.2.1-.3.3-.5.5l-4.6-1.5v6.8l4.6-2.4c.1.2.3.3.5.5l-2.6,8c-.9,2.8,1.2,5.7,4.1,5.7h0c3,0,5.1-2.9,4.1-5.7l-2.6-8ZM37,37.9s-3.4,3.8-4.1,6.1c2.2,0,4.2-.5,6.4-2.8l-.7,8.5c-2-2.8-4.4-4.1-5.7-3.8.1,3.1.5,6.7,5.8,7.2,3.7.3,6.7-1.5,7-3.8.4-2.6-2-4.3-3.7-1.6-1.4-4.5,2.4-6.1,4.9-3.2-1.9-4.5-1.8-7.7,2.4-10.9,3,4,2.6,7.3-1.2,11.1,2.4-1.3,6.2,0,4,4.6-1.2-2.8-3.7-2.2-4.2.2-.3,1.7.7,3.7,3,4.2,1.9.3,4.7-.9,7-5.9-1.3,0-2.4.7-3.9,1.7l2.4-8c.6,2.3,1.4,3.7,2.2,4.5.6-1.6.5-2.8,0-5.3l5,1.8c-2.6,3.6-5.2,8.7-7.3,17.5-7.4-1.1-15.7-1.7-24.5-1.7h0c-8.8,0-17.1.6-24.5,1.7-2.1-8.9-4.7-13.9-7.3-17.5l5-1.8c-.5,2.5-.6,3.7,0,5.3.8-.8,1.6-2.3,2.2-4.5l2.4,8c-1.5-1-2.6-1.7-3.9-1.7,2.3,5,5.2,6.2,7,5.9,2.3-.4,3.3-2.4,3-4.2-.5-2.4-3-3.1-4.2-.2-2.2-4.6,1.6-6,4-4.6-3.7-3.7-4.2-7.1-1.2-11.1,4.2,3.2,4.3,6.4,2.4,10.9,2.5-2.8,6.3-1.3,4.9,3.2-1.8-2.7-4.1-1-3.7,1.6.3,2.3,3.3,4.1,7,3.8,5.4-.5,5.7-4.2,5.8-7.2-1.3-.2-3.7,1-5.7,3.8l-.7-8.5c2.2,2.3,4.2,2.7,6.4,2.8-.7-2.3-4.1-6.1-4.1-6.1h10.6,0Z" })
    ] })
  }
);
function $() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const V = ({
  width: o = "100%",
  height: u = "100%",
  ctaLabel: y = "Repository",
  href: r = "https://github.com/modern-techstack/government-standard",
  target: c = "_blank",
  autoPlay: s = !0,
  loop: x = !0,
  speed: k = 1,
  onComplete: p,
  className: N,
  style: A
}) => {
  const M = d(null), F = d(null), S = d(null), E = d(null), C = d(null), D = d(null), z = d(null), T = d(null);
  H(() => {
    const n = M.current, i = F.current, f = S.current, w = E.current, h = C.current, g = D.current;
    if (!n || !i || !g)
      return;
    if ($()) {
      l.set(i, { opacity: 1, scale: 1, y: 0, rotation: 0 }), l.set(g, { opacity: 1, scale: 1, y: 0 }), f && l.set(f, { opacity: 0 }), h && l.set(h, { opacity: 0 }), p == null || p();
      return;
    }
    const a = l.timeline({
      paused: !s,
      repeat: x ? -1 : 0,
      repeatDelay: 2.5,
      onComplete: () => {
        p == null || p();
      }
    });
    return a.timeScale(k), l.set(i, {
      opacity: 0,
      scale: 1.45,
      y: -36,
      transformOrigin: "50% 85%"
    }), l.set(g, {
      opacity: 0,
      y: 180,
      scale: 0.92
    }), f && l.set(f, { opacity: 0 }), w && l.set(w, { xPercent: -220 }), h && l.set(h, { scale: 0, rotation: -45, opacity: 0 }), a.to(i, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.16,
      ease: "power2.in"
    }), a.to(i, {
      scaleX: 1.44,
      scaleY: 0.62,
      y: 10,
      duration: 0.08,
      ease: "power2.out"
    }), a.to(i, {
      scaleX: 0.88,
      scaleY: 1.16,
      y: -14,
      duration: 0.16,
      ease: "power1.out"
    }), a.to(i, {
      scaleX: 1,
      scaleY: 1,
      y: 0,
      duration: 0.65,
      ease: "elastic.out(1.4, 0.28)"
    }), f && w && a.to(
      f,
      {
        opacity: 1,
        duration: 0.04
      },
      "-=0.35"
    ).to(
      w,
      {
        xPercent: 320,
        duration: 0.5,
        ease: "power2.inOut"
      },
      "<"
    ).to(
      f,
      {
        opacity: 0,
        duration: 0.08
      },
      "-=0.08"
    ), h && a.to(
      h,
      {
        opacity: 1,
        scale: 1.35,
        rotation: 45,
        duration: 0.2,
        ease: "back.out(2)"
      },
      "-=0.22"
    ).to(h, {
      opacity: 0,
      scale: 0,
      rotation: 90,
      duration: 0.18,
      ease: "power2.in"
    }), a.to(
      i,
      {
        y: -6,
        duration: 0.6,
        ease: "power2.out"
      },
      "+=0.08"
    ), a.to(
      g,
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 0.65,
        ease: "back.out(1.6)"
      },
      "<+=0.06"
    ), a.to(i, {
      y: -14,
      duration: 1.8,
      yoyo: !0,
      repeat: 1,
      ease: "sine.inOut"
    }), x && (a.to(
      g,
      {
        y: 180,
        opacity: 0,
        duration: 0.42,
        ease: "power2.in"
      },
      "+=3.2"
    ), a.to(
      i,
      {
        scale: 0.72,
        opacity: 0,
        duration: 0.38,
        ease: "power2.in"
      },
      "<+=0.08"
    )), T.current = a, () => {
      a.kill(), T.current = null;
    };
  }, [s, x, k, p]);
  const G = {
    position: "relative",
    width: typeof o == "number" ? `${o}px` : o,
    height: typeof u == "number" ? `${u}px` : u,
    minHeight: "220px",
    backgroundColor: "transparent",
    color: "#0B0C0C",
    fontFamily: '"GDS Transport", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    overflow: "hidden",
    boxSizing: "border-box",
    border: "none",
    boxShadow: "none",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "1.5rem",
    gap: "1.25rem",
    ...A
  };
  return /* @__PURE__ */ m(
    "div",
    {
      ref: M,
      className: `flash-govmint ${N || ""}`,
      style: G,
      "data-movieclip": "govmint",
      children: [
        /* @__PURE__ */ t(
          "div",
          {
            style: {
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              backgroundImage: "linear-gradient(90deg, rgba(11, 12, 12, 0.03) 1px, transparent 1px), linear-gradient(rgba(11, 12, 12, 0.03) 1px, transparent 1px)",
              backgroundSize: "24px 24px, 24px 24px",
              zIndex: 1
            },
            "aria-hidden": "true"
          }
        ),
        /* @__PURE__ */ m(
          "div",
          {
            ref: F,
            style: {
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              zIndex: 3,
              flexShrink: 0,
              willChange: "transform, opacity"
            },
            children: [
              /* @__PURE__ */ t(W, { size: 92, color: "#1D70B8" }),
              /* @__PURE__ */ t(
                "div",
                {
                  ref: S,
                  style: {
                    position: "absolute",
                    inset: "-10% -20%",
                    overflow: "hidden",
                    pointerEvents: "none",
                    opacity: 0,
                    mixBlendMode: "screen"
                  },
                  "aria-hidden": "true",
                  children: /* @__PURE__ */ t(
                    "div",
                    {
                      ref: E,
                      style: {
                        position: "absolute",
                        top: "-50%",
                        left: "-50%",
                        width: "45%",
                        height: "200%",
                        background: "linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.85) 50%, transparent 100%)",
                        transform: "rotate(25deg)"
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ m(
                "svg",
                {
                  ref: C,
                  width: "24",
                  height: "24",
                  viewBox: "0 0 24 24",
                  fill: "#005EA5",
                  style: {
                    position: "absolute",
                    top: "-6px",
                    left: "50%",
                    marginLeft: "-12px",
                    pointerEvents: "none",
                    opacity: 0,
                    transformOrigin: "50% 50%"
                  },
                  "aria-hidden": "true",
                  children: [
                    /* @__PURE__ */ t("path", { d: "M12 0 C12 7 12 7 19 12 C12 17 12 17 12 24 C12 17 12 17 5 12 C12 7 12 7 12 0 Z" }),
                    /* @__PURE__ */ t("circle", { cx: "12", cy: "12", r: "2.5", fill: "#FFFFFF" })
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ t(
          "div",
          {
            ref: D,
            style: {
              zIndex: 3,
              flexShrink: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              willChange: "transform, opacity"
            },
            children: /* @__PURE__ */ m(
              "a",
              {
                ref: z,
                href: r,
                target: c,
                rel: c === "_blank" ? "noopener noreferrer" : void 0,
                style: {
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  padding: "0.8rem 1.6rem",
                  minHeight: "44px",
                  backgroundColor: "#00703C",
                  color: "#FFFFFF",
                  fontSize: "1rem",
                  fontWeight: 700,
                  textDecoration: "none",
                  borderRadius: "2px",
                  border: "none",
                  boxShadow: "0 3px 0 #002D18",
                  cursor: "pointer",
                  transformOrigin: "center center",
                  transition: "transform 0.12s ease, background-color 0.15s ease, box-shadow 0.15s ease"
                },
                onMouseEnter: (n) => {
                  n.currentTarget.style.backgroundColor = "#005A30", n.currentTarget.style.transform = "scale(1.03) translateY(-1px)", n.currentTarget.style.boxShadow = "0 4px 0 #002D18";
                },
                onMouseLeave: (n) => {
                  n.currentTarget.style.backgroundColor = "#00703C", n.currentTarget.style.transform = "scale(1) translateY(0)", n.currentTarget.style.boxShadow = "0 3px 0 #002D18";
                },
                onMouseDown: (n) => {
                  n.currentTarget.style.transform = "scale(0.97) translateY(2px)", n.currentTarget.style.boxShadow = "0 1px 0 #002D18";
                },
                onMouseUp: (n) => {
                  n.currentTarget.style.transform = "scale(1.03) translateY(-1px)", n.currentTarget.style.boxShadow = "0 4px 0 #002D18";
                },
                children: [
                  /* @__PURE__ */ t(
                    "svg",
                    {
                      width: "18",
                      height: "18",
                      viewBox: "0 0 16 16",
                      fill: "currentColor",
                      "aria-hidden": "true",
                      style: { flexShrink: 0 },
                      children: /* @__PURE__ */ t("path", { d: "M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" })
                    }
                  ),
                  /* @__PURE__ */ t("span", { children: y }),
                  /* @__PURE__ */ t(
                    "svg",
                    {
                      width: "14",
                      height: "14",
                      viewBox: "0 0 16 16",
                      fill: "none",
                      xmlns: "http://www.w3.org/2000/svg",
                      "aria-hidden": "true",
                      style: { flexShrink: 0 },
                      children: /* @__PURE__ */ t(
                        "path",
                        {
                          d: "M6 3L11 8L6 13",
                          stroke: "#FFFFFF",
                          strokeWidth: "2.5",
                          strokeLinecap: "round",
                          strokeLinejoin: "round"
                        }
                      )
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}, _ = {
  id: "govmint",
  name: "Govmint Flash Movie",
  version: "1.0.0",
  description: "Vector GOV.UK GDS government standards banner with Tudor Crown heraldry, royal blue background, and repository call to action.",
  author: "Goldlabel°",
  stage: {
    width: "100%",
    height: "100%",
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    ctaLabel: "Repository",
    href: "https://github.com/modern-techstack/government-standard",
    target: "_blank",
    autoPlay: !0,
    loop: !0,
    speed: 1
  }
};
function X(o) {
  const u = o.container, y = U(u);
  let r = {
    ..._.defaultProps,
    ...o.props,
    onComplete: () => {
      var s;
      (s = o.onComplete) == null || s.call(o), o.dispatchEvent("flash:complete", { id: _.id });
    }
  };
  const c = (s) => {
    y.render(e.createElement(V, s));
  };
  return c(r), {
    play() {
      r = { ...r, autoPlay: !0 }, c(r);
    },
    pause() {
      r = { ...r, autoPlay: !1, loop: !1 }, c(r);
    },
    stop() {
      r = { ...r, autoPlay: !1, loop: !1 }, c(r);
    },
    destroy() {
      try {
        y.unmount();
      } catch (s) {
        console.warn("[GovmintMovie] Error during root unmount:", s);
      }
    },
    setProps(s) {
      r = {
        ...r,
        ...s
      }, c(r);
    }
  };
}
const Z = {
  manifest: _,
  mount: X
};
var O;
typeof window < "u" && ((O = window.FlashPlayer) == null || O.registerMovie(Z));
export {
  Z as default,
  Z as definition,
  _ as manifest,
  X as mount
};
