const E = globalThis.__MODERN_FLASH_RUNTIME__;
if (!E)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var B;
const t = ((B = E.React) == null ? void 0 : B.default) ?? E.React;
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
t.forwardRef;
t.isValidElement;
t.lazy;
t.memo;
t.startTransition;
t.use;
t.useActionState;
t.useCallback;
t.useContext;
t.useDebugValue;
t.useDeferredValue;
const O = t.useEffect;
t.useId;
t.useImperativeHandle;
t.useInsertionEffect;
t.useLayoutEffect;
t.useMemo;
t.useOptimistic;
t.useReducer;
const R = t.useRef, s = t.useState;
t.useSyncExternalStore;
t.useTransition;
t.version;
const C = globalThis.__MODERN_FLASH_RUNTIME__;
if (!C)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var z;
const L = ((z = C.ReactDOMClient) == null ? void 0 : z.default) ?? C.ReactDOMClient, ae = L.createRoot;
L.hydrateRoot;
const G = globalThis.__MODERN_FLASH_RUNTIME__;
if (!G)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const T = G.ReactJSXRuntime;
T.Fragment;
const l = T.jsx, o = T.jsxs, U = globalThis.__MODERN_FLASH_RUNTIME__;
if (!U)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const W = U.gsap, A = [
  { label: "System Sans", value: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif" },
  { label: "Geometric", value: "'Avenir Next', 'Montserrat', 'Segoe UI', sans-serif" },
  { label: "Serif", value: "Georgia, 'Times New Roman', serif" },
  { label: "Monospace", value: "'SF Mono', 'Fira Code', 'Courier New', monospace" },
  { label: "Display", value: "Impact, 'Arial Black', sans-serif" }
], oe = [
  { label: "Light (300)", value: 300 },
  { label: "Regular (400)", value: 400 },
  { label: "Medium (500)", value: 500 },
  { label: "SemiBold (600)", value: 600 },
  { label: "Bold (700)", value: 700 },
  { label: "ExtraBold (800)", value: 800 },
  { label: "Black (900)", value: 900 }
], re = [
  { label: "Pulse", value: "pulse" },
  { label: "Float", value: "float" },
  { label: "Pop", value: "pop" },
  { label: "Wave", value: "wave" }
], ne = ({
  loop: r = !0,
  autoPlay: g = !0,
  speed: d = 1,
  mode: a = "light",
  headline: c = "MyEffect",
  effect: n = "pop",
  onComplete: y
}) => {
  const M = R(null), k = R(null), v = R(null), [b, V] = s(c), [N, J] = s(A[0].value), [S, q] = s(44), [I, X] = s(800), [_, K] = s(-0.02), [j, Q] = s("#3858e9"), [p, Y] = s(n), [Z, ee] = s(0), i = a === "dark";
  O(() => {
    const e = k.current;
    if (!e) return;
    const w = W.context(() => {
      const x = e.querySelectorAll("[data-char]"), h = W.timeline({
        repeat: r ? -1 : 0,
        paused: !g,
        onComplete: () => {
          r || y == null || y();
        }
      });
      p === "pulse" ? h.fromTo(
        e,
        { scale: 0.96, opacity: 0.85 },
        { scale: 1.05, opacity: 1, duration: 1.1, ease: "sine.inOut", yoyo: !0, repeat: 1 }
      ) : p === "float" ? h.fromTo(
        e,
        { y: 6, rotation: -0.8 },
        { y: -6, rotation: 0.8, duration: 1.4, ease: "sine.inOut", yoyo: !0, repeat: 1 }
      ) : p === "pop" ? h.fromTo(
        x.length ? x : e,
        { scale: 0.65, opacity: 0, y: 12 },
        {
          scale: 1,
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.04,
          ease: "back.out(1.8)"
        }
      ).to({}, { duration: 0.9 }) : p === "wave" && h.fromTo(
        x.length ? x : e,
        { y: 0 },
        {
          y: -10,
          duration: 0.45,
          stagger: { each: 0.06, yoyo: !0, repeat: 1 },
          ease: "sine.inOut"
        }
      ), h.timeScale(d), v.current = h;
    }, M);
    return () => {
      w.revert(), v.current = null;
    };
  }, [r, p, b, Z, y]), O(() => {
    const e = v.current;
    e && (e.timeScale(d), g ? e.play() : e.pause());
  }, [g, d]);
  const f = i ? "rgba(148, 163, 184, 0.28)" : "rgba(15, 23, 42, 0.16)", D = i ? "rgba(15, 23, 42, 0.72)" : "rgba(248, 250, 252, 0.92)", P = i ? "#1e293b" : "#ffffff", $ = i ? "#f8fafc" : "#0f172a", te = i ? "#94a3b8" : "#475569", m = {
    height: 30,
    padding: "0 8px",
    borderRadius: 6,
    border: `1px solid ${f}`,
    backgroundColor: P,
    color: $,
    fontSize: 12,
    fontWeight: 500,
    outline: "none",
    fontFamily: "inherit"
  }, u = {
    display: "flex",
    flexDirection: "column",
    gap: 3,
    fontSize: 10,
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: te
  }, le = b.length > 0 ? b : " ";
  return /* @__PURE__ */ l(
    "div",
    {
      ref: M,
      "data-movieclip": "my-effect",
      style: {
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        padding: 12,
        boxSizing: "border-box",
        background: "transparent",
        fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
        userSelect: "none"
      },
      children: /* @__PURE__ */ o(
        "div",
        {
          style: {
            width: "100%",
            height: "100%",
            display: "flex",
            flexDirection: "column",
            borderRadius: 12,
            border: `1.5px solid ${f}`,
            boxShadow: i ? "0 10px 30px rgba(0, 0, 0, 0.35)" : "0 10px 28px rgba(15, 23, 42, 0.08)",
            overflow: "hidden",
            background: "transparent"
          },
          children: [
            /* @__PURE__ */ o(
              "div",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "8px 12px",
                  borderBottom: `1px solid ${f}`,
                  backgroundColor: D,
                  backdropFilter: "blur(8px)"
                },
                children: [
                  /* @__PURE__ */ l(
                    "span",
                    {
                      "aria-hidden": "true",
                      style: {
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        backgroundColor: "#3858e9",
                        flexShrink: 0
                      }
                    }
                  ),
                  /* @__PURE__ */ l(
                    "span",
                    {
                      style: {
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        color: $
                      },
                      children: "Text effect studio"
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ l(
              "div",
              {
                style: {
                  flex: 1,
                  minHeight: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "12px 20px",
                  overflow: "hidden",
                  position: "relative"
                },
                children: /* @__PURE__ */ l(
                  "div",
                  {
                    ref: k,
                    style: {
                      fontFamily: N,
                      fontSize: `${S}px`,
                      fontWeight: I,
                      letterSpacing: `${_}em`,
                      color: j,
                      lineHeight: 1.1,
                      textAlign: "center",
                      whiteSpace: "pre-wrap",
                      wordBreak: "break-word",
                      maxWidth: "100%"
                    },
                    children: Array.from(le).map((e, w) => /* @__PURE__ */ l(
                      "span",
                      {
                        "data-char": !0,
                        style: { display: "inline-block", whiteSpace: e === " " ? "pre" : void 0 },
                        children: e
                      },
                      `${w}-${e}`
                    ))
                  }
                )
              }
            ),
            /* @__PURE__ */ o(
              "div",
              {
                style: {
                  borderTop: `1px solid ${f}`,
                  backgroundColor: D,
                  backdropFilter: "blur(8px)",
                  padding: "10px 12px",
                  display: "flex",
                  flexWrap: "wrap",
                  alignItems: "flex-end",
                  gap: 10
                },
                children: [
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "1 1 150px", minWidth: 130 }, children: [
                    /* @__PURE__ */ l("span", { children: "Text" }),
                    /* @__PURE__ */ l(
                      "input",
                      {
                        type: "text",
                        value: b,
                        placeholder: "Type your text...",
                        onChange: (e) => V(e.target.value),
                        style: { ...m, userSelect: "text" }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "0 1 130px" }, children: [
                    /* @__PURE__ */ l("span", { children: "Font" }),
                    /* @__PURE__ */ l(
                      "select",
                      {
                        value: N,
                        onChange: (e) => J(e.target.value),
                        style: m,
                        children: A.map((e) => /* @__PURE__ */ l("option", { value: e.value, children: e.label }, e.label))
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "0 1 120px" }, children: [
                    /* @__PURE__ */ l("span", { children: "Weight" }),
                    /* @__PURE__ */ l(
                      "select",
                      {
                        value: I,
                        onChange: (e) => X(Number(e.target.value)),
                        style: m,
                        children: oe.map((e) => /* @__PURE__ */ l("option", { value: e.value, children: e.label }, e.value))
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "0 1 110px" }, children: [
                    /* @__PURE__ */ o("span", { children: [
                      "Size (",
                      S,
                      "px)"
                    ] }),
                    /* @__PURE__ */ l(
                      "input",
                      {
                        type: "range",
                        min: 18,
                        max: 96,
                        step: 1,
                        value: S,
                        onChange: (e) => q(Number(e.target.value)),
                        style: { height: 30, accentColor: i ? "#a3a3a3" : "#737373", opacity: 0.8, cursor: "pointer" }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "0 1 110px" }, children: [
                    /* @__PURE__ */ o("span", { children: [
                      "Spacing (",
                      _.toFixed(2),
                      "em)"
                    ] }),
                    /* @__PURE__ */ l(
                      "input",
                      {
                        type: "range",
                        min: -0.06,
                        max: 0.25,
                        step: 0.01,
                        value: _,
                        onChange: (e) => K(Number(e.target.value)),
                        style: { height: 30, accentColor: i ? "#a3a3a3" : "#737373", opacity: 0.8, cursor: "pointer" }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "0 1 95px" }, children: [
                    /* @__PURE__ */ l("span", { children: "Effect" }),
                    /* @__PURE__ */ l(
                      "select",
                      {
                        value: p,
                        onChange: (e) => Y(e.target.value),
                        style: m,
                        children: re.map((e) => /* @__PURE__ */ l("option", { value: e.value, children: e.label }, e.value))
                      }
                    )
                  ] }),
                  /* @__PURE__ */ o("label", { style: { ...u, flex: "0 0 auto" }, children: [
                    /* @__PURE__ */ l("span", { children: "Colour" }),
                    /* @__PURE__ */ l(
                      "input",
                      {
                        type: "color",
                        value: j,
                        onChange: (e) => Q(e.target.value),
                        style: {
                          width: 34,
                          height: 30,
                          padding: 2,
                          borderRadius: 6,
                          border: `1px solid ${f}`,
                          backgroundColor: P,
                          cursor: "pointer"
                        }
                      }
                    )
                  ] }),
                  /* @__PURE__ */ l(
                    "button",
                    {
                      type: "button",
                      onClick: () => ee((e) => e + 1),
                      style: {
                        height: 30,
                        padding: "0 12px",
                        borderRadius: 6,
                        border: `1px solid ${f}`,
                        backgroundColor: "#0f172a",
                        color: "#ffffff",
                        fontSize: 11,
                        fontWeight: 700,
                        cursor: "pointer"
                      },
                      children: "Replay"
                    }
                  )
                ]
              }
            )
          ]
        }
      )
    }
  );
}, F = {
  id: "my-effect",
  name: "MyEffect",
  version: "1.0.0",
  description: "MyEffect stage placeholder.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%",
    autoPlay: !0,
    loop: !0
  }
};
function ie(r) {
  const g = r.container, d = ae(g);
  let a = {
    ...F.defaultProps,
    ...r.props,
    onComplete: () => {
      var n;
      (n = r.onComplete) == null || n.call(r), r.dispatchEvent("flash:complete", { id: F.id });
    }
  };
  const c = (n) => {
    d.render(t.createElement(ne, n));
  };
  return c(a), {
    play() {
      a = { ...a, autoPlay: !0 }, c(a);
    },
    pause() {
      a = { ...a, autoPlay: !1 }, c(a);
    },
    stop() {
      a = { ...a, autoPlay: !1 }, c(a);
    },
    destroy() {
      try {
        d.unmount();
      } catch (n) {
        console.warn("[MyEffectMovie] Error during root unmount:", n);
      }
    },
    setProps(n) {
      a = {
        ...a,
        ...n
      }, c(a);
    }
  };
}
const se = {
  manifest: F,
  mount: ie
};
var H;
typeof window < "u" && ((H = window.FlashPlayer) == null || H.registerMovie(se));
export {
  se as definition,
  F as manifest,
  ie as mount
};
