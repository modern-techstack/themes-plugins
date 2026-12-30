const a = globalThis.__MODERN_FLASH_RUNTIME__;
if (!a)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var c;
const e = ((c = a.React) == null ? void 0 : c.default) ?? a.React;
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
const _ = e.useEffect;
e.useId;
e.useImperativeHandle;
e.useInsertionEffect;
e.useLayoutEffect;
e.useMemo;
e.useOptimistic;
e.useReducer;
e.useRef;
e.useState;
e.useSyncExternalStore;
e.useTransition;
e.version;
const i = globalThis.__MODERN_FLASH_RUNTIME__;
if (!i)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var f;
const p = ((f = i.ReactDOMClient) == null ? void 0 : f.default) ?? i.ReactDOMClient, y = p.createRoot;
p.hydrateRoot;
const h = globalThis.__MODERN_FLASH_RUNTIME__;
if (!h)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const u = h.ReactJSXRuntime;
u.Fragment;
const R = u.jsx;
u.jsxs;
const m = {
  position: "relative",
  width: "100%",
  height: "100%",
  overflow: "hidden",
  background: "transparent",
  borderRadius: "4px",
  border: "1px solid #CBD5E1",
  boxSizing: "border-box",
  userSelect: "none"
}, E = ({
  autoPlay: r = !0,
  onComplete: s
}) => (_(() => {
  r && (s == null || s());
}, [r, s]), /* @__PURE__ */ R(
  "div",
  {
    role: "region",
    "aria-label": "Publishing Skyscraper Banner",
    style: m
  }
)), l = {
  id: "reads-skyscraper",
  name: "Reads Skyscraper",
  version: "1.0.0",
  description: "300x600 skyscraper banner for the Modern Publishing site.",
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
    speed: 1
  }
};
function g(r) {
  const s = r.container, d = y(s);
  let t = {
    ...l.defaultProps,
    ...r.props,
    onComplete: () => {
      var o;
      (o = r.onComplete) == null || o.call(r), r.dispatchEvent("flash:complete", { id: l.id });
    }
  };
  const n = (o) => {
    d.render(e.createElement(E, o));
  };
  return n(t), {
    play: () => {
      t = { ...t, autoPlay: !0 }, n(t);
    },
    pause: () => {
      t = { ...t, autoPlay: !1 }, n(t);
    },
    stop: () => {
      t = { ...t, autoPlay: !1 }, n(t);
    },
    destroy: () => {
      try {
        d.unmount();
      } catch (o) {
        console.warn("[ReadsSkyscraperMovie] Error during root unmount:", o);
      }
    },
    setProps(o) {
      t = {
        ...t,
        ...o
      }, n(t);
    }
  };
}
const b = {
  manifest: l,
  mount: g
};
if (typeof window < "u") {
  const r = window;
  r.FlashPlayer && typeof r.FlashPlayer.registerMovie == "function" && r.FlashPlayer.registerMovie(b);
}
export {
  b as definition,
  l as manifest,
  g as mount
};
