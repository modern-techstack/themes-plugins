const p = globalThis.__MODERN_FLASH_RUNTIME__;
if (!p)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var S;
const e = ((S = p.React) == null ? void 0 : S.default) ?? p.React;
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
const T = e.useEffect;
e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const f = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const m = globalThis.__MODERN_FLASH_RUNTIME__;
if (!m)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var v;
const b = ((v = m.ReactDOMClient) == null ? void 0 : v.default) ?? m.ReactDOMClient, I = b.createRoot;
b.hydrateRoot;
const j = globalThis.__MODERN_FLASH_RUNTIME__;
if (!j)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const L = j.ReactJSXRuntime;
L.Fragment;
const g = L.jsx, k = L.jsxs, D = globalThis.__MODERN_FLASH_RUNTIME__;
if (!D)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const h = D.gsap, A = [
  "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z",
  "M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 Z",
  "M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 Z",
  "M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z",
  "M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 Z",
  "M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z",
  "M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 Z"
], N = "256px 112px", P = ({
  loop: a = !0,
  autoPlay: l = !0,
  speed: n = 1,
  mode: t = "dark",
  theme: r,
  color: o = "#FCFF20",
  accentColor: y = "#FFFFFF",
  statusText: R = "Loading…",
  onComplete: c
}) => {
  const M = f(null), C = f(null), w = f(null), F = (r === "light" || r === "dark" ? r : t) === "dark";
  return T(() => {
    var E;
    const s = C.current;
    if (!s || typeof window < "u" && ((E = window.matchMedia) == null ? void 0 : E.call(window, "(prefers-reduced-motion: reduce)").matches))
      return;
    const O = h.context(() => {
      const i = s.querySelectorAll("[data-flash-ray]"), u = h.timeline({
        repeat: a ? -1 : 0,
        repeatDelay: 0.18,
        paused: !l,
        onComplete: () => {
          a || c == null || c();
        }
      });
      h.set(i, {
        transformOrigin: N,
        scale: 0.35,
        opacity: 0.15,
        fill: o
      }), u.to(i, {
        scale: 1,
        opacity: 1,
        duration: 0.36,
        stagger: {
          each: 0.055,
          from: "start"
        },
        ease: "back.out(2.1)"
      }).to(
        i,
        {
          fill: y,
          scale: 1.07,
          duration: 0.16,
          stagger: 0.025,
          ease: "power2.out"
        },
        "-=0.12"
      ).to(i, {
        fill: o,
        scale: 1,
        duration: 0.24,
        stagger: 0.02,
        ease: "power2.inOut"
      }).to(
        s,
        {
          rotation: 6,
          duration: 0.35,
          ease: "sine.inOut",
          yoyo: !0,
          repeat: 1
        },
        0.18
      ), a && u.to(i, {
        scale: 0.35,
        opacity: 0.15,
        duration: 0.25,
        stagger: 0.03,
        ease: "power2.in"
      }), u.timeScale(n), w.current = u;
    }, M);
    return () => {
      w.current = null, O.revert();
    };
  }, [a, l, n, o, y, c]), /* @__PURE__ */ k("div", { ref: M, "data-movieclip": "flash-loading", style: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    background: F ? "radial-gradient(circle at 50% 45%, #1b2230 0%, #111318 72%)" : "radial-gradient(circle at 50% 45%, #ffffff 0%, #eef2f6 75%)",
    color: F ? "#a1a1aa" : "#475569",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    userSelect: "none"
  }, children: [
    /* @__PURE__ */ g(
      "svg",
      {
        ref: C,
        viewBox: "155 25 205 175",
        width: "104",
        height: "88",
        style: { overflow: "visible", display: "block" },
        role: "img",
        "aria-label": "Flash loading animation",
        children: A.map((s, d) => /* @__PURE__ */ g("path", { "data-flash-ray": d, d: s, fill: o, fillRule: "nonzero" }, d))
      }
    ),
    R && /* @__PURE__ */ g(
      "span",
      {
        style: {
          fontSize: 12,
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          opacity: 0.85
        },
        children: R
      }
    )
  ] });
}, _ = {
  id: "flash-loading",
  name: "Flash Loading",
  version: "1.0.0",
  description: "Animated Flash burst logo loading stage.",
  author: "Goldlabel°",
  stage: {
    width: 800,
    height: 450,
    aspectRatio: "16/9",
    backgroundColor: "#111318",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%",
    autoPlay: !0,
    loop: !0
  }
};
function x(a) {
  const l = a.container, n = I(l);
  let t = {
    ..._.defaultProps,
    ...a.props,
    onComplete: () => {
      var o;
      (o = a.onComplete) == null || o.call(a), a.dispatchEvent("flash:complete", { id: _.id });
    }
  };
  const r = (o) => {
    n.render(e.createElement(P, o));
  };
  return r(t), {
    play() {
      t = { ...t, autoPlay: !0 }, r(t);
    },
    pause() {
      t = { ...t, autoPlay: !1 }, r(t);
    },
    stop() {
      t = { ...t, autoPlay: !1 }, r(t);
    },
    destroy() {
      try {
        n.unmount();
      } catch (o) {
        console.warn("[FlashLoadingMovie] Error during root unmount:", o);
      }
    },
    setProps(o) {
      t = {
        ...t,
        ...o
      }, r(t);
    }
  };
}
const U = {
  manifest: _,
  mount: x
};
export {
  U as default,
  U as definition,
  _ as manifest,
  x as mount
};
