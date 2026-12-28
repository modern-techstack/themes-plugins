const P = globalThis.__MODERN_FLASH_RUNTIME__;
if (!P)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var G;
const t = ((G = P.React) == null ? void 0 : G.default) ?? P.React;
t.Children;
t.Component;
t.Fragment;
t.Profiler;
t.PureComponent;
t.StrictMode;
t.Suspense;
t.cloneElement;
t.createContext;
t.createElement;
t.createRef;
const de = t.forwardRef;
t.isValidElement;
t.lazy;
t.memo;
t.startTransition;
t.use;
t.useActionState;
const I = t.useCallback;
t.useContext;
t.useDebugValue;
t.useDeferredValue;
const pe = t.useEffect, ue = t.useId;
t.useImperativeHandle;
t.useInsertionEffect;
t.useLayoutEffect;
const A = t.useMemo;
t.useOptimistic;
t.useReducer;
const R = t.useRef, fe = t.useState;
t.useSyncExternalStore;
t.useTransition;
t.version;
const T = globalThis.__MODERN_FLASH_RUNTIME__;
if (!T)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var V;
const Z = ((V = T.ReactDOMClient) == null ? void 0 : V.default) ?? T.ReactDOMClient, he = Z.createRoot;
Z.hydrateRoot;
const J = globalThis.__MODERN_FLASH_RUNTIME__;
if (!J)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const j = J.ReactJSXRuntime;
j.Fragment;
const i = j.jsx, _ = j.jsxs, K = globalThis.__MODERN_FLASH_RUNTIME__;
if (!K)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const me = K.gsap, r = me;
function ge({
  color: d,
  fillColor: p = "#FCFF20",
  frontColor: u = "#FFFFFF",
  backColor: s = "#FFFFFF",
  strokeColor: a = "#000000",
  width: c = "365.270812px",
  height: f = "750px",
  ...y
}) {
  return /* @__PURE__ */ i("svg", { width: c, height: f, viewBox: "0 0 365.270812 750", ...y, children: /* @__PURE__ */ i("g", { stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ _("g", { id: "bolt", children: [
    /* @__PURE__ */ i(
      "polygon",
      {
        id: "black",
        fill: s,
        points: "174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
      }
    ),
    /* @__PURE__ */ i(
      "polygon",
      {
        id: "blue",
        fill: u,
        points: "147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
      }
    ),
    /* @__PURE__ */ i(
      "path",
      {
        d: "M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z",
        id: "white",
        stroke: a,
        strokeWidth: "10",
        fill: d ?? p,
        fillRule: "nonzero"
      }
    )
  ] }) }) });
}
const Q = de(
  function({
    char: p,
    charIndex: u = 0,
    wordIndex: s = 0,
    totalIndex: a = 0,
    color: c = "#FFFFFF",
    fontFamily: f,
    className: y,
    style: C,
    ...F
  }, L) {
    const M = p === " " || p === " ";
    return /* @__PURE__ */ i(
      "span",
      {
        ref: L,
        "data-movieclip": "ident-char",
        "data-ident-char": u,
        "data-ident-word": s,
        "data-char-index": a,
        "data-char": p,
        className: `ident-char ${y ?? ""}`.trim(),
        style: {
          display: "inline-block",
          position: "relative",
          color: c,
          fontFamily: f ?? "'Space Grotesk', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          lineHeight: 0.96,
          willChange: "transform, opacity",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
          userSelect: "none",
          ...C
        },
        ...F,
        children: M ? " " : p
      }
    );
  }
);
Q.displayName = "IdentChar";
function ye({
  className: d,
  style: p,
  preserveAspectRatio: u = "xMidYMid slice",
  ...s
}) {
  const a = ue();
  return /* @__PURE__ */ _(
    "svg",
    {
      "aria-hidden": "true",
      "data-movieclip": "ident-sky",
      viewBox: "0 0 1200 630",
      preserveAspectRatio: u,
      className: `ident-sky ${d ?? ""}`.trim(),
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        ...p
      },
      ...s,
      children: [
        /* @__PURE__ */ i("title", { children: "sky" }),
        /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ _(
          "radialGradient",
          {
            id: a,
            cx: "50%",
            cy: "50%",
            fx: "50%",
            fy: "50%",
            r: "109.24886%",
            gradientTransform: "translate(0.5, 0.5), scale(0.525, 1), rotate(91.6928), translate(-0.5, -0.5)",
            children: [
              /* @__PURE__ */ i("stop", { stopColor: "#5D7AF2", offset: "0%" }),
              /* @__PURE__ */ i("stop", { stopColor: "#3858E9", offset: "100%" })
            ]
          }
        ) }),
        /* @__PURE__ */ i("g", { id: "Page-1", stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ i("rect", { id: "sky", fill: `url(#${a})`, x: "0", y: "0", width: "1200", height: "630" }) })
      ]
    }
  );
}
function b() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const xe = "'Space Grotesk', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif", E = {
  transformOrigin: "50% 62%",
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
}, we = {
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
function $(d, p, u, s = "#FFFFFF") {
  return d.map((a, c) => {
    const f = p + c;
    return /* @__PURE__ */ i(
      "span",
      {
        "data-ident-word": f,
        style: {
          display: "inline-flex",
          whiteSpace: "nowrap"
        },
        children: Array.from(a).map((y, C) => {
          const F = u.current++;
          return /* @__PURE__ */ i(
            Q,
            {
              char: y,
              charIndex: C,
              wordIndex: f,
              totalIndex: F,
              color: s
            },
            `${f}-${C}`
          );
        })
      },
      `${a}-${f}`
    );
  });
}
function Fe({
  width: d = "100%",
  height: p = "100%",
  headline: u = "Modern Flash",
  autoPlay: s = !0,
  loop: a = !0,
  speed: c = 1,
  background: f = "sky",
  trailingColor: y = "#FFFFFF",
  trailingFontWeight: C = 900,
  textScale: F = 1,
  pauseDuration: L = 1,
  showProducts: M = !0,
  onComplete: m,
  className: ee,
  style: te
}) {
  const v = R(null), D = R(null), k = R(null), W = R(null), O = R(null), q = R(!1), [ne, Y] = fe(null), B = typeof window < "u" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.hostname.endsWith(".local")), oe = A(
    () => [
      {
        label: "Modern Techstack",
        url: B ? "http://localhost:3840/" : "https://modern-techstack.pro/",
        icon: /* @__PURE__ */ i(
          "svg",
          {
            width: "28",
            height: "28",
            viewBox: "0 0 512 512",
            "aria-hidden": "true",
            style: { flexShrink: 0, display: "block" },
            children: /* @__PURE__ */ i(
              "path",
              {
                d: "M161.751395,427.200037 C135.600655,427.200037 113.239878,417.977795 94.6690616,399.533312 C76.0982461,381.088828 66.8760043,358.72805 66.9998013,332.450978 C66.9998013,309.332208 74.2032649,289.182241 88.6051218,272.001078 C103.006979,254.819916 121.072466,244.018523 142.801583,239.5969 L142.801583,278.823011 C131.684361,282.612973 122.588451,289.434905 115.513855,299.288808 C108.439258,309.142709 104.90196,320.196767 104.90196,332.450978 C104.90196,348.242488 110.460571,361.696854 121.577794,372.814077 C132.695018,383.9313 146.086217,389.426745 161.751395,389.300413 C177.416573,389.174081 190.870939,383.61547 202.114495,372.624579 C213.358049,361.633688 218.853495,348.242488 218.600831,332.450978 L218.600831,313.501166 L330.025724,313.501166 C332.552365,310.72186 335.647501,308.447883 339.311132,306.679234 C342.974762,304.910585 346.954223,304.026261 351.249512,304.026261 C359.208433,304.026261 365.904034,306.805566 371.336313,312.364178 C376.768593,317.922789 379.547898,324.61839 379.67423,332.450978 C379.800562,340.283567 377.021257,346.979167 371.336313,352.537779 C365.65137,358.09639 358.955769,360.875695 351.249512,360.875695 C346.827891,360.875695 342.785264,359.991371 339.121633,358.222722 C335.458003,356.454073 332.426033,354.180095 330.025724,351.40079 L254.605473,351.40079 C250.18385,373.256239 239.382457,391.321727 222.201295,405.597251 C205.020132,419.999109 184.870166,427.200037 161.751395,427.200037 Z M351.249512,427.202572 C333.563022,427.202572 317.518848,422.84158 303.116991,414.124667 C288.715134,405.407754 277.471579,393.9747 269.386326,379.825508 L320.171821,379.825508 C324.593444,382.983809 329.457229,385.384119 334.763177,387.026436 C340.069124,388.668752 345.564569,389.426745 351.249512,389.300413 C367.041022,389.300413 380.495389,383.741802 391.612612,372.624579 C402.729835,361.507356 408.22528,348.116156 408.098948,332.450978 C407.972616,316.785801 402.414004,303.331434 391.423114,292.087879 C380.432223,280.844324 367.041022,275.348878 351.249512,275.601543 C344.932909,275.601543 339.058467,276.485867 333.626188,278.254516 C328.193909,280.023166 323.140625,282.612973 318.466338,286.023939 L260.858911,189.948394 C254.16331,188.685073 248.604699,185.526771 244.183076,180.473488 C239.761454,175.420204 237.550642,169.229933 237.550642,161.902672 C237.550642,153.943751 240.329948,147.248151 245.888559,141.815872 C251.447171,136.383592 258.142771,133.604287 265.97536,133.477955 C273.807949,133.351622 280.503549,136.130928 286.062161,141.815872 C291.620772,147.500815 294.400078,154.196416 294.400078,161.902672 L294.400078,165.882132 C294.400078,166.892789 294.084247,168.282442 293.452587,170.051091 L334.573679,239.217904 C337.10032,238.586243 339.81646,238.207247 342.722098,238.080916 C345.627735,237.954584 348.470207,237.828252 351.249512,237.70192 C377.400253,237.70192 399.761031,246.924161 418.331846,265.368645 C436.77633,283.93946 445.998571,306.300238 445.998571,332.450978 C445.998571,358.601718 436.77633,380.962496 418.331846,399.533312 C399.887363,418.104127 377.526585,427.326369 351.249512,427.202572 Z M161.751395,360.875695 C153.792474,360.875695 147.096874,358.09639 141.664594,352.537779 C136.232316,346.979167 133.45301,340.283567 133.326678,332.450978 C133.326678,325.502713 135.537489,319.50194 139.959111,314.448657 C144.380734,309.395374 149.749847,306.11074 156.066452,304.594755 L200.598509,230.690489 C191.502599,222.099907 184.301671,211.86701 178.995724,199.991794 C173.689777,188.116579 171.099969,175.420204 171.226301,161.902672 C171.226301,135.751932 180.448543,113.391154 198.893026,94.8203385 C217.337509,76.2495229 239.698288,67.0272813 265.97536,67.1510782 C292.252432,67.2799454 314.61321,76.5021872 333.057694,94.8203385 C351.502177,113.391154 360.724419,135.751932 360.724419,161.902672 L322.824796,161.902672 C322.824796,146.111163 317.266184,132.656796 306.148961,121.539573 C295.031738,110.42235 281.640538,104.926905 265.97536,105.053237 C250.310182,105.179569 236.918982,110.73818 225.801759,121.729071 C214.684536,132.719962 209.125924,146.111163 209.125924,161.902672 C209.125924,175.420204 213.231717,187.358586 221.443303,197.717816 C229.654888,208.077047 240.077284,214.583148 252.710491,217.236123 L188.849626,323.923562 C189.481287,325.56588 189.860283,327.018699 189.986615,328.28202 C190.112947,329.54534 190.176113,330.934993 190.176113,332.450978 C190.176113,340.409899 187.396807,347.105499 181.838195,352.537779 C176.279585,357.970058 169.583984,360.749363 161.751395,360.875695 Z",
                fill: "currentColor",
                fillRule: "nonzero"
              }
            )
          }
        )
      }
    ],
    [B]
  ), { leadingWords: z, trailingWords: re } = A(() => {
    const e = u.trim().split(/\s+/).filter(Boolean);
    if (e.length <= 1)
      return { leadingWords: [], trailingWords: e };
    const n = Math.floor(e.length / 2);
    return {
      leadingWords: e.slice(0, n),
      trailingWords: e.slice(n)
    };
  }, [u]), g = I(() => {
    O.current && (O.current.kill(), O.current = null);
  }, []), S = I(() => {
    const e = k.current;
    if (!e || !a || b()) return;
    g();
    const { idle: n, transformOrigin: o } = E, l = r.timeline({
      repeat: -1,
      repeatDelay: n.repeatDelay,
      delay: n.repeatDelay
    });
    l.timeScale(c), l.to(e, { ...n.squash, transformOrigin: o }).to(e, { ...n.rebound, transformOrigin: o }), O.current = l;
  }, [a, c, g]);
  pe(() => {
    var x;
    const e = k.current, n = D.current, o = W.current;
    if (!e || !n) return;
    const l = (x = v.current) == null ? void 0 : x.querySelectorAll(
      '[data-movieclip="ident-char"]'
    ), h = r.context(() => {
      if (!s) {
        r.set(n, {
          xPercent: 0,
          rotation: 0,
          rotationX: 0,
          scale: 1,
          opacity: 1,
          pointerEvents: "auto",
          transformPerspective: 900,
          transformOrigin: "50% 50%"
        }), r.set(e, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          y: 0,
          transformOrigin: E.transformOrigin
        }), l && l.length > 0 && r.set(l, {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0
        }), o && r.set(o, {
          opacity: 0,
          scale: 0.9,
          y: 12,
          pointerEvents: "none"
        }), m == null || m(), a && !b() && S();
        return;
      }
      if (b()) {
        r.set(n, {
          opacity: 0,
          pointerEvents: "none"
        }), o && r.set(o, {
          opacity: 1,
          scale: 1,
          y: 0,
          pointerEvents: "auto"
        }), m == null || m();
        return;
      }
      r.set(n, {
        xPercent: 0,
        rotation: 0,
        rotationX: -540,
        scale: 0.85,
        opacity: 0,
        pointerEvents: "auto",
        transformPerspective: 900,
        transformOrigin: "50% 50%"
      }), r.set(e, {
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        y: 0,
        transformOrigin: E.transformOrigin
      }), l && l.length > 0 && r.set(l, {
        opacity: 1,
        scale: 1,
        y: 0,
        rotation: 0
      }), o && r.set(o, {
        opacity: 0,
        scale: 0.9,
        y: 12,
        pointerEvents: "none"
      });
      const w = r.timeline({
        onComplete: () => {
          m == null || m();
        }
      });
      w.timeScale(c), w.to(n, {
        rotationX: 0,
        scale: 1,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
        transformPerspective: 900,
        transformOrigin: "50% 50%"
      }), w.to(
        n,
        {
          rotationX: -540,
          scale: 0.85,
          opacity: 0,
          duration: 0.5,
          ease: "power3.in",
          transformPerspective: 900,
          transformOrigin: "50% 50%",
          onComplete: () => {
            M && r.set(n, { pointerEvents: "none" });
          }
        },
        `+=${L}`
      ), M ? o && w.to(
        o,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "back.out(1.4)",
          onStart: () => {
            r.set(o, { pointerEvents: "auto" });
          }
        },
        "+=0.18"
      ) : w.call(() => {
        r.set(n, {
          rotationX: 0,
          scale: 1,
          opacity: 1,
          pointerEvents: "auto"
        }), a && !b() && S();
      });
    }, v);
    return () => {
      g(), h.revert();
    };
  }, [s, a, L, M, c, m, S, g]);
  const ie = I(() => {
    var x;
    q.current = !0;
    const e = k.current;
    if (!e || b()) return;
    g(), r.killTweensOf(e);
    const { hover: n, transformOrigin: o } = E, l = r.timeline();
    l.timeScale(c), l.to(e, { ...n.squash, transformOrigin: o }).to(e, { ...n.rebound, transformOrigin: o });
    const h = (x = v.current) == null ? void 0 : x.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    h && h.length > 0 && r.to(h, {
      scale: 1.08,
      duration: 0.16,
      stagger: 0.015,
      yoyo: !0,
      repeat: 1,
      ease: "power1.out"
    });
  }, [c, g]), ae = I(() => {
    var h;
    const e = k.current;
    if (!e || b()) return;
    g(), r.killTweensOf(e);
    const { press: n, transformOrigin: o } = E;
    r.to(e, { ...n, transformOrigin: o });
    const l = (h = v.current) == null ? void 0 : h.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    l && l.length > 0 && r.to(l, { y: 2, scale: 0.95, duration: 0.06 });
  }, [g]), se = I(() => {
    var H;
    const e = k.current;
    if (!e || b()) return;
    g(), r.killTweensOf(e);
    const { boing: n, rest: o, transformOrigin: l } = E, h = q.current ? n.rebound : { ...n.rebound, scaleX: o.scaleX, scaleY: o.scaleY, y: o.y }, x = r.timeline({
      onComplete: () => {
        !q.current && a && S();
      }
    });
    x.timeScale(c), x.to(e, { ...n.squash, transformOrigin: l }).to(e, { ...h, transformOrigin: l });
    const w = (H = v.current) == null ? void 0 : H.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    w && w.length > 0 && x.to(
      w,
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
  }, [a, c, S, g]), le = I(() => {
    var h;
    q.current = !1;
    const e = k.current;
    if (!e || b()) return;
    r.killTweensOf(e);
    const { rest: n, transformOrigin: o } = E;
    r.to(e, {
      ...n,
      transformOrigin: o,
      onComplete: () => {
        a && !q.current && S();
      }
    });
    const l = (h = v.current) == null ? void 0 : h.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    l && l.length > 0 && r.to(l, {
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.22,
      ease: "power2.out"
    });
  }, [a, S]), ce = z.length > 0, X = { current: 0 };
  return /* @__PURE__ */ _(
    "section",
    {
      ref: v,
      "aria-label": "Modern Flash Ident",
      "data-movieclip": "ident",
      "data-ident-layout": "horizontal",
      className: `flash-ident ${ee ?? ""}`.trim(),
      style: {
        position: "relative",
        width: d,
        height: p,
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
        fontFamily: xe,
        ...te
      },
      children: [
        f === "sky" ? /* @__PURE__ */ i(ye, {}) : f && f !== "none" ? f : null,
        /* @__PURE__ */ i("style", { children: `
        .flash-ident [data-movieclip="ident-char"] {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
        .flash-ident [data-ident-lockup="horizontal"] {
          display: flex;
          flex-direction: row;
          align-items: center;
          justify-content: center;
          gap: clamp(22px, 4.2cqw, 54px);
        }
        .flash-ident [data-ident-wordmark="true"] {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: clamp(0px, 0.4cqmin, 6px);
        }
        .flash-ident .ident-bolt-svg {
          height: clamp(59px, 18cqmin, 150px);
        }
        .flash-ident [data-ident-stage-panel="true"] {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: clamp(14px, 2.6cqh, 24px);
          width: min(760px, 92cqw);
          max-width: 100%;
          padding-bottom: clamp(48px, 7cqh, 72px);
          box-sizing: border-box;
        }
        .flash-ident [data-ident-products="true"] {
          display: flex;
          justify-content: center;
          width: min(600px, 100%);
        }
        .flash-ident [data-ident-links="true"] {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: center;
          gap: clamp(8px, 1.4cqw, 14px);
        }
        @container (max-width: 600px) {
          .flash-ident [data-ident-lockup="horizontal"] {
            flex-direction: column;
            gap: clamp(14px, 3.2cqmin, 26px);
          }
          .flash-ident [data-ident-wordmark="true"] {
            align-items: center;
            text-align: center;
          }
          .flash-ident .ident-bolt-svg {
            height: clamp(46px, 12.8cqmin, 80px);
          }
          .flash-ident [data-ident-stage-panel="true"] {
            gap: clamp(10px, 2cqh, 16px);
            width: 94cqw;
            padding-bottom: 52px;
          }
          .flash-ident [data-ident-products="true"] {
            gap: 8px;
          }
          .flash-ident [data-ident-product-btn="true"] {
            padding: 10px 8px !important;
            font-size: 12px !important;
            border-radius: 12px !important;
          }
          .flash-ident [data-ident-product-btn="true"] svg {
            width: 22px;
            height: 22px;
          }
        }
      ` }),
        /* @__PURE__ */ i("h1", { style: we, children: u }),
        /* @__PURE__ */ _(
          "div",
          {
            ref: D,
            "data-ident-lockup": "horizontal",
            style: {
              position: "relative",
              width: "min(92cqw, 100%)",
              height: "min(92cqh, 100%)",
              willChange: "transform, opacity"
            },
            children: [
              /* @__PURE__ */ i(
                "button",
                {
                  ref: k,
                  type: "button",
                  "aria-label": "Sproing lightning bolt",
                  "data-ident-bolt": "true",
                  onPointerEnter: ie,
                  onPointerDown: ae,
                  onPointerLeave: le,
                  onClick: se,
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
                  children: /* @__PURE__ */ i(
                    ge,
                    {
                      color: "#FFFFFF",
                      frontColor: "#C7D1FF",
                      backColor: "#213FD4",
                      strokeColor: "#15246B",
                      className: "ident-bolt-svg",
                      "aria-hidden": "true",
                      style: {
                        display: "block",
                        width: "auto",
                        pointerEvents: "none",
                        filter: "drop-shadow(0 10px 28px rgba(15, 23, 42, 0.28))"
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ _(
                "div",
                {
                  "aria-hidden": "true",
                  "data-ident-wordmark": "true",
                  style: {
                    pointerEvents: "none",
                    zIndex: 2
                  },
                  children: [
                    ce ? /* @__PURE__ */ i(
                      "div",
                      {
                        "data-ident-tier": "leading",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.2em",
                          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                          fontSize: F === 1 ? "clamp(23.28px, min(5.43cqw, 8.25cqh), 62.09px)" : `calc(clamp(23.28px, min(5.43cqw, 8.25cqh), 62.09px) * ${F})`,
                          fontWeight: 200,
                          lineHeight: 1.02,
                          letterSpacing: "0.02em",
                          color: "#15246B",
                          textShadow: "none",
                          pointerEvents: "none"
                        },
                        children: $(z, 0, X, "#15246B")
                      }
                    ) : null,
                    /* @__PURE__ */ i(
                      "div",
                      {
                        "data-ident-tier": "trailing",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.2em",
                          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                          fontSize: F === 1 ? "clamp(34px, min(8.3cqw, 12.8cqh), 100px)" : `calc(clamp(34px, min(8.3cqw, 12.8cqh), 100px) * ${F})`,
                          fontWeight: C,
                          lineHeight: 0.92,
                          letterSpacing: "-0.04em",
                          color: y,
                          textShadow: y === "#FFFFFF" ? "0 8px 28px rgba(15, 23, 42, 0.28)" : "none",
                          pointerEvents: "none",
                          zIndex: 3
                        },
                        children: $(re, z.length, X, y)
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        M ? /* @__PURE__ */ i(
          "div",
          {
            ref: W,
            "data-movieclip": "ident-products-wrapper",
            style: {
              position: "absolute",
              inset: 0,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "clamp(12px, 3cqmin, 28px)",
              boxSizing: "border-box",
              pointerEvents: "none",
              opacity: 0,
              willChange: "transform, opacity",
              zIndex: 4
            },
            children: /* @__PURE__ */ i("div", { "data-ident-stage-panel": "true", children: /* @__PURE__ */ i(
              "div",
              {
                "data-ident-products": "true",
                role: "group",
                "aria-label": "Modern Techstack",
                children: oe.map((e, n) => {
                  const o = ne === n;
                  return /* @__PURE__ */ _(
                    "button",
                    {
                      type: "button",
                      "data-ident-product-btn": "true",
                      onMouseEnter: () => Y(n),
                      onMouseLeave: () => Y(null),
                      onClick: () => {
                        typeof window < "u" && window.location.assign(e.url);
                      },
                      style: {
                        display: "inline-flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "0.45rem",
                        minHeight: "44px",
                        minWidth: "180px",
                        padding: "clamp(12px, 2cqmin, 18px) clamp(20px, 3cqw, 32px)",
                        borderRadius: "14px",
                        border: "1px solid rgba(255, 255, 255, 0.92)",
                        backgroundColor: o ? "#FFFFFF" : "rgba(255, 255, 255, 0.92)",
                        color: o ? "#3858e9" : "#15246B",
                        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                        fontWeight: 700,
                        fontSize: "clamp(13px, 1.7cqw, 15px)",
                        lineHeight: 1.2,
                        cursor: "pointer",
                        boxShadow: o ? "0 14px 32px rgba(15, 23, 42, 0.28)" : "0 8px 22px rgba(15, 23, 42, 0.18)",
                        transform: o ? "translateY(-2px)" : "translateY(0)",
                        transition: "transform 0.15s ease, box-shadow 0.15s ease, color 0.15s ease, background-color 0.15s ease",
                        boxSizing: "border-box"
                      },
                      children: [
                        e.icon,
                        /* @__PURE__ */ i("span", { children: e.label })
                      ]
                    },
                    e.label
                  );
                })
              }
            ) })
          }
        ) : null
      ]
    }
  );
}
const N = {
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
function be(d) {
  const p = d.container, u = he(p);
  let s = {
    ...N.defaultProps,
    ...d.props,
    onComplete: () => {
      var c;
      (c = d.onComplete) == null || c.call(d), d.dispatchEvent("flash:complete", { id: N.id });
    }
  };
  const a = (c) => {
    u.render(t.createElement(Fe, c));
  };
  return a(s), {
    play() {
      s = { ...s, autoPlay: !0 }, a(s);
    },
    pause() {
      s = { ...s, autoPlay: !1, loop: !1 }, a(s);
    },
    stop() {
      s = { ...s, autoPlay: !1, loop: !1 }, a(s);
    },
    destroy() {
      try {
        u.unmount();
      } catch (c) {
        console.warn("[IdentMovie] Error during root unmount:", c);
      }
    },
    setProps(c) {
      s = {
        ...s,
        ...c
      }, a(s);
    }
  };
}
const Ce = {
  manifest: N,
  mount: be
};
var U;
typeof window < "u" && ((U = window.FlashPlayer) == null || U.registerMovie(Ce));
export {
  Ce as default,
  Ce as definition,
  N as manifest,
  be as mount
};
