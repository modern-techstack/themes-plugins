const m = globalThis.__MODERN_FLASH_RUNTIME__;
if (!m)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var w;
const e = ((w = m.React) == null ? void 0 : w.default) ?? m.React;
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
const R = e.useEffect;
e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
const h = e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const g = globalThis.__MODERN_FLASH_RUNTIME__;
if (!g)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var v;
const M = ((v = g.ReactDOMClient) == null ? void 0 : v.default) ?? g.ReactDOMClient, j = M.createRoot;
M.hydrateRoot;
const E = globalThis.__MODERN_FLASH_RUNTIME__;
if (!E)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const y = E.ReactJSXRuntime;
y.Fragment;
const i = y.jsx, S = y.jsxs, C = globalThis.__MODERN_FLASH_RUNTIME__;
if (!C)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const b = C.gsap;
function x({
  color: r,
  fillColor: l = "#FCFF20",
  frontColor: n = "#FFFFFF",
  backColor: t = "#FFFFFF",
  strokeColor: s = "#000000",
  width: o = "365.270812px",
  height: u = "750px",
  ...c
}) {
  return /* @__PURE__ */ i("svg", { width: o, height: u, viewBox: "0 0 365.270812 750", ...c, children: /* @__PURE__ */ i("g", { stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ S("g", { id: "bolt", children: [
    /* @__PURE__ */ i(
      "polygon",
      {
        id: "black",
        fill: t,
        points: "174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
      }
    ),
    /* @__PURE__ */ i(
      "polygon",
      {
        id: "blue",
        fill: n,
        points: "147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
      }
    ),
    /* @__PURE__ */ i(
      "path",
      {
        d: "M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z",
        id: "white",
        stroke: s,
        strokeWidth: "10",
        fill: r ?? l,
        fillRule: "nonzero"
      }
    )
  ] }) }) });
}
const T = ({
  loop: r = !0,
  autoPlay: l = !0,
  speed: n = 1,
  color: t = "var(--mpw-color-blueberry-1, #3858e9)",
  accentColor: s = "var(--mpw-color-deep-blueberry, #213fd4)",
  statusText: o = "Flash",
  onComplete: u
}) => {
  const c = h(null), d = h(null), f = h(null);
  return R(() => {
    var F;
    const a = d.current;
    if (!a || typeof window < "u" && ((F = window.matchMedia) == null ? void 0 : F.call(window, "(prefers-reduced-motion: reduce)").matches))
      return;
    const L = b.context(() => {
      const p = b.timeline({
        repeat: r ? -1 : 0,
        paused: !l,
        onComplete: () => {
          r || u == null || u();
        }
      });
      p.fromTo(
        a,
        { scale: 0.94, opacity: 0.78 },
        {
          scale: 1.06,
          opacity: 1,
          duration: 0.55,
          yoyo: !0,
          repeat: 1,
          ease: "sine.inOut"
        }
      ), p.timeScale(n), f.current = p;
    }, c);
    return () => {
      f.current = null, L.revert();
    };
  }, [r, l, n, u]), R(() => {
    const a = f.current;
    a && (a.timeScale(n), l ? a.play() : a.pause());
  }, [l, n]), /* @__PURE__ */ S("div", { ref: c, style: {
    position: "relative",
    width: "100%",
    height: "100%",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: 14,
    background: "#ffffff",
    color: "var(--mpw-color-blueberry-1, #3858e9)",
    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
    userSelect: "none"
  }, role: "status", "aria-live": "polite", children: [
    /* @__PURE__ */ i(
      "div",
      {
        ref: d,
        style: {
          display: "flex",
          alignItems: "center",
          justifyContent: "center"
        },
        children: /* @__PURE__ */ i(
          x,
          {
            width: "52px",
            height: "96px",
            fillColor: t,
            strokeColor: s,
            frontColor: "var(--mpw-color-blueberry-3, #c7d1ff)",
            backColor: "rgba(56, 88, 233, 0.18)",
            "aria-hidden": "true"
          }
        )
      }
    ),
    o ? /* @__PURE__ */ i(
      "span",
      {
        style: {
          fontSize: 12,
          fontWeight: 600,
          letterSpacing: "0.08em",
          textTransform: "uppercase",
          color: t
        },
        children: o
      }
    ) : null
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
function k(r) {
  const l = r.container, n = j(l);
  let t = {
    ..._.defaultProps,
    ...r.props,
    onComplete: () => {
      var o;
      (o = r.onComplete) == null || o.call(r), r.dispatchEvent("flash:complete", { id: _.id });
    }
  };
  const s = (o) => {
    n.render(e.createElement(T, o));
  };
  return s(t), {
    play() {
      t = { ...t, autoPlay: !0 }, s(t);
    },
    pause() {
      t = { ...t, autoPlay: !1 }, s(t);
    },
    stop() {
      t = { ...t, autoPlay: !1 }, s(t);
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
      }, s(t);
    }
  };
}
const N = {
  manifest: _,
  mount: k
};
export {
  N as default,
  N as definition,
  _ as manifest,
  k as mount
};
