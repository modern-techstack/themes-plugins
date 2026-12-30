var h1 = Object.defineProperty;
var f1 = (t, e, i) => e in t ? h1(t, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : t[e] = i;
var Oe = (t, e, i) => f1(t, typeof e != "symbol" ? e + "" : e, i);
const Q0 = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Q0)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var Jt;
const N = ((Jt = Q0.React) == null ? void 0 : Jt.default) ?? Q0.React, _0 = N.Children;
N.Component;
N.Fragment;
N.Profiler;
N.PureComponent;
N.StrictMode;
N.Suspense;
const y1 = N.cloneElement;
N.createContext;
N.createElement;
N.createRef;
const re = N.forwardRef, $0 = N.isValidElement;
N.lazy;
N.memo;
N.startTransition;
N.use;
N.useActionState;
const le = N.useCallback;
N.useContext;
N.useDebugValue;
N.useDeferredValue;
const Q = N.useEffect, v0 = N.useId, x1 = N.useImperativeHandle;
N.useInsertionEffect;
N.useLayoutEffect;
const c0 = N.useMemo;
N.useOptimistic;
N.useReducer;
const j = N.useRef, M = N.useState, g1 = N.useSyncExternalStore;
N.useTransition;
N.version;
const O0 = globalThis.__MODERN_FLASH_RUNTIME__;
if (!O0)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var It;
const Tt = ((It = O0.ReactDOMClient) == null ? void 0 : It.default) ?? O0.ReactDOMClient, k1 = Tt.createRoot;
Tt.hydrateRoot;
const Zt = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Zt)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const et = Zt.ReactJSXRuntime, y0 = et.Fragment, o = et.jsx, u = et.jsxs, jt = globalThis.__MODERN_FLASH_RUNTIME__;
if (!jt)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const Xe = jt.gsap, O = Xe, w1 = ({
  size: t = 64,
  color: e = "#1D70B8",
  className: i,
  style: r
}) => /* @__PURE__ */ o(
  "svg",
  {
    width: t,
    height: t,
    viewBox: "0 0 64 60",
    fill: e,
    xmlns: "http://www.w3.org/2000/svg",
    className: i,
    style: { display: "inline-block", verticalAlign: "middle", flexShrink: 0, ...r },
    "aria-hidden": "true",
    children: /* @__PURE__ */ u("g", { className: "govuk-logo-crown", children: [
      /* @__PURE__ */ o("circle", { cx: "20", cy: "17.6", r: "3.7" }),
      /* @__PURE__ */ o("circle", { cx: "10.2", cy: "23.5", r: "3.7" }),
      /* @__PURE__ */ o("circle", { cx: "3.7", cy: "33.2", r: "3.7" }),
      /* @__PURE__ */ o("circle", { cx: "31.7", cy: "30.6", r: "3.7" }),
      /* @__PURE__ */ o("circle", { cx: "43.3", cy: "17.6", r: "3.7" }),
      /* @__PURE__ */ o("circle", { cx: "53.2", cy: "23.5", r: "3.7" }),
      /* @__PURE__ */ o("circle", { cx: "59.7", cy: "33.2", r: "3.7" }),
      /* @__PURE__ */ o("path", { d: "M33.1,9.8c.2-.1.3-.3.5-.5l4.6,2.4v-6.8l-4.6,1.5c-.1-.2-.3-.3-.5-.5l1.9-5.9h-6.7l1.9,5.9c-.2.1-.3.3-.5.5l-4.6-1.5v6.8l4.6-2.4c.1.2.3.3.5.5l-2.6,8c-.9,2.8,1.2,5.7,4.1,5.7h0c3,0,5.1-2.9,4.1-5.7l-2.6-8ZM37,37.9s-3.4,3.8-4.1,6.1c2.2,0,4.2-.5,6.4-2.8l-.7,8.5c-2-2.8-4.4-4.1-5.7-3.8.1,3.1.5,6.7,5.8,7.2,3.7.3,6.7-1.5,7-3.8.4-2.6-2-4.3-3.7-1.6-1.4-4.5,2.4-6.1,4.9-3.2-1.9-4.5-1.8-7.7,2.4-10.9,3,4,2.6,7.3-1.2,11.1,2.4-1.3,6.2,0,4,4.6-1.2-2.8-3.7-2.2-4.2.2-.3,1.7.7,3.7,3,4.2,1.9.3,4.7-.9,7-5.9-1.3,0-2.4.7-3.9,1.7l2.4-8c.6,2.3,1.4,3.7,2.2,4.5.6-1.6.5-2.8,0-5.3l5,1.8c-2.6,3.6-5.2,8.7-7.3,17.5-7.4-1.1-15.7-1.7-24.5-1.7h0c-8.8,0-17.1.6-24.5,1.7-2.1-8.9-4.7-13.9-7.3-17.5l5-1.8c-.5,2.5-.6,3.7,0,5.3.8-.8,1.6-2.3,2.2-4.5l2.4,8c-1.5-1-2.6-1.7-3.9-1.7,2.3,5,5.2,6.2,7,5.9,2.3-.4,3.3-2.4,3-4.2-.5-2.4-3-3.1-4.2-.2-2.2-4.6,1.6-6,4-4.6-3.7-3.7-4.2-7.1-1.2-11.1,4.2,3.2,4.3,6.4,2.4,10.9,2.5-2.8,6.3-1.3,4.9,3.2-1.8-2.7-4.1-1-3.7,1.6.3,2.3,3.3,4.1,7,3.8,5.4-.5,5.7-4.2,5.8-7.2-1.3-.2-3.7,1-5.7,3.8l-.7-8.5c2.2,2.3,4.2,2.7,6.4,2.8-.7-2.3-4.1-6.1-4.1-6.1h10.6,0Z" })
    ] })
  }
), z0 = {
  hover: {
    squashDuration: 0.06,
    squashScaleX: 1.045,
    squashScaleY: 0.96,
    squashY: -1,
    reboundDuration: 0.42,
    targetScaleX: 1.025,
    targetScaleY: 1.025,
    targetY: -2,
    ease: "elastic.out(1.25, 0.42)"
  },
  press: {
    duration: 0.07,
    scaleX: 1.04,
    scaleY: 0.92,
    y: 1,
    ease: "power2.out"
  },
  activate: {
    squashDuration: 0.055,
    squashScaleX: 1.06,
    squashScaleY: 0.92,
    squashY: 1,
    reboundDuration: 0.48,
    ease: "elastic.out(1.4, 0.35)"
  },
  rest: {
    duration: 0.26,
    ease: "power3.out"
  }
};
function G0() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function T0(t) {
  if (!t) return null;
  if (O.killTweensOf(t), G0())
    return O.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: e } = z0, i = O.timeline();
  return i.to(t, {
    scaleX: e.squashScaleX,
    scaleY: e.squashScaleY,
    y: e.squashY,
    duration: e.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(t, {
    scaleX: e.targetScaleX,
    scaleY: e.targetScaleY,
    y: e.targetY,
    duration: e.reboundDuration,
    ease: e.ease,
    transformOrigin: "center center"
  }), i;
}
function X0(t) {
  if (!t) return null;
  if (O.killTweensOf(t), G0())
    return O.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: e } = z0;
  return O.to(t, {
    scaleX: e.scaleX,
    scaleY: e.scaleY,
    y: e.y,
    duration: e.duration,
    ease: e.ease,
    transformOrigin: "center center"
  });
}
function b1(t, e = !1) {
  if (!t) return null;
  if (O.killTweensOf(t), G0())
    return O.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: i, hover: r } = z0, n = e ? r.targetScaleX : 1, s = e ? r.targetScaleY : 1, c = e ? r.targetY : 0, m = O.timeline();
  return m.to(t, {
    scaleX: i.squashScaleX,
    scaleY: i.squashScaleY,
    y: i.squashY,
    duration: i.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(t, {
    scaleX: n,
    scaleY: s,
    y: c,
    duration: i.reboundDuration,
    ease: i.ease,
    transformOrigin: "center center"
  }), m;
}
function M0(t) {
  if (!t) return null;
  if (O.killTweensOf(t), G0())
    return O.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: e } = z0;
  return O.to(t, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: e.duration,
    ease: e.ease,
    transformOrigin: "center center"
  });
}
const st = {
  techstack: {
    label: "Modern TechStack",
    viewBox: "0 0 512 512",
    renderGraphic: () => /* @__PURE__ */ o(
      "path",
      {
        d: "M161.751395,427.200037 C135.600655,427.200037 113.239878,417.977795 94.6690616,399.533312 C76.0982461,381.088828 66.8760043,358.72805 66.9998013,332.450978 C66.9998013,309.332208 74.2032649,289.182241 88.6051218,272.001078 C103.006979,254.819916 121.072466,244.018523 142.801583,239.5969 L142.801583,278.823011 C131.684361,282.612973 122.588451,289.434905 115.513855,299.288808 C108.439258,309.142709 104.90196,320.196767 104.90196,332.450978 C104.90196,348.242488 110.460571,361.696854 121.577794,372.814077 C132.695018,383.9313 146.086217,389.426745 161.751395,389.300413 C177.416573,389.174081 190.870939,383.61547 202.114495,372.624579 C213.358049,361.633688 218.853495,348.242488 218.600831,332.450978 L218.600831,313.501166 L330.025724,313.501166 C332.552365,310.72186 335.647501,308.447883 339.311132,306.679234 C342.974762,304.910585 346.954223,304.026261 351.249512,304.026261 C359.208433,304.026261 365.904034,306.805566 371.336313,312.364178 C376.768593,317.922789 379.547898,324.61839 379.67423,332.450978 C379.800562,340.283567 377.021257,346.979167 371.336313,352.537779 C365.65137,358.09639 358.955769,360.875695 351.249512,360.875695 C346.827891,360.875695 342.785264,359.991371 339.121633,358.222722 C335.458003,356.454073 332.426033,354.180095 330.025724,351.40079 L254.605473,351.40079 C250.18385,373.256239 239.382457,391.321727 222.201295,405.597251 C205.020132,419.999109 184.870166,427.200037 161.751395,427.200037 Z M351.249512,427.202572 C333.563022,427.202572 317.518848,422.84158 303.116991,414.124667 C288.715134,405.407754 277.471579,393.9747 269.386326,379.825508 L320.171821,379.825508 C324.593444,382.983809 329.457229,385.384119 334.763177,387.026436 C340.069124,388.668752 345.564569,389.426745 351.249512,389.300413 C367.041022,389.300413 380.495389,383.741802 391.612612,372.624579 C402.729835,361.507356 408.22528,348.116156 408.098948,332.450978 C407.972616,316.785801 402.414004,303.331434 391.423114,292.087879 C380.432223,280.844324 367.041022,275.348878 351.249512,275.601543 C344.932909,275.601543 339.058467,276.485867 333.626188,278.254516 C328.193909,280.023166 323.140625,282.612973 318.466338,286.023939 L260.858911,189.948394 C254.16331,188.685073 248.604699,185.526771 244.183076,180.473488 C239.761454,175.420204 237.550642,169.229933 237.550642,161.902672 C237.550642,153.943751 240.329948,147.248151 245.888559,141.815872 C251.447171,136.383592 258.142771,133.604287 265.97536,133.477955 C273.807949,133.351622 280.503549,136.130928 286.062161,141.815872 C291.620772,147.500815 294.400078,154.196416 294.400078,161.902672 L294.400078,165.882132 C294.400078,166.892789 294.084247,168.282442 293.452587,170.051091 L334.573679,239.217904 C337.10032,238.586243 339.81646,238.207247 342.722098,238.080916 C345.627735,237.954584 348.470207,237.828252 351.249512,237.70192 C377.400253,237.70192 399.761031,246.924161 418.331846,265.368645 C436.77633,283.93946 445.998571,306.300238 445.998571,332.450978 C445.998571,358.601718 436.77633,380.962496 418.331846,399.533312 C399.887363,418.104127 377.526585,427.326369 351.249512,427.202572 Z M161.751395,360.875695 C153.792474,360.875695 147.096874,358.09639 141.664594,352.537779 C136.232316,346.979167 133.45301,340.283567 133.326678,332.450978 C133.326678,325.502713 135.537489,319.50194 139.959111,314.448657 C144.380734,309.395374 149.749847,306.11074 156.066452,304.594755 L200.598509,230.690489 C191.502599,222.099907 184.301671,211.86701 178.995724,199.991794 C173.689777,188.116579 171.099969,175.420204 171.226301,161.902672 C171.226301,135.751932 180.448543,113.391154 198.893026,94.8203385 C217.337509,76.2495229 239.698288,67.0272813 265.97536,67.1510782 C292.252432,67.2799454 314.61321,76.5021872 333.057694,94.8203385 C351.502177,113.391154 360.724419,135.751932 360.724419,161.902672 L322.824796,161.902672 C322.824796,146.111163 317.266184,132.656796 306.148961,121.539573 C295.031738,110.42235 281.640538,104.926905 265.97536,105.053237 C250.310182,105.179569 236.918982,110.73818 225.801759,121.729071 C214.684536,132.719962 209.125924,146.111163 209.125924,161.902672 C209.125924,175.420204 213.231717,187.358586 221.443303,197.717816 C229.654888,208.077047 240.077284,214.583148 252.710491,217.236123 L188.849626,323.923562 C189.481287,325.56588 189.860283,327.018699 189.986615,328.28202 C190.112947,329.54534 190.176113,330.934993 190.176113,332.450978 C190.176113,340.409899 187.396807,347.105499 181.838195,352.537779 C176.279585,357.970058 169.583984,360.749363 161.751395,360.875695 Z",
        fill: "currentColor",
        fillRule: "nonzero"
      }
    )
  },
  wordpress: {
    label: "Modern WordPress",
    viewBox: "0 0 512 512",
    renderGraphic: () => /* @__PURE__ */ o(
      "path",
      {
        d: "M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",
        fill: "currentColor",
        fillRule: "nonzero"
      }
    )
  },
  flash: {
    label: "Modern Flash",
    viewBox: "0 0 512 512",
    renderGraphic: () => /* @__PURE__ */ o("g", { transform: "translate(157.4094, 52.4107)", fill: "currentColor", children: /* @__PURE__ */ o("polygon", { points: "158.526963 14.2437785 112.614165 156.068734 195.038135 156.068734 43.1846748 412.893369 86.466182 200.551267 3.74341148 200.551267 80.7438896 14.2437785" }) })
  },
  publishing: {
    label: "Modern Publishing",
    viewBox: "0 0 100 100",
    renderGraphic: () => /* @__PURE__ */ u("g", { transform: "translate(23.3334, 28.6668)", fill: "currentColor", children: [
      /* @__PURE__ */ o("path", { d: "M0,0 L14.66685,0 C20.53359,0 25.33365,4.80006 25.33365,10.6668 L25.33365,42.6672 C22.40028,41.06718 18.6669,40.0005 14.66685,40.0005 L0,40.0005 L0,0 Z" }),
      /* @__PURE__ */ o("path", { d: "M53.334,0 L38.66715,0 C32.80041,0 28.00035,4.80006 28.00035,10.6668 L28.00035,42.6672 C30.93372,41.06718 34.6671,40.0005 38.66715,40.0005 L53.334,40.0005 L53.334,0 Z" })
    ] })
  }
};
function C1({
  property: t = "techstack",
  mode: e = "light",
  text: i,
  color: r,
  size: n = 48,
  className: s,
  style: c
}) {
  const m = st[t] ?? st.techstack, l = i ?? m.label, d = l.trim().split(/\s+/), p = d.length > 1 ? d[0] : "", a = d.length > 1 ? d.slice(1).join(" ") : d[0] || "", h = e === "light", C = h ? "#FFFFFF" : "var(--mpw-color-charcoal-1, #1e1e1e)", k = r ?? (h ? "#FFFFFF" : "var(--mpw-color-blueberry-1, #3858e9)"), b = Math.round(n * 2.1), g = Math.max(18, Math.round(n * 0.46)), J = Math.max(28, Math.round(n * 0.82));
  return /* @__PURE__ */ u(
    "div",
    {
      className: s,
      "aria-label": l,
      style: {
        position: "absolute",
        left: "50%",
        top: "50%",
        transform: "translate(-50%, -50%)",
        display: "flex",
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: Math.max(14, Math.round(n * 0.28)),
        userSelect: "none",
        ...c
      },
      children: [
        /* @__PURE__ */ o(
          "svg",
          {
            "data-logo-icon": "true",
            width: b,
            height: b,
            viewBox: m.viewBox,
            "aria-hidden": "true",
            style: {
              flexShrink: 0,
              display: "block",
              overflow: "visible",
              color: k,
              filter: h ? "drop-shadow(0 10px 28px rgba(15, 23, 42, 0.28))" : void 0
            },
            children: m.renderGraphic()
          }
        ),
        /* @__PURE__ */ u(
          "div",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              justifyContent: "center",
              fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
              color: C,
              textShadow: h ? "0 8px 28px rgba(15, 23, 42, 0.28)" : "none"
            },
            children: [
              p ? /* @__PURE__ */ o(
                "span",
                {
                  "data-logo-leading": "true",
                  style: {
                    display: "inline-block",
                    fontSize: g,
                    fontWeight: 200,
                    lineHeight: 1.02,
                    letterSpacing: "0.02em",
                    whiteSpace: "nowrap"
                  },
                  children: p
                }
              ) : null,
              /* @__PURE__ */ o(
                "span",
                {
                  "data-logo-trailing": "true",
                  style: {
                    display: "inline-block",
                    fontSize: J,
                    fontWeight: 800,
                    lineHeight: 0.92,
                    letterSpacing: "-0.04em",
                    whiteSpace: "nowrap"
                  },
                  children: a
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const M1 = "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 L231.719826,93.0257201 Z M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 L232.110696,89 Z M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 L175.724742,132.41536 Z M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 L270,115 Z", lt = M1, P = {
  palette: {
    primary: "#3858E9",
    primaryHover: "#4f6cf0",
    primaryGlow: "rgba(56, 88, 233, 0.45)",
    secondary: "#FFFFFF",
    secondaryHover: "#f5f5f7",
    surfaceFrosted: "rgba(255, 255, 255, 0.08)",
    textPrimary: "#000000",
    border: "rgba(0, 0, 0, 0.16)",
    borderLight: "rgba(0, 0, 0, 0.12)",
    focusRing: "rgba(56, 88, 233, 0.55)"
  },
  spacing: {
    md: "16px"
  },
  typography: {
    fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif',
    monoFontFamily: 'SF Mono, Menlo, Monaco, Consolas, "Courier New", monospace',
    weights: {
      semibold: 600,
      bold: 700
    }
  },
  radii: {
    md: "12px",
    lg: "18px",
    pill: "9999px"
  },
  shadows: {
    subtle: "0 2px 8px rgba(0, 0, 0, 0.24)",
    elevated: "0 8px 32px rgba(0, 0, 0, 0.38)",
    glow: "0 4px 20px rgba(255, 255, 255, 0.55)",
    insetBevel: "inset 0 1px 1px rgba(255, 255, 255, 0.45)"
  }
}, We = re(function({
  variant: e = "primary",
  size: i = "fat",
  label: r,
  children: n,
  onClick: s,
  className: c,
  style: m,
  disabled: l = !1,
  ariaLabel: d,
  leadingIcon: p,
  trailingIcon: a,
  selected: h = !1,
  onMouseEnter: C,
  onMouseLeave: k
}, b) {
  const [g, J] = M(!1), [F, w] = M(!1), [q, ee] = M(!1), v = j(null), oe = j(h), Y = le(
    (V) => {
      v.current = V, typeof b == "function" ? b(V) : b && (b.current = V);
    },
    [b]
  );
  Q(() => {
    const V = oe.current;
    oe.current = h, !(l || !v.current) && (h && !V ? T0(v.current) : !h && V && !g && M0(v.current));
  }, [h, l, g]), Q(() => () => {
    v.current && O.killTweensOf(v.current);
  }, []);
  const X = {
    sm: {
      minHeight: "36px",
      padding: "8px 18px",
      fontSize: "14px",
      fontWeight: 600,
      letterSpacing: "-0.012em",
      gap: "6px"
    },
    md: {
      minHeight: "44px",
      padding: "10px 24px",
      fontSize: "16px",
      fontWeight: 600,
      letterSpacing: "-0.016em",
      gap: "8px"
    },
    lg: {
      minHeight: "52px",
      padding: "12px 28px",
      fontSize: "17px",
      fontWeight: 700,
      letterSpacing: "-0.020em",
      gap: "10px"
    },
    fat: {
      minHeight: "56px",
      padding: "14px 32px",
      fontSize: "18px",
      fontWeight: 700,
      letterSpacing: "-0.024em",
      gap: "12px"
    }
  }, H = X[i] ?? X.fat, { palette: z, shadows: _ } = P, D = h || g || F;
  let G = z.primary, ie = z.secondary, se = "1px solid rgba(255, 255, 255, 0.16)", ce = `0 3px 12px ${z.primaryGlow}, ${_.insetBevel}`;
  e === "primary" ? l ? (G = "rgba(56, 88, 233, 0.3)", ie = "rgba(255, 255, 255, 0.5)", se = "1px solid rgba(255, 255, 255, 0.08)", ce = "none") : D ? (G = z.secondary, ie = z.textPrimary, ce = `${_.glow}, ${_.insetBevel}`) : G = `linear-gradient(180deg, ${z.primaryHover} 0%, ${z.primary} 100%)` : e === "secondary" ? (ie = z.textPrimary, G = D ? z.secondaryHover : z.secondary, se = `1px solid ${z.borderLight}`, ce = D ? _.glow : _.subtle) : e === "frosted" ? (G = D ? "rgba(255, 255, 255, 0.24)" : z.surfaceFrosted, se = `1px solid ${z.border}`, ce = _.elevated) : e === "outline" && (G = D ? z.secondary : "transparent", ie = D ? z.textPrimary : z.secondary, se = `2px solid ${z.primary}`, ce = "none"), q && !l && (ce = `${ce ? `${ce}, ` : ""}0 0 0 4px ${P.palette.focusRing}`);
  const ye = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: H.minHeight,
    padding: H.padding,
    borderRadius: P.radii.pill,
    fontFamily: P.typography.headlineFontFamily,
    fontSize: H.fontSize,
    fontWeight: H.fontWeight,
    letterSpacing: H.letterSpacing,
    lineHeight: 1.2,
    color: l && e !== "primary" ? "rgba(0, 0, 0, 0.35)" : ie,
    background: G,
    border: se,
    boxShadow: ce,
    transformOrigin: "center center",
    willChange: "transform",
    gap: H.gap,
    cursor: l ? "not-allowed" : "pointer",
    outline: "none",
    userSelect: "none",
    WebkitUserSelect: "none",
    WebkitTapHighlightColor: "transparent",
    transition: "background 0.16s ease, box-shadow 0.16s ease, border-color 0.16s ease",
    textDecoration: "none",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    boxSizing: "border-box",
    ...m
  };
  return /* @__PURE__ */ u(
    "button",
    {
      ref: Y,
      type: "button",
      className: `modern-flash-theme-apple-button ${c ?? ""}`.trim(),
      style: ye,
      onClick: () => {
        l || (b1(v.current, g || h), s == null || s());
      },
      onMouseEnter: (V) => {
        l || (J(!0), T0(v.current)), C == null || C(V);
      },
      onMouseLeave: (V) => {
        J(!1), w(!1), !l && !h && M0(v.current), k == null || k(V);
      },
      onMouseDown: () => {
        l || (w(!0), X0(v.current));
      },
      onMouseUp: () => {
        l || w(!1);
      },
      onKeyDown: (V) => {
        !l && (V.key === "Enter" || V.key === " ") && (w(!0), X0(v.current));
      },
      onKeyUp: (V) => {
        !l && (V.key === "Enter" || V.key === " ") && w(!1);
      },
      onFocus: (V) => ee(!0),
      onBlur: () => ee(!1),
      disabled: l,
      role: h !== void 0 ? "menuitem" : void 0,
      "aria-selected": h,
      "aria-label": d ?? (typeof r == "string" ? r : void 0),
      children: [
        p && /* @__PURE__ */ o("span", { style: { display: "inline-flex", alignItems: "center" }, children: p }),
        /* @__PURE__ */ o(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: r ?? n
          }
        ),
        a && /* @__PURE__ */ o("span", { style: { display: "inline-flex", alignItems: "center" }, children: a })
      ]
    }
  );
}), H0 = Math.PI / 180, vt = [
  {
    id: "front",
    center: { x: 0, y: 0, z: -1 },
    normal: { x: 0, y: 0, z: -1 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "back",
    center: { x: 0, y: 0, z: 1 },
    normal: { x: 0, y: 0, z: 1 },
    u: { x: -1, y: 0, z: 0 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "right",
    center: { x: 1, y: 0, z: 0 },
    normal: { x: 1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: 1 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "left",
    center: { x: -1, y: 0, z: 0 },
    normal: { x: -1, y: 0, z: 0 },
    u: { x: 0, y: 0, z: -1 },
    v: { x: 0, y: 1, z: 0 }
  },
  {
    id: "top",
    center: { x: 0, y: -1, z: 0 },
    normal: { x: 0, y: -1, z: 0 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 0, z: -1 }
  },
  {
    id: "bottom",
    center: { x: 0, y: 1, z: 0 },
    normal: { x: 0, y: 1, z: 0 },
    u: { x: 1, y: 0, z: 0 },
    v: { x: 0, y: 0, z: 1 }
  }
], ct = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, V0 = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, R1 = L1({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function a0(t, e) {
  return { x: t.x + e.x, y: t.y + e.y, z: t.z + e.z };
}
function x0(t, e) {
  return { x: t.x - e.x, y: t.y - e.y, z: t.z - e.z };
}
function P0(t, e) {
  return { x: t.x * e, y: t.y * e, z: t.z * e };
}
function dt(t, e) {
  return t.x * e.x + t.y * e.y + t.z * e.z;
}
function L1(t) {
  const e = Math.hypot(t.x, t.y, t.z);
  return e === 0 ? { x: 0, y: 0, z: -1 } : { x: t.x / e, y: t.y / e, z: t.z / e };
}
function w0(t, e) {
  const i = e.rx * H0, r = e.ry * H0, n = e.rz * H0, s = Math.cos(i), c = Math.sin(i), m = Math.cos(r), l = Math.sin(r), d = Math.cos(n), p = Math.sin(n), a = t.y * s - t.z * c, h = t.y * c + t.z * s, C = t.x, k = C * m + h * l, b = -C * l + h * m, g = a, J = k * d - g * p, F = k * p + g * d;
  return { x: J, y: F, z: b };
}
function s0(t, e) {
  const i = Math.max(1, e.distance + t.z), r = e.focalLength / i;
  return {
    x: e.cx + t.x * r,
    y: e.cy + t.y * r
  };
}
function Z0(t, e, i) {
  return {
    x: t.x + (e.x - t.x) * i,
    y: t.y + (e.y - t.y) * i
  };
}
function S1(t, e = 0.14) {
  const i = Math.max(0, Math.min(0.35, e));
  if (i === 0) {
    const [s, c, m, l] = t;
    return `M${s.x.toFixed(2)},${s.y.toFixed(2)} L${c.x.toFixed(2)},${c.y.toFixed(2)} L${m.x.toFixed(2)},${m.y.toFixed(2)} L${l.x.toFixed(2)},${l.y.toFixed(2)} Z`;
  }
  const r = t.map((s, c) => {
    const m = t[(c + 3) % 4], l = t[(c + 1) % 4];
    return {
      curr: s,
      inPt: Z0(s, m, i),
      outPt: Z0(s, l, i)
    };
  }), n = [
    `M${r[0].outPt.x.toFixed(2)},${r[0].outPt.y.toFixed(2)}`
  ];
  for (let s = 1; s <= 4; s++) {
    const c = r[s % 4];
    n.push(`L${c.inPt.x.toFixed(2)},${c.inPt.y.toFixed(2)}`), n.push(
      `Q${c.curr.x.toFixed(2)},${c.curr.y.toFixed(2)} ${c.outPt.x.toFixed(2)},${c.outPt.y.toFixed(2)}`
    );
  }
  return n.push("Z"), n.join(" ");
}
function pt(t, e) {
  const i = t.x - e.x, r = t.y - e.y;
  return i * i + r * r;
}
function E1(t, e = 0.14) {
  const i = Math.max(0, Math.min(0.35, e));
  if (i === 0 || t.length < 2)
    return [];
  const r = /* @__PURE__ */ new Map();
  for (const s of t)
    for (let c = 0; c < 4; c++) {
      const m = s.corners[c], l = s.corners[(c + 3) % 4], d = s.corners[(c + 1) % 4], p = `${Math.round(m.x * 10)},${Math.round(m.y * 10)}`, a = {
        face: s,
        curr: m,
        inPt: Z0(m, l, i),
        outPt: Z0(m, d, i)
      }, h = r.get(p);
      h ? h.push(a) : r.set(p, [a]);
    }
  const n = [];
  for (const [s, c] of r.entries())
    if (c.length === 2) {
      const [m, l] = c, d = [m.inPt, m.outPt], p = [l.inPt, l.outPt];
      let a = 0, h = 0, C = 1 / 0;
      for (let F = 0; F < 2; F++)
        for (let w = 0; w < 2; w++) {
          const q = pt(d[F], p[w]);
          q < C && (C = q, a = F, h = w);
        }
      const k = d[a], b = d[1 - a], g = p[1 - h], J = m.curr;
      n.push({
        key: `bevel-2-${s}`,
        path: `M${b.x.toFixed(2)},${b.y.toFixed(2)} Q${J.x.toFixed(2)},${J.y.toFixed(2)} ${g.x.toFixed(2)},${g.y.toFixed(2)} L${k.x.toFixed(2)},${k.y.toFixed(2)} Z`,
        lightIntensity: (m.face.lightIntensity + l.face.lightIntensity) / 2,
        primaryFaceId: l.face.id
      });
    } else if (c.length >= 3) {
      const m = [];
      for (const l of c)
        for (const d of [l.inPt, l.outPt])
          m.some((p) => pt(p, d) < 1) || m.push(d);
      if (m.length >= 3) {
        const [l, d, p] = m, a = c.reduce((h, C) => h + C.face.lightIntensity, 0) / c.length;
        n.push({
          key: `bevel-3-${s}`,
          path: `M${l.x.toFixed(2)},${l.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} L${p.x.toFixed(2)},${p.y.toFixed(2)} Z`,
          lightIntensity: a,
          primaryFaceId: c[c.length - 1].face.id
        });
      }
    }
  return n;
}
function J1({
  halfSize: t,
  rotation: e,
  camera: i = V0,
  lightDir: r = R1,
  offset: n = { x: 0, y: 0, z: 0 },
  cornerRatio: s = 0.14
}) {
  const c = { x: 0, y: 0, z: -i.distance }, m = [];
  for (const l of vt) {
    const d = w0(l.normal, e), p = w0(l.u, e), a = w0(l.v, e), h = a0(
      P0(w0(l.center, e), t),
      n
    ), C = x0(c, h);
    if (!(dt(d, C) > 0))
      continue;
    const b = P0(p, t), g = P0(a, t), J = x0(x0(h, b), g), F = x0(a0(h, b), g), w = a0(a0(h, b), g), q = a0(x0(h, b), g), ee = s0(J, i), v = s0(F, i), oe = s0(w, i), Y = s0(q, i), X = s0(h, i), H = s0(a0(h, b), i), z = s0(a0(h, g), i), _ = (H.x - X.x) / 50, D = (H.y - X.y) / 50, G = (z.x - X.x) / 50, ie = (z.y - X.y) / 50, se = X.x - 50 * _ - 50 * G, ce = X.y - 50 * D - 50 * ie, ye = `matrix(${_.toFixed(4)}, ${D.toFixed(4)}, ${G.toFixed(4)}, ${ie.toFixed(4)}, ${se.toFixed(2)}, ${ce.toFixed(2)})`, V = `${ee.x.toFixed(2)},${ee.y.toFixed(2)} ${v.x.toFixed(2)},${v.y.toFixed(2)} ${oe.x.toFixed(2)},${oe.y.toFixed(2)} ${Y.x.toFixed(2)},${Y.y.toFixed(2)}`, Ye = [ee, v, oe, Y], He = S1(Ye, s), e0 = dt(d, r), Pe = Math.max(0.84, Math.min(1, 0.9 + e0 * 0.14));
    m.push({
      id: l.id,
      corners: Ye,
      pointsString: V,
      roundedPath: He,
      center: X,
      depth: h.z,
      normal: d,
      lightIntensity: Pe,
      svgMatrix: ye,
      visible: !0
    });
  }
  return m.sort((l, d) => d.depth - l.depth), m;
}
function K0(t) {
  let e = "front", i = 1 / 0;
  for (const r of vt) {
    const n = w0(r.normal, t);
    n.z < i && (i = n.z, e = r.id);
  }
  return e;
}
function mt(t, e) {
  const i = t.replace("#", "").trim(), r = i.length === 3 ? i.split("").map((l) => l + l).join("") : i;
  if (!/^[0-9a-fA-F]{6}$/.test(r))
    return t;
  const n = (l) => Math.max(0, Math.min(255, Math.round(l))), s = n(parseInt(r.slice(0, 2), 16) * e), c = n(parseInt(r.slice(2, 4), 16) * e), m = n(parseInt(r.slice(4, 6), 16) * e);
  return `rgb(${s}, ${c}, ${m})`;
}
const Ue = ({ card: t, ...e }, i) => /* @__PURE__ */ o("svg", { ...e, viewBox: "0 0 15 25", children: i });
function ut(t) {
  let e = "#000000", i = "A";
  const { card: r } = t;
  switch (r && (r.color && (e = r.color), r.rank && (i = r.rank)), i) {
    case "A":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return Ue(
        t,
        /* @__PURE__ */ u("g", { fill: e, children: [
          /* @__PURE__ */ o("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ o("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return Ue(
        t,
        /* @__PURE__ */ u("g", { fill: e, children: [
          /* @__PURE__ */ o("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ o("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ o("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return Ue(
        t,
        /* @__PURE__ */ o("g", { fill: e, children: /* @__PURE__ */ o("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const S0 = ({ card: t, ...e }, i) => /* @__PURE__ */ o("svg", { ...e, viewBox: "0 0 512 512", children: i });
function I1(t) {
  let e = "#000000", i = "S";
  const { card: r } = t;
  switch (r && (r.color && (e = r.color), r.suit && (i = r.suit)), i) {
    case "S":
      return S0(
        t,
        /* @__PURE__ */ o(
          "path",
          {
            fill: e,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return S0(
        t,
        /* @__PURE__ */ o(
          "path",
          {
            fill: e,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return S0(
        t,
        /* @__PURE__ */ o(
          "path",
          {
            fill: e,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return S0(
        t,
        /* @__PURE__ */ o(
          "path",
          {
            fill: e,
            d: "M347.97423,74.2989484 C319.101343,65.3594106 274.241448,81.0867174 257.773071,146.37859 C256.384506,149.952558 254.931142,149.878677 253.635148,146.249299 C229.844407,80.098566 190.631342,65.6549325 163.072962,74.2989484 C122.249162,87.4404385 89.1735522,135.998383 92.191366,197.974869 C93.0059906,306.117418 190.011116,360.576566 255.532853,464 C320.999048,360.576566 419.096511,306.274414 419.401995,197.651642 C425.048825,135.037936 389.899625,87.1910919 347.97423,74.2989484"
          }
        )
      );
    default:
      return null;
  }
}
const F1 = {
  1: [[50, 50]],
  2: [
    [28, 28],
    [72, 72]
  ],
  3: [
    [26, 26],
    [50, 50],
    [74, 74]
  ],
  4: [
    [28, 28],
    [72, 28],
    [28, 72],
    [72, 72]
  ],
  5: [
    [27, 27],
    [73, 27],
    [50, 50],
    [27, 73],
    [73, 73]
  ],
  6: [
    [28, 24],
    [72, 24],
    [28, 50],
    [72, 50],
    [28, 76],
    [72, 76]
  ]
}, T1 = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, Z1 = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, j1 = {
  9: [
    { x: 32, y: 17 },
    { x: 56, y: 17 },
    { x: 32, y: 34 },
    { x: 56, y: 34 },
    { x: 44, y: 44 },
    { x: 32, y: 54, invert: !0 },
    { x: 56, y: 54, invert: !0 },
    { x: 32, y: 71, invert: !0 },
    { x: 56, y: 71, invert: !0 }
  ],
  10: [
    { x: 31, y: 16 },
    { x: 57, y: 16 },
    { x: 44, y: 25 },
    { x: 31, y: 34 },
    { x: 57, y: 34 },
    { x: 31, y: 54, invert: !0 },
    { x: 57, y: 54, invert: !0 },
    { x: 44, y: 63, invert: !0 },
    { x: 31, y: 72, invert: !0 },
    { x: 57, y: 72, invert: !0 }
  ]
};
function E0({
  suit: t,
  color: e,
  x: i,
  y: r,
  size: n,
  invert: s = !1
}) {
  const c = t === "S" !== s, m = i + n / 2, l = r + n / 2;
  return /* @__PURE__ */ o("g", { transform: c ? `rotate(180 ${m} ${l})` : void 0, children: /* @__PURE__ */ o(
    I1,
    {
      card: { rank: "A", suit: t, color: e },
      x: i,
      y: r,
      width: n,
      height: n
    }
  ) });
}
function v1({
  faceId: t,
  value: e,
  lightIntensity: i,
  pipColor: r
}) {
  if (typeof e == "object" && e !== null) {
    if (e.render)
      return /* @__PURE__ */ o(y0, { children: e.render({ faceId: t, lightIntensity: i, pipColor: e.pipColor ?? r }) });
    const m = e.color ?? r ?? "#0F172A";
    return /* @__PURE__ */ u("g", { children: [
      /* @__PURE__ */ o(
        "rect",
        {
          x: "8",
          y: "8",
          width: "84",
          height: "84",
          rx: "10",
          fill: "none",
          stroke: m,
          strokeOpacity: "0.18",
          strokeWidth: "2"
        }
      ),
      e.label && /* @__PURE__ */ o(
        "text",
        {
          x: "50",
          y: e.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: m,
          fontSize: e.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: e.label
        }
      ),
      e.sublabel && /* @__PURE__ */ o(
        "text",
        {
          x: "50",
          y: "78",
          textAnchor: "middle",
          fill: m,
          fillOpacity: "0.72",
          fontSize: "12",
          fontWeight: "700",
          letterSpacing: "1.2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: e.sublabel
        }
      )
    ] });
  }
  if (typeof e == "number") {
    const m = F1[e], l = e === 1, d = r ?? (l ? "#DC2626" : "#0F172A"), p = l ? 13.5 : 8.5;
    return /* @__PURE__ */ o("g", { children: m.map(([a, h], C) => /* @__PURE__ */ u("g", { children: [
      /* @__PURE__ */ o("circle", { cx: a, cy: h, r: p, fill: d }),
      /* @__PURE__ */ o(
        "circle",
        {
          cx: a - p * 0.25,
          cy: h - p * 0.25,
          r: p * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, C)) });
  }
  const n = Z1[e], s = r ?? n.accent, c = { rank: e, suit: n.suit, color: s };
  return /* @__PURE__ */ u("g", { children: [
    /* @__PURE__ */ o(ut, { card: c, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ o(E0, { suit: n.suit, color: s, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ u("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ o(ut, { card: c, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ o(E0, { suit: n.suit, color: s, x: 10.75, y: 28.5, size: 10 })
    ] }),
    e === "A" && /* @__PURE__ */ o(E0, { suit: n.suit, color: s, x: 24, y: 24, size: 52 }),
    (e === "K" || e === "Q" || e === "J") && /* @__PURE__ */ o("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ o(
      "path",
      {
        d: T1[e],
        fill: s,
        fillRule: "nonzero"
      }
    ) }),
    (e === "9" || e === "10") && /* @__PURE__ */ o("g", { children: j1[e].map((m, l) => /* @__PURE__ */ o(
      E0,
      {
        suit: n.suit,
        color: s,
        x: m.x,
        y: m.y,
        size: 12,
        invert: m.invert
      },
      l
    )) })
  ] });
}
const ht = "M122.59,25.00 L150.32,25.00 Q159.38,25.00 163.90,28.19 Q168.41,31.38 168.41,37.28 Q168.41,43.34 163.49,46.75 Q158.57,50.16 148.48,50.16 L139.35,50.16 L139.35,65.00 L122.59,65.00 L122.59,25.00 Z M139.35,42.05 L143.43,42.05 Q148.26,42.05 150.21,40.81 Q152.16,39.57 152.16,37.63 Q152.16,35.75 150.47,34.44 Q148.78,33.13 144.10,33.13 L139.35,33.13 L139.35,42.05 Z M183.14,45.03 Q183.14,35.23 190.51,29.77 Q197.88,24.32 211.03,24.32 Q224.51,24.32 231.80,29.68 Q239.09,35.04 239.09,44.70 Q239.09,51.71 235.91,56.20 Q232.72,60.69 226.70,63.19 Q220.68,65.68 211.69,65.68 Q202.55,65.68 196.57,63.53 Q190.58,61.37 186.86,56.71 Q183.14,52.04 183.14,45.03 Z M199.83,45.08 Q199.83,51.14 202.87,53.79 Q205.91,56.43 211.14,56.43 Q216.52,56.43 219.46,53.84 Q222.41,51.25 222.41,44.54 Q222.41,38.89 219.33,36.28 Q216.26,33.68 210.99,33.68 Q205.94,33.68 202.89,36.32 Q199.83,38.97 199.83,45.08 Z M256.26,25.00 L272.95,25.00 L272.95,40.12 L290.44,25.00 L312.62,25.00 L292.95,40.09 L313.50,65.00 L292.95,65.00 L281.57,48.55 L272.95,55.23 L272.95,65.00 L256.26,65.00 L256.26,25.00 Z M327.09,25.00 L371.81,25.00 L371.81,33.54 L343.82,33.54 L343.82,39.90 L369.79,39.90 L369.79,48.06 L343.82,48.06 L343.82,55.94 L372.62,55.94 L372.62,65.00 L327.09,65.00 L327.09,25.00 Z M389.93,65.00 L389.93,25.00 L417.74,25.00 Q425.48,25.00 429.57,25.98 Q433.66,26.96 436.16,29.62 Q438.67,32.29 438.67,36.11 Q438.67,39.43 436.75,41.85 Q434.84,44.26 431.48,45.76 Q429.35,46.72 425.63,47.35 Q428.61,48.08 429.97,48.82 Q430.89,49.31 432.64,50.92 Q434.39,52.53 434.98,53.40 L443.05,65.00 L424.19,65.00 L415.28,52.78 Q413.58,50.40 412.26,49.69 Q410.45,48.77 408.17,48.77 L406.69,48.77 L406.69,65.00 L389.93,65.00 Z M406.69,41.21 L413.73,41.21 Q414.87,41.21 418.15,40.66 Q419.81,40.42 420.86,39.41 Q421.91,38.40 421.91,37.09 Q421.91,35.15 420.25,34.11 Q418.59,33.08 414.02,33.08 L406.69,33.08 L406.69,41.21 Z", ft = "M216.26,72.00 L230.03,72.00 Q234.10,72.00 236.61,72.88 Q239.11,73.77 240.75,75.42 Q242.39,77.08 243.12,79.27 Q243.86,81.46 243.86,83.92 Q243.86,87.77 242.77,89.89 Q241.67,92.01 239.73,93.44 Q237.78,94.87 235.55,95.35 Q232.50,96.00 230.03,96.00 L216.26,96.00 L216.26,72.00 Z M225.53,77.44 L225.53,90.55 L227.80,90.55 Q230.70,90.55 231.93,90.03 Q233.16,89.52 233.85,88.23 Q234.55,86.95 234.55,84.07 Q234.55,80.25 232.99,78.84 Q231.44,77.44 227.84,77.44 L225.53,77.44 Z M256.47,72.00 L265.76,72.00 L265.76,96.00 L256.47,96.00 L256.47,72.00 Z M299.75,86.19 L307.87,88.16 Q307.05,90.89 305.29,92.73 Q303.53,94.56 300.92,95.49 Q298.32,96.43 294.28,96.43 Q289.39,96.43 286.29,95.29 Q283.19,94.15 280.94,91.29 Q278.69,88.42 278.69,83.95 Q278.69,77.99 282.65,74.79 Q286.61,71.59 293.85,71.59 Q299.52,71.59 302.77,73.42 Q306.01,75.26 307.59,79.06 L299.40,80.51 Q298.97,79.42 298.50,78.91 Q297.72,78.06 296.60,77.60 Q295.47,77.14 294.08,77.14 Q290.93,77.14 289.25,79.17 Q287.98,80.68 287.98,83.90 Q287.98,87.90 289.50,89.38 Q291.01,90.86 293.75,90.86 Q296.41,90.86 297.77,89.66 Q299.13,88.47 299.75,86.19 Z M319.72,72.00 L344.56,72.00 L344.56,77.12 L329.01,77.12 L329.01,80.94 L343.44,80.94 L343.44,85.83 L329.01,85.83 L329.01,90.56 L345.01,90.56 L345.01,96.00 L319.72,96.00 L319.72,72.00 Z";
function tt({
  width: t = "100%",
  height: e = "auto",
  className: i,
  style: r,
  ariaLabel: n = "Poker Dice",
  decorative: s = !1,
  interactiveDice: c = !0,
  showDice: m = !0
}) {
  const l = v0().replace(/:/g, ""), d = `${l}-gold`, p = `${l}-word-gold`, a = `${l}-crimson`, h = j(null), C = j(null), k = [
    {
      key: "left",
      ref: h,
      label: "Roll left Poker die",
      positionStyle: { left: "0%" },
      initialRotation: { rx: -22, ry: 38, rz: -14 },
      autoSpinSpeed: { rx: -30, ry: -46, rz: -18 }
    },
    {
      key: "right",
      ref: C,
      label: "Roll right Poker die",
      positionStyle: { right: "0%" },
      initialRotation: { rx: 22, ry: -38, rz: 14 },
      autoSpinSpeed: { rx: 32, ry: 48, rz: 18 }
    }
  ];
  return /* @__PURE__ */ u(
    "div",
    {
      className: i,
      style: {
        position: "relative",
        display: "inline-block",
        width: t,
        height: e === "auto" ? void 0 : e,
        aspectRatio: m ? "720 / 122" : "410 / 122",
        overflow: "visible",
        ...r
      },
      role: s ? void 0 : "img",
      "aria-label": s ? void 0 : n,
      "aria-hidden": s ? !0 : void 0,
      children: [
        /* @__PURE__ */ u(
          "svg",
          {
            viewBox: m ? "0 -10 720 122" : "155 -10 410 122",
            width: "100%",
            height: "100%",
            style: { display: "block", overflow: "visible", pointerEvents: "none" },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ u("defs", { children: [
                /* @__PURE__ */ u("linearGradient", { id: d, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                  /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#FEF3C7" }),
                  /* @__PURE__ */ o("stop", { offset: "30%", stopColor: "#F59E0B" }),
                  /* @__PURE__ */ o("stop", { offset: "60%", stopColor: "#B45309" }),
                  /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#FDE68A" })
                ] }),
                /* @__PURE__ */ u("linearGradient", { id: p, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#FFFFFF" }),
                  /* @__PURE__ */ o("stop", { offset: "48%", stopColor: "#FEF08A" }),
                  /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#F59E0B" })
                ] }),
                /* @__PURE__ */ u("linearGradient", { id: a, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#EF4444" }),
                  /* @__PURE__ */ o("stop", { offset: "55%", stopColor: "#DC2626" }),
                  /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#991B1B" })
                ] })
              ] }),
              /* @__PURE__ */ u("g", { transform: "translate(360, -8) scale(1.18, 1.38) translate(-282.82, -18)", children: [
                /* @__PURE__ */ o("path", { d: ht, fill: "#000000", fillOpacity: "0.68", transform: "translate(0, 2.5)" }),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: ht,
                    fill: `url(#${p})`,
                    fillRule: "nonzero",
                    stroke: "#050811",
                    strokeWidth: "4.5",
                    strokeLinejoin: "round",
                    paintOrder: "stroke fill"
                  }
                )
              ] }),
              /* @__PURE__ */ u("g", { transform: "translate(0, 4)", children: [
                /* @__PURE__ */ o(
                  "rect",
                  {
                    x: "254",
                    y: "67",
                    width: "212",
                    height: "40",
                    rx: "10",
                    fill: "#000000",
                    fillOpacity: "0.45",
                    transform: "translate(0, 2)"
                  }
                ),
                /* @__PURE__ */ o(
                  "rect",
                  {
                    x: "254",
                    y: "66",
                    width: "212",
                    height: "40",
                    rx: "10",
                    fill: `url(#${a})`,
                    stroke: `url(#${d})`,
                    strokeWidth: "1.8"
                  }
                ),
                /* @__PURE__ */ u("g", { transform: "translate(360, 86) scale(1.24, 1.4) translate(-280.64, -84)", children: [
                  /* @__PURE__ */ o("path", { d: ft, fill: "#000000", fillOpacity: "0.45", transform: "translate(0, 1.4)" }),
                  /* @__PURE__ */ o("path", { d: ft, fill: "#FFFFFF", fillRule: "nonzero" })
                ] })
              ] })
            ]
          }
        ),
        m && k.map((b) => {
          const g = {
            position: "absolute",
            top: "50%",
            transform: "translateY(-50%)",
            width: "21%",
            aspectRatio: "1 / 1",
            padding: 0,
            margin: 0,
            border: "none",
            background: "transparent",
            cursor: c ? "pointer" : "inherit",
            pointerEvents: c ? "auto" : "none",
            ...b.positionStyle
          }, J = /* @__PURE__ */ o("div", { style: { width: "100%", height: "100%", pointerEvents: "none" }, children: /* @__PURE__ */ o(
            q0,
            {
              ref: b.ref,
              width: "100%",
              height: "100%",
              autoSpin: !0,
              autoSpinSpeed: b.autoSpinSpeed,
              interactive: !1,
              showControls: !1,
              initialRotation: b.initialRotation
            }
          ) });
          return c ? /* @__PURE__ */ o(
            "button",
            {
              type: "button",
              "aria-label": b.label,
              onClick: () => {
                var F;
                return (F = b.ref.current) == null ? void 0 : F.roll();
              },
              style: g,
              children: J
            },
            b.key
          ) : /* @__PURE__ */ o("div", { style: g, "aria-hidden": "true", children: J }, b.key);
        })
      ]
    }
  );
}
const z1 = [
  { rank: "Five of a Kind", example: "A A A A A" },
  { rank: "Four of a Kind", example: "K K K K 9" },
  { rank: "Full House", example: "Q Q Q J J" },
  { rank: "Straight", example: "A K Q J 10" },
  { rank: "Three of a Kind", example: "J J J 10 9" },
  { rank: "Two Pair", example: "K K Q Q 10" },
  { rank: "One Pair", example: "A A K Q 9" },
  { rank: "High Card", example: "A K Q 10 9" }
];
function G1({
  onBack: t,
  onStart: e,
  onHomeFocusChange: i,
  onExit: r,
  isResume: n = !1
}) {
  const s = j(null), c = j(null), m = j(null), l = j(!1);
  Q(() => {
    const p = s.current;
    if (!p)
      return;
    const a = O.timeline();
    return a.fromTo(
      p,
      {
        scale: 0.97,
        opacity: 0
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.24,
        ease: "power2.out",
        clearProps: "transform,opacity"
      }
    ), c.current && a.fromTo(
      c.current.children,
      { opacity: 0, y: 6 },
      {
        opacity: 1,
        y: 0,
        duration: 0.18,
        stagger: 0.025,
        ease: "power2.out",
        clearProps: "transform,opacity"
      },
      "-=0.12"
    ), () => {
      a.kill();
    };
  }, []), Q(() => {
    var p;
    i == null || i(!1), (p = m.current) == null || p.focus({ preventScroll: !0 });
  }, [i]);
  const d = (p, a = "back") => {
    if (l.current)
      return;
    l.current = !0;
    const h = s.current;
    if (!h) {
      p();
      return;
    }
    O.to(h, {
      opacity: 0,
      scale: 0.98,
      duration: 0.18,
      ease: "power2.out",
      onComplete: p
    });
  };
  return Q(() => {
    const p = (a) => {
      switch (a.key) {
        case "Enter":
        case " ": {
          a.preventDefault(), d(() => e == null ? void 0 : e(), "forward");
          break;
        }
        case "Escape":
        case "Backspace": {
          a.preventDefault(), t ? d(t, "back") : r && r();
          break;
        }
      }
    };
    return window.addEventListener("keydown", p), () => window.removeEventListener("keydown", p);
  }, [t, r, e]), /* @__PURE__ */ o(
    "div",
    {
      style: {
        flex: 1,
        width: "100%",
        minHeight: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
        boxSizing: "border-box"
      },
      children: /* @__PURE__ */ o(
        "section",
        {
          ref: s,
          "aria-label": "Poker Dice Rules",
          style: {
            width: "min(600px, 100%)",
            maxHeight: "100%",
            overflowY: "auto",
            padding: "clamp(16px, 3vw, 28px)",
            borderRadius: P.radii.lg,
            border: "1.5px solid rgba(255, 255, 255, 0.2)",
            background: "rgba(24, 24, 28, 0.88)",
            backdropFilter: "blur(24px)",
            WebkitBackdropFilter: "blur(24px)",
            boxShadow: P.shadows.elevated,
            color: "#FFFFFF",
            fontFamily: P.typography.fontFamily,
            boxSizing: "border-box",
            display: "flex",
            flexDirection: "column"
          },
          children: /* @__PURE__ */ u(
            "div",
            {
              ref: c,
              style: {
                display: "flex",
                flexDirection: "column",
                gap: "14px"
              },
              children: [
                /* @__PURE__ */ o(
                  "div",
                  {
                    style: {
                      display: "flex",
                      justifyContent: "center",
                      marginTop: "12px",
                      marginBottom: "10px"
                    },
                    children: /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          width: "clamp(220px, 52vw, 310px)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center"
                        },
                        children: /* @__PURE__ */ o(tt, { width: "100%", height: "auto" })
                      }
                    )
                  }
                ),
                /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                  /* @__PURE__ */ o(
                    "p",
                    {
                      style: {
                        margin: 0,
                        fontSize: "12px",
                        color: "rgba(255, 255, 255, 0.62)",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase"
                      },
                      children: "How to Play"
                    }
                  ),
                  /* @__PURE__ */ u(
                    "ol",
                    {
                      style: {
                        margin: 0,
                        padding: "0 0 0 18px",
                        display: "block",
                        fontSize: "clamp(13px, 1.8vw, 14px)",
                        lineHeight: 1.45,
                        color: "rgba(255, 255, 255, 0.88)"
                      },
                      children: [
                        /* @__PURE__ */ u("li", { style: { marginBottom: "8px" }, children: [
                          /* @__PURE__ */ o("strong", { style: { color: "#FFFFFF" }, children: "Roll five dice:" }),
                          " Each die carries six poker ranks from Ace down to 9."
                        ] }),
                        /* @__PURE__ */ u("li", { style: { marginBottom: "8px" }, children: [
                          /* @__PURE__ */ o("strong", { style: { color: "#FFFFFF" }, children: "Hold and re-roll:" }),
                          " You get up to three rolls per round. Lock any dice you want to keep, then roll the rest."
                        ] }),
                        /* @__PURE__ */ u("li", { style: { marginBottom: 0 }, children: [
                          /* @__PURE__ */ o("strong", { style: { color: "#FFFFFF" }, children: "Build the best hand:" }),
                          " Aim for the highest-ranking poker hand before your third roll ends."
                        ] })
                      ]
                    }
                  )
                ] }),
                /* @__PURE__ */ u(
                  "div",
                  {
                    style: {
                      padding: "10px 12px",
                      borderRadius: P.radii.md,
                      background: "rgba(255, 255, 255, 0.05)",
                      border: "1px solid rgba(255, 255, 255, 0.1)",
                      display: "flex",
                      flexDirection: "column",
                      gap: "8px"
                    },
                    children: [
                      /* @__PURE__ */ o(
                        "span",
                        {
                          style: {
                            fontSize: "11px",
                            fontWeight: P.typography.weights.bold,
                            letterSpacing: "0.06em",
                            textTransform: "uppercase",
                            color: P.palette.primary
                          },
                          children: "Hand Rankings (Highest to Lowest)"
                        }
                      ),
                      /* @__PURE__ */ o(
                        "div",
                        {
                          style: {
                            display: "grid",
                            gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                            gap: "6px 12px"
                          },
                          children: z1.map(({ rank: p, example: a }, h) => /* @__PURE__ */ u(
                            "div",
                            {
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "6px",
                                fontSize: "12px"
                              },
                              children: [
                                /* @__PURE__ */ u("span", { style: { color: "rgba(255, 255, 255, 0.9)", whiteSpace: "nowrap" }, children: [
                                  h + 1,
                                  ". ",
                                  p
                                ] }),
                                /* @__PURE__ */ o(
                                  "span",
                                  {
                                    style: {
                                      fontFamily: P.typography.monoFontFamily,
                                      fontSize: "11px",
                                      color: "rgba(255, 255, 255, 0.55)",
                                      whiteSpace: "nowrap"
                                    },
                                    children: a
                                  }
                                )
                              ]
                            },
                            p
                          ))
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ o(
                  "div",
                  {
                    style: {
                      flexShrink: 0,
                      width: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      paddingTop: "6px"
                    },
                    children: /* @__PURE__ */ o(
                      We,
                      {
                        ref: m,
                        variant: "primary",
                        size: "md",
                        selected: !0,
                        label: n ? "Resume" : "Play",
                        onClick: () => d(() => e == null ? void 0 : e(), "forward"),
                        style: {
                          flex: 1,
                          minWidth: 0,
                          maxWidth: "160px",
                          minHeight: "44px",
                          padding: "8px 20px",
                          fontWeight: 800,
                          fontSize: "14px",
                          letterSpacing: "0.02em",
                          background: "linear-gradient(180deg, #fdfd5e 0%, #FCFF20 100%)",
                          color: "#000000",
                          outline: "2px solid #FFFFFF",
                          outlineOffset: "3px",
                          boxShadow: "0 0 0 3px rgba(255, 255, 255, 0.25), 0 4px 16px rgba(252, 255, 32, 0.45)"
                        }
                      }
                    )
                  }
                )
              ]
            }
          )
        }
      )
    }
  );
}
const zt = {
  version: "1.0.0",
  description: "Modern Flash Curated Sound Effects Manifest",
  format: "m4a",
  codec: "AAC",
  totalSounds: 105,
  totalSizeBytes: 2108203,
  totalSizeFormatted: "2.01 MB",
  categories: [
    {
      id: "arcade",
      name: "Arcade",
      count: 14,
      sizeBytes: 478124,
      sizeFormatted: "466.9 KB"
    },
    {
      id: "combat",
      name: "Combat",
      count: 13,
      sizeBytes: 282608,
      sizeFormatted: "276.0 KB"
    },
    {
      id: "explosions",
      name: "Explosions",
      count: 9,
      sizeBytes: 250959,
      sizeFormatted: "245.1 KB"
    },
    {
      id: "impact",
      name: "Impact",
      count: 10,
      sizeBytes: 152079,
      sizeFormatted: "148.5 KB"
    },
    {
      id: "jingles",
      name: "Jingles",
      count: 4,
      sizeBytes: 86947,
      sizeFormatted: "84.9 KB"
    },
    {
      id: "movement",
      name: "Movement",
      count: 13,
      sizeBytes: 264765,
      sizeFormatted: "258.6 KB"
    },
    {
      id: "pickups",
      name: "Pickups",
      count: 14,
      sizeBytes: 146521,
      sizeFormatted: "143.1 KB"
    },
    {
      id: "speech",
      name: "Speech",
      count: 9,
      sizeBytes: 317184,
      sizeFormatted: "309.8 KB"
    },
    {
      id: "ui",
      name: "Ui",
      count: 19,
      sizeBytes: 129016,
      sizeFormatted: "126.0 KB"
    }
  ],
  sounds: [
    {
      id: "arcade/beep-01",
      name: "8-Bit Beep 01",
      category: "arcade",
      filename: "arcade_beep-01.m4a",
      path: "/sfx/arcade/arcade_beep-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33636,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.335,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "8bit",
        "retro"
      ]
    },
    {
      id: "arcade/beep-02",
      name: "8-Bit Beep 02",
      category: "arcade",
      filename: "arcade_beep-02.m4a",
      path: "/sfx/arcade/arcade_beep-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34188,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.568,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "tone"
      ]
    },
    {
      id: "arcade/beep-06",
      name: "8-Bit Dual Beep",
      category: "arcade",
      filename: "arcade_beep-06.m4a",
      path: "/sfx/arcade/arcade_beep-06.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33995,
      sizeFormatted: "33.2 KB",
      durationSeconds: 0.444,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "chirp"
      ]
    },
    {
      id: "arcade/beep-05",
      name: "8-Bit High Beep",
      category: "arcade",
      filename: "arcade_beep-05.m4a",
      path: "/sfx/arcade/arcade_beep-05.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33444,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.229,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "beep",
        "high"
      ]
    },
    {
      id: "arcade/kerching-01",
      name: "Cash Register 01",
      category: "arcade",
      filename: "arcade_kerching-01.m4a",
      path: "/sfx/arcade/arcade_kerching-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35649,
      sizeFormatted: "34.8 KB",
      durationSeconds: 1.253,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "money",
        "kerching",
        "bell"
      ]
    },
    {
      id: "arcade/kerching-02",
      name: "Cash Register 02",
      category: "arcade",
      filename: "arcade_kerching-02.m4a",
      path: "/sfx/arcade/arcade_kerching-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35410,
      sizeFormatted: "34.6 KB",
      durationSeconds: 1.149,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "coins"
      ]
    },
    {
      id: "arcade/kerching-03",
      name: "Cash Register 03",
      category: "arcade",
      filename: "arcade_kerching-03.m4a",
      path: "/sfx/arcade/arcade_kerching-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34930,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.965,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "cash",
        "chime"
      ]
    },
    {
      id: "arcade/oldschool-01",
      name: "Oldschool Chiptune 01",
      category: "arcade",
      filename: "arcade_oldschool-01.m4a",
      path: "/sfx/arcade/arcade_oldschool-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34164,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.459,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "chiptune",
        "synth"
      ]
    },
    {
      id: "arcade/oldschool-05",
      name: "Oldschool Chiptune 05",
      category: "arcade",
      filename: "arcade_oldschool-05.m4a",
      path: "/sfx/arcade/arcade_oldschool-05.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33520,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.252,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "arpeggio"
      ]
    },
    {
      id: "arcade/oldschool-20",
      name: "Oldschool Chiptune 20",
      category: "arcade",
      filename: "arcade_oldschool-20.m4a",
      path: "/sfx/arcade/arcade_oldschool-20.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34244,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.587,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "computer"
      ]
    },
    {
      id: "arcade/oldschool-30",
      name: "Oldschool Chiptune 30",
      category: "arcade",
      filename: "arcade_oldschool-30.m4a",
      path: "/sfx/arcade/arcade_oldschool-30.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33560,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.239,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "oldschool",
        "trill"
      ]
    },
    {
      id: "arcade/siren-loop",
      name: "Red Alert Siren",
      category: "arcade",
      filename: "arcade_siren-loop.m4a",
      path: "/sfx/arcade/arcade_siren-loop.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33748,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.391,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "siren",
        "alarm",
        "loop"
      ]
    },
    {
      id: "arcade/bell-01",
      name: "Service Bell 01",
      category: "arcade",
      filename: "arcade_bell-01.m4a",
      path: "/sfx/arcade/arcade_bell-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34187,
      sizeFormatted: "33.4 KB",
      durationSeconds: 0.597,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "bell",
        "ring",
        "ding"
      ]
    },
    {
      id: "arcade/bell-02",
      name: "Service Bell 02",
      category: "arcade",
      filename: "arcade_bell-02.m4a",
      path: "/sfx/arcade/arcade_bell-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33449,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.213,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "arcade",
        "bell",
        "ding"
      ]
    },
    {
      id: "combat/gun-01",
      name: "Arcade Gun 01",
      category: "combat",
      filename: "combat_gun-01.m4a",
      path: "/sfx/combat/combat_gun-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33661,
      sizeFormatted: "32.9 KB",
      durationSeconds: 0.291,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "gun",
        "arcade",
        "shot"
      ]
    },
    {
      id: "combat/gun-02",
      name: "Arcade Gun 02",
      category: "combat",
      filename: "combat_gun-02.m4a",
      path: "/sfx/combat/combat_gun-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33716,
      sizeFormatted: "32.9 KB",
      durationSeconds: 0.364,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "gun",
        "fire"
      ]
    },
    {
      id: "combat/blaster-01",
      name: "Blaster Shot 01",
      category: "combat",
      filename: "combat_blaster-01.m4a",
      path: "/sfx/combat/combat_blaster-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7039,
      sizeFormatted: "6.9 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "blaster",
        "plasma"
      ]
    },
    {
      id: "combat/blaster-02",
      name: "Blaster Shot 02",
      category: "combat",
      filename: "combat_blaster-02.m4a",
      path: "/sfx/combat/combat_blaster-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7405,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.211,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "blaster",
        "rapid"
      ]
    },
    {
      id: "combat/laser-01",
      name: "Laser Blast 01",
      category: "combat",
      filename: "combat_laser-01.m4a",
      path: "/sfx/combat/combat_laser-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7640,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.185,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "shoot",
        "scifi"
      ]
    },
    {
      id: "combat/laser-02",
      name: "Laser Blast 02",
      category: "combat",
      filename: "combat_laser-02.m4a",
      path: "/sfx/combat/combat_laser-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8235,
      sizeFormatted: "8.0 KB",
      durationSeconds: 0.225,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "shoot",
        "retro"
      ]
    },
    {
      id: "combat/laser-03",
      name: "Laser Blast 03",
      category: "combat",
      filename: "combat_laser-03.m4a",
      path: "/sfx/combat/combat_laser-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7204,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.164,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "beam"
      ]
    },
    {
      id: "combat/laser-04",
      name: "Laser Blast 04",
      category: "combat",
      filename: "combat_laser-04.m4a",
      path: "/sfx/combat/combat_laser-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7646,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.204,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "combat",
        "laser",
        "heavy"
      ]
    },
    {
      id: "combat/scifi-gun-01",
      name: "Sci-Fi Gun 01",
      category: "combat",
      filename: "combat_scifi-gun-01.m4a",
      path: "/sfx/combat/combat_scifi-gun-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34899,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.951,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "plasma"
      ]
    },
    {
      id: "combat/scifi-gun-02",
      name: "Sci-Fi Gun 02",
      category: "combat",
      filename: "combat_scifi-gun-02.m4a",
      path: "/sfx/combat/combat_scifi-gun-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33775,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.372,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "pulse"
      ]
    },
    {
      id: "combat/scifi-gun-03",
      name: "Sci-Fi Gun 03",
      category: "combat",
      filename: "combat_scifi-gun-03.m4a",
      path: "/sfx/combat/combat_scifi-gun-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33780,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.338,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun"
      ]
    },
    {
      id: "combat/scifi-gun-04",
      name: "Sci-Fi Gun 04",
      category: "combat",
      filename: "combat_scifi-gun-04.m4a",
      path: "/sfx/combat/combat_scifi-gun-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33798,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.383,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "scifi",
        "gun",
        "zap"
      ]
    },
    {
      id: "combat/reload-01",
      name: "Weapon Reload",
      category: "combat",
      filename: "combat_reload-01.m4a",
      path: "/sfx/combat/combat_reload-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33810,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.332,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "combat",
        "reload",
        "ammo",
        "mechanical"
      ]
    },
    {
      id: "explosions/arcade-01",
      name: "Arcade Explosion 01",
      category: "explosions",
      filename: "explosions_arcade-01.m4a",
      path: "/sfx/explosions/explosions_arcade-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36323,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.651,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "retro",
        "boom"
      ]
    },
    {
      id: "explosions/arcade-02",
      name: "Arcade Explosion 02",
      category: "explosions",
      filename: "explosions_arcade-02.m4a",
      path: "/sfx/explosions/explosions_arcade-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36323,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.689,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "blast"
      ]
    },
    {
      id: "explosions/arcade-03",
      name: "Arcade Explosion 03",
      category: "explosions",
      filename: "explosions_arcade-03.m4a",
      path: "/sfx/explosions/explosions_arcade-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35979,
      sizeFormatted: "35.1 KB",
      durationSeconds: 1.489,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "rumble"
      ]
    },
    {
      id: "explosions/arcade-04",
      name: "Arcade Explosion 04",
      category: "explosions",
      filename: "explosions_arcade-04.m4a",
      path: "/sfx/explosions/explosions_arcade-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36601,
      sizeFormatted: "35.7 KB",
      durationSeconds: 1.803,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "arcade",
        "shatter"
      ]
    },
    {
      id: "explosions/bomb-01",
      name: "Bomb Detonation 01",
      category: "explosions",
      filename: "explosions_bomb-01.m4a",
      path: "/sfx/explosions/explosions_bomb-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36348,
      sizeFormatted: "35.5 KB",
      durationSeconds: 1.696,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "explosion",
        "bomb",
        "shockwave"
      ]
    },
    {
      id: "explosions/large-01",
      name: "Large Explosion 01",
      category: "explosions",
      filename: "explosions_large-01.m4a",
      path: "/sfx/explosions/explosions_large-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 23975,
      sizeFormatted: "23.4 KB",
      durationSeconds: 1.657,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "large",
        "boom",
        "detonation"
      ]
    },
    {
      id: "explosions/large-02",
      name: "Large Explosion 02",
      category: "explosions",
      filename: "explosions_large-02.m4a",
      path: "/sfx/explosions/explosions_large-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 24732,
      sizeFormatted: "24.2 KB",
      durationSeconds: 1.658,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "large",
        "heavy"
      ]
    },
    {
      id: "explosions/small-01",
      name: "Small Explosion 01",
      category: "explosions",
      filename: "explosions_small-01.m4a",
      path: "/sfx/explosions/explosions_small-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10269,
      sizeFormatted: "10.0 KB",
      durationSeconds: 0.47,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "small",
        "pop",
        "blast"
      ]
    },
    {
      id: "explosions/small-02",
      name: "Small Explosion 02",
      category: "explosions",
      filename: "explosions_small-02.m4a",
      path: "/sfx/explosions/explosions_small-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10409,
      sizeFormatted: "10.2 KB",
      durationSeconds: 0.476,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "explosion",
        "small",
        "burst"
      ]
    },
    {
      id: "impact/impact-01",
      name: "Arcade Impact 01",
      category: "impact",
      filename: "impact_impact-01.m4a",
      path: "/sfx/impact/impact_impact-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33564,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.281,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "crash",
        "collision"
      ]
    },
    {
      id: "impact/impact-02",
      name: "Arcade Impact 02",
      category: "impact",
      filename: "impact_impact-02.m4a",
      path: "/sfx/impact/impact_impact-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33386,
      sizeFormatted: "32.6 KB",
      durationSeconds: 0.18,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "heavy",
        "slam"
      ]
    },
    {
      id: "impact/impact-03",
      name: "Arcade Impact 03",
      category: "impact",
      filename: "impact_impact-03.m4a",
      path: "/sfx/impact/impact_impact-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33500,
      sizeFormatted: "32.7 KB",
      durationSeconds: 0.221,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "impact",
        "smack"
      ]
    },
    {
      id: "impact/enemy-01",
      name: "Enemy Hit 01",
      category: "impact",
      filename: "impact_enemy-01.m4a",
      path: "/sfx/impact/impact_enemy-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6158,
      sizeFormatted: "6.0 KB",
      durationSeconds: 0.098,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "enemy",
        "strike"
      ]
    },
    {
      id: "impact/hurt-01",
      name: "Hurt Damage 01",
      category: "impact",
      filename: "impact_hurt-01.m4a",
      path: "/sfx/impact/impact_hurt-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8893,
      sizeFormatted: "8.7 KB",
      durationSeconds: 0.263,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "hurt",
        "damage"
      ]
    },
    {
      id: "impact/hurt-02",
      name: "Hurt Damage 02",
      category: "impact",
      filename: "impact_hurt-02.m4a",
      path: "/sfx/impact/impact_hurt-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8531,
      sizeFormatted: "8.3 KB",
      durationSeconds: 0.241,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "hurt",
        "groan"
      ]
    },
    {
      id: "impact/swing-01",
      name: "Melee Swing 01",
      category: "impact",
      filename: "impact_swing-01.m4a",
      path: "/sfx/impact/impact_swing-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7436,
      sizeFormatted: "7.3 KB",
      durationSeconds: 0.174,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "swing",
        "whoosh",
        "melee"
      ]
    },
    {
      id: "impact/punch-01",
      name: "Punch Hit 01",
      category: "impact",
      filename: "impact_punch-01.m4a",
      path: "/sfx/impact/impact_punch-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6089,
      sizeFormatted: "5.9 KB",
      durationSeconds: 0.123,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "punch",
        "strike",
        "hit"
      ]
    },
    {
      id: "impact/punch-02",
      name: "Punch Hit 02",
      category: "impact",
      filename: "impact_punch-02.m4a",
      path: "/sfx/impact/impact_punch-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6198,
      sizeFormatted: "6.1 KB",
      durationSeconds: 0.124,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "punch",
        "thud"
      ]
    },
    {
      id: "impact/block-01",
      name: "Shield Block 01",
      category: "impact",
      filename: "impact_block-01.m4a",
      path: "/sfx/impact/impact_block-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8324,
      sizeFormatted: "8.1 KB",
      durationSeconds: 0.324,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "impact",
        "block",
        "shield",
        "parry"
      ]
    },
    {
      id: "jingles/gameover",
      name: "Game Over Lament",
      category: "jingles",
      filename: "jingles_gameover.m4a",
      path: "/sfx/jingles/jingles_gameover.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 26164,
      sizeFormatted: "25.6 KB",
      durationSeconds: 1.666,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "gameover",
        "loss",
        "defeat"
      ]
    },
    {
      id: "jingles/start",
      name: "Game Start Fanfare",
      category: "jingles",
      filename: "jingles_start.m4a",
      path: "/sfx/jingles/jingles_start.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 19129,
      sizeFormatted: "18.7 KB",
      durationSeconds: 1.429,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "start",
        "begin",
        "fanfare"
      ]
    },
    {
      id: "jingles/levelup",
      name: "Level Up Chime",
      category: "jingles",
      filename: "jingles_levelup.m4a",
      path: "/sfx/jingles/jingles_levelup.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 18997,
      sizeFormatted: "18.6 KB",
      durationSeconds: 1.189,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "levelup",
        "upgrade",
        "success"
      ]
    },
    {
      id: "jingles/win",
      name: "Victory Jingle",
      category: "jingles",
      filename: "jingles_win.m4a",
      path: "/sfx/jingles/jingles_win.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 22657,
      sizeFormatted: "22.1 KB",
      durationSeconds: 1.444,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "jingle",
        "win",
        "victory",
        "triumph"
      ]
    },
    {
      id: "movement/double-jump-01",
      name: "Double Jump 01",
      category: "movement",
      filename: "movement_double-jump-01.m4a",
      path: "/sfx/movement/movement_double-jump-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7289,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "double"
      ]
    },
    {
      id: "movement/rev-01",
      name: "Engine Rev 01",
      category: "movement",
      filename: "movement_rev-01.m4a",
      path: "/sfx/movement/movement_rev-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34686,
      sizeFormatted: "33.9 KB",
      durationSeconds: 0.806,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "engine",
        "rev",
        "motor"
      ]
    },
    {
      id: "movement/land-01",
      name: "Feet Landing 01",
      category: "movement",
      filename: "movement_land-01.m4a",
      path: "/sfx/movement/movement_land-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5478,
      sizeFormatted: "5.3 KB",
      durationSeconds: 0.093,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "land",
        "feet",
        "ground"
      ]
    },
    {
      id: "movement/jump-01",
      name: "Jump 01",
      category: "movement",
      filename: "movement_jump-01.m4a",
      path: "/sfx/movement/movement_jump-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6787,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.185,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "hop"
      ]
    },
    {
      id: "movement/jump-02",
      name: "Jump 02",
      category: "movement",
      filename: "movement_jump-02.m4a",
      path: "/sfx/movement/movement_jump-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6991,
      sizeFormatted: "6.8 KB",
      durationSeconds: 0.162,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "leap"
      ]
    },
    {
      id: "movement/jump-03",
      name: "Jump 03",
      category: "movement",
      filename: "movement_jump-03.m4a",
      path: "/sfx/movement/movement_jump-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7644,
      sizeFormatted: "7.5 KB",
      durationSeconds: 0.215,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "jump",
        "air"
      ]
    },
    {
      id: "movement/slide-01",
      name: "Slide 01",
      category: "movement",
      filename: "movement_slide-01.m4a",
      path: "/sfx/movement/movement_slide-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 39766,
      sizeFormatted: "38.8 KB",
      durationSeconds: 3.396,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "slide",
        "glide"
      ]
    },
    {
      id: "movement/spring-01",
      name: "Spring Bounce 01",
      category: "movement",
      filename: "movement_spring-01.m4a",
      path: "/sfx/movement/movement_spring-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11052,
      sizeFormatted: "10.8 KB",
      durationSeconds: 0.434,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "spring",
        "bounce",
        "boing"
      ]
    },
    {
      id: "movement/spring-02",
      name: "Spring Bounce 02",
      category: "movement",
      filename: "movement_spring-02.m4a",
      path: "/sfx/movement/movement_spring-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9062,
      sizeFormatted: "8.8 KB",
      durationSeconds: 0.355,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "movement",
        "spring",
        "bounce"
      ]
    },
    {
      id: "movement/swipe-01",
      name: "Swipe Whoosh 01",
      category: "movement",
      filename: "movement_swipe-01.m4a",
      path: "/sfx/movement/movement_swipe-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33570,
      sizeFormatted: "32.8 KB",
      durationSeconds: 0.259,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "transition"
      ]
    },
    {
      id: "movement/swipe-02",
      name: "Swipe Whoosh 02",
      category: "movement",
      filename: "movement_swipe-02.m4a",
      path: "/sfx/movement/movement_swipe-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33746,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.327,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "fast"
      ]
    },
    {
      id: "movement/swipe-03",
      name: "Swipe Whoosh 03",
      category: "movement",
      filename: "movement_swipe-03.m4a",
      path: "/sfx/movement/movement_swipe-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 33745,
      sizeFormatted: "33.0 KB",
      durationSeconds: 0.359,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "swipe",
        "whoosh",
        "deep"
      ]
    },
    {
      id: "movement/skid-01",
      name: "Tire Skid 01",
      category: "movement",
      filename: "movement_skid-01.m4a",
      path: "/sfx/movement/movement_skid-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34949,
      sizeFormatted: "34.1 KB",
      durationSeconds: 0.916,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "movement",
        "skid",
        "screech",
        "friction"
      ]
    },
    {
      id: "pickups/coin-01",
      name: "Coin Pickup 01",
      category: "pickups",
      filename: "pickups_coin-01.m4a",
      path: "/sfx/pickups/pickups_coin-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7509,
      sizeFormatted: "7.3 KB",
      durationSeconds: 0.342,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-02",
      name: "Coin Pickup 02",
      category: "pickups",
      filename: "pickups_coin-02.m4a",
      path: "/sfx/pickups/pickups_coin-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7887,
      sizeFormatted: "7.7 KB",
      durationSeconds: 0.306,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-03",
      name: "Coin Pickup 03",
      category: "pickups",
      filename: "pickups_coin-03.m4a",
      path: "/sfx/pickups/pickups_coin-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 10382,
      sizeFormatted: "10.1 KB",
      durationSeconds: 0.601,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/coin-04",
      name: "Coin Pickup 04",
      category: "pickups",
      filename: "pickups_coin-04.m4a",
      path: "/sfx/pickups/pickups_coin-04.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7325,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.303,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "coin",
        "gold",
        "reward"
      ]
    },
    {
      id: "pickups/gem-01",
      name: "Gem Pickup 01",
      category: "pickups",
      filename: "pickups_gem-01.m4a",
      path: "/sfx/pickups/pickups_gem-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 12836,
      sizeFormatted: "12.5 KB",
      durationSeconds: 0.785,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal",
        "sparkle"
      ]
    },
    {
      id: "pickups/gem-02",
      name: "Gem Pickup 02",
      category: "pickups",
      filename: "pickups_gem-02.m4a",
      path: "/sfx/pickups/pickups_gem-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11670,
      sizeFormatted: "11.4 KB",
      durationSeconds: 0.681,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal"
      ]
    },
    {
      id: "pickups/gem-03",
      name: "Gem Pickup 03",
      category: "pickups",
      filename: "pickups_gem-03.m4a",
      path: "/sfx/pickups/pickups_gem-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11936,
      sizeFormatted: "11.7 KB",
      durationSeconds: 0.743,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "gem",
        "crystal",
        "rare"
      ]
    },
    {
      id: "pickups/health-01",
      name: "Health Pickup 01",
      category: "pickups",
      filename: "pickups_health-01.m4a",
      path: "/sfx/pickups/pickups_health-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 13887,
      sizeFormatted: "13.6 KB",
      durationSeconds: 0.899,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "health",
        "heal",
        "heart"
      ]
    },
    {
      id: "pickups/health-02",
      name: "Health Pickup 02",
      category: "pickups",
      filename: "pickups_health-02.m4a",
      path: "/sfx/pickups/pickups_health-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9757,
      sizeFormatted: "9.5 KB",
      durationSeconds: 0.552,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "health",
        "heal"
      ]
    },
    {
      id: "pickups/key-01",
      name: "Key Pickup 01",
      category: "pickups",
      filename: "pickups_key-01.m4a",
      path: "/sfx/pickups/pickups_key-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11545,
      sizeFormatted: "11.3 KB",
      durationSeconds: 0.716,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "unlock"
      ]
    },
    {
      id: "pickups/key-02",
      name: "Key Pickup 02",
      category: "pickups",
      filename: "pickups_key-02.m4a",
      path: "/sfx/pickups/pickups_key-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8209,
      sizeFormatted: "8.0 KB",
      durationSeconds: 0.407,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "secret"
      ]
    },
    {
      id: "pickups/key-03",
      name: "Key Pickup 03",
      category: "pickups",
      filename: "pickups_key-03.m4a",
      path: "/sfx/pickups/pickups_key-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7278,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.234,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "key",
        "dungeon"
      ]
    },
    {
      id: "pickups/powerup-01",
      name: "Powerup 01",
      category: "pickups",
      filename: "pickups_powerup-01.m4a",
      path: "/sfx/pickups/pickups_powerup-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 11837,
      sizeFormatted: "11.6 KB",
      durationSeconds: 0.562,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "powerup",
        "boost"
      ]
    },
    {
      id: "pickups/powerup-02",
      name: "Powerup 02",
      category: "pickups",
      filename: "pickups_powerup-02.m4a",
      path: "/sfx/pickups/pickups_powerup-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 14463,
      sizeFormatted: "14.1 KB",
      durationSeconds: 0.612,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "pickup",
        "powerup",
        "upgrade"
      ]
    },
    {
      id: "speech/bonus-01",
      name: 'Voice: "Bonus 01"',
      category: "speech",
      filename: "speech_bonus-01.m4a",
      path: "/sfx/speech/speech_bonus-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34607,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.718,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "bonus",
        "reward"
      ]
    },
    {
      id: "speech/bonus-02",
      name: 'Voice: "Bonus 02"',
      category: "speech",
      filename: "speech_bonus-02.m4a",
      path: "/sfx/speech/speech_bonus-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35087,
      sizeFormatted: "34.3 KB",
      durationSeconds: 0.919,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "bonus"
      ]
    },
    {
      id: "speech/game-over-01",
      name: 'Voice: "Game Over 01"',
      category: "speech",
      filename: "speech_game-over-01.m4a",
      path: "/sfx/speech/speech_game-over-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 36112,
      sizeFormatted: "35.3 KB",
      durationSeconds: 1.503,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "gameover",
        "end"
      ]
    },
    {
      id: "speech/game-over-02",
      name: 'Voice: "Game Over 02"',
      category: "speech",
      filename: "speech_game-over-02.m4a",
      path: "/sfx/speech/speech_game-over-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 37026,
      sizeFormatted: "36.2 KB",
      durationSeconds: 1.985,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "gameover"
      ]
    },
    {
      id: "speech/get-ready-01",
      name: 'Voice: "Get Ready 01"',
      category: "speech",
      filename: "speech_get-ready-01.m4a",
      path: "/sfx/speech/speech_get-ready-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34734,
      sizeFormatted: "33.9 KB",
      durationSeconds: 0.831,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready",
        "start"
      ]
    },
    {
      id: "speech/get-ready-02",
      name: 'Voice: "Get Ready 02"',
      category: "speech",
      filename: "speech_get-ready-02.m4a",
      path: "/sfx/speech/speech_get-ready-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35369,
      sizeFormatted: "34.5 KB",
      durationSeconds: 1.047,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready"
      ]
    },
    {
      id: "speech/powerup-01",
      name: 'Voice: "Power Up 01"',
      category: "speech",
      filename: "speech_powerup-01.m4a",
      path: "/sfx/speech/speech_powerup-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34608,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.713,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "powerup"
      ]
    },
    {
      id: "speech/powerup-02",
      name: 'Voice: "Power Up 02"',
      category: "speech",
      filename: "speech_powerup-02.m4a",
      path: "/sfx/speech/speech_powerup-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 35023,
      sizeFormatted: "34.2 KB",
      durationSeconds: 0.945,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "powerup"
      ]
    },
    {
      id: "speech/ready-01",
      name: 'Voice: "Ready 01"',
      category: "speech",
      filename: "speech_ready-01.m4a",
      path: "/sfx/speech/speech_ready-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 34618,
      sizeFormatted: "33.8 KB",
      durationSeconds: 0.582,
      sampleRate: 22050,
      channels: 1,
      tags: [
        "speech",
        "voice",
        "ready"
      ]
    },
    {
      id: "ui/cancel-01",
      name: "Cancel 01",
      category: "ui",
      filename: "ui_cancel-01.m4a",
      path: "/sfx/ui/ui_cancel-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6670,
      sizeFormatted: "6.5 KB",
      durationSeconds: 0.18,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back",
        "dismiss"
      ]
    },
    {
      id: "ui/cancel-02",
      name: "Cancel 02",
      category: "ui",
      filename: "ui_cancel-02.m4a",
      path: "/sfx/ui/ui_cancel-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7217,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.222,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back",
        "drop"
      ]
    },
    {
      id: "ui/cancel-03",
      name: "Cancel 03",
      category: "ui",
      filename: "ui_cancel-03.m4a",
      path: "/sfx/ui/ui_cancel-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6710,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.171,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "cancel",
        "back"
      ]
    },
    {
      id: "ui/click-01",
      name: "Click 01",
      category: "ui",
      filename: "ui_click-01.m4a",
      path: "/sfx/ui/ui_click-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5142,
      sizeFormatted: "5.0 KB",
      durationSeconds: 0.037,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "tap"
      ]
    },
    {
      id: "ui/click-02",
      name: "Click 02",
      category: "ui",
      filename: "ui_click-02.m4a",
      path: "/sfx/ui/ui_click-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 5274,
      sizeFormatted: "5.2 KB",
      durationSeconds: 0.055,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "soft"
      ]
    },
    {
      id: "ui/click-03",
      name: "Click 03",
      category: "ui",
      filename: "ui_click-03.m4a",
      path: "/sfx/ui/ui_click-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4831,
      sizeFormatted: "4.7 KB",
      durationSeconds: 0.031,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "click",
        "button",
        "tick"
      ]
    },
    {
      id: "ui/confirm-01",
      name: "Confirm 01",
      category: "ui",
      filename: "ui_confirm-01.m4a",
      path: "/sfx/ui/ui_confirm-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9055,
      sizeFormatted: "8.8 KB",
      durationSeconds: 0.493,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "success"
      ]
    },
    {
      id: "ui/confirm-02",
      name: "Confirm 02",
      category: "ui",
      filename: "ui_confirm-02.m4a",
      path: "/sfx/ui/ui_confirm-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 9584,
      sizeFormatted: "9.4 KB",
      durationSeconds: 0.435,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "bell"
      ]
    },
    {
      id: "ui/confirm-03",
      name: "Confirm 03",
      category: "ui",
      filename: "ui_confirm-03.m4a",
      path: "/sfx/ui/ui_confirm-03.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7180,
      sizeFormatted: "7.0 KB",
      durationSeconds: 0.279,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "confirm",
        "accept",
        "chime"
      ]
    },
    {
      id: "ui/error-01",
      name: "Error 01",
      category: "ui",
      filename: "ui_error-01.m4a",
      path: "/sfx/ui/ui_error-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7287,
      sizeFormatted: "7.1 KB",
      durationSeconds: 0.245,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "error",
        "alert",
        "deny"
      ]
    },
    {
      id: "ui/error-02",
      name: "Error 02",
      category: "ui",
      filename: "ui_error-02.m4a",
      path: "/sfx/ui/ui_error-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 7375,
      sizeFormatted: "7.2 KB",
      durationSeconds: 0.225,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "error",
        "warning",
        "buzz"
      ]
    },
    {
      id: "ui/hover-01",
      name: "Hover 01",
      category: "ui",
      filename: "ui_hover-01.m4a",
      path: "/sfx/ui/ui_hover-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4860,
      sizeFormatted: "4.7 KB",
      durationSeconds: 0.041,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "hover",
        "focus"
      ]
    },
    {
      id: "ui/hover-02",
      name: "Hover 02",
      category: "ui",
      filename: "ui_hover-02.m4a",
      path: "/sfx/ui/ui_hover-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 4885,
      sizeFormatted: "4.8 KB",
      durationSeconds: 0.057,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "hover",
        "focus",
        "subtle"
      ]
    },
    {
      id: "ui/close-01",
      name: "Menu Close 01",
      category: "ui",
      filename: "ui_close-01.m4a",
      path: "/sfx/ui/ui_close-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6565,
      sizeFormatted: "6.4 KB",
      durationSeconds: 0.152,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "close",
        "modal",
        "dismiss"
      ]
    },
    {
      id: "ui/close-02",
      name: "Menu Close 02",
      category: "ui",
      filename: "ui_close-02.m4a",
      path: "/sfx/ui/ui_close-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8667,
      sizeFormatted: "8.5 KB",
      durationSeconds: 0.377,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "close",
        "drawer"
      ]
    },
    {
      id: "ui/open-01",
      name: "Menu Open 01",
      category: "ui",
      filename: "ui_open-01.m4a",
      path: "/sfx/ui/ui_open-01.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6708,
      sizeFormatted: "6.6 KB",
      durationSeconds: 0.152,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "open",
        "modal",
        "dialog"
      ]
    },
    {
      id: "ui/open-02",
      name: "Menu Open 02",
      category: "ui",
      filename: "ui_open-02.m4a",
      path: "/sfx/ui/ui_open-02.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 8631,
      sizeFormatted: "8.4 KB",
      durationSeconds: 0.374,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "open",
        "drawer",
        "pop"
      ]
    },
    {
      id: "ui/toggle-off",
      name: "Toggle Off",
      category: "ui",
      filename: "ui_toggle-off.m4a",
      path: "/sfx/ui/ui_toggle-off.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6216,
      sizeFormatted: "6.1 KB",
      durationSeconds: 0.121,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "toggle",
        "switch",
        "off"
      ]
    },
    {
      id: "ui/toggle-on",
      name: "Toggle On",
      category: "ui",
      filename: "ui_toggle-on.m4a",
      path: "/sfx/ui/ui_toggle-on.m4a",
      format: "m4a",
      codec: "AAC",
      mimeType: "audio/mp4",
      sizeBytes: 6159,
      sizeFormatted: "6.0 KB",
      durationSeconds: 0.121,
      sampleRate: 44100,
      channels: 1,
      tags: [
        "ui",
        "toggle",
        "switch",
        "on"
      ]
    }
  ]
}, g0 = Object.fromEntries(
  zt.sounds.map((t) => [t.id, t])
);
let je = null, R0 = null, b0 = !0;
function Y1() {
  if (typeof window > "u") return null;
  if (!je) {
    const t = window.AudioContext || window.webkitAudioContext;
    if (t) {
      je = new t();
      const e = je.createDynamicsCompressor();
      e.threshold.setValueAtTime(-10, je.currentTime), e.knee.setValueAtTime(8, je.currentTime), e.ratio.setValueAtTime(4, je.currentTime), e.attack.setValueAtTime(3e-3, je.currentTime), e.release.setValueAtTime(0.2, je.currentTime), e.connect(je.destination), R0 = je.createGain(), R0.gain.setValueAtTime(b0 ? 0 : 0.8, je.currentTime), R0.connect(e);
    }
  }
  return je && je.state === "suspended" && je.resume().catch(() => {
  }), je;
}
function yt(t) {
  return b0 = t, R0 && je && R0.gain.setValueAtTime(b0 ? 0 : 0.8, je.currentTime), b0 || Y1(), b0;
}
const xt = "modern_flash_sound_muted";
class H1 {
  constructor() {
    Oe(this, "audioCtx", null);
    Oe(this, "masterGain", null);
    Oe(this, "compressor", null);
    Oe(this, "bufferCache", /* @__PURE__ */ new Map());
    Oe(this, "pendingFetches", /* @__PURE__ */ new Map());
    Oe(this, "activeInstances", /* @__PURE__ */ new Set());
    Oe(this, "categoryGains", /* @__PURE__ */ new Map());
    Oe(this, "masterVolume", 0.8);
    Oe(this, "basePath", "");
    Oe(this, "muted", !1);
    Oe(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(xt) === "true" && (this.muted = !0, yt(!0));
      } catch {
      }
      const e = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", e), window.removeEventListener("keydown", e);
      };
      window.addEventListener("pointerdown", e, { once: !0 }), window.addEventListener("keydown", e, { once: !0 }), window.addEventListener("modern-flash:mute-change", (i) => {
        const r = i.detail;
        typeof (r == null ? void 0 : r.muted) == "boolean" && r.muted !== this.muted && this.setMuted(r.muted);
      });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(e) {
    this.basePath = e.endsWith("/") ? e.slice(0, -1) : e;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const e = window.AudioContext || window.webkitAudioContext;
      if (e) {
        this.audioCtx = new e(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
        const i = this.isMuted() ? 0 : this.masterVolume;
        this.masterGain.gain.setValueAtTime(i, this.audioCtx.currentTime), this.masterGain.connect(this.compressor);
      }
    }
    return this.audioCtx && this.audioCtx.state === "suspended" && this.audioCtx.resume().catch(() => {
    }), this.audioCtx;
  }
  /**
   * Retrieves or creates a category gain node for sub-mix control.
   */
  getCategoryGain(e) {
    const i = this.getAudioContext();
    if (!i || !this.masterGain) return null;
    if (!this.categoryGains.has(e)) {
      const r = i.createGain();
      r.gain.setValueAtTime(1, i.currentTime), r.connect(this.masterGain), this.categoryGains.set(e, r);
    }
    return this.categoryGains.get(e) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(e) {
    const i = g0[e];
    if (!i)
      return console.warn(`[Modern Flash Sound] Sound id "${e}" not found in catalog.`), null;
    if (this.bufferCache.has(i.path))
      return this.bufferCache.get(i.path);
    if (this.pendingFetches.has(i.path))
      return this.pendingFetches.get(i.path);
    const r = (async () => {
      try {
        const n = this.getAudioContext();
        if (!n) return null;
        const s = this.basePath ? `${this.basePath}${i.path}` : i.path, c = await fetch(s);
        if (!c.ok)
          throw new Error(`HTTP ${c.status} loading ${s}`);
        const m = await c.arrayBuffer(), l = await n.decodeAudioData(m);
        return this.bufferCache.set(i.path, l), l;
      } catch (n) {
        return console.warn(`[Modern Flash Sound] Failed to load "${i.path}":`, n), null;
      } finally {
        this.pendingFetches.delete(i.path);
      }
    })();
    return this.pendingFetches.set(i.path, r), r;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(e) {
    const i = Object.keys(g0).filter(
      (r) => g0[r].category === e
    );
    await Promise.all(i.map((r) => this.loadSound(r)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(e, i = {}) {
    const r = this.getAudioContext();
    if (!r || this.isMuted()) return null;
    const n = await this.loadSound(e);
    if (!n) return null;
    const s = g0[e], c = this.getCategoryGain(s.category);
    if (!c) return null;
    const m = r.currentTime, l = r.createBufferSource();
    l.buffer = n, l.loop = i.loop ?? !1, i.playbackRate !== void 0 && l.playbackRate.setValueAtTime(i.playbackRate, m);
    const d = r.createGain(), p = Math.max(0, Math.min(1, i.volume ?? 1));
    d.gain.setValueAtTime(p, m);
    let a;
    i.pan !== void 0 && typeof r.createStereoPanner == "function" ? (a = r.createStereoPanner(), a.pan.setValueAtTime(Math.max(-1, Math.min(1, i.pan)), m), l.connect(d), d.connect(a), a.connect(c)) : (l.connect(d), d.connect(c));
    const h = {
      source: l,
      gainNode: d,
      pannerNode: a,
      stop: () => {
        try {
          l.stop(), l.disconnect();
        } catch {
        }
        this.activeInstances.delete(h);
      }
    };
    return l.onended = () => {
      var C;
      this.activeInstances.delete(h), (C = i.onEnded) == null || C.call(i);
    }, this.activeInstances.add(h), l.start(m, Math.max(0, i.offset ?? 0)), h;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const e of Array.from(this.activeInstances))
      e.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(e) {
    this.masterVolume = Math.max(0, Math.min(1, e)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(e) {
    if (this.muted = e, yt(e), typeof window < "u")
      try {
        window.localStorage.setItem(xt, String(e));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(e ? 0 : this.masterVolume, this.audioCtx.currentTime), e || this.getAudioContext(), this.muteListeners.forEach((i) => i(e)), e;
  }
  subscribeMuteChange(e) {
    return this.muteListeners.add(e), () => {
      this.muteListeners.delete(e);
    };
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const e = !this.isMuted();
    return this.setMuted(e);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(e, i) {
    const r = this.getCategoryGain(e);
    r && this.audioCtx && r.gain.setValueAtTime(Math.max(0, Math.min(1, i)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return zt;
  }
  getCatalog() {
    return g0;
  }
}
const P1 = new H1();
function Ce(t, e) {
  return P1.play(t, e);
}
const gt = [
  "#FCFF20",
  // Flash Gold
  "#22C55E",
  // Emerald Victory
  "#38BDF8",
  // Sky Cyan
  "#EC4899",
  // Hot Pink
  "#F59E0B",
  // Amber Gold
  "#A855F7",
  // Royal Purple
  "#FFFFFF"
  // Crisp White
], K1 = ({
  active: t,
  count: e = 110,
  durationMs: i = 3600
}) => {
  const r = j(null), n = j(null);
  return Q(() => {
    if (!t) {
      n.current !== null && (cancelAnimationFrame(n.current), n.current = null);
      const k = r.current;
      if (k) {
        const b = k.getContext("2d");
        b && b.clearRect(0, 0, k.width, k.height);
      }
      return;
    }
    const s = r.current;
    if (!s) return;
    const c = s.getContext("2d");
    if (!c) return;
    const m = window.devicePixelRatio || 1, l = s.getBoundingClientRect(), d = l.width || window.innerWidth, p = l.height || window.innerHeight;
    s.width = d * m, s.height = p * m, c.scale(m, m);
    const a = performance.now(), h = Array.from({ length: e }, () => {
      const k = Math.PI * 0.15 + Math.random() * Math.PI * 0.7, b = 6 + Math.random() * 14, g = Math.random(), J = g < 0.6 ? "rect" : g < 0.85 ? "ribbon" : "circle";
      return {
        x: d * 0.5 + (Math.random() - 0.5) * (d * 0.4),
        y: p * 0.25 + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 12 + Math.cos(k) * b * 0.4,
        vy: -Math.sin(k) * b,
        w: J === "ribbon" ? 6 + Math.random() * 6 : 8 + Math.random() * 6,
        h: J === "ribbon" ? 14 + Math.random() * 12 : 8 + Math.random() * 6,
        colour: gt[Math.floor(Math.random() * gt.length)],
        rotationX: Math.random() * Math.PI * 2,
        rotationY: Math.random() * Math.PI * 2,
        rotationZ: Math.random() * Math.PI * 2,
        vRotX: (Math.random() - 0.5) * 0.2,
        vRotY: (Math.random() - 0.5) * 0.2,
        vRotZ: (Math.random() - 0.5) * 0.1,
        opacity: 1,
        shape: J
      };
    }), C = (k) => {
      const b = k - a, g = Math.min(1, b / i);
      c.clearRect(0, 0, d, p);
      let J = 0;
      for (let F = 0; F < h.length; F += 1) {
        const w = h[F];
        if (w.x += w.vx, w.y += w.vy, w.vy += 0.32, w.vx *= 0.985, w.vy *= 0.99, w.rotationX += w.vRotX, w.rotationY += w.vRotY, w.rotationZ += w.vRotZ, g > 0.65 && (w.opacity = Math.max(0, 1 - (g - 0.65) / 0.35)), w.y < p + 40 && w.opacity > 0.01) {
          J += 1, c.save(), c.translate(w.x, w.y), c.rotate(w.rotationZ);
          const q = Math.cos(w.rotationY), ee = Math.cos(w.rotationX);
          c.scale(q, ee), c.globalAlpha = w.opacity, c.fillStyle = w.colour, w.shape === "circle" ? (c.beginPath(), c.arc(0, 0, w.w * 0.5, 0, Math.PI * 2), c.fill()) : c.fillRect(-w.w * 0.5, -w.h * 0.5, w.w, w.h), c.restore();
        }
      }
      J > 0 && g < 1 ? n.current = requestAnimationFrame(C) : (c.clearRect(0, 0, d, p), n.current = null);
    };
    return n.current = requestAnimationFrame(C), () => {
      n.current !== null && (cancelAnimationFrame(n.current), n.current = null);
    };
  }, [t, e, i]), /* @__PURE__ */ o(
    "canvas",
    {
      ref: r,
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 60
      }
    }
  );
};
function B1({
  momentum: t,
  isKnockout: e,
  winner: i,
  p1Wins: r,
  p2Wins: n,
  roundNumber: s,
  onExit: c
}) {
  const m = j(null), l = Math.max(-2, Math.min(2, t)), d = Math.round((l + 2) / 4 * 100);
  return Q(() => {
    m.current && O.fromTo(
      m.current,
      { x: t > 0 ? 6 : t < 0 ? -6 : 0, scale: 1.02 },
      { x: 0, scale: 1, duration: 0.35, ease: "elastic.out(1, 0.4)" }
    );
  }, [t, e]), /* @__PURE__ */ u(
    "div",
    {
      ref: m,
      role: "meter",
      "aria-valuenow": l,
      "aria-valuemin": -2,
      "aria-valuemax": 2,
      "aria-label": "Knockout Tug of War Momentum",
      style: {
        width: "100%",
        maxWidth: "320px",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "4px",
        userSelect: "none"
      },
      children: [
        /* @__PURE__ */ u(
          "div",
          {
            style: {
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "0 4px",
              fontSize: "11px",
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              fontFamily: "system-ui, -apple-system, sans-serif"
            },
            children: [
              /* @__PURE__ */ o(
                "span",
                {
                  style: {
                    color: "#FCFF20",
                    textShadow: l > 0 ? "0 0 10px rgba(252, 255, 32, 0.8)" : "none"
                  },
                  children: "You"
                }
              ),
              /* @__PURE__ */ o(
                "span",
                {
                  style: {
                    color: "#38BDF8",
                    textShadow: l < 0 ? "0 0 10px rgba(56, 189, 248, 0.8)" : "none"
                  },
                  children: "Computer"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ u(
          "div",
          {
            style: {
              width: "100%",
              height: "16px",
              background: "#0F1117",
              border: "2px solid #27272A",
              borderRadius: "4px",
              position: "relative",
              overflow: "hidden",
              display: "flex",
              boxShadow: "inset 0 2px 4px rgba(0,0,0,0.8), 0 2px 8px rgba(0,0,0,0.5)"
            },
            children: [
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    width: `${d}%`,
                    height: "100%",
                    background: "linear-gradient(90deg, #CA8A04 0%, #FCFF20 100%)",
                    boxShadow: l > 0 ? "0 0 12px rgba(252, 255, 32, 0.6)" : "none",
                    transition: "width 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    position: "relative"
                  }
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    flex: 1,
                    height: "100%",
                    background: "linear-gradient(90deg, #0284C7 0%, #38BDF8 100%)",
                    boxShadow: l < 0 ? "0 0 12px rgba(56, 189, 248, 0.6)" : "none",
                    position: "relative"
                  }
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    pointerEvents: "none"
                  },
                  children: Array.from({ length: 3 }).map((p, a) => /* @__PURE__ */ o(
                    "div",
                    {
                      style: {
                        borderRight: a === 1 ? "2px solid #FFFFFF" : "1px solid rgba(0, 0, 0, 0.5)",
                        height: "100%",
                        opacity: a === 1 ? 0.9 : 0.45
                      }
                    },
                    a
                  ))
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: 0,
                    left: `${d}%`,
                    width: "4px",
                    height: "100%",
                    background: "#FFFFFF",
                    boxShadow: "0 0 8px #FFFFFF",
                    transform: "translateX(-50%)",
                    transition: "left 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
                    pointerEvents: "none"
                  }
                }
              )
            ]
          }
        )
      ]
    }
  );
}
const B0 = {
  blueberry1: "#3858e9",
  deepBlueberry: "#213fd4",
  darkBlueberry: "#0828bb"
};
function Gt() {
  return /* @__PURE__ */ u(
    "div",
    {
      "aria-hidden": "true",
      style: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
        background: `radial-gradient(ellipse 95% 90% at 50% 50%, ${B0.blueberry1} 0%, ${B0.deepBlueberry} 48%, ${B0.darkBlueberry} 100%)`,
        boxShadow: "inset 0 0 120px rgba(8, 40, 187, 0.72), inset 0 0 40px rgba(8, 40, 187, 0.85), inset 0 0 0 4px rgba(8, 40, 187, 0.9), inset 0 0 0 6px rgba(199, 209, 255, 0.16)"
      },
      children: [
        /* @__PURE__ */ u(
          "svg",
          {
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              opacity: 0.14,
              mixBlendMode: "overlay"
            },
            children: [
              /* @__PURE__ */ u("filter", { id: "pokerBaizeNoise", children: [
                /* @__PURE__ */ o(
                  "feTurbulence",
                  {
                    type: "fractalNoise",
                    baseFrequency: "0.75",
                    numOctaves: "3",
                    stitchTiles: "stitch"
                  }
                ),
                /* @__PURE__ */ o(
                  "feColorMatrix",
                  {
                    type: "matrix",
                    values: "0 0 0 0 0.22   0 0 0 0 0.35   0 0 0 0 0.91   0 0 0 0.6 0"
                  }
                )
              ] }),
              /* @__PURE__ */ o("rect", { width: "100%", height: "100%", filter: "url(#pokerBaizeNoise)" })
            ]
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            style: {
              position: "absolute",
              top: "25%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              width: "80%",
              height: "65%",
              background: "radial-gradient(ellipse at center, rgba(199, 209, 255, 0.22) 0%, rgba(56, 88, 233, 0.12) 55%, transparent 75%)",
              filter: "blur(32px)"
            }
          }
        )
      ]
    }
  );
}
function N1({
  outcome: t,
  isKnockout: e = !1,
  onNextRound: i,
  onExit: r
}) {
  const n = j(null), s = j(null);
  Q(() => {
    if (!n.current || !s.current) return;
    const a = O.context(() => {
      O.fromTo(
        n.current,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.35, ease: "back.out(1.8)" }
      ), t === "p1" ? O.fromTo(
        s.current,
        { scale: 0.2, rotation: -20 },
        { scale: 1, rotation: 0, duration: 0.5, ease: "elastic.out(1, 0.45)" }
      ) : t === "p2" ? O.fromTo(
        s.current,
        { scale: 0.4, y: -24 },
        { scale: 1, y: 0, duration: 0.45, ease: "bounce.out" }
      ) : O.fromTo(
        s.current,
        { scale: 0.5, rotation: 15 },
        { scale: 1, rotation: 0, duration: 0.4, ease: "power2.out" }
      );
    }, n);
    return () => a.revert();
  }, [t]);
  const c = t === "p1", m = t === "p2", l = c ? "#FCFF20" : m ? "#EF4444" : "#94A3B8", d = c ? "rgba(252, 255, 32, 0.14)" : m ? "rgba(239, 68, 68, 0.16)" : "rgba(148, 163, 184, 0.14)", p = c ? "rgba(252, 255, 32, 0.6)" : m ? "rgba(239, 68, 68, 0.6)" : "rgba(148, 163, 184, 0.4)";
  return /* @__PURE__ */ u(
    "div",
    {
      ref: n,
      role: "dialog",
      "aria-label": c ? "Victory" : m ? "Computer Wins" : "Draw",
      style: {
        position: "absolute",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        zIndex: 50,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "20px 28px",
        borderRadius: P.radii.lg,
        background: "#213fd4",
        border: `2px solid ${p}`,
        boxShadow: `0 0 32px ${d}, 0 20px 40px rgba(0, 0, 0, 0.85)`,
        backdropFilter: "blur(24px)",
        WebkitBackdropFilter: "blur(24px)",
        gap: "12px",
        minWidth: "220px"
      },
      children: [
        /* @__PURE__ */ o(
          "svg",
          {
            ref: s,
            viewBox: "0 0 120 120",
            width: "96",
            height: "96",
            style: { overflow: "visible", filter: `drop-shadow(0 0 14px ${l}88)` },
            children: c ? (
              /* Winner Graphic: Radiant Stars & Golden Trophy / Crown */
              /* @__PURE__ */ u("g", { children: [
                /* @__PURE__ */ o("circle", { cx: "60", cy: "60", r: "48", fill: "none", stroke: "#FCFF20", strokeWidth: "1", strokeDasharray: "4 6", opacity: "0.4" }),
                /* @__PURE__ */ o("circle", { cx: "60", cy: "60", r: "38", fill: "rgba(252, 255, 32, 0.15)" }),
                /* @__PURE__ */ o("path", { d: "M 24 30 L 26 34 L 30 36 L 26 38 L 24 42 L 22 38 L 18 36 L 22 34 Z", fill: "#FCFF20" }),
                /* @__PURE__ */ o("path", { d: "M 96 26 L 98 30 L 102 32 L 98 34 L 96 38 L 94 34 L 90 32 L 94 30 Z", fill: "#22C55E" }),
                /* @__PURE__ */ o("path", { d: "M 90 84 L 92 87 L 95 88 L 92 89 L 90 92 L 88 89 L 85 88 L 88 87 Z", fill: "#FCFF20" }),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M 30 74 C 26 58 32 42 42 34 M 90 74 C 94 58 88 42 78 34",
                    fill: "none",
                    stroke: "#22C55E",
                    strokeWidth: "3.5",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M 36 78 L 32 46 L 48 58 L 60 40 L 72 58 L 88 46 L 84 78 Z",
                    fill: "#FCFF20",
                    stroke: "#2A2A2A",
                    strokeWidth: "2.5",
                    strokeLinejoin: "round"
                  }
                ),
                /* @__PURE__ */ o("rect", { x: "36", y: "78", width: "48", height: "8", rx: "3", fill: "#EAB308", stroke: "#2A2A2A", strokeWidth: "2" }),
                /* @__PURE__ */ o("circle", { cx: "60", cy: "82", r: "2.5", fill: "#EF4444" }),
                /* @__PURE__ */ o("circle", { cx: "48", cy: "82", r: "2", fill: "#38BDF8" }),
                /* @__PURE__ */ o("circle", { cx: "72", cy: "82", r: "2", fill: "#38BDF8" }),
                /* @__PURE__ */ o("circle", { cx: "32", cy: "46", r: "3", fill: "#FFFFFF" }),
                /* @__PURE__ */ o("circle", { cx: "60", cy: "40", r: "3.5", fill: "#FFFFFF" }),
                /* @__PURE__ */ o("circle", { cx: "88", cy: "46", r: "3", fill: "#FFFFFF" })
              ] })
            ) : m ? (
              /* Loser Graphic: Shattered Skull / Broken Crown */
              /* @__PURE__ */ u("g", { children: [
                /* @__PURE__ */ o("circle", { cx: "60", cy: "60", r: "44", fill: "rgba(239, 68, 68, 0.12)", stroke: "#EF4444", strokeWidth: "1.5", strokeDasharray: "3 3", opacity: "0.6" }),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M 40 46 C 40 32 80 32 80 46 C 80 56 74 64 72 72 L 48 72 C 46 64 40 56 40 46 Z",
                    fill: "#1F2937",
                    stroke: "#EF4444",
                    strokeWidth: "2.5",
                    strokeLinejoin: "round"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M 60 34 L 56 44 L 64 52 L 58 62",
                    fill: "none",
                    stroke: "#EF4444",
                    strokeWidth: "2",
                    strokeLinecap: "round"
                  }
                ),
                /* @__PURE__ */ o("ellipse", { cx: "50", cy: "50", rx: "4.5", ry: "6", fill: "#EF4444" }),
                /* @__PURE__ */ o("ellipse", { cx: "70", cy: "50", rx: "4.5", ry: "6", fill: "#EF4444" }),
                /* @__PURE__ */ o("rect", { x: "52", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ o("rect", { x: "58", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ o("rect", { x: "64", y: "72", width: "4", height: "6", fill: "#EF4444" }),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M 32 84 L 88 84 M 36 80 L 40 88 M 84 80 L 80 88",
                    fill: "none",
                    stroke: "#6B7280",
                    strokeWidth: "2.5",
                    strokeLinecap: "round"
                  }
                )
              ] })
            ) : (
              /* Tie Graphic: Balanced Scales */
              /* @__PURE__ */ u("g", { children: [
                /* @__PURE__ */ o("circle", { cx: "60", cy: "60", r: "42", fill: "rgba(148, 163, 184, 0.1)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ o("line", { x1: "60", y1: "30", x2: "60", y2: "84", stroke: "#94A3B8", strokeWidth: "3", strokeLinecap: "round" }),
                /* @__PURE__ */ o("line", { x1: "36", y1: "46", x2: "84", y2: "46", stroke: "#94A3B8", strokeWidth: "3", strokeLinecap: "round" }),
                /* @__PURE__ */ o("polygon", { points: "60,26 56,32 64,32", fill: "#94A3B8" }),
                /* @__PURE__ */ o("path", { d: "M 36 46 L 28 66 L 44 66 Z", fill: "rgba(148, 163, 184, 0.3)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ o("path", { d: "M 84 46 L 76 66 L 92 66 Z", fill: "rgba(148, 163, 184, 0.3)", stroke: "#94A3B8", strokeWidth: "1.5" }),
                /* @__PURE__ */ o("rect", { x: "46", y: "84", width: "28", height: "6", rx: "2", fill: "#94A3B8" })
              ] })
            )
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            style: {
              fontSize: e ? "26px" : "22px",
              fontWeight: 900,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              color: l,
              fontFamily: P.typography.monoFontFamily,
              textShadow: `0 0 16px ${l}88`
            },
            children: e ? c ? "K.O. VICTORY" : "K.O. DEFEAT" : c ? "ROUND WON" : m ? "COMPUTER WINS" : "DRAW"
          }
        ),
        /* @__PURE__ */ u("div", { style: { display: "flex", gap: "8px", marginTop: "6px", alignItems: "center" }, children: [
          r && /* @__PURE__ */ o(
            We,
            {
              variant: "outline",
              size: "md",
              label: "Exit",
              onClick: r,
              style: {
                background: "transparent",
                border: "1.5px solid rgba(255, 255, 255, 0.35)",
                color: "#FFFFFF",
                boxShadow: "none",
                minWidth: "90px",
                fontWeight: 700
              }
            }
          ),
          /* @__PURE__ */ o(
            We,
            {
              variant: "primary",
              size: "md",
              label: e ? "New Match" : "Next Round",
              onClick: i,
              style: {
                minWidth: "130px",
                fontWeight: 800
              }
            }
          )
        ] })
      ]
    }
  );
}
const d0 = {
  A: 6,
  K: 5,
  Q: 4,
  J: 3,
  10: 2,
  9: 1,
  6: 6,
  5: 5,
  4: 4,
  3: 3,
  2: 2,
  1: 1
}, k0 = {
  front: "A",
  right: "K",
  top: "Q",
  left: "J",
  bottom: "10",
  back: "9"
};
function C0(t) {
  var s, c, m;
  const e = /* @__PURE__ */ new Map();
  t.forEach((l, d) => {
    const p = String(l), a = e.get(p);
    a ? a.push(d) : e.set(p, [d]);
  });
  const i = Array.from(e.entries()).sort((l, d) => d[1].length !== l[1].length ? d[1].length - l[1].length : (d0[d[0]] ?? 0) - (d0[l[0]] ?? 0)), r = i.map(([, l]) => l.length), n = d0[((s = i[0]) == null ? void 0 : s[0]) ?? "9"] ?? 1;
  if (r[0] === 5)
    return {
      rank: "five-of-a-kind",
      label: `Five of a Kind (${i[0][0]}s)`,
      tier: 8,
      points: 500 + n * 10,
      matchingIndices: i[0][1]
    };
  if (r[0] === 4)
    return {
      rank: "four-of-a-kind",
      label: `Four of a Kind (${i[0][0]}s)`,
      tier: 7,
      points: 400 + n * 10,
      matchingIndices: i[0][1]
    };
  if (r[0] === 3 && r[1] === 2)
    return {
      rank: "full-house",
      label: `Full House (${i[0][0]}s full of ${i[1][0]}s)`,
      tier: 6,
      points: 300 + n * 10,
      matchingIndices: [...i[0][1], ...i[1][1]]
    };
  if (i.length === 5) {
    const l = i.map(([a]) => d0[a] ?? 0).sort((a, h) => h - a), d = l[0] === 6 && l[1] === 5 && l[2] === 4 && l[3] === 3 && l[4] === 2, p = l[0] === 5 && l[1] === 4 && l[2] === 3 && l[3] === 2 && l[4] === 1;
    if (d || p)
      return {
        rank: "straight",
        label: d ? "Ace-High Straight" : "King-High Straight",
        tier: 5,
        points: d ? 275 : 250,
        matchingIndices: [0, 1, 2, 3, 4]
      };
  }
  return r[0] === 3 ? {
    rank: "three-of-a-kind",
    label: `Three of a Kind (${i[0][0]}s)`,
    tier: 4,
    points: 200 + n * 10,
    matchingIndices: i[0][1]
  } : r[0] === 2 && r[1] === 2 ? {
    rank: "two-pair",
    label: `Two Pair (${i[0][0]}s & ${i[1][0]}s)`,
    tier: 3,
    points: 150 + n * 5,
    matchingIndices: [...i[0][1], ...i[1][1]]
  } : r[0] === 2 ? {
    rank: "one-pair",
    label: `Pair of ${i[0][0]}s`,
    tier: 2,
    points: 100 + n * 5,
    matchingIndices: i[0][1]
  } : {
    rank: "high-card",
    label: `High Card (${((c = i[0]) == null ? void 0 : c[0]) ?? "9"})`,
    tier: 1,
    points: 50 + n * 5,
    matchingIndices: ((m = i[0]) == null ? void 0 : m[1]) ?? [0]
  };
}
function D1(t, e) {
  return t.tier !== e.tier ? t.tier > e.tier ? 1 : -1 : t.points !== e.points ? t.points > e.points ? 1 : -1 : 0;
}
function U1(t) {
  const e = C0(t), i = [!1, !1, !1, !1, !1];
  if (e.tier >= 5)
    return [!0, !0, !0, !0, !0];
  if (e.tier === 4 || e.tier === 3)
    return e.matchingIndices.forEach((d) => {
      i[d] = !0;
    }), i;
  if (e.tier === 2)
    return e.matchingIndices.forEach((d) => {
      i[d] = !0;
    }), i;
  const r = t.map((d) => d0[String(d)] ?? 0), n = Array.from(new Set(r)).sort((d, p) => p - d), s = [6, 5, 4, 3].every((d) => n.includes(d)), c = [5, 4, 3, 2].every((d) => n.includes(d));
  if (s || c) {
    const d = s ? [6, 5, 4, 3] : [5, 4, 3, 2], p = /* @__PURE__ */ new Set();
    return t.forEach((a, h) => {
      const C = d0[String(a)] ?? 0;
      d.includes(C) && !p.has(C) && (i[h] = !0, p.add(C));
    }), i;
  }
  let m = 0, l = -1;
  return t.forEach((d, p) => {
    const a = d0[String(d)] ?? 0;
    a > m && (m = a, l = p);
  }), m >= 5 && l >= 0 && (i[l] = !0), i;
}
const l0 = 5, $e = 3, J0 = 2, W1 = ["front", "right", "top", "left", "bottom"], Q1 = ["top", "left", "front", "bottom", "right"];
function O1({
  onShowRules: t,
  onExit: e,
  onExitToSplash: i,
  onHomeFocusChange: r
}) {
  const n = j(null), s = j([]), c = j([null, null, null, null, null]), m = j([null, null, null, null, null]), l = j([null, null, null, null, null]), d = j([null, null, null, null, null]), p = j(null), [a, h] = M("p1-ready"), [C, k] = M(1), [b, g] = M(0), [J, F] = M(0), [w, q] = M(null), [ee, v] = M(0), [oe, Y] = M(!1), [X, H] = M(null), z = j(ee);
  z.current = ee;
  const [_, D] = M(W1), [G, ie] = M([!1, !1, !1, !1, !1]), [se, ce] = M(0), [ye, V] = M(!1), [Ye, He] = M(Q1), [e0, Pe] = M([!1, !1, !1, !1, !1]), [Se, fe] = M(0), [Ee, ve] = M(!1), [K, Je] = M("roll"), [Ie, ze] = M(null), Ke = j(null), Me = j(null), Fe = j(null), Qe = j(_);
  Qe.current = _;
  const Te = j(Ye);
  Te.current = Ye;
  const $ = j(se);
  $.current = se;
  const ke = j(Se);
  ke.current = Se;
  const U = j(ye);
  U.current = ye;
  const xe = j(Ee);
  xe.current = Ee;
  const te = le(() => {
    s.current.forEach((L) => window.clearTimeout(L)), s.current = [];
  }, []);
  Q(() => (r == null || r(!1), () => {
    te();
  }), [te, r]), Q(() => {
    if (p.current && (a === "p1-ready" || a === "p1-decision")) {
      const L = O.to(p.current, {
        scale: 1.08,
        duration: 0.65,
        repeat: -1,
        yoyo: !0,
        ease: "sine.inOut"
      });
      return () => {
        L.kill(), p.current && O.set(p.current, { scale: 1 });
      };
    }
  }, [a]);
  const Be = c0(() => se === 0 ? null : C0(_.map((L) => k0[L])), [_, se]), Ze = c0(() => Se === 0 ? null : C0(Ye.map((L) => k0[L])), [Ye, Se]), de = le(
    (L, R, S, A) => {
      te(), Ce("ui/hover-01", { volume: 0.28 });
      const y = L === "p1" ? [...Qe.current] : [...Te.current], x = L === "p1" ? c.current : m.current, I = [...y];
      let T = 0, B = !1;
      for (let W = 0; W < l0; W += 1) {
        if (R[W])
          continue;
        B = !0;
        const we = W * 40, Re = 0.72 + W % 3 * 0.08, me = we + Re * 1e3;
        me > T && (T = me);
        const ue = window.setTimeout(() => {
          const be = x[W];
          if (be) {
            const Le = be.roll({
              duration: Re,
              spins: 2,
              tilt: { rx: 0, ry: 0, rz: 0 }
            });
            I[W] = Le;
          }
        }, we);
        s.current.push(ue);
      }
      if (!B) {
        A(I);
        return;
      }
      const f = window.setTimeout(() => {
        L === "p1" ? ($.current = S, D([...I]), ce(S)) : (ke.current = S, He([...I]), fe(S)), A(I);
      }, T + 50);
      s.current.push(f);
    },
    [te]
  ), Ve = le(
    (L, R) => {
      const S = C0(L.map((T) => k0[T])), A = C0(R.map((T) => k0[T])), y = D1(S, A);
      let x;
      const I = z.current;
      if (y > 0) {
        x = "p1", g((B) => B + 1);
        const T = Math.min(J0, I + 1);
        v(T), ie((B) => {
          const f = [...B];
          return S.matchingIndices.forEach((W) => {
            f[W] = !0;
          }), f;
        }), S.matchingIndices.forEach((B) => {
          const f = l.current[B];
          f && O.fromTo(
            f,
            { scale: 0.94 },
            { scale: 1, duration: 0.35, ease: "back.out(2)", clearProps: "transform" }
          );
        }), T >= J0 ? (Y(!0), H("p1"), Ce("explosions/arcade-01", { volume: 0.5 }), window.setTimeout(() => {
          Ce("jingles/win", { volume: 0.5 }), Ce("arcade/kerching-01", { volume: 0.45 });
        }, 350)) : (Ce("impact/punch-01", { volume: 0.4 }), window.setTimeout(() => {
          Ce("pickups/coin-01", { volume: 0.4 });
        }, 200));
      } else if (y < 0) {
        x = "p2", F((B) => B + 1);
        const T = Math.max(-J0, I - 1);
        v(T), Pe((B) => {
          const f = [...B];
          return A.matchingIndices.forEach((W) => {
            f[W] = !0;
          }), f;
        }), A.matchingIndices.forEach((B) => {
          const f = d.current[B];
          f && O.fromTo(
            f,
            { scale: 0.94 },
            { scale: 1, duration: 0.35, ease: "back.out(2)", clearProps: "transform" }
          );
        }), T <= -J0 ? (Y(!0), H("p2"), Ce("explosions/arcade-01", { volume: 0.5 }), window.setTimeout(() => {
          Ce("jingles/gameover", { volume: 0.5 }), Ce("impact/hurt-01", { volume: 0.4 });
        }, 350)) : (Ce("impact/punch-01", { volume: 0.4 }), window.setTimeout(() => {
          Ce("ui/hover-01", { volume: 0.3 });
        }, 200));
      } else
        x = "tie", Ce("ui/confirm-01", { volume: 0.4 }), ie((T) => {
          const B = [...T];
          return S.matchingIndices.forEach((f) => {
            B[f] = !0;
          }), B;
        }), Pe((T) => {
          const B = [...T];
          return A.matchingIndices.forEach((f) => {
            B[f] = !0;
          }), B;
        });
      q(x), h("showdown");
    },
    []
  ), t0 = le(() => {
    const L = ke.current, R = U.current || $.current >= $e;
    if (xe.current || L >= $e) {
      R ? Ve(Qe.current, Te.current) : h("p1-decision");
      return;
    }
    h("p2-thinking"), Ce("arcade/beep-01", { volume: 0.2 });
    const A = window.setTimeout(() => {
      const y = Te.current.map((I) => k0[I]), x = U1(y);
      if (Pe(x), x.every(Boolean)) {
        ve(!0), xe.current = !0, Ce("ui/confirm-01", { volume: 0.3 }), U.current || $.current >= $e ? Ve(Qe.current, Te.current) : h("p1-decision");
        return;
      }
      h("p2-rolling"), de("p2", x, L + 1, (I) => {
        const T = L + 1;
        ke.current = T;
        const B = U.current || $.current >= $e, f = xe.current || T >= $e || x.every(Boolean);
        B && f ? Ve(Qe.current, I) : B ? t0() : h("p1-decision");
      });
    }, 650);
    s.current.push(A);
  }, [de, Ve]), Ae = le(() => {
    const L = U.current || $.current >= $e, R = xe.current || ke.current >= $e;
    if (L && R) {
      Ve(Qe.current, Te.current);
      return;
    }
    t0();
  }, [Ve, t0]), De = le(() => {
    te(), q(null), ie([!1, !1, !1, !1, !1]), Pe([!1, !1, !1, !1, !1]), ce(0), fe(0), $.current = 0, ke.current = 0, V(!1), ve(!1), U.current = !1, xe.current = !1, Ce("jingles/start", { volume: 0.45 });
    const L = ["front", "back", "right", "left", "top", "bottom"], R = () => L[Math.floor(Math.random() * L.length)], S = Array.from({ length: l0 }, () => R()), A = Array.from({ length: l0 }, () => R());
    D(S), He(A), Qe.current = S, Te.current = A, h("p1-ready");
  }, [te]), o0 = le(() => {
    a === "p1-ready" && (h("p1-rolling"), de("p1", [!1, !1, !1, !1, !1], 1, () => {
      h("p2-roll1");
      const L = window.setTimeout(() => {
        de("p2", [!1, !1, !1, !1, !1], 1, () => {
          h("p1-decision");
        });
      }, 300);
      s.current.push(L);
    }));
  }, [de, a]);
  Q(() => (De(), n.current && O.fromTo(
    n.current,
    { opacity: 0 },
    { opacity: 1, duration: 0.22, ease: "power2.out", clearProps: "opacity" }
  ), () => {
    te();
  }), [te, De]);
  const i0 = le(
    (L) => {
      a === "p1-decision" && ie((R) => {
        const S = [...R];
        S[L] = !S[L];
        const A = l.current[L];
        return A && O.fromTo(
          A,
          { scale: S[L] ? 0.94 : 1.05 },
          { scale: 1, duration: 0.2, ease: "back.out(2)" }
        ), Ce(S[L] ? "ui/toggle-on" : "ui/toggle-off", { volume: 0.22 }), S;
      });
    },
    [a]
  ), n0 = le(() => {
    if (a !== "p1-decision") return;
    if (G.every(Boolean)) {
      V(!0), U.current = !0, Ce("ui/confirm-01", { volume: 0.3 }), Ae();
      return;
    }
    const L = $.current;
    if (L >= $e) {
      V(!0), U.current = !0, Ae();
      return;
    }
    h("p1-rolling"), de("p1", G, L + 1, () => {
      Ae();
    });
  }, [de, G, Ae, a]), qe = le(() => {
    a === "p1-decision" && (V(!0), U.current = !0, Ce("ui/confirm-01", { volume: 0.35 }), Ae());
  }, [Ae, a]), Ge = le(() => {
    te(), Ce("ui/confirm-01", { volume: 0.3 }), i ? i() : t ? t() : e && e();
  }, [te, e, i, t]);
  Q(() => {
    (a === "p1-ready" || a === "p1-decision") && (Je("roll"), ze(null));
  }, [a]), Q(() => {
    var L, R, S, A;
    if (!(a !== "p1-ready" && a !== "p1-decision")) {
      if (a === "p1-decision" && Ie !== null) {
        (L = l.current[Ie]) == null || L.focus({ preventScroll: !0 });
        return;
      }
      K === "exit" ? (R = Ke.current) == null || R.focus({ preventScroll: !0 }) : K === "stand" && a === "p1-decision" ? (S = Me.current) == null || S.focus({ preventScroll: !0 }) : (A = Fe.current) == null || A.focus({ preventScroll: !0 });
    }
  }, [K, Ie, a]), Q(() => {
    const L = (R) => {
      if (R.key >= "1" && R.key <= "5") {
        R.preventDefault(), i0(Number(R.key) - 1);
        return;
      }
      switch (R.key) {
        case "ArrowUp":
          a === "p1-ready" ? (R.preventDefault(), Je((S) => S === "roll" ? "exit" : "roll")) : a === "p1-decision" && (R.preventDefault(), ze((S) => S === null ? l0 - 1 : S > 0 ? S - 1 : null));
          break;
        case "ArrowDown":
          a === "p1-ready" ? (R.preventDefault(), Je((S) => S === "exit" ? "roll" : "exit")) : a === "p1-decision" && (R.preventDefault(), ze((S) => S === null ? 0 : S < l0 - 1 ? S + 1 : null));
          break;
        case "ArrowLeft":
          a === "p1-ready" ? (R.preventDefault(), Je((S) => S === "roll" ? "exit" : "roll")) : a === "p1-decision" && (R.preventDefault(), ze(null), Je(
            (S) => S === "roll" ? "stand" : S === "stand" ? "exit" : "roll"
          ));
          break;
        case "ArrowRight":
          a === "p1-ready" ? (R.preventDefault(), Je((S) => S === "exit" ? "roll" : "exit")) : a === "p1-decision" && (R.preventDefault(), ze(null), Je(
            (S) => S === "exit" ? "stand" : S === "stand" ? "roll" : "exit"
          ));
          break;
        case " ":
        case "Enter":
          R.preventDefault(), a === "p1-ready" ? K === "exit" ? Ge() : o0() : a === "p1-decision" ? Ie !== null ? i0(Ie) : K === "exit" ? Ge() : K === "stand" ? qe() : n0() : a === "showdown" && (oe ? (v(0), Y(!1), H(null), k(1)) : k((S) => S + 1), De());
          break;
        case "s":
        case "S":
          a === "p1-decision" && (R.preventDefault(), qe());
          break;
        case "Escape":
          R.preventDefault(), Ge();
          break;
      }
    };
    return window.addEventListener("keydown", L), () => window.removeEventListener("keydown", L);
  }, [
    Ge,
    o0,
    n0,
    qe,
    i0,
    oe,
    K,
    Ie,
    a,
    De
  ]);
  const _e = a === "p1-ready" || a === "p1-decision" || a === "p1-rolling", r0 = a === "p2-roll1" || a === "p2-thinking" || a === "p2-rolling", Ne = Math.max(0, $e - se);
  return /* @__PURE__ */ u(
    "div",
    {
      ref: n,
      role: "region",
      "aria-label": "Poker Dice Head to Head Table",
      style: {
        flex: 1,
        width: "100%",
        height: "100%",
        minHeight: 0,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
        overflow: "hidden",
        userSelect: "none",
        fontFamily: P.typography.fontFamily,
        color: "#FFFFFF",
        padding: "16px clamp(6px, 1.5vw, 16px)",
        gap: "8px",
        position: "relative"
      },
      children: [
        /* @__PURE__ */ o(Gt, {}),
        a === "showdown" && w && /* @__PURE__ */ o(
          N1,
          {
            outcome: w,
            isKnockout: oe,
            onExit: Ge,
            onNextRound: () => {
              oe ? (v(0), Y(!1), H(null), k(1)) : k((L) => L + 1), De();
            }
          }
        ),
        /* @__PURE__ */ o(K1, { active: a === "showdown" && (w === "p1" || X === "p1") }),
        /* @__PURE__ */ o(
          "header",
          {
            style: {
              flexShrink: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              padding: "2px 4px 10px",
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center"
            },
            children: /* @__PURE__ */ o(
              "div",
              {
                style: {
                  width: "clamp(230px, 44vw, 320px)",
                  display: "flex",
                  justifyContent: "center"
                },
                children: /* @__PURE__ */ o(tt, { width: "100%", height: "auto" })
              }
            )
          }
        ),
        /* @__PURE__ */ u(
          "main",
          {
            style: {
              flex: 1,
              minHeight: 0,
              width: "100%",
              maxWidth: "600px",
              margin: "0 auto",
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "clamp(8px, 1.8vw, 16px)",
              boxSizing: "border-box",
              overflow: "hidden",
              position: "relative",
              zIndex: 2
            },
            children: [
              /* @__PURE__ */ u(
                "section",
                {
                  "aria-label": "Player 1 Dice",
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px",
                    borderRadius: P.radii.lg,
                    background: _e ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.18)",
                    border: _e ? `1.5px solid ${P.palette.primary}` : w === "p1" ? "1.5px solid #22C55E" : "1px solid rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background-color 0.25s ease"
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        style: {
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          padding: "0 6px 4px",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ o(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                left: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px"
                              },
                              children: [1, 2, 3].map((L) => /* @__PURE__ */ o(
                                "span",
                                {
                                  style: {
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: L <= se ? P.palette.primary : "rgba(255, 255, 255, 0.18)",
                                    boxShadow: L <= se ? "0 0 6px rgba(252, 255, 32, 0.5)" : "none"
                                  }
                                },
                                L
                              ))
                            }
                          ),
                          /* @__PURE__ */ o(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                color: Be ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)",
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "75%"
                              },
                              children: Be ? Be.label : "..."
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          flex: 1,
                          width: "100%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "4px"
                        },
                        children: Array.from({ length: l0 }).map((L, R) => {
                          const S = G[R], A = a === "showdown" && (w === "p1" || w === "tie") && ((Be == null ? void 0 : Be.matchingIndices.includes(R)) ?? !1), y = S || A, x = a === "p1-decision", I = x && Ie === R;
                          return /* @__PURE__ */ o(
                            "button",
                            {
                              ref: (T) => {
                                l.current[R] = T;
                              },
                              type: "button",
                              disabled: !x,
                              onClick: () => i0(R),
                              onFocus: () => {
                                x && ze(R);
                              },
                              "aria-pressed": y,
                              style: {
                                flex: 1,
                                width: "100%",
                                minHeight: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: A ? "rgba(34, 197, 94, 0.28)" : y ? "rgba(252, 255, 32, 0.16)" : "rgba(0, 0, 0, 0.25)",
                                border: A ? "2px solid #22C55E" : y ? `2px solid ${P.palette.primary}` : "1px solid rgba(255, 255, 255, 0.09)",
                                borderRadius: P.radii.md,
                                padding: "2px",
                                cursor: x ? "pointer" : "default",
                                outline: I ? "2px solid #FFFFFF" : "none",
                                outlineOffset: "2px",
                                boxShadow: A ? "0 0 22px rgba(34, 197, 94, 0.65), inset 0 0 10px rgba(34, 197, 94, 0.35)" : y ? "0 0 16px rgba(252, 255, 32, 0.35)" : "inset 0 2px 6px rgba(0, 0, 0, 0.45)",
                                boxSizing: "border-box",
                                transition: "border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease"
                              },
                              children: /* @__PURE__ */ o(
                                "div",
                                {
                                  style: {
                                    height: "100%",
                                    maxHeight: "calc((100dvh - 200px) / 5)",
                                    aspectRatio: "1 / 1",
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                  },
                                  children: /* @__PURE__ */ o(
                                    q0,
                                    {
                                      ref: (T) => {
                                        c.current[R] = T;
                                      },
                                      size: "100%",
                                      width: "100%",
                                      height: "100%",
                                      autoSpin: !1,
                                      interactive: !1,
                                      showControls: !1,
                                      initialRotation: {
                                        rx: -24 - R * 5 % 10,
                                        ry: (R % 2 === 0 ? 1 : -1) * (24 + R * 7 % 12),
                                        rz: R * 5 % 14 - 7
                                      }
                                    }
                                  )
                                }
                              )
                            },
                            R
                          );
                        })
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ u(
                "section",
                {
                  "aria-label": "Computer Dice",
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "6px",
                    borderRadius: P.radii.lg,
                    background: r0 ? "rgba(0, 0, 0, 0.32)" : "rgba(0, 0, 0, 0.18)",
                    border: r0 ? "1.5px solid #38BDF8" : w === "p2" ? "1.5px solid #22C55E" : "1px solid rgba(255, 255, 255, 0.1)",
                    backdropFilter: "blur(10px)",
                    WebkitBackdropFilter: "blur(10px)",
                    boxSizing: "border-box",
                    position: "relative",
                    overflow: "hidden",
                    transition: "border-color 0.25s ease, background-color 0.25s ease"
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        style: {
                          width: "100%",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          position: "relative",
                          padding: "0 6px 4px",
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ o(
                            "span",
                            {
                              style: {
                                fontSize: "11px",
                                fontWeight: 700,
                                letterSpacing: "0.02em",
                                color: Ze ? "#FFFFFF" : "rgba(255, 255, 255, 0.4)",
                                textAlign: "center",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                whiteSpace: "nowrap",
                                maxWidth: "75%"
                              },
                              children: Ze ? Ze.label : "..."
                            }
                          ),
                          /* @__PURE__ */ o(
                            "div",
                            {
                              style: {
                                position: "absolute",
                                right: "6px",
                                display: "flex",
                                alignItems: "center",
                                gap: "5px"
                              },
                              children: [1, 2, 3].map((L) => /* @__PURE__ */ o(
                                "span",
                                {
                                  style: {
                                    width: "7px",
                                    height: "7px",
                                    borderRadius: "50%",
                                    background: L <= Se ? "#38BDF8" : "rgba(255, 255, 255, 0.18)",
                                    boxShadow: L <= Se ? "0 0 6px rgba(56, 189, 248, 0.5)" : "none"
                                  }
                                },
                                L
                              ))
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          flex: 1,
                          width: "100%",
                          minHeight: 0,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "4px"
                        },
                        children: Array.from({ length: l0 }).map((L, R) => {
                          const S = e0[R], A = a === "showdown" && (w === "p2" || w === "tie") && ((Ze == null ? void 0 : Ze.matchingIndices.includes(R)) ?? !1), y = S || A;
                          return /* @__PURE__ */ o(
                            "div",
                            {
                              ref: (x) => {
                                d.current[R] = x;
                              },
                              style: {
                                flex: 1,
                                width: "100%",
                                minHeight: 0,
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                background: A ? "rgba(56, 189, 248, 0.28)" : y ? "rgba(56, 189, 248, 0.16)" : "rgba(0, 0, 0, 0.25)",
                                border: A || y ? "2px solid #38BDF8" : "1px solid rgba(255, 255, 255, 0.09)",
                                borderRadius: P.radii.md,
                                padding: "2px",
                                boxShadow: A ? "0 0 22px rgba(56, 189, 248, 0.65), inset 0 0 10px rgba(56, 189, 248, 0.35)" : y ? "0 0 16px rgba(56, 189, 248, 0.35)" : "inset 0 2px 6px rgba(0, 0, 0, 0.45)",
                                boxSizing: "border-box",
                                transition: "border-color 0.22s ease, background-color 0.22s ease, box-shadow 0.22s ease"
                              },
                              children: /* @__PURE__ */ o(
                                "div",
                                {
                                  style: {
                                    height: "100%",
                                    maxHeight: "calc((100dvh - 200px) / 5)",
                                    aspectRatio: "1 / 1",
                                    pointerEvents: "none",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center"
                                  },
                                  children: /* @__PURE__ */ o(
                                    q0,
                                    {
                                      ref: (x) => {
                                        m.current[R] = x;
                                      },
                                      size: "100%",
                                      width: "100%",
                                      height: "100%",
                                      autoSpin: !1,
                                      interactive: !1,
                                      showControls: !1,
                                      initialRotation: {
                                        rx: -24 - (R + 2) * 5 % 10,
                                        ry: ((R + 1) % 2 === 0 ? 1 : -1) * (24 + (R + 3) * 7 % 12),
                                        rz: (R + 2) * 5 % 14 - 7
                                      }
                                    }
                                  )
                                }
                              )
                            },
                            R
                          );
                        })
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ u(
          "footer",
          {
            style: {
              flexShrink: 0,
              height: "64px",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "10px",
              paddingTop: "6px",
              paddingBottom: "10px",
              position: "relative",
              zIndex: 2
            },
            children: [
              a === "p1-ready" && /* @__PURE__ */ u(y0, { children: [
                /* @__PURE__ */ o(
                  We,
                  {
                    ref: Ke,
                    variant: "outline",
                    size: "md",
                    selected: K === "exit",
                    label: "Exit",
                    onMouseEnter: () => Je("exit"),
                    onClick: Ge,
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.35)",
                      color: "#FFFFFF",
                      boxShadow: "none",
                      minWidth: "90px",
                      fontWeight: 700,
                      outline: K === "exit" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ),
                /* @__PURE__ */ o("div", { ref: p, style: { display: "inline-flex" }, children: /* @__PURE__ */ o(
                  We,
                  {
                    ref: Fe,
                    variant: "primary",
                    size: "md",
                    selected: K === "roll",
                    label: "Roll",
                    onMouseEnter: () => Je("roll"),
                    onClick: o0,
                    style: {
                      minWidth: "130px",
                      fontWeight: 800,
                      outline: K === "roll" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ) })
              ] }),
              a === "p1-decision" && Ne > 0 && !ye && /* @__PURE__ */ u(y0, { children: [
                /* @__PURE__ */ o(
                  We,
                  {
                    ref: Ke,
                    variant: "outline",
                    size: "md",
                    selected: Ie === null && K === "exit",
                    label: "Exit",
                    onMouseEnter: () => {
                      ze(null), Je("exit");
                    },
                    onClick: Ge,
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.35)",
                      color: "#FFFFFF",
                      boxShadow: "none",
                      minWidth: "90px",
                      fontWeight: 700,
                      outline: Ie === null && K === "exit" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ),
                /* @__PURE__ */ o(
                  We,
                  {
                    ref: Me,
                    variant: "outline",
                    size: "md",
                    selected: Ie === null && K === "stand",
                    label: "Stand",
                    onMouseEnter: () => {
                      ze(null), Je("stand");
                    },
                    style: {
                      background: "transparent",
                      border: "1.5px solid rgba(255, 255, 255, 0.3)",
                      color: "rgba(255, 255, 255, 0.85)",
                      boxShadow: "none",
                      minWidth: "90px",
                      outline: Ie === null && K === "stand" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    },
                    onClick: qe
                  }
                ),
                /* @__PURE__ */ o("div", { ref: p, style: { display: "inline-flex" }, children: /* @__PURE__ */ o(
                  We,
                  {
                    ref: Fe,
                    variant: "primary",
                    size: "md",
                    selected: Ie === null && K === "roll",
                    label: `Roll (${Ne})`,
                    onMouseEnter: () => {
                      ze(null), Je("roll");
                    },
                    onClick: n0,
                    style: {
                      minWidth: "120px",
                      fontWeight: 800,
                      outline: Ie === null && K === "roll" ? "2px solid #FFFFFF" : "none",
                      outlineOffset: "3px"
                    }
                  }
                ) })
              ] }),
              a === "p1-rolling" && /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    padding: "8px 18px",
                    borderRadius: P.radii.pill,
                    background: "rgba(255, 255, 255, 0.08)",
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "rgba(255, 255, 255, 0.75)"
                  },
                  children: "Rolling..."
                }
              ),
              (a === "p2-roll1" || a === "p2-rolling" || a === "p2-thinking") && /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    padding: "8px 18px",
                    borderRadius: P.radii.pill,
                    background: "rgba(56, 189, 248, 0.12)",
                    border: "1px solid rgba(56, 189, 248, 0.3)",
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "#38BDF8",
                    letterSpacing: "0.04em"
                  },
                  children: "Computer Turn..."
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            style: {
              flexShrink: 0,
              width: "calc(100% - clamp(152px, 16vw, 184px))",
              maxWidth: "320px",
              margin: "0 auto",
              padding: "0 4px",
              boxSizing: "border-box",
              position: "relative",
              zIndex: 2
            },
            children: /* @__PURE__ */ o(
              B1,
              {
                momentum: ee,
                isKnockout: oe,
                winner: X,
                p1Wins: b,
                p2Wins: J,
                roundNumber: C
              }
            )
          }
        )
      ]
    }
  );
}
const A0 = globalThis.__MODERN_FLASH_RUNTIME__;
if (!A0)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var Ft;
const ot = ((Ft = A0.ReactDOM) == null ? void 0 : Ft.default) ?? A0.ReactDOM, X1 = ot.createPortal;
ot.flushSync;
ot.version;
function Yt(t) {
  return t && t.__esModule && Object.prototype.hasOwnProperty.call(t, "default") ? t.default : t;
}
var N0 = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var kt;
function V1() {
  return kt || (kt = 1, (function(t) {
    (function() {
      var e = {}.hasOwnProperty;
      function i() {
        for (var s = "", c = 0; c < arguments.length; c++) {
          var m = arguments[c];
          m && (s = n(s, r(m)));
        }
        return s;
      }
      function r(s) {
        if (typeof s == "string" || typeof s == "number")
          return s;
        if (typeof s != "object")
          return "";
        if (Array.isArray(s))
          return i.apply(null, s);
        if (s.toString !== Object.prototype.toString && !s.toString.toString().includes("[native code]"))
          return s.toString();
        var c = "";
        for (var m in s)
          e.call(s, m) && s[m] && (c = n(c, m));
        return c;
      }
      function n(s, c) {
        return c ? s ? s + " " + c : s + c : s;
      }
      t.exports ? (i.default = i, t.exports = i) : window.classNames = i;
    })();
  })(N0)), N0.exports;
}
var A1 = V1();
const Ht = /* @__PURE__ */ Yt(A1);
var I0 = { exports: {} }, F0 = { exports: {} }, D0, wt;
function q1() {
  if (wt) return D0;
  wt = 1;
  var t = 1e3, e = t * 60, i = e * 60, r = i * 24, n = r * 365.25;
  D0 = function(d, p) {
    p = p || {};
    var a = typeof d;
    if (a === "string" && d.length > 0)
      return s(d);
    if (a === "number" && isNaN(d) === !1)
      return p.long ? m(d) : c(d);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(d)
    );
  };
  function s(d) {
    if (d = String(d), !(d.length > 100)) {
      var p = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        d
      );
      if (p) {
        var a = parseFloat(p[1]), h = (p[2] || "ms").toLowerCase();
        switch (h) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return a * n;
          case "days":
          case "day":
          case "d":
            return a * r;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return a * i;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return a * e;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return a * t;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return a;
          default:
            return;
        }
      }
    }
  }
  function c(d) {
    return d >= r ? Math.round(d / r) + "d" : d >= i ? Math.round(d / i) + "h" : d >= e ? Math.round(d / e) + "m" : d >= t ? Math.round(d / t) + "s" : d + "ms";
  }
  function m(d) {
    return l(d, r, "day") || l(d, i, "hour") || l(d, e, "minute") || l(d, t, "second") || d + " ms";
  }
  function l(d, p, a) {
    if (!(d < p))
      return d < p * 1.5 ? Math.floor(d / p) + " " + a : Math.ceil(d / p) + " " + a + "s";
  }
  return D0;
}
var bt;
function _1() {
  return bt || (bt = 1, (function(t, e) {
    e = t.exports = n.debug = n.default = n, e.coerce = l, e.disable = c, e.enable = s, e.enabled = m, e.humanize = q1(), e.names = [], e.skips = [], e.formatters = {};
    var i;
    function r(d) {
      var p = 0, a;
      for (a in d)
        p = (p << 5) - p + d.charCodeAt(a), p |= 0;
      return e.colors[Math.abs(p) % e.colors.length];
    }
    function n(d) {
      function p() {
        if (p.enabled) {
          var a = p, h = +/* @__PURE__ */ new Date(), C = h - (i || h);
          a.diff = C, a.prev = i, a.curr = h, i = h;
          for (var k = new Array(arguments.length), b = 0; b < k.length; b++)
            k[b] = arguments[b];
          k[0] = e.coerce(k[0]), typeof k[0] != "string" && k.unshift("%O");
          var g = 0;
          k[0] = k[0].replace(/%([a-zA-Z%])/g, function(F, w) {
            if (F === "%%") return F;
            g++;
            var q = e.formatters[w];
            if (typeof q == "function") {
              var ee = k[g];
              F = q.call(a, ee), k.splice(g, 1), g--;
            }
            return F;
          }), e.formatArgs.call(a, k);
          var J = p.log || e.log || console.log.bind(console);
          J.apply(a, k);
        }
      }
      return p.namespace = d, p.enabled = e.enabled(d), p.useColors = e.useColors(), p.color = r(d), typeof e.init == "function" && e.init(p), p;
    }
    function s(d) {
      e.save(d), e.names = [], e.skips = [];
      for (var p = (typeof d == "string" ? d : "").split(/[\s,]+/), a = p.length, h = 0; h < a; h++)
        p[h] && (d = p[h].replace(/\*/g, ".*?"), d[0] === "-" ? e.skips.push(new RegExp("^" + d.substr(1) + "$")) : e.names.push(new RegExp("^" + d + "$")));
    }
    function c() {
      e.enable("");
    }
    function m(d) {
      var p, a;
      for (p = 0, a = e.skips.length; p < a; p++)
        if (e.skips[p].test(d))
          return !1;
      for (p = 0, a = e.names.length; p < a; p++)
        if (e.names[p].test(d))
          return !0;
      return !1;
    }
    function l(d) {
      return d instanceof Error ? d.stack || d.message : d;
    }
  })(F0, F0.exports)), F0.exports;
}
var Ct;
function $1() {
  return Ct || (Ct = 1, (function(t, e) {
    e = t.exports = _1(), e.log = n, e.formatArgs = r, e.save = s, e.load = c, e.useColors = i, e.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : m(), e.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function i() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    e.formatters.j = function(l) {
      try {
        return JSON.stringify(l);
      } catch (d) {
        return "[UnexpectedJSONParseError]: " + d.message;
      }
    };
    function r(l) {
      var d = this.useColors;
      if (l[0] = (d ? "%c" : "") + this.namespace + (d ? " %c" : " ") + l[0] + (d ? "%c " : " ") + "+" + e.humanize(this.diff), !!d) {
        var p = "color: " + this.color;
        l.splice(1, 0, p, "color: inherit");
        var a = 0, h = 0;
        l[0].replace(/%[a-zA-Z%]/g, function(C) {
          C !== "%%" && (a++, C === "%c" && (h = a));
        }), l.splice(h, 0, p);
      }
    }
    function n() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function s(l) {
      try {
        l == null ? e.storage.removeItem("debug") : e.storage.debug = l;
      } catch {
      }
    }
    function c() {
      var l;
      try {
        l = e.storage.debug;
      } catch {
      }
      return !l && typeof process < "u" && "env" in process && (l = process.env.DEBUG), l;
    }
    e.enable(c());
    function m() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(I0, I0.exports)), I0.exports;
}
var U0, Mt;
function eo() {
  if (Mt) return U0;
  Mt = 1;
  var t = $1()("jsonp");
  U0 = r;
  var e = 0;
  function i() {
  }
  function r(n, s, c) {
    typeof s == "function" && (c = s, s = {}), s || (s = {});
    var m = s.prefix || "__jp", l = s.name || m + e++, d = s.param || "callback", p = s.timeout != null ? s.timeout : 6e4, a = encodeURIComponent, h = document.getElementsByTagName("script")[0] || document.head, C, k;
    p && (k = setTimeout(function() {
      b(), c && c(new Error("Timeout"));
    }, p));
    function b() {
      C.parentNode && C.parentNode.removeChild(C), window[l] = i, k && clearTimeout(k);
    }
    function g() {
      window[l] && b();
    }
    return window[l] = function(J) {
      t("jsonp got", J), b(), c && c(null, J);
    }, n += (~n.indexOf("?") ? "&" : "?") + d + "=" + a(l), n = n.replace("?&", "?"), t('jsonp req "%s"', n), C = document.createElement("script"), C.src = n, h.parentNode.insertBefore(C, h), g;
  }
  return U0;
}
var to = eo();
const p0 = /* @__PURE__ */ Yt(to);
var oo = Object.defineProperty, io = Object.defineProperties, ro = Object.getOwnPropertyDescriptors, j0 = Object.getOwnPropertySymbols, Pt = Object.prototype.hasOwnProperty, Kt = Object.prototype.propertyIsEnumerable, Rt = (t, e, i) => e in t ? oo(t, e, { enumerable: !0, configurable: !0, writable: !0, value: i }) : t[e] = i, E = (t, e) => {
  for (var i in e || (e = {}))
    Pt.call(e, i) && Rt(t, i, e[i]);
  if (j0)
    for (var i of j0(e))
      Kt.call(e, i) && Rt(t, i, e[i]);
  return t;
}, Z = (t, e) => io(t, ro(e)), ne = (t, e) => {
  var i = {};
  for (var r in t)
    Pt.call(t, r) && e.indexOf(r) < 0 && (i[r] = t[r]);
  if (t != null && j0)
    for (var r of j0(t))
      e.indexOf(r) < 0 && Kt.call(t, r) && (i[r] = t[r]);
  return i;
};
function no(t, e) {
  return _0.map(t, (i) => !$0(i) || i.props.fill !== void 0 ? i : y1(i, { fill: e }));
}
function ge(t) {
  var e = t, {
    bgStyle: i = {},
    borderRadius: r = 0,
    children: n,
    color: s,
    iconFillColor: c = "white",
    round: m = !1,
    size: l = 64
  } = e, d = ne(e, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const p = no(n, c);
  return /* @__PURE__ */ u("svg", Z(E({ viewBox: "0 0 64 64", width: l, height: l }, d), { children: [
    m ? /* @__PURE__ */ o("circle", { cx: "32", cy: "32", r: "32", fill: s, style: i }) : /* @__PURE__ */ o(
      "rect",
      {
        width: "64",
        height: "64",
        rx: r,
        ry: r,
        fill: s,
        style: i
      }
    ),
    p
  ] }));
}
function ao(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#1185FE" }, t), { children: /* @__PURE__ */ o("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class so extends Error {
  constructor(e) {
    super(e), this.name = "AssertionError";
  }
}
function pe(t, e) {
  if (!t)
    throw new so(e);
}
function ae(t) {
  const e = Object.entries(t).filter(([, i]) => i != null).map(([i, r]) => `${encodeURIComponent(i)}=${encodeURIComponent(String(r))}`);
  return e.length > 0 ? `?${e.join("&")}` : "";
}
const lo = {
  bluesky: "Share on Bluesky",
  email: "Share by email",
  facebook: "Share on Facebook",
  facebookmessenger: "Share in Messenger",
  gab: "Share on Gab",
  hatena: "Share on Hatena",
  instapaper: "Save to Instapaper",
  line: "Share on Line",
  linkedin: "Share on LinkedIn",
  livejournal: "Share on LiveJournal",
  mailru: "Share on Mail.ru",
  ok: "Share on OK",
  pinterest: "Pin on Pinterest",
  pocket: "Save to Pocket",
  reddit: "Share on Reddit",
  telegram: "Share on Telegram",
  threads: "Share on Threads",
  tumblr: "Share on Tumblr",
  twitter: "Share on X",
  viber: "Share on Viber",
  vk: "Share on VK",
  weibo: "Share on Weibo",
  whatsapp: "Share on WhatsApp",
  workplace: "Share on Workplace"
}, co = (t) => !!t && (typeof t == "object" || typeof t == "function") && "then" in t && typeof t.then == "function", po = (t, e) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - t / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - e / 2
}), mo = (t, e) => ({
  top: (window.screen.height - e) / 2,
  left: (window.screen.width - t) / 2
});
function uo(t) {
  var e;
  const i = _0.toArray(t);
  if (i.length !== 1)
    return;
  const [r] = i;
  if ($0(r))
    return r.props.round ? "50%" : (e = r.props.borderRadius) != null ? e : 0;
}
function Bt(t) {
  return _0.toArray(t).some((e) => typeof e == "string" ? e.trim().length > 0 : typeof e == "number" ? !0 : $0(e) ? Bt(e.props.children) : !1);
}
function ho(t, e, i) {
  var r = e, { height: n, width: s } = r, c = ne(r, ["height", "width"]);
  const m = E({
    height: n,
    width: s,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, c), l = window.open(
    t,
    "",
    Object.keys(m).map((d) => `${d}=${m[d]}`).join(", ")
  );
  if (i) {
    const d = window.setInterval(() => {
      try {
        (l === null || l.closed) && (window.clearInterval(d), i(l));
      } catch (p) {
        console.error(p);
      }
    }, 1e3);
  }
  return l;
}
function he(t) {
  var e = t, {
    "aria-label": i,
    "aria-labelledby": r,
    beforeOnClick: n,
    children: s,
    className: c,
    disabled: m,
    disabledStyle: l = { opacity: 0.6 },
    forwardedRef: d,
    htmlTitle: p,
    networkLink: a,
    networkName: h,
    onClick: C,
    onShareWindowClose: k,
    openShareDialogOnClick: b = !0,
    opts: g,
    resetButtonStyle: J = !0,
    style: F,
    title: w,
    type: q = "button",
    url: ee,
    windowHeight: v = 400,
    windowPosition: oe = "windowCenter",
    windowWidth: Y = 550
  } = e, X = ne(e, [
    "aria-label",
    "aria-labelledby",
    "beforeOnClick",
    "children",
    "className",
    "disabled",
    "disabledStyle",
    "forwardedRef",
    "htmlTitle",
    "networkLink",
    "networkName",
    // deconstructed from ...rest to prevent passing it to the button element
    "onClick",
    "onShareWindowClose",
    "openShareDialogOnClick",
    "opts",
    "resetButtonStyle",
    "style",
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    "title",
    // deconstructed from ...rest to prevent passing it to the button element
    "type",
    "url",
    "windowHeight",
    "windowPosition",
    "windowWidth"
  ]);
  const H = uo(s), z = !i && !r && !Bt(s) ? lo[h] : void 0, _ = async (ie) => {
    if (m)
      return;
    const se = a(ee, g);
    if (ie.preventDefault(), n) {
      const ce = n();
      co(ce) && await ce;
    }
    if (b) {
      const ce = E({
        height: v,
        width: Y
      }, oe === "windowCenter" ? po(Y, v) : mo(Y, v));
      ho(se, ce, k);
    }
    C && C(ie, se);
  }, D = Ht(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!m,
      disabled: !!m
    },
    c
  ), G = E(E(J ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: H,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, F), m && l);
  return /* @__PURE__ */ o(
    "button",
    Z(E({}, X), {
      "aria-label": i || z,
      "aria-labelledby": r,
      className: D,
      disabled: m,
      onClick: _,
      ref: d,
      style: G,
      title: p,
      type: q,
      children: s
    })
  );
}
function fo(t, { title: e, separator: i }) {
  return pe(t, "bluesky.url"), "https://bsky.app/intent/compose" + ae({
    text: e ? e + i + t : t
  });
}
const Nt = re(
  (t, e) => {
    var i = t, { separator: r, title: n } = i, s = ne(i, ["separator", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "bluesky",
        networkLink: fo,
        opts: {
          title: n,
          separator: r || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Nt.displayName = "BlueskyShareButton";
function yo(t, { subject: e, body: i, separator: r }) {
  return "mailto:" + ae({ subject: e, body: i ? i + r + t : t });
}
const xo = re(
  (t, e) => {
    var i = t, { body: r, separator: n, subject: s } = i, c = ne(i, ["body", "separator", "subject"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, c), {
        forwardedRef: e,
        networkName: "email",
        networkLink: yo,
        onClick: (m, l) => {
          window.location.href = l;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: s,
          body: r,
          separator: n || " "
        }
      })
    );
  }
);
xo.displayName = "EmailShareButton";
function go(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#0866FF" }, t), { children: /* @__PURE__ */ o("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function ko(t, { appId: e, redirectUri: i, to: r }) {
  return "https://www.facebook.com/dialog/send" + ae({
    link: t,
    redirect_uri: i || t,
    app_id: e,
    to: r
  });
}
const wo = re((t, e) => {
  var i = t, { appId: r, redirectUri: n, to: s } = i, c = ne(i, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ o(
    he,
    Z(E({}, c), {
      forwardedRef: e,
      networkName: "facebookmessenger",
      networkLink: ko,
      opts: {
        appId: r,
        redirectUri: n,
        to: s
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
wo.displayName = "FacebookMessengerShareButton";
function bo(t, { hashtag: e }) {
  return pe(t, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + ae({ u: t, hashtag: e });
}
const Dt = re(
  (t, e) => {
    var i = t, { hashtag: r } = i, n = ne(i, ["hashtag"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "facebook",
        networkLink: bo,
        opts: { hashtag: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Dt.displayName = "FacebookShareButton";
function Co() {
  const t = j(!1);
  return Q(() => (t.current = !0, () => {
    t.current = !1;
  }), []), le(() => t.current, []);
}
function Mo(t) {
  var e = t, {
    children: i = (h) => h,
    className: r,
    getCount: n,
    url: s
  } = e, c = ne(e, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const m = Co(), [l, d] = M(void 0), [p, a] = M(!1);
  return Q(() => {
    a(!0), n(s, (h) => {
      m() && (d(h), a(!1));
    });
  }, [s]), /* @__PURE__ */ o("span", Z(E({ className: Ht("react-share__ShareCount", r) }, c), { children: !p && l !== void 0 && i(l) }));
}
function m0(t) {
  const e = (i) => /* @__PURE__ */ o(Mo, E({ getCount: t }, i));
  return e.displayName = `ShareCount(${t.name})`, e;
}
function Ro(t, e) {
  const i = `https://graph.facebook.com/?id=${t}&fields=og_object{engagement}`;
  p0(i, (r, n) => {
    e(
      !r && n && n.og_object && n.og_object.engagement ? n.og_object.engagement.count : void 0
    );
  });
}
m0(Ro);
function Lo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#00A4DE" }, t), { children: /* @__PURE__ */ o("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function So(t, { title: e }) {
  return pe(t, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${t}&title=${e}`;
}
const Ut = re(
  (t, e) => {
    var i = t, { title: r } = i, n = ne(i, ["title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "hatena",
        networkLink: So,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Ut.displayName = "HatenaShareButton";
function Eo(t, e) {
  p0(
    "https://bookmark.hatenaapis.com/count/entry" + ae({
      url: t
    }),
    (r, n) => {
      e(n ?? void 0);
    }
  );
}
m0(Eo);
function Jo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#1F1F1F" }, t), { children: /* @__PURE__ */ o("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function Io(t, { title: e, description: i }) {
  return pe(t, "instapaper.url"), "http://www.instapaper.com/hello2" + ae({
    url: t,
    title: e,
    description: i
  });
}
const Wt = re(
  (t, e) => {
    var i = t, { description: r, title: n } = i, s = ne(i, ["description", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "instapaper",
        networkLink: Io,
        opts: {
          title: n,
          description: r
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
Wt.displayName = "InstapaperShareButton";
function Fo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#06C755" }, t), { children: /* @__PURE__ */ o("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function To(t, { title: e }) {
  return pe(t, "line.url"), "https://social-plugins.line.me/lineit/share" + ae({
    url: t,
    text: e
  });
}
const Qt = re(
  (t, e) => {
    var i = t, { title: r } = i, n = ne(i, ["title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "line",
        networkLink: To,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Qt.displayName = "LineShareButton";
function Zo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#0077B5" }, t), { children: /* @__PURE__ */ o("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function jo(t, { title: e, summary: i, source: r }) {
  return pe(t, "linkedin.url"), "https://linkedin.com/shareArticle" + ae({ url: t, mini: "true", title: e, summary: i, source: r });
}
const Ot = re(
  (t, e) => {
    var i = t, { source: r, summary: n, title: s } = i, c = ne(i, ["source", "summary", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, c), {
        forwardedRef: e,
        networkName: "linkedin",
        networkLink: jo,
        opts: { title: s, summary: n, source: r },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
Ot.displayName = "LinkedinShareButton";
function vo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#00B0EA" }, t), { children: /* @__PURE__ */ o("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function zo(t, { title: e, description: i }) {
  return pe(t, "livejournal.url"), "https://www.livejournal.com/update.bml" + ae({
    subject: e,
    event: i
  });
}
const Xt = re(
  (t, e) => {
    var i = t, { description: r, title: n } = i, s = ne(i, ["description", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "livejournal",
        networkLink: zo,
        opts: {
          title: n,
          description: r
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Xt.displayName = "LivejournalShareButton";
function Go(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#005FF9" }, t), { children: /* @__PURE__ */ o("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function Yo(t, { title: e, description: i, imageUrl: r }) {
  return pe(t, "mailru.url"), "https://connect.mail.ru/share" + ae({
    url: t,
    title: e,
    description: i,
    image_url: r
  });
}
const Vt = re(
  (t, e) => {
    var i = t, { description: r, imageUrl: n, title: s } = i, c = ne(i, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, c), {
        forwardedRef: e,
        networkName: "mailru",
        networkLink: Yo,
        opts: {
          title: s,
          description: r,
          imageUrl: n
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Vt.displayName = "MailruShareButton";
function Ho(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#FF7700" }, t), { children: /* @__PURE__ */ o("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function Po(t, { title: e, description: i, image: r }) {
  return pe(t, "ok.url"), "https://connect.ok.ru/offer" + ae({
    url: t,
    title: e,
    description: i,
    imageUrl: r
  });
}
const At = re(
  (t, e) => {
    var i = t, { description: r, image: n, title: s } = i, c = ne(i, ["description", "image", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, c), {
        forwardedRef: e,
        networkName: "ok",
        networkLink: Po,
        opts: {
          title: s,
          description: r,
          image: n
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
At.displayName = "OKShareButton";
function Ko(t, e) {
  window.OK || (window.OK = {
    Share: {
      count: function(s, c) {
        var m, l;
        (l = (m = window.OK.callbacks)[s]) == null || l.call(m, c);
      }
    },
    callbacks: []
  });
  const i = "https://connect.ok.ru/dk", r = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(n, s) {
      var c, m;
      const l = n === "" ? 0 : parseInt(n.replace("react-share-", ""), 10);
      (m = (c = window.OK.callbacks)[l]) == null || m.call(c, s === "" ? void 0 : parseInt(s, 10));
    }
  }, window.OK.callbacks.push(e), p0(
    i + ae({
      "st.cmd": "extLike",
      uid: `react-share-${r}`,
      ref: t
    })
  );
}
m0(Ko);
function Bo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#E60023" }, t), { children: /* @__PURE__ */ o("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function No(t, { media: e, description: i, pinId: r }) {
  return r ? `https://pinterest.com/pin/${r}/repin/x/` : (pe(t, "pinterest.url"), pe(e, "pinterest.media"), "https://pinterest.com/pin/create/button/" + ae({
    url: t,
    media: e,
    description: i
  }));
}
const qt = re(
  (t, e) => {
    var i = t, { description: r, media: n, pinId: s } = i, c = ne(i, ["description", "media", "pinId"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, c), {
        forwardedRef: e,
        networkName: "pinterest",
        networkLink: No,
        opts: {
          media: n,
          description: r,
          pinId: s
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
qt.displayName = "PinterestShareButton";
function Do(t, e) {
  p0(
    "https://api.pinterest.com/v1/urls/count.json" + ae({
      url: t
    }),
    (r, n) => {
      e(n ? n.count : void 0);
    }
  );
}
m0(Do);
function Uo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#EF3F56" }, t), { children: /* @__PURE__ */ o("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Wo(t, { title: e }) {
  return pe(t, "pocket.url"), "https://getpocket.com/save" + ae({
    url: t,
    title: e
  });
}
const _t = re(
  (t, e) => {
    var i = t, { title: r } = i, n = ne(i, ["title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "pocket",
        networkLink: Wo,
        opts: { title: r },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
_t.displayName = "PocketShareButton";
function Qo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#FF4500" }, t), { children: /* @__PURE__ */ o("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function Oo(t, { title: e }) {
  return pe(t, "reddit.url"), "https://www.reddit.com/submit" + ae({
    url: t,
    title: e
  });
}
const $t = re(
  (t, e) => {
    var i = t, { title: r } = i, n = ne(i, ["title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "reddit",
        networkLink: Oo,
        opts: { title: r },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
$t.displayName = "RedditShareButton";
function Xo(t, { title: e }) {
  return pe(t, "gab.url"), "https://gab.com/compose" + ae({
    url: t,
    text: e
  });
}
const e1 = re(
  (t, e) => {
    var i = t, { title: r } = i, n = ne(i, ["title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "gab",
        networkLink: Xo,
        opts: { title: r },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
e1.displayName = "GabShareButton";
function Vo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#00d178" }, t), { children: /* @__PURE__ */ o("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function Ao(t, e) {
  const i = `https://www.reddit.com/api/info.json?limit=1&url=${t}`;
  p0(i, { param: "jsonp" }, (r, n) => {
    e(
      !r && n && n.data && n.data.children.length > 0 && n.data.children[0].data.score ? n.data.children[0].data.score : void 0
    );
  });
}
m0(Ao);
function qo(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#26A5E4" }, t), { children: /* @__PURE__ */ o("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function _o(t, { title: e }) {
  return pe(t, "telegram.url"), "https://telegram.me/share/url" + ae({
    url: t,
    text: e
  });
}
const t1 = re(
  (t, e) => {
    var i = t, { title: r } = i, n = ne(i, ["title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, n), {
        forwardedRef: e,
        networkName: "telegram",
        networkLink: _o,
        opts: { title: r },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
t1.displayName = "TelegramShareButton";
function $o(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#000000" }, t), { children: /* @__PURE__ */ o("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function ei(t, { title: e }) {
  return pe(t, "threads.url"), "https://threads.net/intent/post" + ae({
    url: t,
    text: e
  });
}
const o1 = re(
  (t, e) => {
    var i = t, { hashtags: r, related: n, title: s, via: c } = i, m = ne(i, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, m), {
        forwardedRef: e,
        networkName: "threads",
        networkLink: ei,
        opts: { title: s },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
o1.displayName = "ThreadsShareButton";
function ti(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#36465D" }, t), { children: /* @__PURE__ */ o("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function oi(t, {
  title: e,
  caption: i,
  tags: r,
  posttype: n
}) {
  return pe(t, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + ae({
    canonicalUrl: t,
    title: e,
    caption: i,
    tags: r,
    posttype: n
  });
}
const i1 = re(
  (t, e) => {
    var i = t, { caption: r, posttype: n, tags: s, title: c } = i, m = ne(i, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, m), {
        forwardedRef: e,
        networkName: "tumblr",
        networkLink: oi,
        opts: {
          title: c,
          tags: (s || []).join(","),
          caption: r,
          posttype: n || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
i1.displayName = "TumblrShareButton";
function ii(t, e) {
  return p0(
    "https://api.tumblr.com/v2/share/stats" + ae({
      url: t
    }),
    (r, n) => {
      e(!r && n && n.response ? n.response.note_count : void 0);
    }
  );
}
m0(ii);
function ri(t, {
  title: e,
  via: i,
  hashtags: r = [],
  related: n = []
}) {
  return pe(t, "x.url"), pe(Array.isArray(r), "x.hashtags is not an array"), pe(Array.isArray(n), "x.related is not an array"), "https://twitter.com/intent/tweet" + ae({
    url: t,
    text: e,
    via: i,
    hashtags: r.length > 0 ? r.join(",") : void 0,
    related: n.length > 0 ? n.join(",") : void 0
  });
}
const r1 = re(
  (t, e) => {
    var i = t, { hashtags: r, related: n, title: s, via: c } = i, m = ne(i, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, m), {
        forwardedRef: e,
        networkName: "twitter",
        networkLink: ri,
        opts: {
          hashtags: r,
          title: s,
          via: c,
          related: n
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
r1.displayName = "XShareButton";
const n1 = re((t, e) => /* @__PURE__ */ o(r1, Z(E({}, t), { ref: e })));
n1.displayName = "TwitterShareButton";
function ni(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#7360F2" }, t), { children: /* @__PURE__ */ o("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function ai(t, { title: e, separator: i }) {
  return pe(t, "viber.url"), "viber://forward" + ae({
    text: e ? e + i + t : t
  });
}
const a1 = re(
  (t, e) => {
    var i = t, { separator: r, title: n } = i, s = ne(i, ["separator", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "viber",
        networkLink: ai,
        opts: {
          title: n,
          separator: r || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
a1.displayName = "ViberShareButton";
function si(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#0077FF" }, t), { children: /* @__PURE__ */ o("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function li(t, { title: e, image: i, noParse: r, noVkLinks: n }) {
  return pe(t, "vk.url"), "https://vk.com/share.php" + ae({
    url: t,
    title: e,
    image: i,
    noparse: r ? 1 : 0,
    no_vk_links: n ? 1 : 0
  });
}
const s1 = re(
  (t, e) => {
    var i = t, { image: r, noParse: n, noVkLinks: s, title: c } = i, m = ne(i, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, m), {
        forwardedRef: e,
        networkName: "vk",
        networkLink: li,
        opts: {
          title: c,
          image: r,
          noParse: n,
          noVkLinks: s
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
s1.displayName = "VKShareButton";
function ci(t, e) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (n, s) => {
      var c, m;
      return (m = (c = window.VK.callbacks) == null ? void 0 : c[n]) == null ? void 0 : m.call(c, s);
    }
  }, window.VK.callbacks = [];
  const i = "https://vk.com/share.php", r = window.VK.callbacks.length;
  return window.VK.callbacks.push(e), p0(
    i + ae({
      act: "count",
      index: r,
      url: t
    })
  );
}
m0(ci);
function di(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#E6162D" }, t), { children: /* @__PURE__ */ o("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function pi(t, { title: e, image: i }) {
  return pe(t, "weibo.url"), "http://service.weibo.com/share/share.php" + ae({
    url: t,
    title: e,
    pic: i
  });
}
const l1 = re(
  (t, e) => {
    var i = t, { image: r, title: n } = i, s = ne(i, ["image", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "weibo",
        networkLink: pi,
        opts: {
          title: n,
          image: r
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
l1.displayName = "WeiboShareButton";
function mi(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#25D366" }, t), { children: /* @__PURE__ */ o("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function ui(t, { title: e, separator: i }) {
  return pe(t, "whatsapp.url"), "https://api.whatsapp.com/send" + ae({
    text: e ? e + i + t : t
  });
}
const c1 = re(
  (t, e) => {
    var i = t, { separator: r, title: n } = i, s = ne(i, ["separator", "title"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "whatsapp",
        networkLink: ui,
        opts: {
          title: n,
          separator: r || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
c1.displayName = "WhatsappShareButton";
function hi(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#4526CE" }, t), { children: /* @__PURE__ */ o("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function fi(t, { quote: e, hashtag: i }) {
  return pe(t, "workplace.url"), "https://work.facebook.com/sharer.php" + ae({
    u: t,
    quote: e,
    hashtag: i
  });
}
const d1 = re(
  (t, e) => {
    var i = t, { hashtag: r, quote: n } = i, s = ne(i, ["hashtag", "quote"]);
    return /* @__PURE__ */ o(
      he,
      Z(E({}, s), {
        forwardedRef: e,
        networkName: "workplace",
        networkLink: fi,
        opts: {
          quote: n,
          hashtag: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
d1.displayName = "WorkplaceShareButton";
function yi(t) {
  return /* @__PURE__ */ o(ge, Z(E({ color: "#000000" }, t), { children: /* @__PURE__ */ o("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const xi = "Modern Flash", gi = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", ki = "/modern-flash-og.png", it = "https://modern-flash.pro", wi = (t) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", t), () => window.removeEventListener("popstate", t)), bi = () => typeof window < "u" ? window.location.href : it, Ci = () => it, p1 = [
  {
    name: "WhatsApp",
    Button: c1,
    Icon: mi,
    getProps: (t, e) => ({ url: t, title: e, separator: " - " })
  },
  {
    name: "Facebook",
    Button: Dt,
    Icon: go,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Twitter",
    Button: n1,
    Icon: yi,
    getProps: (t, e, i) => ({ url: t, title: `${e} - ${i}` })
  },
  {
    name: "LinkedIn",
    Button: Ot,
    Icon: Zo,
    getProps: (t, e, i) => ({ url: t, title: e, summary: i })
  },
  {
    name: "Reddit",
    Button: $t,
    Icon: Qo,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Telegram",
    Button: t1,
    Icon: qo,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Bluesky",
    Button: Nt,
    Icon: ao,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Threads",
    Button: o1,
    Icon: $o,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Pinterest",
    Button: qt,
    Icon: Bo,
    getProps: (t, e, i, r) => ({ url: t, media: r, description: e })
  },
  {
    name: "Pocket",
    Button: _t,
    Icon: Uo,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Tumblr",
    Button: i1,
    Icon: ti,
    getProps: (t, e, i) => ({ url: t, title: e, caption: i })
  },
  {
    name: "Line",
    Button: Qt,
    Icon: Fo,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Viber",
    Button: a1,
    Icon: ni,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "VK",
    Button: s1,
    Icon: si,
    getProps: (t, e, i, r) => ({ url: t, title: e, description: i, image: r })
  },
  {
    name: "Weibo",
    Button: l1,
    Icon: di,
    getProps: (t, e, i, r) => ({ url: t, title: e, image: r })
  },
  {
    name: "Workplace",
    Button: d1,
    Icon: hi,
    getProps: (t, e) => ({ url: t, quote: e })
  },
  {
    name: "Hatena",
    Button: Ut,
    Icon: Lo,
    getProps: (t, e) => ({ url: t, title: e })
  },
  {
    name: "Instapaper",
    Button: Wt,
    Icon: Jo,
    getProps: (t, e, i) => ({ url: t, title: e, description: i })
  },
  {
    name: "LiveJournal",
    Button: Xt,
    Icon: vo,
    getProps: (t, e, i) => ({ url: t, title: e, description: i })
  },
  {
    name: "Mail.ru",
    Button: Vt,
    Icon: Go,
    getProps: (t, e, i, r) => ({ url: t, title: e, description: i, imageUrl: r })
  },
  {
    name: "OK",
    Button: At,
    Icon: Ho,
    getProps: (t, e, i, r) => ({ url: t, title: e, description: i, image: r })
  },
  {
    name: "Gab",
    Button: e1,
    Icon: Vo,
    getProps: (t, e) => ({ url: t, title: e })
  }
], Mi = p1.slice(0, 4), Ri = p1.slice(4);
function Li(t, e) {
  if (/^https?:\/\//i.test(t)) return t;
  try {
    const i = new URL(e);
    return new URL(t, i.origin).toString();
  } catch {
    return t;
  }
}
function Si(t) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(t) : new Promise((e, i) => {
    try {
      const r = document.createElement("textarea");
      r.value = t, r.style.position = "fixed", r.style.opacity = "0", document.body.appendChild(r), r.select(), document.execCommand("copy"), document.body.removeChild(r), e();
    } catch (r) {
      i(r);
    }
  });
}
function m1({
  isOpen: t,
  onClose: e,
  url: i,
  title: r = xi,
  description: n = gi,
  image: s,
  theme: c = "default"
}) {
  var X;
  const a = c === "trinitron" ? {
    backdrop: "rgba(5, 8, 12, 0.78)",
    panelBg: "linear-gradient(175deg, #1d222b 0%, #12151b 100%)",
    panelBorder: "1px solid rgba(148, 163, 184, 0.28)",
    headerBg: "#090d12",
    divider: "rgba(148, 163, 184, 0.16)",
    surfaceBg: "#090d12",
    surfaceHoverBg: "#151b24",
    surfaceBorder: "#2b323d",
    accent: "#4ade80",
    accentBorder: "rgba(74, 222, 128, 0.55)",
    figureBg: "#090d12",
    previewBg: "radial-gradient(ellipse at 50% 45%, #1d222b 0%, #090d12 100%)",
    previewBadgeBg: "rgba(9, 13, 18, 0.92)",
    previewBadgeBorder: "#2b323d",
    previewBadgeText: "#4ade80",
    figcaptionBg: "#090d12",
    headingText: "#4ade80",
    mutedText: "#94a3b8",
    bodyText: "#cbd5e1",
    copyIconBg: "#151b24",
    copiedIconBg: "#166534",
    copiedBadgeText: "#86efac",
    copiedBadgeBg: "rgba(74, 222, 128, 0.16)",
    copiedBadgeBorder: "rgba(74, 222, 128, 0.45)"
  } : c === "budbuddies" ? {
    backdrop: "rgba(17, 6, 23, 0.82)",
    panelBg: "linear-gradient(160deg, #2D1538 0%, #1B0B24 100%)",
    panelBorder: "1px solid rgba(138, 106, 173, 0.35)",
    headerBg: "rgba(21, 9, 28, 0.92)",
    divider: "rgba(138, 106, 173, 0.24)",
    surfaceBg: "rgba(49, 24, 62, 0.78)",
    surfaceHoverBg: "rgba(68, 34, 86, 0.95)",
    surfaceBorder: "rgba(138, 106, 173, 0.28)",
    accent: "#FFCB07",
    accentBorder: "rgba(255, 203, 7, 0.55)",
    figureBg: "rgba(19, 8, 25, 0.72)",
    previewBg: "radial-gradient(ellipse at 50% 40%, #472154 0%, #24122D 62%, #130819 100%)",
    previewBadgeBg: "rgba(19, 8, 25, 0.84)",
    previewBadgeBorder: "rgba(255, 203, 7, 0.32)",
    previewBadgeText: "#F8ECC3",
    figcaptionBg: "rgba(21, 9, 28, 0.92)",
    headingText: "#F8ECC3",
    mutedText: "#C4B2D9",
    bodyText: "#E8DCF5",
    copyIconBg: "rgba(24, 10, 32, 0.9)",
    copiedIconBg: "#8A6AAD",
    copiedBadgeText: "#FFCB07",
    copiedBadgeBg: "rgba(255, 203, 7, 0.16)",
    copiedBadgeBorder: "rgba(255, 203, 7, 0.45)"
  } : c === "light" ? {
    backdrop: "rgba(15, 23, 42, 0.42)",
    panelBg: "linear-gradient(160deg, #FFFFFF 0%, #F4F6F9 100%)",
    panelBorder: "1px solid rgba(15, 23, 42, 0.12)",
    headerBg: "rgba(255, 255, 255, 0.94)",
    divider: "rgba(15, 23, 42, 0.08)",
    surfaceBg: "#FFFFFF",
    surfaceHoverBg: "#F1F5F9",
    surfaceBorder: "rgba(15, 23, 42, 0.1)",
    accent: "#0F172A",
    accentBorder: "rgba(15, 23, 42, 0.28)",
    figureBg: "#F8FAFC",
    previewBg: "radial-gradient(ellipse at 50% 40%, #FFFFFF 0%, #F4F6F9 65%, #E6ECF4 100%)",
    previewBadgeBg: "rgba(255, 255, 255, 0.92)",
    previewBadgeBorder: "rgba(15, 23, 42, 0.12)",
    previewBadgeText: "#0F172A",
    figcaptionBg: "#FFFFFF",
    headingText: "#0F172A",
    mutedText: "#64748B",
    bodyText: "#334155",
    copyIconBg: "#F1F5F9",
    copiedIconBg: "#0F172A",
    copiedBadgeText: "#065F46",
    copiedBadgeBg: "rgba(16, 185, 129, 0.12)",
    copiedBadgeBorder: "rgba(16, 185, 129, 0.35)"
  } : c === "solvx" ? {
    backdrop: "rgba(6, 10, 20, 0.84)",
    panelBg: "linear-gradient(160deg, #0F172A 0%, #060A14 100%)",
    panelBorder: "1px solid rgba(56, 189, 248, 0.28)",
    headerBg: "rgba(6, 10, 20, 0.92)",
    divider: "rgba(148, 163, 184, 0.16)",
    surfaceBg: "rgba(15, 23, 42, 0.85)",
    surfaceHoverBg: "rgba(30, 41, 59, 0.98)",
    surfaceBorder: "rgba(56, 189, 248, 0.2)",
    accent: "#38BDF8",
    accentBorder: "rgba(56, 189, 248, 0.55)",
    figureBg: "rgba(6, 10, 20, 0.72)",
    previewBg: "radial-gradient(ellipse at 30% 30%, rgba(56, 189, 248, 0.22) 0%, #0F172A 55%, #060A14 100%)",
    previewBadgeBg: "rgba(6, 10, 20, 0.86)",
    previewBadgeBorder: "rgba(56, 189, 248, 0.35)",
    previewBadgeText: "#E0F2FE",
    figcaptionBg: "rgba(15, 23, 42, 0.94)",
    headingText: "#F8FAFC",
    mutedText: "#94A3B8",
    bodyText: "#CBD5E1",
    copyIconBg: "rgba(15, 23, 42, 0.9)",
    copiedIconBg: "#0284C7",
    copiedBadgeText: "#38BDF8",
    copiedBadgeBg: "rgba(56, 189, 248, 0.16)",
    copiedBadgeBorder: "rgba(56, 189, 248, 0.45)"
  } : {
    backdrop: "rgba(2, 6, 23, 0.78)",
    panelBg: "#213fd4",
    panelBorder: "1px solid rgba(148, 163, 184, 0.25)",
    headerBg: "rgba(15, 23, 42, 0.95)",
    divider: "rgba(148, 163, 184, 0.2)",
    surfaceBg: "rgba(30, 41, 59, 0.72)",
    surfaceHoverBg: "rgba(51, 65, 85, 0.95)",
    surfaceBorder: "rgba(148, 163, 184, 0.2)",
    accent: "#17A1AC",
    accentBorder: "rgba(23, 161, 172, 0.55)",
    figureBg: "rgba(2, 6, 23, 0.65)",
    previewBg: "#064e3b",
    previewBadgeBg: "rgba(2, 6, 23, 0.78)",
    previewBadgeBorder: "rgba(255, 255, 255, 0.14)",
    previewBadgeText: "#ffffff",
    figcaptionBg: "rgba(15, 23, 42, 0.9)",
    headingText: "#ffffff",
    mutedText: "#94a3b8",
    bodyText: "#cbd5e1",
    copyIconBg: "rgba(15, 23, 42, 0.85)",
    copiedIconBg: "#15868F",
    copiedBadgeText: "#5eead4",
    copiedBadgeBg: "rgba(21, 134, 143, 0.25)",
    copiedBadgeBorder: "rgba(21, 134, 143, 0.45)"
  }, [h, C] = M(!1), [k, b] = M(!1), g = j(null), J = g1(wi, bi, Ci), F = i || J || it, w = typeof document < "u" && ((X = document.querySelector('meta[property="og:image"]')) == null ? void 0 : X.getAttribute("content")) || void 0, q = s || w || ki, ee = Li(q, F), v = (() => {
    try {
      return new URL(F).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (Q(() => {
    if (!t) return;
    const H = (z) => {
      z.key === "Escape" && (z.stopPropagation(), e());
    };
    return window.addEventListener("keydown", H, !0), () => {
      window.removeEventListener("keydown", H, !0);
    };
  }, [t, e]), Q(() => () => {
    g.current !== null && window.clearTimeout(g.current);
  }, []), !t || typeof document > "u")
    return null;
  const oe = async () => {
    try {
      await Si(F), C(!0), g.current !== null && window.clearTimeout(g.current), g.current = window.setTimeout(() => {
        C(!1);
      }, 2e3);
    } catch {
    }
  }, Y = ({ name: H, Button: z, Icon: _, getProps: D }) => {
    const G = D(F, r, n, ee);
    return /* @__PURE__ */ o(
      z,
      {
        ...G,
        className: "pd-share-network-btn",
        onClick: () => e(),
        children: /* @__PURE__ */ u(
          "div",
          {
            title: `Share to ${H}`,
            "aria-label": `Share to ${H}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ o(_, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ o("span", { style: { fontSize: "13px", fontWeight: 700 }, children: H })
            ]
          }
        )
      },
      H
    );
  };
  return X1(
    /* @__PURE__ */ u(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (H) => {
          H.target === H.currentTarget && e();
        },
        children: [
          /* @__PURE__ */ o("style", { children: `
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: ${a.backdrop};
          backdrop-filter: blur(6px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
        }
        .pd-share-panel {
          width: 100%;
          max-width: 720px;
          max-height: min(88dvh, 720px);
          background: ${a.panelBg};
          color: ${a.headingText};
          border: ${a.panelBorder};
          border-radius: 20px;
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.55);
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        .pd-share-body {
          padding: 20px;
          overflow-y: auto;
          display: grid;
          grid-template-columns: 1fr;
          gap: 20px;
        }
        @media (min-width: 680px) {
          .pd-share-body {
            grid-template-columns: 1fr 1fr;
            gap: 24px;
            align-items: start;
          }
          .pd-share-col-right {
            padding-left: 20px;
            border-left: 1px solid ${a.divider};
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid ${a.surfaceBorder};
          background: ${a.surfaceBg};
          color: ${a.bodyText};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: ${a.surfaceHoverBg};
          border-color: ${a.accentBorder};
          color: ${a.headingText};
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid ${a.accent};
          outline-offset: 2px;
        }
        .pd-share-copy-btn {
          display: flex;
          align-items: center;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 10px;
          border-radius: 12px;
          border: 1px solid ${a.surfaceBorder};
          background: ${a.surfaceBg};
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: ${a.surfaceHoverBg};
          border-color: ${a.accentBorder};
        }
        .pd-share-network-btn {
          display: flex !important;
          width: 100% !important;
          padding: 0 !important;
          border: none !important;
          background: transparent !important;
          border-radius: 12px;
        }
        .pd-share-network-row {
          display: flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
          width: 100%;
          min-height: 44px;
          padding: 8px 14px;
          border-radius: 12px;
          background: ${a.surfaceBg};
          border: 1px solid ${a.surfaceBorder};
          color: ${a.headingText};
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: ${a.surfaceHoverBg};
          border-color: ${a.accentBorder};
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid ${a.surfaceBorder};
          background: ${a.surfaceBg};
          color: ${a.bodyText};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: ${a.surfaceHoverBg};
          border-color: ${a.accentBorder};
          color: ${a.headingText};
        }
      ` }),
          /* @__PURE__ */ u("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ u(
              "header",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderBottom: `1px solid ${a.divider}`,
                  background: a.headerBg
                },
                children: [
                  /* @__PURE__ */ u("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          color: a.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ u("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ o("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ o("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ o("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ o("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ o("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ o("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: a.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      onClick: e,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ u("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ o("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ o("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ u("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ u("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ u(
                  "figure",
                  {
                    style: {
                      margin: 0,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: `1px solid ${a.surfaceBorder}`,
                      background: a.figureBg,
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: [
                      /* @__PURE__ */ u(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1.91 / 1",
                            overflow: "hidden",
                            background: a.previewBg
                          },
                          children: [
                            /* @__PURE__ */ o(
                              "img",
                              {
                                src: q,
                                alt: r,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ u(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  top: "8px",
                                  left: "8px",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  gap: "4px",
                                  padding: "3px 8px",
                                  borderRadius: "999px",
                                  background: a.previewBadgeBg,
                                  color: a.previewBadgeText,
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  border: `1px solid ${a.previewBadgeBorder}`
                                },
                                children: [
                                  /* @__PURE__ */ u("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ o("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ o("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ o("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ u(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${a.divider}`,
                            background: a.figcaptionBg
                          },
                          children: [
                            /* @__PURE__ */ o(
                              "span",
                              {
                                style: {
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.06em",
                                  color: a.mutedText,
                                  display: "block"
                                },
                                children: v
                              }
                            ),
                            /* @__PURE__ */ o("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: a.headingText }, children: r }),
                            n && /* @__PURE__ */ o("p", { style: { margin: "4px 0 0", fontSize: "11px", color: a.bodyText, lineHeight: 1.4 }, children: n })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: oe,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ o(
                        "div",
                        {
                          style: {
                            width: "32px",
                            height: "32px",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                            background: h ? a.copiedIconBg : a.copyIconBg,
                            color: "#ffffff"
                          },
                          children: h ? /* @__PURE__ */ o("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ o("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ u("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ o("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ o("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ u("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ u("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ o("span", { style: { fontSize: "13px", fontWeight: 700, color: a.headingText }, children: h ? "Link Copied!" : "Copy Link" }),
                          h && /* @__PURE__ */ o(
                            "span",
                            {
                              style: {
                                fontSize: "10px",
                                fontWeight: 800,
                                color: a.copiedBadgeText,
                                background: a.copiedBadgeBg,
                                padding: "2px 6px",
                                borderRadius: "6px",
                                border: `1px solid ${a.copiedBadgeBorder}`
                              },
                              children: "Copied"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ o(
                          "span",
                          {
                            style: {
                              fontSize: "11px",
                              color: a.mutedText,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              marginTop: "2px"
                            },
                            children: F
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ u("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                Mi.map(Y),
                /* @__PURE__ */ u(
                  "button",
                  {
                    type: "button",
                    onClick: () => b((H) => !H),
                    "aria-expanded": k,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ o("span", { children: k ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ o(
                        "svg",
                        {
                          width: "16",
                          height: "16",
                          viewBox: "0 0 24 24",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "2.2",
                          strokeLinecap: "round",
                          strokeLinejoin: "round",
                          "aria-hidden": "true",
                          style: {
                            transform: k ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ o("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                k && /* @__PURE__ */ o("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: Ri.map(Y) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function u1({ size: t = 20 }) {
  return /* @__PURE__ */ u(
    "svg",
    {
      width: t,
      height: t,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ o("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ o("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ o("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ o("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ o("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const Lt = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, Ei = re(function({
  size: e = "md",
  onClick: i,
  ariaLabel: r = "Share",
  disabled: n = !1,
  className: s,
  style: c,
  soundEnabled: m = !0,
  url: l,
  title: d,
  description: p,
  image: a,
  tone: h = "light",
  dialogTheme: C = "default"
}, k) {
  const [b, g] = M(!1), [J, F] = M(!1), [w, q] = M(!1), [ee, v] = M(!1), oe = Lt[e] ?? Lt.md, Y = b || J, X = h === "dark" ? "#0F172A" : "#FFFFFF", H = h === "dark" ? "#0F172A" : "#FFFFFF", z = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: oe.dimension,
    height: oe.dimension,
    minWidth: oe.dimension,
    minHeight: oe.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: Y ? h === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: Y ? h === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: Y ? h === "dark" ? "#0F172A" : "#FFFFFF" : X,
    boxShadow: Y ? h === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: J ? "scale(0.97)" : Y ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: n ? "not-allowed" : "pointer",
    opacity: n ? 0.4 : 1,
    outline: w ? `2px solid ${H}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...c
  }, _ = () => {
    if (!n && (g(!0), m))
      try {
        Ce("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, D = (G) => {
    if (!n) {
      if (m)
        try {
          Ce("ui/click-01", { volume: 0.35 });
        } catch {
        }
      i ? i(G) : v(!0);
    }
  };
  return /* @__PURE__ */ u(y0, { children: [
    /* @__PURE__ */ o(
      "button",
      {
        ref: k,
        type: "button",
        "aria-label": r,
        title: r,
        disabled: n,
        className: `flash-share-btn ${s ?? ""}`.trim(),
        style: z,
        onClick: n ? void 0 : D,
        onMouseEnter: _,
        onMouseLeave: () => {
          g(!1), F(!1);
        },
        onMouseDown: () => !n && F(!0),
        onMouseUp: () => !n && F(!1),
        onFocus: () => q(!0),
        onBlur: () => {
          q(!1), F(!1);
        },
        children: /* @__PURE__ */ o(u1, { size: oe.iconSize })
      }
    ),
    !i && /* @__PURE__ */ o(
      m1,
      {
        isOpen: ee,
        onClose: () => v(!1),
        url: l,
        title: d,
        description: p,
        image: a,
        theme: C
      }
    )
  ] });
}), Ji = {
  front: "A",
  right: "K",
  top: "Q",
  left: "J",
  bottom: "10",
  back: "9"
}, Ii = {
  front: 1,
  back: 6,
  right: 2,
  left: 5,
  top: 3,
  bottom: 4
}, W0 = [
  "front",
  "right",
  "top",
  "left",
  "bottom",
  "back"
], h0 = 320, Fi = 58, q0 = re(
  function({
    size: e = 320,
    width: i = "100%",
    height: r = "100%",
    className: n,
    style: s,
    color: c = "#FFFFFF",
    pipColor: m,
    strokeColor: l,
    cornerRadius: d = 12,
    faces: p,
    initialRotation: a,
    rotation: h,
    focalLength: C = V0.focalLength,
    cameraDistance: k = V0.distance,
    autoSpin: b = !0,
    autoSpinSpeed: g,
    interactive: J = !0,
    showControls: F = !0,
    shareRightOffset: w,
    onRollComplete: q,
    onFaceChange: ee,
    onHomeFocusChange: v,
    onPlay: oe,
    onComplete: Y
  }, X) {
    const [H, z] = M("poker"), [_, D] = M(b), [G, ie] = M(!1), [se, ce] = M(!1), [ye, V] = M("settings"), [Ye, He] = M(!1), [e0, Pe] = M(0), [Se, fe] = M(F ? "splash" : "showcase"), Ee = `pokerDiceFloorShadow-${v0().replace(/:/g, "")}`, ve = j(null), K = j(null), Je = j(null), Ie = j(null), ze = j(null), Ke = c0(() => ({ ...H === "poker" ? Ji : Ii, ...p }), [H, p]), Me = j({
      rx: (a == null ? void 0 : a.rx) ?? -24,
      ry: (a == null ? void 0 : a.ry) ?? 34,
      rz: (a == null ? void 0 : a.rz) ?? 0,
      liftY: 0,
      scale: 1
    }), [Fe, Qe] = M(() => ({
      ...Me.current
    })), Te = j(null), $ = j({
      active: !1,
      pointerId: -1,
      lastX: 0,
      lastY: 0
    }), ke = j(
      K0(Me.current)
    ), U = le(() => {
      const y = { ...Me.current };
      Qe(y);
      const x = K0(y);
      x !== ke.current && (ke.current = x, ee == null || ee(x));
    }, [ee]), xe = le(() => {
      Te.current && (Te.current.kill(), Te.current = null);
    }, []), te = le(
      (y, x = 0.75) => {
        xe(), D(!1);
        const I = Me.current;
        Te.current = O.to(I, {
          rx: y.rx ?? I.rx,
          ry: y.ry ?? I.ry,
          rz: y.rz ?? I.rz,
          liftY: 0,
          scale: 1,
          duration: x,
          ease: "power3.out",
          onUpdate: U
        });
      },
      [xe, U]
    ), Be = le(
      (y, x = 90, I = 0.55) => {
        xe(), D(!1);
        const T = Me.current, B = y === "x" ? "rx" : y === "y" ? "ry" : "rz";
        Te.current = O.to(T, {
          [B]: T[B] + x,
          duration: I,
          ease: "power2.inOut",
          onUpdate: U
        });
      },
      [xe, U]
    ), Ze = le(
      (y, x) => {
        var rt, nt, at;
        xe(), D(!1);
        const I = (x == null ? void 0 : x.duration) ?? 1.15, T = (x == null ? void 0 : x.spins) ?? 2, B = ct[y], f = Me.current, W = Math.round(f.rx / 360), we = Math.round(f.ry / 360), Re = Math.round(f.rz / 360), me = ((rt = x == null ? void 0 : x.tilt) == null ? void 0 : rt.rx) ?? 0, ue = ((nt = x == null ? void 0 : x.tilt) == null ? void 0 : nt.ry) ?? 0, be = ((at = x == null ? void 0 : x.tilt) == null ? void 0 : at.rz) ?? 0, Le = (W + T) * 360 + B.rx + me, L0 = (we + T) * 360 + B.ry + ue, Y0 = (Re + (T > 0 ? 1 : 0)) * 360 + B.rz + be, u0 = O.timeline({
          onUpdate: U,
          onComplete: () => {
            q == null || q(y, Ke[y]);
          }
        });
        u0.to(
          f,
          {
            rx: Le,
            ry: L0,
            rz: Y0,
            duration: I,
            ease: "power3.out"
          },
          0
        ), u0.to(
          f,
          {
            liftY: -36,
            scale: 1.08,
            duration: I * 0.42,
            ease: "power2.out"
          },
          0
        ).to(
          f,
          {
            liftY: 0,
            scale: 1,
            duration: I * 0.58,
            ease: "bounce.out"
          },
          I * 0.42
        ), Te.current = u0;
      },
      [Ke, q, xe, U]
    ), de = le(
      (y) => {
        const x = W0[Math.floor(Math.random() * W0.length)];
        return Ze(x, y), x;
      },
      [Ze]
    ), Ve = le(() => {
      Ye ? fe("playing") : Y == null || Y();
    }, [Ye, Y]), t0 = le(() => {
      He(!1), fe("splash");
    }, []);
    x1(
      X,
      () => ({
        spinTo: te,
        spinAxis: Be,
        roll: de,
        rollToFace: Ze,
        getRotation: () => ({
          rx: Me.current.rx,
          ry: Me.current.ry,
          rz: Me.current.rz
        }),
        stop: xe
      }),
      [de, Ze, Be, te, xe]
    ), Q(() => {
      h && te(h, 0.4);
    }, [h == null ? void 0 : h.rx, h == null ? void 0 : h.ry, h == null ? void 0 : h.rz, te]);
    const Ae = (g == null ? void 0 : g.rx) ?? 32, De = (g == null ? void 0 : g.ry) ?? 48, o0 = (g == null ? void 0 : g.rz) ?? 18;
    Q(() => {
      if (!_)
        return;
      xe();
      const y = (x, I) => {
        const T = Math.min(I, 50) / 1e3;
        Me.current.rx += Ae * T, Me.current.ry += De * T, Me.current.rz += o0 * T, U();
      };
      return O.ticker.add(y), () => {
        O.ticker.remove(y);
      };
    }, [_, Ae, De, o0, xe, U]), Q(() => () => {
      xe();
    }, [xe]), Q(() => {
      Je.current && O.to(Je.current, {
        rotation: G ? 45 : 0,
        scale: G ? 1.08 : 1,
        duration: 0.28,
        ease: "back.out(1.7)"
      }), G && ve.current && O.fromTo(
        ve.current,
        { xPercent: -50, opacity: 0, y: 12, scale: 0.94 },
        { xPercent: -50, opacity: 1, y: 0, scale: 1, duration: 0.24, ease: "power3.out" }
      );
    }, [G]), Q(() => {
      Se === "showcase" && (v == null || v(ye === "home"), K.current && (ye === "settings" ? T0(K.current) : se || M0(K.current)));
    }, [ye, v, Se, se]), Q(() => () => {
      v == null || v(!1);
    }, [v]), Q(() => {
      if (!F || Se !== "showcase")
        return;
      const y = (x) => {
        switch (x.key) {
          case "ArrowLeft":
          case "ArrowUp":
          case "Backspace": {
            if (x.preventDefault(), G) {
              ie(!1), V("settings");
              return;
            }
            if (x.key === "Backspace" && ye === "home") {
              Y == null || Y();
              return;
            }
            V((I) => I === "settings" ? "home" : "settings");
            break;
          }
          case "ArrowRight":
          case "ArrowDown": {
            x.preventDefault(), G && ie(!1), V((I) => I === "home" ? "settings" : "home");
            break;
          }
          case "Enter":
          case " ": {
            x.preventDefault(), ye === "settings" ? ie((I) => !I) : ye === "home" && (ie(!1), Y == null || Y());
            break;
          }
          case "Escape": {
            x.preventDefault(), G ? ie(!1) : Y == null || Y();
            break;
          }
        }
      };
      return window.addEventListener("keydown", y), () => window.removeEventListener("keydown", y);
    }, [G, ye, Y, F, Se]), Q(() => {
      if (!G)
        return;
      const y = (x) => {
        var T, B;
        const I = x.target;
        I && !((T = ve.current) != null && T.contains(I)) && !((B = K.current) != null && B.contains(I)) && ie(!1);
      };
      return window.addEventListener("pointerdown", y), () => {
        window.removeEventListener("pointerdown", y);
      };
    }, [G]);
    const i0 = (y) => {
      J && (xe(), D(!1), y.currentTarget.setPointerCapture(y.pointerId), $.current = {
        active: !0,
        pointerId: y.pointerId,
        lastX: y.clientX,
        lastY: y.clientY
      });
    }, n0 = (y) => {
      if (!$.current.active)
        return;
      const x = y.clientX - $.current.lastX, I = y.clientY - $.current.lastY;
      $.current.lastX = y.clientX, $.current.lastY = y.clientY, y.shiftKey ? Me.current.rz += x * 0.7 : (Me.current.ry -= x * 0.65, Me.current.rx += I * 0.65), U();
    }, qe = (y) => {
      $.current.active && $.current.pointerId === y.pointerId && ($.current.active = !1, y.currentTarget.hasPointerCapture(y.pointerId) && y.currentTarget.releasePointerCapture(y.pointerId));
    }, Ge = Math.max(0, Math.min(0.28, d / 12 * 0.14)), _e = c0(
      () => J1({
        halfSize: Fi * Fe.scale,
        rotation: Fe,
        camera: {
          focalLength: C,
          distance: k,
          cx: h0 / 2,
          cy: h0 / 2 - 12
        },
        offset: { x: 0, y: Fe.liftY, z: 0 },
        cornerRatio: Ge
      }),
      [k, Ge, C, Fe]
    ), r0 = c0(
      () => E1(_e, Ge),
      [_e, Ge]
    ), Ne = c0(
      () => K0(Fe),
      [Fe]
    ), L = Math.max(0.65, 1 + Fe.liftY / 110), R = Math.max(0.18, 0.36 + Fe.liftY / 160), S = (y) => `${(Math.round(y) % 360 + 360) % 360}°`, A = (y) => ({
      minHeight: "36px",
      padding: "6px 8px",
      borderRadius: P.radii.pill,
      border: y ? `1px solid ${P.palette.primary}` : "1px solid rgba(255, 255, 255, 0.16)",
      background: y ? P.palette.primary : P.palette.surfaceFrosted,
      color: y ? P.palette.textPrimary : "#FFFFFF",
      fontSize: "13px",
      fontWeight: P.typography.weights.bold,
      fontFamily: P.typography.fontFamily,
      letterSpacing: "-0.01em",
      cursor: "pointer",
      boxShadow: y ? P.shadows.insetBevel : "none"
    });
    return /* @__PURE__ */ u(
      "div",
      {
        className: `flash-poker-dice ${n ?? ""}`.trim(),
        role: "region",
        "aria-label": "3D Poker Dice Engine",
        style: {
          width: i,
          height: r,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          position: "relative",
          boxSizing: "border-box",
          userSelect: "none",
          overflow: Se === "showcase" ? "visible" : "hidden",
          ...s
        },
        children: [
          Se !== "showcase" && /* @__PURE__ */ o(Gt, {}),
          Se !== "showcase" && /* @__PURE__ */ o(
            "div",
            {
              style: {
                position: "absolute",
                bottom: "clamp(12px, 2vh, 20px)",
                right: w ?? "clamp(12px, 2vw, 24px)",
                zIndex: 36,
                display: "flex",
                justifyContent: "flex-end"
              },
              children: /* @__PURE__ */ o(
                Ei,
                {
                  size: "fat",
                  title: "Poker Dice",
                  description: "Interactive five-die poker dice stage with vector graphics, physics, and retro audio.",
                  image: "/poker-dice-og.png"
                }
              )
            }
          ),
          Se === "splash" ? /* @__PURE__ */ o(
            G1,
            {
              isResume: Ye,
              onBack: Ve,
              onStart: () => {
                He(!0), Pe((y) => y + 1), fe("playing"), oe == null || oe();
              },
              onHomeFocusChange: v,
              onExit: Y
            }
          ) : Se === "playing" ? /* @__PURE__ */ o(
            O1,
            {
              onExitToSplash: t0,
              onShowRules: t0,
              onHomeFocusChange: v,
              onExit: Y
            },
            `poker-dice-game-${e0}`
          ) : /* @__PURE__ */ u(y0, { children: [
            /* @__PURE__ */ o(
              "div",
              {
                ref: Ie,
                style: {
                  flex: 1,
                  minHeight: 0,
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  position: "relative",
                  zIndex: 1
                },
                children: /* @__PURE__ */ u(
                  "svg",
                  {
                    width: e,
                    height: e,
                    viewBox: `0 0 ${h0} ${h0}`,
                    role: "img",
                    "aria-label": `3D die showing ${String(
                      typeof Ke[Ne] == "object" ? Ke[Ne].label ?? Ne : Ke[Ne]
                    )}`,
                    onPointerDown: i0,
                    onPointerMove: n0,
                    onPointerUp: qe,
                    onPointerCancel: qe,
                    style: {
                      maxWidth: "100%",
                      maxHeight: "100%",
                      touchAction: "none",
                      cursor: J ? "grab" : "default",
                      overflow: "visible",
                      position: "relative",
                      zIndex: 1
                    },
                    children: [
                      /* @__PURE__ */ o("defs", { children: /* @__PURE__ */ u("radialGradient", { id: Ee, cx: "50%", cy: "50%", r: "50%", children: [
                        /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#0F172A", stopOpacity: R }),
                        /* @__PURE__ */ o("stop", { offset: "65%", stopColor: "#0F172A", stopOpacity: R * 0.4 }),
                        /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#0F172A", stopOpacity: "0" })
                      ] }) }),
                      /* @__PURE__ */ o(
                        "ellipse",
                        {
                          cx: h0 / 2,
                          cy: h0 - 40,
                          rx: 86 * L,
                          ry: 20 * L,
                          fill: `url(#${Ee})`
                        }
                      ),
                      r0.length > 0 && /* @__PURE__ */ o("g", { children: r0.map((y) => {
                        const x = Ke[y.primaryFaceId], I = typeof x == "object" && x.background ? x.background : c, T = mt(
                          I,
                          Math.max(0.38, y.lightIntensity * 0.92)
                        );
                        return /* @__PURE__ */ o(
                          "path",
                          {
                            d: y.path,
                            fill: T,
                            stroke: T,
                            strokeWidth: 0.75,
                            strokeLinejoin: "round"
                          },
                          y.key
                        );
                      }) }),
                      /* @__PURE__ */ o("g", { children: _e.map((y) => {
                        const x = Ke[y.id], I = typeof x == "object" && x.background ? x.background : c, T = mt(I, y.lightIntensity);
                        return /* @__PURE__ */ u("g", { children: [
                          /* @__PURE__ */ o(
                            "path",
                            {
                              d: y.roundedPath,
                              fill: T,
                              stroke: l ?? T,
                              strokeWidth: l ? 2.5 : 0.75,
                              strokeLinejoin: "round"
                            }
                          ),
                          /* @__PURE__ */ o("g", { transform: y.svgMatrix, children: /* @__PURE__ */ o(
                            v1,
                            {
                              faceId: y.id,
                              value: x,
                              lightIntensity: y.lightIntensity,
                              pipColor: m
                            }
                          ) })
                        ] }, y.id);
                      }) })
                    ]
                  }
                )
              }
            ),
            F && /* @__PURE__ */ u(y0, { children: [
              G && /* @__PURE__ */ u(
                "div",
                {
                  ref: ve,
                  role: "dialog",
                  "aria-label": "3D Poker Dice Controls",
                  style: {
                    position: "absolute",
                    left: "50%",
                    bottom: "108px",
                    zIndex: 25,
                    width: "min(360px, calc(100vw - 32px))",
                    padding: P.spacing.md,
                    borderRadius: P.radii.lg,
                    border: "1px solid rgba(255, 255, 255, 0.16)",
                    background: "#213fd4",
                    backdropFilter: "blur(24px)",
                    WebkitBackdropFilter: "blur(24px)",
                    boxShadow: P.shadows.elevated,
                    display: "flex",
                    flexDirection: "column",
                    gap: "12px",
                    color: "#FFFFFF",
                    fontFamily: P.typography.fontFamily
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: "8px",
                          paddingBottom: "10px",
                          borderBottom: "1px solid rgba(255, 255, 255, 0.12)"
                        },
                        children: [
                          /* @__PURE__ */ o("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: /* @__PURE__ */ o(
                            "svg",
                            {
                              width: "20",
                              height: "20",
                              viewBox: "160 32 192 164",
                              "aria-hidden": "true",
                              children: /* @__PURE__ */ o(
                                "path",
                                {
                                  d: lt,
                                  fill: P.palette.primary,
                                  fillRule: "nonzero"
                                }
                              )
                            }
                          ) }),
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: () => ie(!1),
                              "aria-label": "Close 3D Dice Controls",
                              style: {
                                width: "32px",
                                height: "32px",
                                borderRadius: P.radii.pill,
                                border: "1px solid rgba(255, 255, 255, 0.18)",
                                background: P.palette.surfaceFrosted,
                                color: "#FFFFFF",
                                fontSize: "16px",
                                fontWeight: P.typography.weights.semibold,
                                lineHeight: 1,
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                              },
                              children: "×"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ u(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "repeat(3, 1fr)",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ o(
                            We,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin X",
                              onClick: () => Be("x", 90)
                            }
                          ),
                          /* @__PURE__ */ o(
                            We,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin Y",
                              onClick: () => Be("y", 90)
                            }
                          ),
                          /* @__PURE__ */ o(
                            We,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: "Spin Z",
                              onClick: () => Be("z", 90)
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ u(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: p ? "1fr" : "repeat(2, 1fr)",
                          gap: "8px"
                        },
                        children: [
                          /* @__PURE__ */ o(
                            We,
                            {
                              variant: _ ? "primary" : "secondary",
                              size: "sm",
                              label: _ ? "Stop Spin" : "Auto Spin",
                              onClick: () => D((y) => !y)
                            }
                          ),
                          !p && /* @__PURE__ */ o(
                            We,
                            {
                              variant: "secondary",
                              size: "sm",
                              label: H === "poker" ? "Pips (1-6)" : "Poker (A-9)",
                              onClick: () => z((y) => y === "poker" ? "pips" : "poker")
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          display: "grid",
                          gridTemplateColumns: "repeat(6, 1fr)",
                          gap: "6px"
                        },
                        children: W0.map((y) => {
                          const x = Ke[y], I = typeof x == "object" ? x.label ?? y : String(x), T = y === Ne;
                          return /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: () => te(ct[y], 0.65),
                              "aria-label": `Show ${y} face (${I})`,
                              style: A(T),
                              children: I
                            },
                            y
                          );
                        })
                      }
                    ),
                    /* @__PURE__ */ u(
                      "div",
                      {
                        style: {
                          fontSize: "11px",
                          fontFamily: P.typography.monoFontFamily,
                          color: "rgba(255, 255, 255, 0.65)",
                          letterSpacing: "0.02em",
                          textAlign: "center"
                        },
                        children: [
                          "X: ",
                          S(Fe.rx),
                          " | Y: ",
                          S(Fe.ry),
                          " | Z:",
                          " ",
                          S(Fe.rz),
                          " | Face: ",
                          Ne.toUpperCase()
                        ]
                      }
                    )
                  ]
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  ref: ze,
                  style: {
                    flexShrink: 0,
                    zIndex: 26,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "12px",
                    paddingBottom: "40px"
                  },
                  children: /* @__PURE__ */ o(
                    "button",
                    {
                      ref: K,
                      type: "button",
                      onClick: () => {
                        V("settings"), ie((y) => !y);
                      },
                      onMouseEnter: () => {
                        ce(!0), V("settings"), K.current && T0(K.current);
                      },
                      onMouseLeave: () => {
                        ce(!1), K.current && ye !== "settings" && M0(K.current);
                      },
                      onPointerDown: () => {
                        K.current && X0(K.current);
                      },
                      onPointerUp: () => {
                        K.current && M0(K.current);
                      },
                      "aria-label": G ? "Hide 3D Dice Controls" : "Show 3D Dice Controls",
                      "aria-expanded": G,
                      "aria-haspopup": "dialog",
                      style: {
                        width: "48px",
                        height: "48px",
                        padding: "9px",
                        borderRadius: P.radii.pill,
                        border: G || se || ye === "settings" ? "1.5px solid rgba(255, 255, 255, 0.7)" : "1.5px solid rgba(255, 255, 255, 0.28)",
                        background: G || se || ye === "settings" ? "rgba(255, 255, 255, 0.08)" : "transparent",
                        boxShadow: "none",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        cursor: "pointer",
                        flexShrink: 0,
                        transition: "background 0.16s ease, border-color 0.16s ease"
                      },
                      children: /* @__PURE__ */ o(
                        "svg",
                        {
                          ref: Je,
                          width: "26",
                          height: "26",
                          viewBox: "160 32 192 164",
                          "aria-hidden": "true",
                          style: { overflow: "visible" },
                          children: /* @__PURE__ */ o(
                            "path",
                            {
                              d: lt,
                              fill: G || se || ye === "settings" ? "rgba(255, 255, 255, 0.92)" : "rgba(255, 255, 255, 0.65)",
                              fillRule: "nonzero"
                            }
                          )
                        }
                      )
                    }
                  )
                }
              )
            ] })
          ] })
        ]
      }
    );
  }
);
function Ti({
  width: t = "100%",
  height: e = "auto",
  className: i,
  style: r,
  ariaLabel: n = "Time Machine",
  decorative: s = !1,
  showMan: c = !0
}) {
  const m = v0().replace(/:/g, ""), l = `${m}-metal`, d = `${m}-word`, p = `${m}-emerald`;
  return /* @__PURE__ */ o(
    "div",
    {
      className: i,
      style: {
        position: "relative",
        display: "inline-block",
        width: t,
        height: e === "auto" ? void 0 : e,
        aspectRatio: c ? "480 / 132" : "300 / 132",
        overflow: "visible",
        ...r
      },
      role: s ? void 0 : "img",
      "aria-label": s ? void 0 : n,
      "aria-hidden": s ? !0 : void 0,
      children: /* @__PURE__ */ u(
        "svg",
        {
          viewBox: c ? "0 -14 480 132" : "0 -14 300 132",
          width: "100%",
          height: "100%",
          style: { display: "block", overflow: "visible", pointerEvents: "none" },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ u("defs", { children: [
              /* @__PURE__ */ u("linearGradient", { id: l, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#E2E8F0" }),
                /* @__PURE__ */ o("stop", { offset: "35%", stopColor: "#94A3B8" }),
                /* @__PURE__ */ o("stop", { offset: "70%", stopColor: "#475569" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#F8FAFC" })
              ] }),
              /* @__PURE__ */ u("linearGradient", { id: d, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#FFFFFF" }),
                /* @__PURE__ */ o("stop", { offset: "45%", stopColor: "#A7F3D0" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#22C55E" })
              ] }),
              /* @__PURE__ */ u("linearGradient", { id: p, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#22C55E" }),
                /* @__PURE__ */ o("stop", { offset: "55%", stopColor: "#15803D" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#14532D" })
              ] })
            ] }),
            /* @__PURE__ */ u("g", { children: [
              /* @__PURE__ */ o(
                "text",
                {
                  x: "150",
                  y: "53",
                  textAnchor: "middle",
                  fill: "#000000",
                  fillOpacity: "0.68",
                  transform: "translate(0, 3)",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: "56px",
                    fontWeight: 900,
                    letterSpacing: "0.1em"
                  },
                  children: "TIME"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "150",
                  y: "53",
                  textAnchor: "middle",
                  fill: `url(#${d})`,
                  stroke: "#050811",
                  strokeWidth: "5",
                  strokeLinejoin: "round",
                  paintOrder: "stroke fill",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: "56px",
                    fontWeight: 900,
                    letterSpacing: "0.1em"
                  },
                  children: "TIME"
                }
              )
            ] }),
            /* @__PURE__ */ u("g", { transform: "translate(0, 4)", children: [
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "10",
                  y: "67",
                  width: "280",
                  height: "40",
                  rx: "10",
                  fill: "#000000",
                  fillOpacity: "0.45",
                  transform: "translate(0, 2)"
                }
              ),
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "10",
                  y: "66",
                  width: "280",
                  height: "40",
                  rx: "10",
                  fill: `url(#${p})`,
                  stroke: `url(#${l})`,
                  strokeWidth: "1.8"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "150",
                  y: "95",
                  textAnchor: "middle",
                  fill: "#000000",
                  fillOpacity: "0.45",
                  transform: "translate(0, 1.5)",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: "27px",
                    fontWeight: 900,
                    letterSpacing: "0.14em"
                  },
                  children: "MACHINE"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "150",
                  y: "95",
                  textAnchor: "middle",
                  fill: "#FFFFFF",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: "27px",
                    fontWeight: 900,
                    letterSpacing: "0.14em"
                  },
                  children: "MACHINE"
                }
              )
            ] }),
            c ? /* @__PURE__ */ o("g", { transform: "translate(306, -14) scale(1.5)", fillRule: "evenodd", children: /* @__PURE__ */ u("g", { transform: "translate(-103.3272, -96.4605)", children: [
              /* @__PURE__ */ u("g", { transform: "translate(161.3299, 134.6341) rotate(-20) translate(-161.3299, -134.6341) translate(123.0195, 108.2441)", children: [
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M28.2365799,8.31905073 C28.4157384,3.54981884 32.3953423,-0.171702898 37.1296988,0.00611594264 C41.8640552,0.184318841 45.5577681,4.19465217 45.3786097,8.96388406 C45.2032631,13.7331159 41.2236592,17.4550217 36.4893027,17.2768188 C31.7549463,17.0986159 28.0612334,13.0882826 28.2365799,8.31905073",
                    fill: "#FFFFFF"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M43.1295998,11.4437464 C39.0966295,12.6093623 33.9620255,9.95628986 33.9620255,9.95628986 C37.4918275,17.728471 43.1295998,11.4437464 43.1295998,11.4437464",
                    fill: "#050811"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M44.8945007,18.6886159 L69.9309364,12.3362971 C70.8915304,12.0931884 70.7733621,9.93631884 70.1787087,8.28218116 L75.7631146,6.86577536 C76.3692037,6.71176812 76.7389562,6.09074638 76.5864809,5.47894203 C76.4301938,4.86713768 75.8164809,4.49575362 75.2065799,4.65014493 L65.4062334,7.13730435 L65.3109364,7.17225362 L45.5882631,12.1749928 C44.3532136,15.3131304 41.5209859,17.6339928 38.0293027,18.0879493 C37.5108869,18.1551594 36.9810354,18.178971 36.4549958,18.1593841 C33.9315304,18.0645217 31.5986592,16.9853188 29.8795007,15.1203333 C29.357273,14.5530797 28.9112829,13.9335942 28.5453423,13.2749348 L27.8630156,13.1896739 C27.5466295,13.1128623 27.207372,13.0848261 26.8643027,13.1190072 C24.8401938,13.316029 22.52257,14.6064638 20.3955403,16.1688116 C18.5010354,17.562942 16.7513819,19.1736812 15.4934611,20.418029 C10.6409364,18.5979783 4.99172846,17.1086014 2.18237203,18.6344638 C1.05786708,19.2458841 0.303114603,20.2605652 0.0591542073,21.4922391 C-0.268667575,23.1559783 0.798659158,24.7747826 2.45301559,25.1077609 C3.56989678,25.3320507 4.66390668,24.9122754 5.36148094,24.101913 C7.09588688,24.141087 11.3308869,25.3224493 15.1237087,26.864058 C15.4934611,27.0146087 15.8784611,27.0879638 16.2634611,27.0879638 C17.0906394,27.0879638 17.8987582,26.7496087 18.4857879,26.1193696 C19.4578176,25.0762681 20.59757,23.9836232 21.7449463,22.9808478 C22.4348968,22.3744203 23.1286592,21.8044783 23.7919265,21.2979058 L21.2608374,41.8231159 C21.2303423,42.0742899 21.2379661,42.3212391 21.2646493,42.5616594 C21.2760849,43.1196957 21.3790057,43.685413 21.6000948,44.2342319 L25.0041047,52.7799058 L41.7916295,43.8290507 L44.8945007,18.6886159",
                    fill: "#FFFFFF"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M34.2441047,23.2984638 L34.3889562,23.2055217 L34.8311344,20.7921014 L33.7447483,20.2882174 L32.6583621,19.7839493 L31.1259859,21.6934855 L31.1488572,21.8651594 C31.4233126,22.4481594 31.8883621,22.8902101 32.437273,23.1463768 C32.9899958,23.4017754 33.6227681,23.4674493 34.2441047,23.2984638",
                    fill: "#050811"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M30.4970255,23.0518986 C30.4665304,23.2562174 30.4436592,23.8672536 30.416976,24.0708043 C26.1057384,28.8146884 22.6559859,31.1946957 18.6077681,34.1949565 C18.6153918,36.1893696 17.4908869,40.0387826 17.4908869,40.0387826 C17.4908869,40.0387826 21.5695998,39.1377826 23.6203918,38.7203116 C26.566976,34.4972101 29.8566295,30.7699275 32.7612829,25.029413 C32.9671245,24.8796304 33.1729661,24.724471 33.3749958,24.565087 C32.3610354,24.5282174 31.0535601,24.0784855 30.4970255,23.0518986",
                    fill: "#050811"
                  }
                )
              ] }),
              /* @__PURE__ */ u("g", { transform: "translate(159.0559, 148.1968) rotate(-20) translate(-159.0559, -148.1968) translate(107.3264, 128.9275)", children: [
                /* @__PURE__ */ u("g", { transform: "translate(68.7886, 26.0386)", children: [
                  /* @__PURE__ */ o("polygon", { fill: "#050811", points: "0 2.12985437 2.1447619 2.12985437 2.1447619 0 0 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#F4E92A", points: "4.0152381 2.12985437 6.15619048 2.12985437 6.15619048 0 4.0152381 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#050811", points: "8.02666667 2.12985437 10.1714286 2.12985437 10.1714286 0 8.02666667 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#F4E92A", points: "12.0419048 2.12985437 14.1828571 2.12985437 14.1828571 0 12.0419048 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#F4E92A", points: "16.0533333 2.12985437 18.1980952 2.12985437 18.1980952 0 16.0533333 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#050811", points: "20.0685714 2.12985437 22.2095238 2.12985437 22.2095238 0 20.0685714 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#050811", points: "24.0838095 2.12985437 26.2247619 2.12985437 26.2247619 0 24.0838095 0" }),
                  /* @__PURE__ */ o("polygon", { fill: "#F4E92A", points: "28.0952381 2.12985437 30.24 2.12985437 30.24 0 28.0952381 0" })
                ] }),
                /* @__PURE__ */ u("g", { transform: "translate(8.9943, 0)", fill: "#FFFFFF", children: [
                  /* @__PURE__ */ o("path", { d: "M85.4285714,14.404439 C85.4285714,13.0102837 84.2895238,11.8804196 82.887619,11.8804196 C81.4857143,11.8804196 80.3504762,13.0102837 80.3504762,14.404439 C80.3504762,15.5346817 81.0971429,16.4911283 82.1257143,16.812973 L82.1257143,28.035507 L83.6495238,28.035507 L83.6495238,16.812973 C84.6819048,16.4911283 85.4285714,15.5346817 85.4285714,14.404439" }),
                  /* @__PURE__ */ o("path", { d: "M76.1904762,14.404439 C76.1904762,13.0102837 75.0514286,11.8804196 73.6495238,11.8804196 C72.247619,11.8804196 71.112381,13.0102837 71.112381,14.404439 C71.112381,15.5346817 71.8590476,16.4911283 72.887619,16.812973 L72.887619,28.035507 L74.4114286,28.035507 L74.4114286,16.812973 C75.4438095,16.4911283 76.1904762,15.5346817 76.1904762,14.404439" }),
                  /* @__PURE__ */ o("path", { d: "M17.9733333,6.86153609 C18.0380952,5.46927395 16.9561905,4.28715745 15.5580952,4.22165259 C14.1561905,4.15614774 12.967619,5.23224482 12.8990476,6.62450696 C12.8457143,7.75361376 13.5466667,8.74375939 14.5638095,9.11331279 L14.0304762,20.3237303 L15.5542857,20.3949147 L16.0838095,9.18449725 C17.127619,8.91111861 17.92,7.99064288 17.9733333,6.86153609" }),
                  /* @__PURE__ */ o("path", { d: "M8.79238095,3.59197298 C9.38285714,2.32844871 8.83428571,0.826380746 7.56190476,0.237215698 C6.29333333,-0.351949351 4.78095238,0.194050649 4.18666667,1.45757492 C3.70666667,2.48179822 3.97714286,3.6627788 4.77333333,4.38711861 L0,14.5577885 L1.38285714,15.1976914 L6.15619048,5.02740016 C7.22666667,5.16901181 8.30857143,4.61619628 8.79238095,3.59197298" })
                ] }),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M2.45333333,4.78090502 L0,6.73241958 C6.93333333,14.2650992 18.8419048,21.5789244 32.0952381,27.2570215 L31.2152381,21.4410992 L2.45333333,4.78090502",
                    fill: "#FFFFFF"
                  }
                ),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M48.4228571,33.2016817 C72.6628571,40.5287594 97.0552381,41.3678273 101.615238,28.9768079 C102.350476,26.9745555 102.96381,24.9567788 103.459048,22.9321866 L67.4057143,23.1449827 L48.4228571,33.2016817",
                    fill: "#FFFFFF"
                  }
                )
              ] })
            ] }) }) : null
          ]
        }
      )
    }
  );
}
const St = "data:image/jpeg;base64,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";
function Zi({
  width: t = "min(380px, 86vw)",
  height: e = "auto",
  mode: i = "light",
  className: r,
  style: n,
  ariaLabel: s = "The Womblator",
  decorative: c = !1,
  showTv: m = !0
}) {
  const l = v0().replace(/:/g, ""), d = `${l}-word`, p = `${l}-wood`, a = `${l}-pill`, h = `${l}-pill-border`, C = `${l}-the-pill`, k = `${l}-scanlines`, b = `${l}-crt-clip`, g = `${l}-nose-clip`, J = i === "dark";
  return /* @__PURE__ */ o(
    "div",
    {
      className: r,
      style: {
        position: "relative",
        display: "inline-block",
        width: t,
        height: e === "auto" ? void 0 : e,
        aspectRatio: m ? "480 / 96" : "384 / 96",
        overflow: "visible",
        ...n
      },
      role: c ? void 0 : "img",
      "aria-label": c ? void 0 : s,
      "aria-hidden": c ? !0 : void 0,
      children: /* @__PURE__ */ u(
        "svg",
        {
          viewBox: m ? "0 0 480 96" : "92 0 384 96",
          width: "100%",
          height: "100%",
          style: { display: "block", overflow: "visible", pointerEvents: "none" },
          "aria-hidden": "true",
          children: [
            /* @__PURE__ */ u("defs", { children: [
              /* @__PURE__ */ u("linearGradient", { id: d, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#ffffff" }),
                /* @__PURE__ */ o("stop", { offset: "48%", stopColor: J ? "#fff3c4" : "#fde047" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: J ? "#fde047" : "#f59e0b" })
              ] }),
              /* @__PURE__ */ u("linearGradient", { id: p, x1: "0%", y1: "0%", x2: "100%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#7c4d2b" }),
                /* @__PURE__ */ o("stop", { offset: "55%", stopColor: "#5c371d" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#3d2210" })
              ] }),
              /* @__PURE__ */ u("linearGradient", { id: a, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#1e4d3b" }),
                /* @__PURE__ */ o("stop", { offset: "55%", stopColor: "#133528" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#0b2219" })
              ] }),
              /* @__PURE__ */ u("linearGradient", { id: h, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#f59e0b", stopOpacity: "0.9" }),
                /* @__PURE__ */ o("stop", { offset: "50%", stopColor: "#fde68a", stopOpacity: "0.95" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#d97706", stopOpacity: "0.9" })
              ] }),
              /* @__PURE__ */ u("linearGradient", { id: C, x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                /* @__PURE__ */ o("stop", { offset: "0%", stopColor: "#c94132" }),
                /* @__PURE__ */ o("stop", { offset: "100%", stopColor: "#852016" })
              ] }),
              /* @__PURE__ */ o("clipPath", { id: b, children: /* @__PURE__ */ o("rect", { x: "10", y: "26", width: "40", height: "36", rx: "4.5" }) }),
              /* @__PURE__ */ o("clipPath", { id: g, children: /* @__PURE__ */ o("ellipse", { cx: "52.5", cy: "46.2", rx: "6.5", ry: "4.4" }) }),
              /* @__PURE__ */ o("pattern", { id: k, width: "4", height: "3", patternUnits: "userSpaceOnUse", children: /* @__PURE__ */ o("rect", { x: "0", y: "0", width: "4", height: "1.2", fill: "#000000", fillOpacity: "0.38" }) })
            ] }),
            m ? /* @__PURE__ */ u("g", { transform: "translate(0, 1) scale(1.2)", children: [
              /* @__PURE__ */ o(
                "line",
                {
                  x1: "38",
                  y1: "18",
                  x2: "20",
                  y2: "3",
                  stroke: J ? "#cbd5e1" : "#475569",
                  strokeWidth: "2.8",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ o(
                "line",
                {
                  x1: "38",
                  y1: "18",
                  x2: "56",
                  y2: "3",
                  stroke: J ? "#cbd5e1" : "#475569",
                  strokeWidth: "2.8",
                  strokeLinecap: "round"
                }
              ),
              /* @__PURE__ */ o("rect", { x: "6", y: "21", width: "68", height: "54", rx: "10", fill: "#14100d" }),
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "2",
                  y: "17",
                  width: "68",
                  height: "54",
                  rx: "10",
                  fill: `url(#${p})`,
                  stroke: "#2b2118",
                  strokeWidth: "2.5"
                }
              ),
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "8",
                  y: "24",
                  width: "44",
                  height: "40",
                  rx: "6",
                  fill: "#0b0f14",
                  stroke: "#1e1b18",
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ u("g", { clipPath: `url(#${b})`, children: [
                /* @__PURE__ */ o(
                  "image",
                  {
                    href: St,
                    x: "-4",
                    y: "9",
                    width: "140",
                    height: "140",
                    preserveAspectRatio: "xMidYMid slice"
                  }
                ),
                /* @__PURE__ */ o("rect", { x: "10", y: "26", width: "40", height: "36", fill: `url(#${k})`, opacity: "0.4" }),
                /* @__PURE__ */ o(
                  "path",
                  {
                    d: "M11 27 H36 L20 45 H11 Z",
                    fill: "#ffffff",
                    fillOpacity: "0.12"
                  }
                )
              ] }),
              /* @__PURE__ */ o("circle", { cx: "60", cy: "32", r: "3.5", fill: "#22c55e" }),
              /* @__PURE__ */ o("rect", { x: "56", y: "42", width: "8", height: "2.5", rx: "1", fill: "#14100d" }),
              /* @__PURE__ */ o("rect", { x: "56", y: "48", width: "8", height: "2.5", rx: "1", fill: "#14100d" }),
              /* @__PURE__ */ o("rect", { x: "56", y: "54", width: "8", height: "2.5", rx: "1", fill: "#14100d" }),
              /* @__PURE__ */ o(
                "ellipse",
                {
                  cx: "53.2",
                  cy: "47.2",
                  rx: "6.2",
                  ry: "4.2",
                  fill: "#000000",
                  fillOpacity: "0.35"
                }
              ),
              /* @__PURE__ */ o("g", { clipPath: `url(#${g})`, children: /* @__PURE__ */ o(
                "image",
                {
                  href: St,
                  x: "-4",
                  y: "9",
                  width: "140",
                  height: "140",
                  preserveAspectRatio: "xMidYMid slice"
                }
              ) })
            ] }) : null,
            /* @__PURE__ */ u("g", { transform: "translate(106, 0)", children: [
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "-10",
                  y: "28",
                  width: "376",
                  height: "58",
                  rx: "14",
                  fill: "#000000",
                  fillOpacity: "0.42",
                  transform: "translate(0, 3)"
                }
              ),
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "-10",
                  y: "28",
                  width: "376",
                  height: "58",
                  rx: "14",
                  fill: `url(#${a})`,
                  stroke: `url(#${h})`,
                  strokeWidth: "2"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "178",
                  y: "73",
                  textAnchor: "middle",
                  fill: "#000000",
                  fillOpacity: "0.45",
                  transform: "translate(0, 2)",
                  style: {
                    fontFamily: 'Georgia, "Times New Roman", Times, serif',
                    fontSize: 46,
                    fontWeight: 900,
                    letterSpacing: "0.03em"
                  },
                  children: "WOMBLATOR"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "178",
                  y: "73",
                  textAnchor: "middle",
                  fill: `url(#${d})`,
                  stroke: "#1c140d",
                  strokeWidth: "2",
                  strokeLinejoin: "round",
                  paintOrder: "stroke fill",
                  style: {
                    fontFamily: 'Georgia, "Times New Roman", Times, serif',
                    fontSize: 46,
                    fontWeight: 900,
                    letterSpacing: "0.03em"
                  },
                  children: "WOMBLATOR"
                }
              ),
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "141",
                  y: "12",
                  width: "74",
                  height: "22",
                  rx: "7",
                  fill: "#000000",
                  fillOpacity: "0.4",
                  transform: "translate(0, 2)"
                }
              ),
              /* @__PURE__ */ o(
                "rect",
                {
                  x: "141",
                  y: "12",
                  width: "74",
                  height: "22",
                  rx: "7",
                  fill: `url(#${C})`,
                  stroke: `url(#${h})`,
                  strokeWidth: "1.6"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "178",
                  y: "27.5",
                  textAnchor: "middle",
                  fill: "#000000",
                  fillOpacity: "0.4",
                  transform: "translate(0, 1)",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: "0.26em"
                  },
                  children: "THE"
                }
              ),
              /* @__PURE__ */ o(
                "text",
                {
                  x: "178",
                  y: "27.5",
                  textAnchor: "middle",
                  fill: "#ffffff",
                  style: {
                    fontFamily: '"Arial Black", "Impact", system-ui, sans-serif',
                    fontSize: 13,
                    fontWeight: 900,
                    letterSpacing: "0.26em"
                  },
                  children: "THE"
                }
              )
            ] })
          ]
        }
      )
    }
  );
}
function ji(t) {
  if (t !== void 0) {
    if (t === null || t === "checking") return t;
    if (typeof t == "string") {
      const e = t.trim();
      if (!e) return;
      if (e === "null") return null;
      if (e === "checking" || e === '"checking"') return "checking";
      try {
        const i = JSON.parse(e);
        return i === null || i === "checking" || typeof i == "object" ? i : void 0;
      } catch {
        return;
      }
    }
    return t;
  }
}
const vi = ({
  user: t,
  onClick: e,
  signInLabel: i = "Sign in",
  checkingLabel: r = "Checking auth…"
}) => {
  var F, w;
  const [n, s] = M(!1), [c, m] = M(!1), l = j(null), d = c0(() => ji(t), [t]), p = d === "checking", a = d && typeof d == "object" ? d : null;
  if (Q(() => {
    m(!1);
  }, [a == null ? void 0 : a.photoURL]), Q(() => {
    var v;
    if (!p || !l.current || typeof window < "u" && ((v = window.matchMedia) == null ? void 0 : v.call(window, "(prefers-reduced-motion: reduce)").matches)) return;
    const ee = Xe.to(l.current, {
      rotation: 360,
      duration: 0.9,
      repeat: -1,
      ease: "none",
      transformOrigin: "50% 50%"
    });
    return () => {
      ee.kill();
    };
  }, [p]), d === void 0)
    return null;
  const h = !!(a && (a.email || a.displayName || a.photoURL)), C = ((F = a == null ? void 0 : a.displayName) == null ? void 0 : F.trim()) || "", k = ((w = a == null ? void 0 : a.email) == null ? void 0 : w.trim()) || "", b = p ? r : h ? C || k || "Account" : i, g = h && C && k ? k : "", J = (C[0] || k[0] || "U").toUpperCase();
  return /* @__PURE__ */ u(
    "button",
    {
      type: "button",
      "data-hero-auth": "",
      disabled: p,
      onMouseEnter: () => {
        p || s(!0);
      },
      onMouseLeave: () => s(!1),
      onClick: () => {
        p || e == null || e(h);
      },
      "aria-label": p ? r : h ? `Account: ${b}${g ? ` (${g})` : ""}` : i,
      title: g ? `${b} (${g})` : b,
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        gap: "0.65rem",
        width: "100%",
        padding: "0.65rem 0.9rem",
        borderRadius: "10px",
        backgroundColor: n && !p ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
        border: "none",
        color: n && !p ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
        fontWeight: 600,
        fontSize: "0.92rem",
        lineHeight: 1.3,
        textAlign: "left",
        opacity: p ? 0.85 : 1,
        boxShadow: n && !p ? "0 6px 16px rgba(0, 0, 0, 0.18)" : "0 2px 8px rgba(0, 0, 0, 0.08)",
        cursor: p ? "default" : e ? "pointer" : "default",
        boxSizing: "border-box",
        transition: "background-color 0.15s ease, color 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease"
      },
      children: [
        p ? /* @__PURE__ */ o(
          "svg",
          {
            ref: l,
            width: "18",
            height: "18",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2.2",
            strokeLinecap: "round",
            "aria-hidden": "true",
            style: { flexShrink: 0, display: "block" },
            children: /* @__PURE__ */ o("path", { d: "M21 12a9 9 0 1 1-6.219-8.56" })
          }
        ) : h ? /* @__PURE__ */ o(
          "span",
          {
            style: {
              width: "68px",
              height: "68px",
              borderRadius: "50%",
              overflow: "hidden",
              flexShrink: 0,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: n ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
              color: n ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
              fontSize: "1.6rem",
              fontWeight: 700,
              transition: "background-color 0.15s ease, color 0.15s ease"
            },
            children: a != null && a.photoURL && !c ? /* @__PURE__ */ o(
              "img",
              {
                src: a.photoURL,
                alt: b,
                onError: () => m(!0),
                style: {
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  display: "block"
                }
              }
            ) : /* @__PURE__ */ o("span", { "aria-hidden": "true", children: J })
          }
        ) : /* @__PURE__ */ u(
          "svg",
          {
            width: "18",
            height: "18",
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "2",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            "aria-hidden": "true",
            style: { flexShrink: 0, display: "block" },
            children: [
              /* @__PURE__ */ o("path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" }),
              /* @__PURE__ */ o("circle", { cx: "12", cy: "7", r: "4" })
            ]
          }
        ),
        /* @__PURE__ */ u(
          "span",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              minWidth: 0,
              flex: 1
            },
            children: [
              /* @__PURE__ */ o(
                "span",
                {
                  style: {
                    fontSize: "1.84rem",
                    lineHeight: 1.15,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: b
                }
              ),
              g ? /* @__PURE__ */ o(
                "span",
                {
                  style: {
                    fontSize: "0.76rem",
                    fontWeight: 500,
                    opacity: 0.72,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: g
                }
              ) : null
            ]
          }
        )
      ]
    }
  );
}, Et = "mf:hero-menu-phase:";
function zi(t) {
  if (typeof document > "u") return t;
  const e = document.createElement("textarea");
  return e.innerHTML = t, e.value;
}
function Gi(t, e) {
  const i = e.replace(/\/+$/, "");
  let r = `${i}/`;
  if (t)
    if (t.startsWith("/"))
      r = `${i}${t}`;
    else
      try {
        const n = new URL(t);
        n.hostname === "localhost" || n.hostname === "127.0.0.1" || n.hostname === "modern-publishing.pro" ? r = `${i}${n.pathname}${n.search}${n.hash}` : r = t;
      } catch {
        r = t;
      }
  try {
    const n = new URL(r);
    return n.searchParams.has("read") || n.searchParams.set("read", "1"), n.toString();
  } catch {
    return r.includes("?") ? `${r}&read=1` : `${r}?read=1`;
  }
}
function Yi(t, e) {
  const i = Array.isArray(t) ? t : t && typeof t == "object" && Array.isArray(t.books) ? t.books : null;
  return i ? i.map((r) => {
    if (!r || typeof r != "object") return null;
    const n = r;
    if (typeof n.id != "number") return null;
    const s = typeof n.title == "string" ? n.title : n.title && typeof n.title == "object" && typeof n.title.rendered == "string" ? n.title.rendered : "", c = typeof n.path == "string" && n.path ? n.path : typeof n.link == "string" ? n.link : "";
    return !s || !c ? null : {
      id: n.id,
      title: zi(s),
      url: Gi(c, e),
      modified: typeof n.modified == "string" ? n.modified : ""
    };
  }).filter((r) => r !== null).sort((r, n) => new Date(n.modified).getTime() - new Date(r.modified).getTime()).slice(0, 5) : [];
}
function Hi(t, e) {
  const i = e.replace(/\/+$/, ""), r = `${i}/wp-json/wp/v2/book?orderby=modified&order=desc&per_page=5&_fields=id,title,link,modified`;
  return t === "publishing" ? [
    r,
    "/wp-content/plugins/mwp-flash/dist/publishing-books.json",
    "/publishing-books.json"
  ] : [
    "/flash/publishing-books.json",
    "/publishing-books.json",
    "/wp-content/plugins/mwp-flash/dist/publishing-books.json",
    r,
    `${i}/publishing-books.json`
  ];
}
const Pi = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  gap: 0,
  padding: "1.5rem 1rem 4.75rem",
  background: "#ffffff",
  fontFamily: 'var(--mpw-font-sans, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif)',
  boxSizing: "border-box",
  userSelect: "none"
};
function Ki() {
  if (typeof window > "u") return "techstack";
  const { hostname: t, port: e } = window.location;
  return e === "3830" || t === "modern-flash.pro" || t.endsWith(".modern-flash.pro") ? "flash" : e === "8080" || e === "8081" || t === "modern-wordpress.pro" || t.endsWith(".modern-wordpress.pro") ? "wordpress" : e === "8083" || t === "modern-publishing.pro" || t.endsWith(".modern-publishing.pro") ? "publishing" : "techstack";
}
const Bi = ({
  property: t,
  autoPlay: e = !1,
  loop: i = !0,
  speed: r = 1,
  authUser: n = null,
  onComplete: s,
  onExit: c,
  onNavigate: m
}) => {
  var B;
  const l = t ?? Ki(), d = j(null), p = j(null), a = j(null), h = j(null), C = j(null), k = j(!1), [b, g] = M(!1), [J, F] = M(!1), [w, q] = M(!1), [ee, v] = M(!1), [oe, Y] = M(!1), [X, H] = M(!1), [z, _] = M(!1), [D, G] = M(!1), [ie, se] = M(!1), [ce, ye] = M(!1), [V, Ye] = M(!1), [He, e0] = M(!1), [Pe, Se] = M(!1), [fe, Ee] = M(!1), [ve, K] = M(null), [Je, Ie] = M(null), [ze, Ke] = M([]), [Me, Fe] = M(!1), [Qe, Te] = M(!1), [$, ke] = M("root"), [U, xe] = M(() => {
    if (typeof window > "u") return "idle";
    try {
      return window.localStorage.getItem(
        `${Et}${l}`
      ) === "menu" ? "menu" : "idle";
    } catch {
      return "idle";
    }
  }), [te, Be] = M(!1), Ze = le(
    (f) => {
      if (xe(f), f === "idle" && ke("root"), !(typeof window > "u"))
        try {
          window.localStorage.setItem(
            `${Et}${l}`,
            f
          );
        } catch {
        }
    },
    [l]
  ), de = typeof window < "u" && (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1" || window.location.hostname.endsWith(".local")), Ve = de ? "http://localhost:3830/poker-dice" : "https://modern-flash.pro/poker-dice", t0 = de ? "http://localhost:3840/" : "https://modern-techstack.pro/", Ae = de ? "http://localhost:3840/dashboard" : "https://modern-techstack.pro/dashboard", De = typeof window < "u" && window.location.origin ? window.location.origin.replace(/\/$/, "") : "", o0 = l === "publishing" ? `${De || "https://modern-publishing.pro"}/account/` : l === "wordpress" ? `${De || "https://modern-wordpress.pro"}/account/` : de ? "http://localhost:3840/account" : "https://modern-techstack.pro/account", i0 = l === "publishing" ? `${De || "https://modern-publishing.pro"}/sign-in/` : l === "wordpress" ? `${De || "https://modern-wordpress.pro"}/account/` : de ? "http://localhost:3840/login" : "https://modern-techstack.pro/login", n0 = de ? "http://localhost:3830/" : "https://modern-flash.pro/", qe = de ? "http://localhost:8080/" : "https://modern-wordpress.pro/", Ge = de ? "http://localhost:8080/free/" : "https://modern-wordpress.pro/free/", _e = de ? "http://localhost:3830/gpx-route" : "https://modern-flash.pro/gpx-route", r0 = de ? "http://localhost:8081/" : "https://govmint.modern-wordpress.pro/", Ne = de ? "http://localhost:8083/" : "https://modern-publishing.pro/", L = de ? "http://localhost:3830/womblator" : "https://modern-flash.pro/womblator", R = de ? "http://localhost:3830/timemachine" : "https://modern-flash.pro/timemachine", S = de ? "http://localhost:3830/tv" : "https://modern-flash.pro/tv";
  Q(() => {
    var Re;
    const f = d.current;
    if (!f) return;
    if (typeof window < "u" && ((Re = window.matchMedia) == null ? void 0 : Re.call(window, "(prefers-reduced-motion: reduce)").matches)) {
      s == null || s();
      return;
    }
    const we = Xe.context(() => {
      const me = f.querySelector("[data-hero-chevron]");
      if (s == null || s(), me) {
        const ue = Xe.timeline({
          repeat: i ? -1 : 0,
          paused: !e
        });
        ue.timeScale(r > 0 ? r : 1), ue.to(me, {
          y: 5,
          duration: 0.9,
          yoyo: !0,
          repeat: 1,
          ease: "sine.inOut"
        }), C.current = ue;
      }
    }, d);
    return () => {
      we.revert();
    };
  }, [e, i, r, s]), Q(() => {
    var W, we, Re;
    const f = r > 0 ? r : 1;
    (W = C.current) == null || W.timeScale(f), e ? (we = C.current) == null || we.play() : (Re = C.current) == null || Re.pause();
  }, [e, r]);
  const A = le(() => {
    U !== "idle" || te || Ze("menu");
  }, [U, te, Ze]), y = le(() => {
    s == null || s(), !(k.current || te) && (k.current = !0, Ze("menu"));
  }, [te, s, Ze]);
  Q(() => {
    var Re;
    if (!e || U !== "idle" || te || k.current)
      return;
    const f = p.current;
    if (!f) return;
    if (typeof window < "u" && ((Re = window.matchMedia) == null ? void 0 : Re.call(window, "(prefers-reduced-motion: reduce)").matches)) {
      y();
      return;
    }
    const we = Xe.context(() => {
      const me = f.querySelector("[data-logo-icon]"), ue = f.querySelector("[data-logo-leading]"), be = f.querySelector("[data-logo-trailing]");
      me && Xe.set(me, { autoAlpha: 0, scale: 0.45, rotation: -18, x: -36 }), ue && Xe.set(ue, {
        autoAlpha: 0,
        y: -22,
        x: 24,
        letterSpacing: "0.18em"
      }), be && Xe.set(be, { autoAlpha: 0, y: 26, x: 32, scale: 0.88 });
      const Le = Xe.timeline({
        onComplete: () => {
          y();
        }
      });
      Le.timeScale(r > 0 ? r : 1), me && Le.to(
        me,
        {
          autoAlpha: 1,
          scale: 1,
          rotation: 0,
          x: 0,
          duration: 0.65,
          ease: "elastic.out(1.15, 0.45)"
        },
        0
      ), ue && Le.to(
        ue,
        {
          autoAlpha: 1,
          y: 0,
          x: 0,
          letterSpacing: "0.02em",
          duration: 0.5,
          ease: "power3.out"
        },
        0.12
      ), be && Le.to(
        be,
        {
          autoAlpha: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration: 0.58,
          ease: "back.out(1.4)"
        },
        0.22
      ), Le.to({}, { duration: 1.5 }), ue && Le.to(ue, {
        autoAlpha: 0,
        y: -18,
        x: 18,
        duration: 0.28,
        ease: "power2.in"
      }), be && Le.to(
        be,
        {
          autoAlpha: 0,
          y: 20,
          x: 24,
          duration: 0.28,
          ease: "power2.in"
        },
        "<0.05"
      ), me && Le.to(
        me,
        {
          autoAlpha: 0,
          scale: 0.6,
          rotation: 14,
          x: -24,
          duration: 0.3,
          ease: "power2.in"
        },
        "<0.06"
      );
    }, p);
    return () => {
      we.revert();
    };
  }, [e, y, te, U, r]), Q(() => {
    if (U !== "menu" || Qe) return;
    let f = !1;
    const W = new AbortController();
    Fe(!0);
    const we = Hi(l, Ne);
    return (async () => {
      for (const me of we) {
        if (f) return;
        const ue = new AbortController(), be = () => ue.abort();
        W.signal.addEventListener("abort", be, { once: !0 });
        const Le = window.setTimeout(() => ue.abort(), 3e3);
        try {
          const L0 = await fetch(me, { signal: ue.signal });
          if (!L0.ok) continue;
          const Y0 = await L0.json(), u0 = Yi(Y0, Ne);
          if (u0.length > 0 && !f) {
            Ke(u0), Te(!0);
            return;
          }
        } catch {
        } finally {
          window.clearTimeout(Le), W.signal.removeEventListener("abort", be);
        }
      }
      f || Te(!0);
    })().finally(() => {
      f || Fe(!1);
    }), () => {
      f = !0, W.abort();
    };
  }, [U, Qe, Ne, l]), Q(() => {
    var Re;
    if (U !== "menu" || te) return;
    const f = a.current;
    if (!f || typeof window < "u" && ((Re = window.matchMedia) == null ? void 0 : Re.call(window, "(prefers-reduced-motion: reduce)").matches)) return;
    const we = Xe.context(() => {
      const me = Xe.timeline();
      if (me.timeScale(r > 0 ? r : 1), $ === "root") {
        const ue = f.querySelectorAll(
          "[data-hero-auth], [data-menu-techstack], [data-menu-dashboard], [data-menu-share], [data-hero-explore]"
        ), be = f.querySelector("[data-menu-nested-wrap]"), Le = f.querySelectorAll("[data-menu-nested-item]");
        ue.length > 0 && me.fromTo(
          ue,
          { autoAlpha: 0, y: -10 },
          { autoAlpha: 1, y: 0, duration: 0.24, ease: "power2.out" },
          0
        ), be && me.fromTo(
          be,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.16, ease: "power1.out" },
          0.05
        ), Le.length > 0 && me.fromTo(
          Le,
          {
            autoAlpha: 0,
            y: -12,
            scaleY: 0.92,
            transformOrigin: "top center"
          },
          {
            autoAlpha: 1,
            y: 0,
            scaleY: 1,
            duration: 0.28,
            stagger: 0.07,
            ease: "back.out(1.4)"
          },
          be ? "<0.03" : ">"
        );
      } else {
        const ue = f.querySelector("[data-menu-sub-top]"), be = f.querySelector("[data-menu-sub-wrap]"), Le = f.querySelectorAll("[data-menu-sub-item]");
        ue && me.fromTo(
          ue,
          { autoAlpha: 0, y: -10 },
          { autoAlpha: 1, y: 0, duration: 0.22, ease: "power2.out" },
          0
        ), be && me.fromTo(
          be,
          { autoAlpha: 0 },
          { autoAlpha: 1, duration: 0.15, ease: "power1.out" },
          0.05
        ), Le.length > 0 && me.fromTo(
          Le,
          {
            autoAlpha: 0,
            x: 14,
            scale: 0.96
          },
          {
            autoAlpha: 1,
            x: 0,
            scale: 1,
            duration: 0.26,
            stagger: 0.06,
            ease: "back.out(1.3)"
          },
          0.07
        );
      }
    }, a);
    return () => {
      we.revert();
    };
  }, [te, U, r, $]);
  const x = le(
    (f) => {
      (m == null ? void 0 : m(f)) !== !0 && typeof window < "u" && window.location.assign(f);
    },
    [m]
  ), I = le(
    (f, W) => {
      f.metaKey || f.ctrlKey || f.shiftKey || f.altKey || f.button !== 0 || (f.preventDefault(), x(W));
    },
    [x]
  ), T = le(() => {
    var Re;
    if (te) return;
    Be(!0);
    const f = () => {
      c == null || c();
    };
    if (typeof window < "u" && ((Re = window.matchMedia) == null ? void 0 : Re.call(window, "(prefers-reduced-motion: reduce)").matches)) {
      f();
      return;
    }
    const we = Xe.timeline({
      onComplete: f
    });
    a.current && we.to(
      a.current,
      {
        opacity: 0,
        scale: 0.84,
        y: 12,
        duration: 0.25,
        ease: "power2.in"
      },
      0
    ), h.current && we.to(
      h.current,
      {
        opacity: 0,
        y: 16,
        duration: 0.22,
        ease: "power2.in"
      },
      0
    ), p.current && we.to(
      p.current,
      {
        scale: 0.03,
        y: -140,
        opacity: 0,
        duration: 0.52,
        ease: "power3.in"
      },
      0.08
    );
  }, [te, c]);
  return Q(() => {
    if (U !== "menu" || te) return;
    const f = (W) => {
      W.key === "Escape" && (W.preventDefault(), $ !== "root" ? ke("root") : T());
    };
    return window.addEventListener("keydown", f), () => window.removeEventListener("keydown", f);
  }, [T, te, U, $]), /* @__PURE__ */ u("div", { ref: d, style: Pi, children: [
    /* @__PURE__ */ o(
      "div",
      {
        ref: p,
        role: "button",
        tabIndex: 0,
        "aria-label": "Open menu",
        onClick: A,
        onKeyDown: (f) => {
          (f.key === "Enter" || f.key === " ") && (f.preventDefault(), A());
        },
        style: {
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          cursor: "pointer",
          touchAction: "manipulation",
          flexShrink: 1,
          opacity: U === "menu" ? 0 : 1,
          visibility: U === "menu" ? "hidden" : "visible",
          pointerEvents: U === "menu" ? "none" : "auto"
        },
        children: /* @__PURE__ */ o(
          C1,
          {
            property: l,
            mode: "dark",
            color: "var(--mpw-color-charcoal-1, #1e1e1e)",
            size: 32
          }
        )
      }
    ),
    U === "menu" ? /* @__PURE__ */ o(
      "div",
      {
        role: "presentation",
        onClick: () => {
          $ !== "root" ? ke("root") : Ze("idle");
        },
        style: {
          position: "absolute",
          inset: 0,
          zIndex: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "1.5rem 1rem",
          backgroundColor: "transparent"
        },
        children: /* @__PURE__ */ u(
          "div",
          {
            ref: a,
            role: "menu",
            "aria-label": $ === "flash" ? "Modern Flash Menu" : $ === "wordpress" ? "Modern WordPress Menu" : $ === "publishing" ? "Modern Publishing Menu" : "Modern Techstack Menu",
            onClick: (f) => f.stopPropagation(),
            style: {
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.75rem",
              width: "min(340px, 86vw)",
              maxHeight: "100%",
              overflowY: "auto",
              padding: "0.5rem 0.25rem",
              backgroundColor: "transparent",
              color: "var(--mpw-color-charcoal-1, #1e1e1e)",
              textAlign: "center",
              boxSizing: "border-box"
            },
            children: [
              /* @__PURE__ */ o(
                vi,
                {
                  user: n,
                  onClick: (f) => x(f ? o0 : i0)
                }
              ),
              $ === "root" ? /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.45rem",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ u(
                    "button",
                    {
                      type: "button",
                      role: "menuitem",
                      "aria-haspopup": "menu",
                      "aria-expanded": !1,
                      "data-menu-techstack": "",
                      onMouseEnter: () => F(!0),
                      onMouseLeave: () => F(!1),
                      onClick: () => {
                        F(!1), ke("techstack");
                      },
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "0.65rem",
                        width: "100%",
                        padding: "0.65rem 0.9rem",
                        borderRadius: "10px",
                        backgroundColor: J ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                        border: J ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                        color: J ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                        fontWeight: 600,
                        fontSize: "0.92rem",
                        lineHeight: 1.3,
                        textAlign: "left",
                        cursor: "pointer",
                        boxSizing: "border-box",
                        transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                      },
                      children: [
                        /* @__PURE__ */ u(
                          "span",
                          {
                            style: {
                              display: "inline-flex",
                              alignItems: "center",
                              gap: "0.55rem"
                            },
                            children: [
                              /* @__PURE__ */ o(
                                "svg",
                                {
                                  width: "34",
                                  height: "34",
                                  viewBox: "0 0 512 512",
                                  "aria-hidden": "true",
                                  style: {
                                    flexShrink: 0,
                                    display: "block",
                                    color: J ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                    transition: "color 0.15s ease"
                                  },
                                  children: /* @__PURE__ */ o(
                                    "path",
                                    {
                                      d: "M161.751395,427.200037 C135.600655,427.200037 113.239878,417.977795 94.6690616,399.533312 C76.0982461,381.088828 66.8760043,358.72805 66.9998013,332.450978 C66.9998013,309.332208 74.2032649,289.182241 88.6051218,272.001078 C103.006979,254.819916 121.072466,244.018523 142.801583,239.5969 L142.801583,278.823011 C131.684361,282.612973 122.588451,289.434905 115.513855,299.288808 C108.439258,309.142709 104.90196,320.196767 104.90196,332.450978 C104.90196,348.242488 110.460571,361.696854 121.577794,372.814077 C132.695018,383.9313 146.086217,389.426745 161.751395,389.300413 C177.416573,389.174081 190.870939,383.61547 202.114495,372.624579 C213.358049,361.633688 218.853495,348.242488 218.600831,332.450978 L218.600831,313.501166 L330.025724,313.501166 C332.552365,310.72186 335.647501,308.447883 339.311132,306.679234 C342.974762,304.910585 346.954223,304.026261 351.249512,304.026261 C359.208433,304.026261 365.904034,306.805566 371.336313,312.364178 C376.768593,317.922789 379.547898,324.61839 379.67423,332.450978 C379.800562,340.283567 377.021257,346.979167 371.336313,352.537779 C365.65137,358.09639 358.955769,360.875695 351.249512,360.875695 C346.827891,360.875695 342.785264,359.991371 339.121633,358.222722 C335.458003,356.454073 332.426033,354.180095 330.025724,351.40079 L254.605473,351.40079 C250.18385,373.256239 239.382457,391.321727 222.201295,405.597251 C205.020132,419.999109 184.870166,427.200037 161.751395,427.200037 Z M351.249512,427.202572 C333.563022,427.202572 317.518848,422.84158 303.116991,414.124667 C288.715134,405.407754 277.471579,393.9747 269.386326,379.825508 L320.171821,379.825508 C324.593444,382.983809 329.457229,385.384119 334.763177,387.026436 C340.069124,388.668752 345.564569,389.426745 351.249512,389.300413 C367.041022,389.300413 380.495389,383.741802 391.612612,372.624579 C402.729835,361.507356 408.22528,348.116156 408.098948,332.450978 C407.972616,316.785801 402.414004,303.331434 391.423114,292.087879 C380.432223,280.844324 367.041022,275.348878 351.249512,275.601543 C344.932909,275.601543 339.058467,276.485867 333.626188,278.254516 C328.193909,280.023166 323.140625,282.612973 318.466338,286.023939 L260.858911,189.948394 C254.16331,188.685073 248.604699,185.526771 244.183076,180.473488 C239.761454,175.420204 237.550642,169.229933 237.550642,161.902672 C237.550642,153.943751 240.329948,147.248151 245.888559,141.815872 C251.447171,136.383592 258.142771,133.604287 265.97536,133.477955 C273.807949,133.351622 280.503549,136.130928 286.062161,141.815872 C291.620772,147.500815 294.400078,154.196416 294.400078,161.902672 L294.400078,165.882132 C294.400078,166.892789 294.084247,168.282442 293.452587,170.051091 L334.573679,239.217904 C337.10032,238.586243 339.81646,238.207247 342.722098,238.080916 C345.627735,237.954584 348.470207,237.828252 351.249512,237.70192 C377.400253,237.70192 399.761031,246.924161 418.331846,265.368645 C436.77633,283.93946 445.998571,306.300238 445.998571,332.450978 C445.998571,358.601718 436.77633,380.962496 418.331846,399.533312 C399.887363,418.104127 377.526585,427.326369 351.249512,427.202572 Z M161.751395,360.875695 C153.792474,360.875695 147.096874,358.09639 141.664594,352.537779 C136.232316,346.979167 133.45301,340.283567 133.326678,332.450978 C133.326678,325.502713 135.537489,319.50194 139.959111,314.448657 C144.380734,309.395374 149.749847,306.11074 156.066452,304.594755 L200.598509,230.690489 C191.502599,222.099907 184.301671,211.86701 178.995724,199.991794 C173.689777,188.116579 171.099969,175.420204 171.226301,161.902672 C171.226301,135.751932 180.448543,113.391154 198.893026,94.8203385 C217.337509,76.2495229 239.698288,67.0272813 265.97536,67.1510782 C292.252432,67.2799454 314.61321,76.5021872 333.057694,94.8203385 C351.502177,113.391154 360.724419,135.751932 360.724419,161.902672 L322.824796,161.902672 C322.824796,146.111163 317.266184,132.656796 306.148961,121.539573 C295.031738,110.42235 281.640538,104.926905 265.97536,105.053237 C250.310182,105.179569 236.918982,110.73818 225.801759,121.729071 C214.684536,132.719962 209.125924,146.111163 209.125924,161.902672 C209.125924,175.420204 213.231717,187.358586 221.443303,197.717816 C229.654888,208.077047 240.077284,214.583148 252.710491,217.236123 L188.849626,323.923562 C189.481287,325.56588 189.860283,327.018699 189.986615,328.28202 C190.112947,329.54534 190.176113,330.934993 190.176113,332.450978 C190.176113,340.409899 187.396807,347.105499 181.838195,352.537779 C176.279585,357.970058 169.583984,360.749363 161.751395,360.875695 Z",
                                      fill: "currentColor",
                                      fillRule: "nonzero"
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ o("span", { children: "Modern Techstack" })
                            ]
                          }
                        ),
                        /* @__PURE__ */ o(
                          "svg",
                          {
                            width: "14",
                            height: "14",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2.2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            style: {
                              flexShrink: 0,
                              opacity: J ? 0.55 : 0.9
                            },
                            children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                          }
                        )
                      ]
                    }
                  )
                }
              ) : $ === "techstack" ? /* @__PURE__ */ u(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.75rem",
                    width: "100%"
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-top": "",
                        style: {
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "stretch",
                          gap: "0.45rem",
                          width: "100%"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "data-menu-techstack-back": "",
                              onMouseEnter: () => Ee(!0),
                              onMouseLeave: () => Ee(!1),
                              onClick: () => {
                                Ee(!1), ke("root");
                              },
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                gap: "0.35rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: fe ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: fe ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.4",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                      transition: "color 0.15s ease"
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "15 18 9 12 15 6" })
                                  }
                                ),
                                /* @__PURE__ */ o("span", { children: "Back" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              onMouseEnter: () => F(!0),
                              onMouseLeave: () => F(!1),
                              onClick: () => x(t0),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flex: 1,
                                minWidth: 0,
                                gap: "0.5rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: J ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: J ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: J ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      minWidth: 0
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "28",
                                          height: "28",
                                          viewBox: "0 0 512 512",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: J ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ o(
                                            "path",
                                            {
                                              d: "M161.751395,427.200037 C135.600655,427.200037 113.239878,417.977795 94.6690616,399.533312 C76.0982461,381.088828 66.8760043,358.72805 66.9998013,332.450978 C66.9998013,309.332208 74.2032649,289.182241 88.6051218,272.001078 C103.006979,254.819916 121.072466,244.018523 142.801583,239.5969 L142.801583,278.823011 C131.684361,282.612973 122.588451,289.434905 115.513855,299.288808 C108.439258,309.142709 104.90196,320.196767 104.90196,332.450978 C104.90196,348.242488 110.460571,361.696854 121.577794,372.814077 C132.695018,383.9313 146.086217,389.426745 161.751395,389.300413 C177.416573,389.174081 190.870939,383.61547 202.114495,372.624579 C213.358049,361.633688 218.853495,348.242488 218.600831,332.450978 L218.600831,313.501166 L330.025724,313.501166 C332.552365,310.72186 335.647501,308.447883 339.311132,306.679234 C342.974762,304.910585 346.954223,304.026261 351.249512,304.026261 C359.208433,304.026261 365.904034,306.805566 371.336313,312.364178 C376.768593,317.922789 379.547898,324.61839 379.67423,332.450978 C379.800562,340.283567 377.021257,346.979167 371.336313,352.537779 C365.65137,358.09639 358.955769,360.875695 351.249512,360.875695 C346.827891,360.875695 342.785264,359.991371 339.121633,358.222722 C335.458003,356.454073 332.426033,354.180095 330.025724,351.40079 L254.605473,351.40079 C250.18385,373.256239 239.382457,391.321727 222.201295,405.597251 C205.020132,419.999109 184.870166,427.200037 161.751395,427.200037 Z M351.249512,427.202572 C333.563022,427.202572 317.518848,422.84158 303.116991,414.124667 C288.715134,405.407754 277.471579,393.9747 269.386326,379.825508 L320.171821,379.825508 C324.593444,382.983809 329.457229,385.384119 334.763177,387.026436 C340.069124,388.668752 345.564569,389.426745 351.249512,389.300413 C367.041022,389.300413 380.495389,383.741802 391.612612,372.624579 C402.729835,361.507356 408.22528,348.116156 408.098948,332.450978 C407.972616,316.785801 402.414004,303.331434 391.423114,292.087879 C380.432223,280.844324 367.041022,275.348878 351.249512,275.601543 C344.932909,275.601543 339.058467,276.485867 333.626188,278.254516 C328.193909,280.023166 323.140625,282.612973 318.466338,286.023939 L260.858911,189.948394 C254.16331,188.685073 248.604699,185.526771 244.183076,180.473488 C239.761454,175.420204 237.550642,169.229933 237.550642,161.902672 C237.550642,153.943751 240.329948,147.248151 245.888559,141.815872 C251.447171,136.383592 258.142771,133.604287 265.97536,133.477955 C273.807949,133.351622 280.503549,136.130928 286.062161,141.815872 C291.620772,147.500815 294.400078,154.196416 294.400078,161.902672 L294.400078,165.882132 C294.400078,166.892789 294.084247,168.282442 293.452587,170.051091 L334.573679,239.217904 C337.10032,238.586243 339.81646,238.207247 342.722098,238.080916 C345.627735,237.954584 348.470207,237.828252 351.249512,237.70192 C377.400253,237.70192 399.761031,246.924161 418.331846,265.368645 C436.77633,283.93946 445.998571,306.300238 445.998571,332.450978 C445.998571,358.601718 436.77633,380.962496 418.331846,399.533312 C399.887363,418.104127 377.526585,427.326369 351.249512,427.202572 Z M161.751395,360.875695 C153.792474,360.875695 147.096874,358.09639 141.664594,352.537779 C136.232316,346.979167 133.45301,340.283567 133.326678,332.450978 C133.326678,325.502713 135.537489,319.50194 139.959111,314.448657 C144.380734,309.395374 149.749847,306.11074 156.066452,304.594755 L200.598509,230.690489 C191.502599,222.099907 184.301671,211.86701 178.995724,199.991794 C173.689777,188.116579 171.099969,175.420204 171.226301,161.902672 C171.226301,135.751932 180.448543,113.391154 198.893026,94.8203385 C217.337509,76.2495229 239.698288,67.0272813 265.97536,67.1510782 C292.252432,67.2799454 314.61321,76.5021872 333.057694,94.8203385 C351.502177,113.391154 360.724419,135.751932 360.724419,161.902672 L322.824796,161.902672 C322.824796,146.111163 317.266184,132.656796 306.148961,121.539573 C295.031738,110.42235 281.640538,104.926905 265.97536,105.053237 C250.310182,105.179569 236.918982,110.73818 225.801759,121.729071 C214.684536,132.719962 209.125924,146.111163 209.125924,161.902672 C209.125924,175.420204 213.231717,187.358586 221.443303,197.717816 C229.654888,208.077047 240.077284,214.583148 252.710491,217.236123 L188.849626,323.923562 C189.481287,325.56588 189.860283,327.018699 189.986615,328.28202 C190.112947,329.54534 190.176113,330.934993 190.176113,332.450978 C190.176113,340.409899 187.396807,347.105499 181.838195,352.537779 C176.279585,357.970058 169.583984,360.749363 161.751395,360.875695 Z",
                                              fill: "currentColor",
                                              fillRule: "nonzero"
                                            }
                                          )
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "Modern Techstack" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: J ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-wrap": "",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "0.25rem",
                          boxSizing: "border-box",
                          width: "100%"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "aria-haspopup": "menu",
                              "aria-expanded": !1,
                              "data-menu-sub-item": "",
                              onMouseEnter: () => _(!0),
                              onMouseLeave: () => _(!1),
                              onClick: () => {
                                _(!1), ke("wordpress");
                              },
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.65rem",
                                width: "100%",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: z ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: z ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: z ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontFamily: "inherit",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.55rem"
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "34",
                                          height: "34",
                                          viewBox: "0 0 512 512",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: z ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ o(
                                            "path",
                                            {
                                              d: "M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",
                                              fill: "currentColor",
                                              fillRule: "nonzero"
                                            }
                                          )
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "WordPress" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: z ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "aria-haspopup": "menu",
                              "aria-expanded": !1,
                              "data-menu-sub-item": "",
                              onMouseEnter: () => G(!0),
                              onMouseLeave: () => G(!1),
                              onClick: () => {
                                G(!1), ke("publishing");
                              },
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.65rem",
                                width: "100%",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: D ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: D ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: D ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.55rem"
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "34",
                                          height: "34",
                                          viewBox: "0 0 100 100",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: D ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ u("g", { transform: "translate(23.3334, 28.6668)", fill: "currentColor", children: [
                                            /* @__PURE__ */ o("path", { d: "M0,0 L14.66685,0 C20.53359,0 25.33365,4.80006 25.33365,10.6668 L25.33365,42.6672 C22.40028,41.06718 18.6669,40.0005 14.66685,40.0005 L0,40.0005 L0,0 Z" }),
                                            /* @__PURE__ */ o("path", { d: "M53.334,0 L38.66715,0 C32.80041,0 28.00035,4.80006 28.00035,10.6668 L28.00035,42.6672 C30.93372,41.06718 34.6671,40.0005 38.66715,40.0005 L53.334,40.0005 L53.334,0 Z" })
                                          ] })
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "Publishing" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: D ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "aria-haspopup": "menu",
                              "aria-expanded": !1,
                              "data-menu-sub-item": "",
                              onMouseEnter: () => H(!0),
                              onMouseLeave: () => H(!1),
                              onClick: () => {
                                H(!1), ke("flash");
                              },
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.65rem",
                                width: "100%",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: X ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: X ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: X ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.55rem"
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "34",
                                          height: "34",
                                          viewBox: "0 0 512 512",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: X ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ o("g", { transform: "translate(157.4094, 52.4107)", fill: "currentColor", children: /* @__PURE__ */ o("polygon", { points: "158.526963 14.2437785 112.614165 156.068734 195.038135 156.068734 43.1846748 412.893369 86.466182 200.551267 3.74341148 200.551267 80.7438896 14.2437785" }) })
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "Flash" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: X ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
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
              ) : $ === "flash" ? /* @__PURE__ */ u(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.55rem",
                    width: "100%"
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-top": "",
                        style: {
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "stretch",
                          gap: "0.45rem",
                          width: "100%"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "data-menu-flash-back": "",
                              onMouseEnter: () => Ee(!0),
                              onMouseLeave: () => Ee(!1),
                              onClick: () => {
                                Ee(!1), ke("techstack");
                              },
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                gap: "0.35rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: fe ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: fe ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.4",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                      transition: "color 0.15s ease"
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "15 18 9 12 15 6" })
                                  }
                                ),
                                /* @__PURE__ */ o("span", { children: "Back" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              onMouseEnter: () => H(!0),
                              onMouseLeave: () => H(!1),
                              onClick: () => x(n0),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flex: 1,
                                minWidth: 0,
                                gap: "0.5rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: X ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: X ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: X ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      minWidth: 0
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "28",
                                          height: "28",
                                          viewBox: "0 0 512 512",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: X ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ o("g", { transform: "translate(157.4094, 52.4107)", fill: "currentColor", children: /* @__PURE__ */ o("polygon", { points: "158.526963 14.2437785 112.614165 156.068734 195.038135 156.068734 43.1846748 412.893369 86.466182 200.551267 3.74341148 200.551267 80.7438896 14.2437785" }) })
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "Modern Flash" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: X ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-wrap": "",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: "0.55rem",
                          marginLeft: "0.25rem",
                          paddingLeft: "0.55rem",
                          boxSizing: "border-box",
                          width: "calc(100% - 0.25rem)"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "a",
                            {
                              href: _e,
                              target: "_self",
                              role: "menuitem",
                              "aria-label": "Open GPX Route",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, _e),
                              onMouseEnter: () => e0(!0),
                              onMouseLeave: () => e0(!1),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.55rem",
                                width: "100%",
                                padding: "0.55rem 0.75rem",
                                borderRadius: "10px",
                                backgroundColor: He ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: He ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: He ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                cursor: "pointer",
                                textDecoration: "none",
                                textAlign: "left",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.6rem",
                                      minWidth: 0
                                    },
                                    children: [
                                      /* @__PURE__ */ u(
                                        "svg",
                                        {
                                          width: "28",
                                          height: "20",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: He ? "#ffffff" : "#3858e9",
                                          strokeWidth: "2",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block"
                                          },
                                          children: [
                                            /* @__PURE__ */ o("circle", { cx: "6", cy: "19", r: "3" }),
                                            /* @__PURE__ */ o("path", { d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" }),
                                            /* @__PURE__ */ o("circle", { cx: "18", cy: "5", r: "3" })
                                          ]
                                        }
                                      ),
                                      /* @__PURE__ */ u(
                                        "span",
                                        {
                                          style: {
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: "0.15rem",
                                            minWidth: 0
                                          },
                                          children: [
                                            /* @__PURE__ */ o(
                                              "span",
                                              {
                                                style: {
                                                  fontWeight: 600,
                                                  fontSize: "0.86rem",
                                                  lineHeight: 1.25
                                                },
                                                children: "GPX Route"
                                              }
                                            ),
                                            /* @__PURE__ */ o(
                                              "span",
                                              {
                                                style: {
                                                  fontSize: "0.74rem",
                                                  lineHeight: 1.3,
                                                  opacity: He ? 0.85 : 0.7
                                                },
                                                children: "3D terrain & GPX track playback"
                                              }
                                            )
                                          ]
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "13",
                                    height: "13",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: He ? 0.9 : 0.55
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "a",
                            {
                              href: S,
                              target: "_self",
                              role: "menuitem",
                              "aria-label": "Open YouTube",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, S),
                              onMouseEnter: () => Se(!0),
                              onMouseLeave: () => Se(!1),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.55rem",
                                width: "100%",
                                padding: "0.55rem 0.75rem",
                                borderRadius: "10px",
                                backgroundColor: Pe ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: Pe ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: Pe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                cursor: "pointer",
                                textDecoration: "none",
                                textAlign: "left",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.6rem",
                                      minWidth: 0
                                    },
                                    children: [
                                      /* @__PURE__ */ u(
                                        "svg",
                                        {
                                          width: "28",
                                          height: "20",
                                          viewBox: "0 0 28 20",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block"
                                          },
                                          children: [
                                            /* @__PURE__ */ o(
                                              "path",
                                              {
                                                d: "M27.42 3.12a3.52 3.52 0 0 0-2.48-2.49C22.76 0 14 0 14 0S5.24 0 3.06.63A3.52 3.52 0 0 0 .58 3.12C0 5.31 0 10 0 10s0 4.69.58 6.88a3.52 3.52 0 0 0 2.48 2.49C5.24 20 14 20 14 20s8.76 0 10.94-.63a3.52 3.52 0 0 0 2.48-2.49C28 14.69 28 10 28 10s0-4.69-.58-6.88Z",
                                                fill: "#FF0000"
                                              }
                                            ),
                                            /* @__PURE__ */ o("polygon", { points: "11.2,14.28 18.48,10 11.2,5.72", fill: "#FFFFFF" })
                                          ]
                                        }
                                      ),
                                      /* @__PURE__ */ u(
                                        "span",
                                        {
                                          style: {
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: "0.15rem",
                                            minWidth: 0
                                          },
                                          children: [
                                            /* @__PURE__ */ o(
                                              "span",
                                              {
                                                style: {
                                                  fontWeight: 600,
                                                  fontSize: "0.86rem",
                                                  lineHeight: 1.25
                                                },
                                                children: "YouTube"
                                              }
                                            ),
                                            /* @__PURE__ */ o(
                                              "span",
                                              {
                                                style: {
                                                  fontSize: "0.74rem",
                                                  lineHeight: 1.3,
                                                  opacity: Pe ? 0.85 : 0.7
                                                },
                                                children: "Leverage Flash with existing content"
                                              }
                                            )
                                          ]
                                        }
                                      )
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "13",
                                    height: "13",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: Pe ? 0.9 : 0.45
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ o(
                            "a",
                            {
                              href: L,
                              target: "_self",
                              role: "menuitem",
                              "aria-label": "Open The Womblator",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, L),
                              onMouseEnter: () => se(!0),
                              onMouseLeave: () => se(!1),
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "100%",
                                height: "60px",
                                padding: "0.5rem 0.75rem",
                                borderRadius: "10px",
                                backgroundColor: ie ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: ie ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                cursor: "pointer",
                                textDecoration: "none",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease"
                              },
                              children: /* @__PURE__ */ o(
                                Zi,
                                {
                                  width: "min(112px, 32vw)",
                                  mode: "light",
                                  showTv: !1,
                                  decorative: !0
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ o(
                            "a",
                            {
                              href: Ve,
                              target: "_self",
                              role: "menuitem",
                              "aria-label": "Play PokerDice",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, Ve),
                              onMouseEnter: () => ye(!0),
                              onMouseLeave: () => ye(!1),
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "100%",
                                height: "60px",
                                padding: "0.5rem 0.75rem",
                                borderRadius: "10px",
                                backgroundColor: ce ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: ce ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                cursor: "pointer",
                                textDecoration: "none",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease"
                              },
                              children: /* @__PURE__ */ o(
                                tt,
                                {
                                  width: "min(112px, 32vw)",
                                  interactiveDice: !1,
                                  showDice: !1,
                                  decorative: !0
                                }
                              )
                            }
                          ),
                          /* @__PURE__ */ o(
                            "a",
                            {
                              href: R,
                              target: "_self",
                              role: "menuitem",
                              "aria-label": "Open Time Machine",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, R),
                              onMouseEnter: () => Ye(!0),
                              onMouseLeave: () => Ye(!1),
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                width: "100%",
                                height: "60px",
                                padding: "0.5rem 0.75rem",
                                borderRadius: "10px",
                                backgroundColor: V ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: V ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                cursor: "pointer",
                                textDecoration: "none",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease"
                              },
                              children: /* @__PURE__ */ o(
                                Ti,
                                {
                                  width: "min(112px, 32vw)",
                                  height: "auto",
                                  showMan: !1,
                                  decorative: !0,
                                  animated: !1
                                }
                              )
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              ) : $ === "publishing" ? /* @__PURE__ */ u(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.55rem",
                    width: "100%"
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-top": "",
                        style: {
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "stretch",
                          gap: "0.45rem",
                          width: "100%"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "data-menu-flash-back": "",
                              onMouseEnter: () => Ee(!0),
                              onMouseLeave: () => Ee(!1),
                              onClick: () => {
                                Ee(!1), ke("techstack");
                              },
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                gap: "0.35rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: fe ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: fe ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.4",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                      transition: "color 0.15s ease"
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "15 18 9 12 15 6" })
                                  }
                                ),
                                /* @__PURE__ */ o("span", { children: "Back" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              onMouseEnter: () => G(!0),
                              onMouseLeave: () => G(!1),
                              onClick: () => x(Ne),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flex: 1,
                                minWidth: 0,
                                gap: "0.5rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: D ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: D ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: D ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      minWidth: 0
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "28",
                                          height: "28",
                                          viewBox: "0 0 100 100",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: D ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ u("g", { transform: "translate(23.3334, 28.6668)", fill: "currentColor", children: [
                                            /* @__PURE__ */ o("path", { d: "M0,0 L14.66685,0 C20.53359,0 25.33365,4.80006 25.33365,10.6668 L25.33365,42.6672 C22.40028,41.06718 18.6669,40.0005 14.66685,40.0005 L0,40.0005 L0,0 Z" }),
                                            /* @__PURE__ */ o("path", { d: "M53.334,0 L38.66715,0 C32.80041,0 28.00035,4.80006 28.00035,10.6668 L28.00035,42.6672 C30.93372,41.06718 34.6671,40.0005 38.66715,40.0005 L53.334,40.0005 L53.334,0 Z" })
                                          ] })
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "Publishing" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: D ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ o(
                      "div",
                      {
                        "data-menu-sub-wrap": "",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.35rem",
                          boxSizing: "border-box",
                          width: "100%"
                        },
                        children: Me && ze.length === 0 ? /* @__PURE__ */ o(
                          "div",
                          {
                            "data-menu-sub-item": "",
                            style: {
                              width: "100%",
                              padding: "0.55rem 0.85rem",
                              borderRadius: "10px",
                              border: "1px solid rgba(30, 30, 30, 0.16)",
                              backgroundColor: "rgba(248, 250, 252, 0.9)",
                              color: "var(--mpw-color-charcoal-1, #1e1e1e)",
                              fontSize: "0.88rem",
                              lineHeight: 1.3,
                              textAlign: "left",
                              boxSizing: "border-box",
                              opacity: 0.75
                            },
                            children: "Loading books…"
                          }
                        ) : ze.length > 0 ? ze.map((f) => {
                          const W = Je === f.id;
                          return /* @__PURE__ */ u(
                            "a",
                            {
                              href: f.url,
                              target: "_self",
                              role: "menuitem",
                              "data-menu-sub-item": "",
                              onClick: (we) => I(we, f.url),
                              onMouseEnter: () => Ie(f.id),
                              onMouseLeave: () => Ie(null),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.55rem",
                                width: "100%",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: W ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: W ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: W ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                textDecoration: "none",
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ o(
                                  "span",
                                  {
                                    style: {
                                      fontWeight: 600,
                                      fontSize: "0.88rem",
                                      lineHeight: 1.3,
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap"
                                    },
                                    children: f.title
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: W ? 0.9 : 0.45
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            },
                            f.id
                          );
                        }) : /* @__PURE__ */ o(
                          "div",
                          {
                            "data-menu-sub-item": "",
                            style: {
                              width: "100%",
                              padding: "0.55rem 0.85rem",
                              borderRadius: "10px",
                              border: "1px solid rgba(30, 30, 30, 0.16)",
                              backgroundColor: "rgba(248, 250, 252, 0.9)",
                              color: "var(--mpw-color-charcoal-1, #1e1e1e)",
                              fontSize: "0.88rem",
                              lineHeight: 1.3,
                              textAlign: "left",
                              boxSizing: "border-box",
                              opacity: 0.75
                            },
                            children: "No books available."
                          }
                        )
                      }
                    )
                  ]
                }
              ) : /* @__PURE__ */ u(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "flex-start",
                    gap: "0.55rem",
                    width: "100%"
                  },
                  children: [
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-top": "",
                        style: {
                          display: "flex",
                          flexDirection: "row",
                          alignItems: "stretch",
                          gap: "0.45rem",
                          width: "100%"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              "data-menu-flash-back": "",
                              onMouseEnter: () => Ee(!0),
                              onMouseLeave: () => Ee(!1),
                              onClick: () => {
                                Ee(!1), ke("techstack");
                              },
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexShrink: 0,
                                gap: "0.35rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: fe ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: fe ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.4",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      color: fe ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                      transition: "color 0.15s ease"
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "15 18 9 12 15 6" })
                                  }
                                ),
                                /* @__PURE__ */ o("span", { children: "Back" })
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "button",
                            {
                              type: "button",
                              role: "menuitem",
                              onMouseEnter: () => _(!0),
                              onMouseLeave: () => _(!1),
                              onClick: () => x(qe),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                flex: 1,
                                minWidth: 0,
                                gap: "0.5rem",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: z ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: z ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: z ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontFamily: "inherit",
                                fontWeight: 600,
                                fontSize: "0.88rem",
                                lineHeight: 1.3,
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      minWidth: 0
                                    },
                                    children: [
                                      /* @__PURE__ */ o(
                                        "svg",
                                        {
                                          width: "28",
                                          height: "28",
                                          viewBox: "0 0 512 512",
                                          "aria-hidden": "true",
                                          style: {
                                            flexShrink: 0,
                                            display: "block",
                                            color: z ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                            transition: "color 0.15s ease"
                                          },
                                          children: /* @__PURE__ */ o(
                                            "path",
                                            {
                                              d: "M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",
                                              fill: "currentColor",
                                              fillRule: "nonzero"
                                            }
                                          )
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "WordPress" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: z ? 0.55 : 0.9
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ u(
                      "div",
                      {
                        "data-menu-sub-wrap": "",
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: "0.35rem",
                          boxSizing: "border-box",
                          width: "100%"
                        },
                        children: [
                          /* @__PURE__ */ u(
                            "a",
                            {
                              href: r0,
                              target: "_self",
                              role: "menuitem",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, r0),
                              onMouseEnter: () => K("govmint"),
                              onMouseLeave: () => K(null),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.55rem",
                                width: "100%",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: ve === "govmint" ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: ve === "govmint" ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: ve === "govmint" ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontFamily: "inherit",
                                textDecoration: "none",
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      fontWeight: 600,
                                      fontSize: "0.88rem",
                                      lineHeight: 1.3,
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap"
                                    },
                                    children: [
                                      /* @__PURE__ */ o(w1, { size: 22, color: "currentColor" }),
                                      /* @__PURE__ */ o("span", { children: "Govmint" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: ve === "govmint" ? 0.9 : 0.45
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
                                  }
                                )
                              ]
                            }
                          ),
                          /* @__PURE__ */ u(
                            "a",
                            {
                              href: Ge,
                              target: "_self",
                              role: "menuitem",
                              "data-menu-sub-item": "",
                              onClick: (f) => I(f, Ge),
                              onMouseEnter: () => K("free-assessment"),
                              onMouseLeave: () => K(null),
                              style: {
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "space-between",
                                gap: "0.55rem",
                                width: "100%",
                                padding: "0.55rem 0.85rem",
                                borderRadius: "10px",
                                backgroundColor: ve === "free-assessment" ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                                border: ve === "free-assessment" ? "1px solid rgba(30, 30, 30, 0.9)" : "1px solid rgba(30, 30, 30, 0.16)",
                                color: ve === "free-assessment" ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                                fontFamily: "inherit",
                                textDecoration: "none",
                                textAlign: "left",
                                cursor: "pointer",
                                boxSizing: "border-box",
                                transition: "background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease"
                              },
                              children: [
                                /* @__PURE__ */ u(
                                  "span",
                                  {
                                    style: {
                                      display: "inline-flex",
                                      alignItems: "center",
                                      gap: "0.5rem",
                                      fontWeight: 600,
                                      fontSize: "0.88rem",
                                      lineHeight: 1.3,
                                      overflow: "hidden",
                                      textOverflow: "ellipsis",
                                      whiteSpace: "nowrap"
                                    },
                                    children: [
                                      /* @__PURE__ */ u(
                                        "svg",
                                        {
                                          width: "20",
                                          height: "20",
                                          viewBox: "0 0 24 24",
                                          fill: "none",
                                          stroke: "currentColor",
                                          strokeWidth: "2",
                                          strokeLinecap: "round",
                                          strokeLinejoin: "round",
                                          "aria-hidden": "true",
                                          style: { flexShrink: 0, display: "block" },
                                          children: [
                                            /* @__PURE__ */ o("path", { d: "M9 11l3 3L22 4" }),
                                            /* @__PURE__ */ o("path", { d: "M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" })
                                          ]
                                        }
                                      ),
                                      /* @__PURE__ */ o("span", { children: "Free Assessment" })
                                    ]
                                  }
                                ),
                                /* @__PURE__ */ o(
                                  "svg",
                                  {
                                    width: "14",
                                    height: "14",
                                    viewBox: "0 0 24 24",
                                    fill: "none",
                                    stroke: "currentColor",
                                    strokeWidth: "2.2",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round",
                                    "aria-hidden": "true",
                                    style: {
                                      flexShrink: 0,
                                      opacity: ve === "free-assessment" ? 0.9 : 0.45
                                    },
                                    children: /* @__PURE__ */ o("polyline", { points: "9 18 15 12 9 6" })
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
              ),
              /* @__PURE__ */ u(
                "div",
                {
                  ref: h,
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "0.5rem",
                    width: "100%",
                    marginTop: "0.3rem"
                  },
                  children: [
                    /* @__PURE__ */ o(
                      "button",
                      {
                        type: "button",
                        "data-menu-share": "",
                        onMouseEnter: () => v(!0),
                        onMouseLeave: () => v(!1),
                        onClick: () => Y(!0),
                        "aria-label": "Share",
                        title: "Share",
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "0.6rem",
                          borderRadius: "10px",
                          backgroundColor: ee ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                          border: "none",
                          color: ee ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                          boxShadow: "none",
                          cursor: "pointer",
                          boxSizing: "border-box",
                          transition: "background-color 0.15s ease, color 0.15s ease"
                        },
                        children: /* @__PURE__ */ o(u1, { size: 19 })
                      }
                    ),
                    /* @__PURE__ */ o(
                      "button",
                      {
                        type: "button",
                        "data-hero-explore": !0,
                        onMouseEnter: () => g(!0),
                        onMouseLeave: () => g(!1),
                        onClick: T,
                        "aria-label": "Skip intro",
                        title: "Skip intro",
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          width: "auto",
                          whiteSpace: "nowrap",
                          padding: "0.6rem 1.05rem",
                          borderRadius: "10px",
                          backgroundColor: b ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                          border: "none",
                          color: b ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                          fontWeight: 600,
                          fontSize: "0.92rem",
                          lineHeight: 1.3,
                          boxShadow: "none",
                          cursor: "pointer",
                          boxSizing: "border-box",
                          transition: "background-color 0.15s ease, color 0.15s ease"
                        },
                        children: /* @__PURE__ */ o("span", { children: "Skip intro" })
                      }
                    ),
                    /* @__PURE__ */ o(
                      "button",
                      {
                        type: "button",
                        "data-menu-dashboard": "",
                        onMouseEnter: () => q(!0),
                        onMouseLeave: () => q(!1),
                        onClick: () => x(Ae),
                        "aria-label": "Dashboard",
                        title: "Dashboard",
                        style: {
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: "0.6rem",
                          borderRadius: "10px",
                          backgroundColor: w ? "var(--mpw-color-charcoal-1, #1e1e1e)" : "#ffffff",
                          border: "none",
                          color: w ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                          boxShadow: "none",
                          cursor: "pointer",
                          boxSizing: "border-box",
                          transition: "background-color 0.15s ease, color 0.15s ease"
                        },
                        children: /* @__PURE__ */ u(
                          "svg",
                          {
                            width: "19",
                            height: "19",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            style: {
                              display: "block",
                              color: w ? "#ffffff" : "var(--mpw-color-charcoal-1, #1e1e1e)",
                              transition: "color 0.15s ease"
                            },
                            children: [
                              /* @__PURE__ */ o("path", { d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" }),
                              /* @__PURE__ */ o("path", { d: "m9 12 2 2 4-4" })
                            ]
                          }
                        )
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      }
    ) : null,
    /* @__PURE__ */ o(
      m1,
      {
        isOpen: oe,
        onClose: () => Y(!1),
        title: typeof document < "u" && document.title ? document.title : void 0,
        description: typeof document < "u" && ((B = document.querySelector('meta[name="description"]')) == null ? void 0 : B.getAttribute("content")) || void 0,
        theme: "light"
      }
    )
  ] });
}, f0 = {
  id: "home-flash",
  name: "Home Flash",
  version: "1.0.0",
  description: "Interactive vector homepage hero combining the Ident logo and Poker Menu for Modern Flash and Modern Techstack.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 640,
    aspectRatio: "15/8",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    autoPlay: !0,
    loop: !0,
    speed: 1,
    scrollTargetId: "agentic-engineering"
  }
};
function Ni(t) {
  const e = t.container, i = k1(e);
  let r = {
    ...f0.defaultProps,
    ...t.props,
    onComplete: () => {
      var s;
      (s = t.onComplete) == null || s.call(t), t.dispatchEvent("flash:complete", { id: f0.id });
    },
    onExplore: () => {
      t.dispatchEvent("flash:explore", { id: f0.id });
    },
    onExit: () => {
      t.dispatchEvent("flash:exit", { id: f0.id });
    },
    onNavigate: (s) => {
      const c = new CustomEvent("flash:navigate", {
        bubbles: !0,
        composed: !0,
        cancelable: !0,
        detail: { id: f0.id, url: s }
      });
      return !e.dispatchEvent(c);
    }
  };
  const n = (s) => {
    i.render(N.createElement(Bi, s));
  };
  return n(r), {
    play() {
      r = { ...r, autoPlay: !0 }, n(r);
    },
    pause() {
      r = { ...r, autoPlay: !1 }, n(r);
    },
    stop() {
      r = { ...r, autoPlay: !1 }, n(r);
    },
    destroy() {
      try {
        i.unmount();
      } catch (s) {
        console.warn("[HomeFlashMovie] Error during root unmount:", s);
      }
    },
    setProps(s) {
      r = {
        ...r,
        ...s
      }, n(r);
    }
  };
}
const Ui = {
  manifest: f0,
  mount: Ni
};
export {
  Ui as default,
  Ui as definition,
  f0 as manifest,
  Ni as mount
};
