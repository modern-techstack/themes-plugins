const L = globalThis.__MODERN_FLASH_RUNTIME__;
if (!L)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var j;
const e = ((j = L.React) == null ? void 0 : j.default) ?? L.React;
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
const K = e.forwardRef;
e.isValidElement;
e.lazy;
e.memo;
e.startTransition;
e.use;
e.useActionState;
const R = e.useCallback;
e.useContext;
e.useDebugValue;
e.useDeferredValue;
const Q = e.useEffect, ee = e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
const te = e.useMemo;
e.useOptimistic;
e.useReducer;
const P = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const N = globalThis.__MODERN_FLASH_RUNTIME__;
if (!N)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var W;
const z = ((W = N.ReactDOMClient) == null ? void 0 : W.default) ?? N.ReactDOMClient, ne = z.createRoot;
z.hydrateRoot;
const A = globalThis.__MODERN_FLASH_RUNTIME__;
if (!A)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const q = A.ReactJSXRuntime;
q.Fragment;
const a = q.jsx, M = q.jsxs, B = globalThis.__MODERN_FLASH_RUNTIME__;
if (!B)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const re = B.gsap, l = re;
function oe({
  color: c,
  fillColor: f = "#FCFF20",
  frontColor: p = "#FFFFFF",
  backColor: o = "#FFFFFF",
  strokeColor: r = "#000000",
  width: i = "365.270812px",
  height: h = "750px",
  ...g
}) {
  return /* @__PURE__ */ a("svg", { width: i, height: h, viewBox: "0 0 365.270812 750", ...g, children: /* @__PURE__ */ a("g", { stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ M("g", { id: "bolt", children: [
    /* @__PURE__ */ a(
      "polygon",
      {
        id: "black",
        fill: o,
        points: "174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
      }
    ),
    /* @__PURE__ */ a(
      "polygon",
      {
        id: "blue",
        fill: p,
        points: "147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
      }
    ),
    /* @__PURE__ */ a(
      "path",
      {
        d: "M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z",
        id: "white",
        stroke: r,
        strokeWidth: "10",
        fill: c ?? f,
        fillRule: "nonzero"
      }
    )
  ] }) }) });
}
const H = K(
  function({
    char: f,
    charIndex: p = 0,
    wordIndex: o = 0,
    totalIndex: r = 0,
    color: i = "#FFFFFF",
    fontFamily: h,
    className: g,
    style: x,
    ...I
  }, F) {
    const w = f === " " || f === " ";
    return /* @__PURE__ */ a(
      "span",
      {
        ref: F,
        "data-movieclip": "ident-char",
        "data-ident-char": p,
        "data-ident-word": o,
        "data-char-index": r,
        "data-char": f,
        className: `ident-char ${g ?? ""}`.trim(),
        style: {
          display: "inline-block",
          position: "relative",
          color: i,
          fontFamily: h ?? "'Press Start 2P', 'Silkscreen', 'Pixelify Sans', 'Courier New', monospace",
          lineHeight: 1,
          willChange: "transform, opacity",
          imageRendering: "pixelated",
          WebkitFontSmoothing: "none",
          MozOsxFontSmoothing: "grayscale",
          userSelect: "none",
          ...x
        },
        ...I,
        children: w ? " " : f
      }
    );
  }
);
H.displayName = "IdentChar";
function ie({
  className: c,
  style: f,
  preserveAspectRatio: p = "xMidYMid slice",
  ...o
}) {
  const r = ee();
  return /* @__PURE__ */ M(
    "svg",
    {
      "aria-hidden": "true",
      "data-movieclip": "ident-sky",
      viewBox: "0 0 1200 630",
      preserveAspectRatio: p,
      className: `ident-sky ${c ?? ""}`.trim(),
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        ...f
      },
      ...o,
      children: [
        /* @__PURE__ */ a("title", { children: "sky" }),
        /* @__PURE__ */ a("defs", { children: /* @__PURE__ */ M(
          "radialGradient",
          {
            id: r,
            cx: "50%",
            cy: "50%",
            fx: "50%",
            fy: "50%",
            r: "109.24886%",
            gradientTransform: "translate(0.5, 0.5), scale(0.525, 1), rotate(91.6928), translate(-0.5, -0.5)",
            children: [
              /* @__PURE__ */ a("stop", { stopColor: "#DAEFF3", offset: "0%" }),
              /* @__PURE__ */ a("stop", { stopColor: "#6EC1D4", offset: "100%" })
            ]
          }
        ) }),
        /* @__PURE__ */ a("g", { id: "Page-1", stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ a("rect", { id: "sky", fill: `url(#${r})`, x: "0", y: "0", width: "1200", height: "630" }) })
      ]
    }
  );
}
function v() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const ae = "'Press Start 2P', 'Silkscreen', 'Pixelify Sans', 'Courier New', monospace", _ = {
  transformOrigin: "50% 62%",
  entrance: {
    from: { scaleX: 0.72, scaleY: 1.28, rotation: -12, y: -22 },
    squash: { scaleX: 1.24, scaleY: 0.78, rotation: 7, y: 8, duration: 0.09, ease: "power2.in" },
    rebound: {
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      y: 0,
      duration: 0.92,
      ease: "elastic.out(1.35, 0.28)"
    }
  },
  idle: {
    repeatDelay: 2.8,
    squash: { scaleX: 1.14, scaleY: 0.86, rotation: -4, y: 4, duration: 0.07, ease: "power2.out" },
    rebound: {
      scaleX: 1,
      scaleY: 1,
      rotation: 0,
      y: 0,
      duration: 0.78,
      ease: "elastic.out(1.3, 0.3)"
    }
  },
  hover: {
    squash: { scaleX: 1.12, scaleY: 0.88, rotation: 5, y: 2, duration: 0.06, ease: "power2.out" },
    rebound: {
      scaleX: 1.05,
      scaleY: 1.05,
      rotation: -3,
      y: -4,
      duration: 0.62,
      ease: "elastic.out(1.35, 0.34)"
    }
  },
  press: {
    scaleX: 1.18,
    scaleY: 0.8,
    rotation: -6,
    y: 6,
    duration: 0.065,
    ease: "power2.out"
  },
  boing: {
    squash: { scaleX: 1.22, scaleY: 0.76, rotation: 9, y: 8, duration: 0.06, ease: "power2.out" },
    rebound: {
      scaleX: 1.05,
      scaleY: 1.05,
      rotation: 0,
      y: -2,
      duration: 0.85,
      ease: "elastic.out(1.45, 0.26)"
    }
  },
  rest: {
    scaleX: 1,
    scaleY: 1,
    rotation: 0,
    y: 0,
    duration: 0.45,
    ease: "elastic.out(1.05, 0.45)"
  }
}, se = {
  position: "absolute",
  width: "1px",
  height: "1px",
  padding: 0,
  margin: "-1px",
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0
};
function Y(c, f, p, o = "#FFFFFF") {
  return c.map((r, i) => {
    const h = f + i;
    return /* @__PURE__ */ a(
      "span",
      {
        "data-ident-word": h,
        style: {
          display: "inline-flex",
          whiteSpace: "nowrap"
        },
        children: Array.from(r).map((g, x) => {
          const I = p.current++;
          return /* @__PURE__ */ a(
            H,
            {
              char: g,
              charIndex: x,
              wordIndex: h,
              totalIndex: I,
              color: o
            },
            `${h}-${x}`
          );
        })
      },
      `${r}-${h}`
    );
  });
}
function le({
  width: c = "100%",
  height: f = "100%",
  headline: p = "Modern Flash",
  autoPlay: o = !0,
  loop: r = !0,
  speed: i = 1,
  background: h = "sky",
  onComplete: g,
  className: x,
  style: I
}) {
  const F = P(null), w = P(null), C = P(null), k = P(!1), { leadingWords: O, trailingWords: $ } = te(() => {
    const t = p.trim().split(/\s+/).filter(Boolean);
    if (t.length <= 1)
      return { leadingWords: [], trailingWords: t };
    const n = Math.floor(t.length / 2);
    return {
      leadingWords: t.slice(0, n),
      trailingWords: t.slice(n)
    };
  }, [p]), m = R(() => {
    C.current && (C.current.kill(), C.current = null);
  }, []), b = R(() => {
    const t = w.current;
    if (!t || !r || v()) return;
    m();
    const { idle: n, transformOrigin: d } = _, s = l.timeline({
      repeat: -1,
      repeatDelay: n.repeatDelay,
      delay: n.repeatDelay
    });
    s.timeScale(i), s.to(t, { ...n.squash, transformOrigin: d }).to(t, { ...n.rebound, transformOrigin: d }), C.current = s;
  }, [r, i, m]);
  Q(() => {
    var s;
    const t = w.current;
    if (!t) return;
    const n = (s = F.current) == null ? void 0 : s.querySelectorAll(
      '[data-movieclip="ident-char"]'
    ), d = l.context(() => {
      if (v() || !o) {
        l.set(t, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          y: 0,
          transformOrigin: _.transformOrigin
        }), n && n.length > 0 && l.set(n, {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0
        }), g == null || g(), r && !v() && b();
        return;
      }
      const { entrance: u, transformOrigin: y } = _;
      l.set(t, { ...u.from, transformOrigin: y }), n && n.length > 0 && l.set(n, {
        opacity: 0,
        scale: 0.3,
        y: (E) => E % 2 === 0 ? -14 : 14,
        rotation: (E) => E % 2 === 0 ? -8 : 8
      });
      const S = l.timeline({
        onComplete: () => {
          g == null || g(), r && !k.current && b();
        }
      });
      S.timeScale(i), S.to(t, { ...u.squash, transformOrigin: y }).to(t, {
        ...u.rebound,
        transformOrigin: y
      }), n && n.length > 0 && S.to(
        n,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0,
          duration: 0.44,
          stagger: 0.035,
          ease: "back.out(2.2)"
        },
        0.16
      );
    }, F);
    return () => {
      m(), d.revert();
    };
  }, [o, r, i, g, b, m]);
  const G = R(() => {
    var y;
    k.current = !0;
    const t = w.current;
    if (!t || v()) return;
    m(), l.killTweensOf(t);
    const { hover: n, transformOrigin: d } = _, s = l.timeline();
    s.timeScale(i), s.to(t, { ...n.squash, transformOrigin: d }).to(t, { ...n.rebound, transformOrigin: d });
    const u = (y = F.current) == null ? void 0 : y.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    u && u.length > 0 && l.to(u, {
      scale: 1.08,
      duration: 0.16,
      stagger: 0.015,
      yoyo: !0,
      repeat: 1,
      ease: "power1.out"
    });
  }, [i, m]), V = R(() => {
    var u;
    const t = w.current;
    if (!t || v()) return;
    m(), l.killTweensOf(t);
    const { press: n, transformOrigin: d } = _;
    l.to(t, { ...n, transformOrigin: d });
    const s = (u = F.current) == null ? void 0 : u.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    s && s.length > 0 && l.to(s, { y: 2, scale: 0.95, duration: 0.06 });
  }, [m]), U = R(() => {
    var E;
    const t = w.current;
    if (!t || v()) return;
    m(), l.killTweensOf(t);
    const { boing: n, rest: d, transformOrigin: s } = _, u = k.current ? n.rebound : { ...n.rebound, scaleX: d.scaleX, scaleY: d.scaleY, y: d.y }, y = l.timeline({
      onComplete: () => {
        !k.current && r && b();
      }
    });
    y.timeScale(i), y.to(t, { ...n.squash, transformOrigin: s }).to(t, { ...u, transformOrigin: s });
    const S = (E = F.current) == null ? void 0 : E.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    S && S.length > 0 && y.to(
      S,
      {
        y: -10,
        duration: 0.1,
        stagger: {
          each: 0.02,
          from: "center"
        },
        yoyo: !0,
        repeat: 1,
        ease: "power2.out"
      },
      0.04
    );
  }, [r, i, b, m]), J = R(() => {
    var u;
    k.current = !1;
    const t = w.current;
    if (!t || v()) return;
    l.killTweensOf(t);
    const { rest: n, transformOrigin: d } = _;
    l.to(t, {
      ...n,
      transformOrigin: d,
      onComplete: () => {
        r && !k.current && b();
      }
    });
    const s = (u = F.current) == null ? void 0 : u.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    s && s.length > 0 && l.to(s, {
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.22,
      ease: "power2.out"
    });
  }, [r, b]), Z = O.length > 0, D = { current: 0 };
  return /* @__PURE__ */ M(
    "section",
    {
      ref: F,
      "aria-label": "Modern Flash Ident",
      "data-movieclip": "ident",
      "data-ident-layout": "horizontal",
      className: `flash-ident ${x ?? ""}`.trim(),
      style: {
        position: "relative",
        width: c,
        height: f,
        minHeight: "220px",
        containerType: "size",
        overflow: "hidden",
        color: "#FFFFFF",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "clamp(12px, 4cqmin, 40px)",
        boxSizing: "border-box",
        userSelect: "none",
        fontFamily: ae,
        ...I
      },
      children: [
        h === "sky" ? /* @__PURE__ */ a(ie, {}) : h && h !== "none" ? h : null,
        /* @__PURE__ */ a("style", { children: `
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&display=swap');
        .flash-ident [data-movieclip="ident-char"] {
          image-rendering: pixelated;
          -webkit-font-smoothing: none;
          -moz-osx-font-smoothing: grayscale;
        }
      ` }),
        /* @__PURE__ */ a("h1", { style: se, children: p }),
        /* @__PURE__ */ M(
          "div",
          {
            "data-ident-lockup": "horizontal",
            style: {
              position: "relative",
              width: "min(92cqw, 100%)",
              height: "min(92cqh, 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "clamp(14px, 3.5cqw, 40px)"
            },
            children: [
              /* @__PURE__ */ a(
                "button",
                {
                  ref: w,
                  type: "button",
                  "aria-label": "Sproing lightning bolt",
                  "data-ident-bolt": "true",
                  onPointerEnter: G,
                  onPointerDown: V,
                  onPointerLeave: J,
                  onClick: U,
                  style: {
                    flexShrink: 0,
                    appearance: "none",
                    background: "transparent",
                    border: 0,
                    padding: 0,
                    margin: 0,
                    minWidth: "44px",
                    minHeight: "44px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    cursor: "pointer",
                    willChange: "transform",
                    zIndex: 1
                  },
                  children: /* @__PURE__ */ a(
                    oe,
                    {
                      color: "#FCFF20",
                      frontColor: "#FFFFFF",
                      backColor: "#1E293B",
                      strokeColor: "#000000",
                      "aria-hidden": "true",
                      style: {
                        display: "block",
                        height: "clamp(88px, 48cqmin, 440px)",
                        width: "auto",
                        pointerEvents: "none",
                        filter: "drop-shadow(0 0 24px rgba(252, 255, 32, 0.22))"
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ M(
                "div",
                {
                  "aria-hidden": "true",
                  "data-ident-wordmark": "true",
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    justifyContent: "center",
                    gap: "clamp(4px, 1.4cqmin, 14px)",
                    pointerEvents: "none",
                    zIndex: 2
                  },
                  children: [
                    Z ? /* @__PURE__ */ a(
                      "div",
                      {
                        "data-ident-tier": "leading",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.18em",
                          fontSize: "clamp(20px, 7.5cqw, 68px)",
                          fontWeight: 700,
                          lineHeight: 1,
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: "#FFFFFF",
                          textShadow: "-3px -3px 0px rgba(0, 0, 0, 0.95), 3px 3px 0px rgba(0, 0, 0, 0.95), 0 0 20px rgba(255, 255, 255, 0.25)",
                          pointerEvents: "none"
                        },
                        children: Y(O, 0, D, "#FFFFFF")
                      }
                    ) : null,
                    /* @__PURE__ */ a(
                      "div",
                      {
                        "data-ident-tier": "trailing",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.18em",
                          fontSize: "clamp(23px, 8.8cqw, 80px)",
                          fontWeight: 700,
                          lineHeight: 1,
                          letterSpacing: "0.04em",
                          textTransform: "uppercase",
                          color: "#FFFFFF",
                          textShadow: "-3px -3px 0px rgba(0, 0, 0, 0.95), 3px 3px 0px rgba(0, 0, 0, 0.95), 0 0 20px rgba(255, 255, 255, 0.25)",
                          pointerEvents: "none",
                          zIndex: 3
                        },
                        children: Y($, O.length, D, "#FFFFFF")
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const T = {
  id: "ident",
  name: "Modern Flash Ident",
  version: "1.0.0",
  description: "Vector brand ident with GSAP sproing physics, split-flap typography, and audio cues.",
  author: "Goldlabel°",
  stage: {
    width: "100%",
    height: "100%",
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    headline: "Modern Flash",
    tagline: "Vector motion for the modern web.",
    ctaLabel: "Explore Modern Flash",
    href: "https://modern-flash.pro",
    target: "_blank",
    showDomainBadge: !0,
    autoPlay: !0,
    loop: !0,
    speed: 1,
    soundEnabled: !0,
    background: "sky"
  }
};
function ce(c) {
  const f = c.container, p = ne(f);
  let o = {
    ...T.defaultProps,
    ...c.props,
    onComplete: () => {
      var i;
      (i = c.onComplete) == null || i.call(c), c.dispatchEvent("flash:complete", { id: T.id });
    }
  };
  const r = (i) => {
    p.render(e.createElement(le, i));
  };
  return r(o), {
    play() {
      o = { ...o, autoPlay: !0 }, r(o);
    },
    pause() {
      o = { ...o, autoPlay: !1, loop: !1 }, r(o);
    },
    stop() {
      o = { ...o, autoPlay: !1, loop: !1 }, r(o);
    },
    destroy() {
      try {
        p.unmount();
      } catch (i) {
        console.warn("[IdentMovie] Error during root unmount:", i);
      }
    },
    setProps(i) {
      o = {
        ...o,
        ...i
      }, r(o);
    }
  };
}
const de = {
  manifest: T,
  mount: ce
};
var X;
typeof window < "u" && ((X = window.FlashPlayer) == null || X.registerMovie(de));
export {
  de as default,
  de as definition,
  T as manifest,
  ce as mount
};
