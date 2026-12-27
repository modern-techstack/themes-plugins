const Q = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Q)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var le;
const u = ((le = Q.React) == null ? void 0 : le.default) ?? Q.React;
u.Children;
u.Component;
u.Fragment;
u.Profiler;
u.PureComponent;
u.StrictMode;
u.Suspense;
u.cloneElement;
u.createContext;
u.createElement;
u.createRef;
const ue = u.forwardRef;
u.isValidElement;
u.lazy;
u.memo;
u.startTransition;
u.use;
u.useActionState;
const q = u.useCallback;
u.useContext;
u.useDebugValue;
u.useDeferredValue;
const W = u.useEffect, ge = u.useId, me = u.useImperativeHandle;
u.useInsertionEffect;
u.useLayoutEffect;
const xe = u.useMemo;
u.useOptimistic;
u.useReducer;
const F = u.useRef, N = u.useState;
u.useSyncExternalStore;
u.useTransition;
u.version;
const ee = globalThis.__MODERN_FLASH_RUNTIME__;
if (!ee)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var ce;
const pe = ((ce = ee.ReactDOMClient) == null ? void 0 : ce.default) ?? ee.ReactDOMClient, be = pe.createRoot;
pe.hydrateRoot;
const fe = globalThis.__MODERN_FLASH_RUNTIME__;
if (!fe)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const ne = fe.ReactJSXRuntime;
ne.Fragment;
const e = ne.jsx, I = ne.jsxs, he = globalThis.__MODERN_FLASH_RUNTIME__;
if (!he)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const we = he.gsap, c = we;
function ve({
  color: t,
  fillColor: n = "#FCFF20",
  frontColor: s = "#FFFFFF",
  backColor: r = "#FFFFFF",
  strokeColor: l = "#000000",
  width: o = "365.270812px",
  height: b = "750px",
  ...h
}) {
  return /* @__PURE__ */ e("svg", { width: o, height: b, viewBox: "0 0 365.270812 750", ...h, children: /* @__PURE__ */ e("g", { stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ I("g", { id: "bolt", children: [
    /* @__PURE__ */ e(
      "polygon",
      {
        id: "black",
        fill: r,
        points: "174.782997 18.9127238 32.2922567 363.574453 167.283484 363.574453 92.2883576 723.221475 362.270812 281.155344 227.279585 281.155344 309.774223 18.9127238"
      }
    ),
    /* @__PURE__ */ e(
      "polygon",
      {
        id: "blue",
        fill: s,
        points: "147.49074 -19 5 325.66173 139.991227 325.66173 64.996101 685.308751 334.978556 243.24262 199.987328 243.24262 282.481967 -19"
      }
    ),
    /* @__PURE__ */ e(
      "path",
      {
        d: "M289.43833,6.55701885 L207.058908,261.027632 L354.948807,261.027632 L82.4844644,721.837385 L160.142671,340.84079 L11.7166474,340.84079 L149.8754,6.55701885 L289.43833,6.55701885 Z",
        id: "white",
        stroke: l,
        strokeWidth: "10",
        fill: t ?? n,
        fillRule: "nonzero"
      }
    )
  ] }) }) });
}
const ye = ue(
  function({
    char: n,
    charIndex: s = 0,
    wordIndex: r = 0,
    totalIndex: l = 0,
    color: o = "#FFFFFF",
    fontFamily: b,
    className: h,
    style: p,
    ...g
  }, m) {
    const R = n === " " || n === " ";
    return /* @__PURE__ */ e(
      "span",
      {
        ref: m,
        "data-movieclip": "ident-char",
        "data-ident-char": s,
        "data-ident-word": r,
        "data-char-index": l,
        "data-char": n,
        className: `ident-char ${h ?? ""}`.trim(),
        style: {
          display: "inline-block",
          position: "relative",
          color: o,
          fontFamily: b ?? "'Space Grotesk', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          lineHeight: 0.96,
          willChange: "transform, opacity",
          WebkitFontSmoothing: "antialiased",
          MozOsxFontSmoothing: "grayscale",
          userSelect: "none",
          ...p
        },
        ...g,
        children: R ? " " : n
      }
    );
  }
);
ye.displayName = "IdentChar";
function Se({
  className: t,
  style: n,
  preserveAspectRatio: s = "xMidYMid slice",
  ...r
}) {
  const l = ge();
  return /* @__PURE__ */ I(
    "svg",
    {
      "aria-hidden": "true",
      "data-movieclip": "ident-sky",
      viewBox: "0 0 1200 630",
      preserveAspectRatio: s,
      className: `ident-sky ${t ?? ""}`.trim(),
      style: {
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 0,
        ...n
      },
      ...r,
      children: [
        /* @__PURE__ */ e("title", { children: "sky" }),
        /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ I(
          "radialGradient",
          {
            id: l,
            cx: "50%",
            cy: "50%",
            fx: "50%",
            fy: "50%",
            r: "109.24886%",
            gradientTransform: "translate(0.5, 0.5), scale(0.525, 1), rotate(91.6928), translate(-0.5, -0.5)",
            children: [
              /* @__PURE__ */ e("stop", { stopColor: "#5D7AF2", offset: "0%" }),
              /* @__PURE__ */ e("stop", { stopColor: "#3858E9", offset: "100%" })
            ]
          }
        ) }),
        /* @__PURE__ */ e("g", { id: "Page-1", stroke: "none", strokeWidth: "1", fill: "none", fillRule: "evenodd", children: /* @__PURE__ */ e("rect", { id: "sky", fill: `url(#${l})`, x: "0", y: "0", width: "1200", height: "630" }) })
      ]
    }
  );
}
const G = {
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
function T() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function H(t) {
  if (!t) return null;
  if (c.killTweensOf(t), T())
    return c.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: n } = G, s = c.timeline();
  return s.to(t, {
    scaleX: n.squashScaleX,
    scaleY: n.squashScaleY,
    y: n.squashY,
    duration: n.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(t, {
    scaleX: n.targetScaleX,
    scaleY: n.targetScaleY,
    y: n.targetY,
    duration: n.reboundDuration,
    ease: n.ease,
    transformOrigin: "center center"
  }), s;
}
function ie(t) {
  if (!t) return null;
  if (c.killTweensOf(t), T())
    return c.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: n } = G;
  return c.to(t, {
    scaleX: n.scaleX,
    scaleY: n.scaleY,
    y: n.y,
    duration: n.duration,
    ease: n.ease,
    transformOrigin: "center center"
  });
}
function ae(t, n = !1) {
  if (!t) return null;
  if (c.killTweensOf(t), T())
    return c.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: s, hover: r } = G, l = n ? r.targetScaleX : 1, o = n ? r.targetScaleY : 1, b = n ? r.targetY : 0, h = c.timeline();
  return h.to(t, {
    scaleX: s.squashScaleX,
    scaleY: s.squashScaleY,
    y: s.squashY,
    duration: s.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(t, {
    scaleX: l,
    scaleY: o,
    y: b,
    duration: s.reboundDuration,
    ease: s.ease,
    transformOrigin: "center center"
  }), h;
}
function V(t) {
  if (!t) return null;
  if (c.killTweensOf(t), T())
    return c.set(t, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: n } = G;
  return c.to(t, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: n.duration,
    ease: n.ease,
    transformOrigin: "center center"
  });
}
const U = /^[a-zA-Z0-9_-]{11}$/;
function Z(t) {
  const n = t.trim();
  if (!n) return null;
  if (U.test(n)) return n;
  try {
    const s = new URL(n), r = s.hostname.replace(/^www\./, "");
    if (r === "youtu.be") {
      const l = s.pathname.replace(/^\//, "").split("/")[0];
      return U.test(l) ? l : null;
    }
    if (r === "youtube.com" || r === "m.youtube.com" || r === "youtube-nocookie.com") {
      const l = s.searchParams.get("v");
      if (l && U.test(l)) return l;
      const o = s.pathname.split("/").filter(Boolean);
      if ((o[0] === "embed" || o[0] === "shorts" || o[0] === "v") && o[1] && U.test(o[1]))
        return o[1];
    }
  } catch {
  }
  return null;
}
let j = null;
function ke() {
  if (typeof window > "u")
    return Promise.reject(new Error("YouTube API requires a browser environment"));
  const t = window;
  return t.YT && typeof t.YT.Player == "function" ? Promise.resolve(t.YT) : j || (j = new Promise((n, s) => {
    const r = t.onYouTubeIframeAPIReady;
    if (t.onYouTubeIframeAPIReady = () => {
      r == null || r(), t.YT && typeof t.YT.Player == "function" ? n(t.YT) : s(new Error("YouTube IFrame API failed to initialise"));
    }, !document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    )) {
      const o = document.createElement("script");
      o.src = "https://www.youtube.com/iframe_api", o.async = !0, o.onerror = () => {
        j = null, s(new Error("Failed to load YouTube IFrame API script"));
      }, document.head.appendChild(o);
    }
  }), j);
}
const Fe = ue(
  function({ src: n, autoPlay: s, isMuted: r, onPlayStateChange: l, onEnded: o, style: b }, h) {
    const p = F(null), g = F(null), m = F(!1), R = F(!1), k = F(!1), v = F({ onPlayStateChange: l, onEnded: o });
    v.current = { onPlayStateChange: l, onEnded: o };
    const E = F({ autoPlay: s, isMuted: r, videoId: Z(n) ?? "" });
    return E.current = {
      autoPlay: s,
      isMuted: r,
      videoId: Z(n) ?? ""
    }, me(
      h,
      () => ({
        play: () => {
          const i = g.current;
          !i || !m.current || (k.current && (k.current = !1, i.seekTo(0, !0)), i.playVideo());
        },
        pause: () => {
          const i = g.current;
          !i || !m.current || i.pauseVideo();
        },
        seekToStart: () => {
          const i = g.current;
          !i || !m.current || (k.current = !1, i.seekTo(0, !0));
        },
        unMute: () => {
          const i = g.current;
          !i || !m.current || i.unMute();
        },
        mute: () => {
          const i = g.current;
          !i || !m.current || i.mute();
        },
        isPaused: () => !R.current || k.current
      }),
      []
    ), W(() => {
      if (!p.current) return;
      let _ = !1;
      return ke().then((M) => {
        if (_ || !p.current) return;
        const D = document.createElement("div");
        D.style.width = "100%", D.style.height = "100%", p.current.innerHTML = "", p.current.appendChild(D);
        const { videoId: z, autoPlay: P } = E.current;
        g.current = new M.Player(D, {
          videoId: z,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: P ? 1 : 0,
            controls: 0,
            modestbranding: 1,
            rel: 0,
            playsinline: 1,
            iv_load_policy: 3,
            cc_load_policy: 0,
            disablekb: 1,
            fs: 0
          },
          events: {
            onReady: (S) => {
              _ || (m.current = !0, E.current.isMuted ? S.target.mute() : S.target.unMute(), E.current.autoPlay && S.target.playVideo());
            },
            onStateChange: (S) => {
              _ || (S.data === M.PlayerState.PLAYING ? (R.current = !0, k.current = !1, v.current.onPlayStateChange(!0)) : S.data === M.PlayerState.PAUSED ? (R.current = !1, v.current.onPlayStateChange(!1)) : S.data === M.PlayerState.ENDED && (R.current = !1, k.current = !0, v.current.onEnded()));
            }
          }
        });
      }).catch(() => {
        R.current = !1, v.current.onPlayStateChange(!1);
      }), () => {
        var M;
        _ = !0, m.current = !1, R.current = !1;
        try {
          (M = g.current) == null || M.destroy();
        } catch {
        }
        g.current = null;
      };
    }, []), W(() => {
      const i = g.current, _ = Z(n);
      !i || !m.current || !_ || (k.current = !1, s ? i.loadVideoById(_) : (i.cueVideoById(_), R.current = !1, v.current.onPlayStateChange(!1)));
    }, [n, s]), W(() => {
      const i = g.current;
      !i || !m.current || (r ? i.mute() : i.unMute());
    }, [r]), /* @__PURE__ */ e(
      "div",
      {
        ref: p,
        style: {
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          ...b
        }
      }
    );
  }
), Ee = ({
  videoRef: t,
  youtubeRef: n,
  source: s,
  videoUrl: r,
  autoPlay: l = !0,
  title: o,
  hasStarted: b,
  isPlaying: h = !1,
  isFullscreen: p = !1,
  isMuted: g = !1,
  clipNumber: m,
  mode: R = "light",
  titleAlign: k = "left",
  surroundSrc: v,
  onTogglePlay: E,
  onToggleFullscreen: i,
  onToggleMute: _,
  onPrevClip: M,
  onNextClip: D,
  onPlayStateChange: z,
  onEnded: P,
  onPlaqueClick: S
}) => {
  const [O, B] = N(
    () => typeof window < "u" ? window.matchMedia("(max-width: 560px)").matches : !1
  ), [X, J] = N(
    () => typeof window < "u" ? window.innerHeight > window.innerWidth : !1
  ), $ = F(null), L = F(null), d = F(null), f = F(!1);
  W(() => {
    const a = L.current, y = d.current;
    return () => {
      a && c.killTweensOf(a), y && c.killTweensOf(y);
    };
  }, []), W(() => {
    if (typeof window > "u") return;
    const a = window.matchMedia("(max-width: 560px)");
    B(a.matches);
    const y = (Y) => B(Y.matches);
    return a.addEventListener("change", y), () => a.removeEventListener("change", y);
  }, []), W(() => {
    if (typeof window > "u") return;
    const a = () => {
      J(window.innerHeight > window.innerWidth);
    };
    return a(), window.addEventListener("resize", a), window.addEventListener("orientationchange", a), () => {
      window.removeEventListener("resize", a), window.removeEventListener("orientationchange", a);
    };
  }, []), W(() => {
    var y, Y;
    const a = $.current;
    if (a)
      if (p)
        T() || c.fromTo(
          a,
          { scale: 0.72, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity"
          }
        ), typeof a.requestFullscreen == "function" && a.requestFullscreen().then(() => {
          var re, oe;
          f.current = !0;
          const C = screen.orientation;
          (oe = (re = C == null ? void 0 : C.lock) == null ? void 0 : re.call(C, "landscape")) == null || oe.catch(() => {
          });
        }).catch(() => {
          f.current = !1;
        });
      else {
        typeof document < "u" && document.fullscreenElement === a && (f.current = !1, (y = document.exitFullscreen) == null || y.call(document).catch(() => {
        }));
        try {
          const C = screen.orientation;
          (Y = C == null ? void 0 : C.unlock) == null || Y.call(C);
        } catch {
        }
      }
  }, [p]), W(() => {
    if (!p || typeof document > "u") return;
    const a = () => {
      f.current && !document.fullscreenElement && (f.current = !1, i == null || i());
    }, y = (Y) => {
      Y.key === "Escape" && !document.fullscreenElement && (i == null || i());
    };
    return document.addEventListener("fullscreenchange", a), window.addEventListener("keydown", y), () => {
      document.removeEventListener("fullscreenchange", a), window.removeEventListener("keydown", y);
    };
  }, [p, i]);
  const x = R === "dark" ? "rgba(2, 6, 23, 0.72)" : "rgba(42, 27, 16, 0.36)";
  return /* @__PURE__ */ I(
    "div",
    {
      style: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%"
      },
      children: [
        /* @__PURE__ */ I(
          "div",
          {
            style: {
              position: "relative",
              width: "100%",
              padding: "clamp(10px, 2.2vw, 18px) clamp(10px, 2.4vw, 20px) clamp(10px, 2vw, 16px)",
              boxSizing: "border-box",
              borderRadius: 10,
              background: "linear-gradient(170deg, #2d323b 0%, #1d2128 48%, #13161b 100%)",
              border: "2px solid #0b0d10",
              boxShadow: `0 18px 36px ${x}, 0 4px 10px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -2px 0 rgba(0, 0, 0, 0.65)`,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(8px, 1.8vw, 14px)"
            },
            children: [
              v && /* @__PURE__ */ e(
                "img",
                {
                  src: v,
                  alt: "",
                  "aria-hidden": "true",
                  style: {
                    position: "absolute",
                    inset: 0,
                    width: "100%",
                    height: "100%",
                    objectFit: "fill",
                    pointerEvents: "none",
                    zIndex: 4
                  }
                }
              ),
              /* @__PURE__ */ I(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: O ? 6 : "clamp(6px, 1.4vw, 10px)",
                    padding: O ? 0 : "clamp(8px, 1.8vw, 12px) clamp(8px, 1.8vw, 12px) clamp(6px, 1.4vw, 10px)",
                    borderRadius: O ? 0 : 8,
                    background: O ? "transparent" : "linear-gradient(180deg, #22262e 0%, #171a20 100%)",
                    border: O ? "none" : "1.5px solid #0c0e12",
                    boxShadow: O ? "none" : "inset 0 2px 6px rgba(0, 0, 0, 0.65), 0 1px 0 rgba(255, 255, 255, 0.08)",
                    minWidth: 0
                  },
                  children: [
                    (() => {
                      const y = `${m !== void 0 ? `CH ${String(m).padStart(2, "0")} · ` : ""}${o}`;
                      return /* @__PURE__ */ e(
                        "div",
                        {
                          style: {
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: 8,
                            width: "100%",
                            minWidth: 0
                          },
                          children: /* @__PURE__ */ e(
                            "button",
                            {
                              type: "button",
                              onClick: S,
                              title: y,
                              "aria-label": S ? `Open playlist (${y})` : y,
                              style: {
                                display: "block",
                                width: "100%",
                                boxSizing: "border-box",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                textAlign: k,
                                padding: "5px clamp(10px, 2.4vw, 14px)",
                                borderRadius: 4,
                                background: "#090d12",
                                border: "1px solid #2b323d",
                                boxShadow: "inset 0 1px 4px rgba(0, 0, 0, 0.85)",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: "clamp(10px, 1.8vw, 12px)",
                                fontWeight: 700,
                                letterSpacing: "0.07em",
                                color: "#ffffff",
                                textShadow: "0 0 8px rgba(255, 255, 255, 0.28)",
                                textTransform: "uppercase",
                                whiteSpace: "nowrap",
                                cursor: S ? "pointer" : "default"
                              },
                              children: y
                            }
                          )
                        }
                      );
                    })(),
                    /* @__PURE__ */ I("div", { style: { position: "relative", width: "100%" }, children: [
                      /* @__PURE__ */ I(
                        "button",
                        {
                          ref: $,
                          type: "button",
                          onClick: p ? i : E,
                          "aria-label": p ? `Exit full screen for ${o}` : h ? `Pause ${o}` : `Play ${o}`,
                          style: p ? {
                            position: "fixed",
                            inset: 0,
                            width: "100vw",
                            height: "100dvh",
                            padding: 0,
                            margin: 0,
                            borderRadius: 0,
                            border: "none",
                            background: "#000000",
                            overflow: "hidden",
                            cursor: "pointer",
                            boxShadow: "none",
                            zIndex: 9999,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            outlineOffset: -3
                          } : {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "4 / 3",
                            padding: 0,
                            margin: 0,
                            borderRadius: 6,
                            border: "3px solid #090b0e",
                            background: "#05070a",
                            overflow: "hidden",
                            cursor: "pointer",
                            boxShadow: "inset 0 0 26px rgba(0, 0, 0, 0.95), 0 0 0 1px rgba(255, 255, 255, 0.06)",
                            outlineOffset: 3
                          },
                          children: [
                            !b && /* @__PURE__ */ e(
                              "div",
                              {
                                style: {
                                  position: "absolute",
                                  inset: 0,
                                  display: "flex",
                                  flexDirection: "column",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  background: "radial-gradient(circle at 50% 45%, #1e293b 0%, #090d14 100%)"
                                },
                                children: /* @__PURE__ */ I(
                                  "svg",
                                  {
                                    viewBox: "0 0 240 180",
                                    width: "100%",
                                    height: "100%",
                                    "aria-hidden": "true",
                                    style: { display: "block" },
                                    children: [
                                      /* @__PURE__ */ e("rect", { x: "24", y: "24", width: "32", height: "84", fill: "#e2e8f0", opacity: "0.85" }),
                                      /* @__PURE__ */ e("rect", { x: "56", y: "24", width: "32", height: "84", fill: "#f59e0b", opacity: "0.85" }),
                                      /* @__PURE__ */ e("rect", { x: "88", y: "24", width: "32", height: "84", fill: "#14b8a6", opacity: "0.85" }),
                                      /* @__PURE__ */ e("rect", { x: "120", y: "24", width: "32", height: "84", fill: "#22c55e", opacity: "0.85" }),
                                      /* @__PURE__ */ e("rect", { x: "152", y: "24", width: "32", height: "84", fill: "#a855f7", opacity: "0.85" }),
                                      /* @__PURE__ */ e("rect", { x: "184", y: "24", width: "32", height: "84", fill: "#ef4444", opacity: "0.85" }),
                                      /* @__PURE__ */ e(
                                        "circle",
                                        {
                                          cx: "120",
                                          cy: "90",
                                          r: "48",
                                          fill: "rgba(15, 23, 42, 0.72)",
                                          stroke: "#f8fafc",
                                          strokeWidth: "2.5"
                                        }
                                      ),
                                      /* @__PURE__ */ e("line", { x1: "120", y1: "42", x2: "120", y2: "138", stroke: "#f8fafc", strokeWidth: "1.5", opacity: "0.6" }),
                                      /* @__PURE__ */ e("line", { x1: "72", y1: "90", x2: "168", y2: "90", stroke: "#f8fafc", strokeWidth: "1.5", opacity: "0.6" }),
                                      /* @__PURE__ */ e("rect", { x: "64", y: "132", width: "112", height: "24", rx: "4", fill: "#0f172a", stroke: "#475569", strokeWidth: "1.5" }),
                                      /* @__PURE__ */ e(
                                        "text",
                                        {
                                          x: "120",
                                          y: "148",
                                          textAnchor: "middle",
                                          fill: "#f8fafc",
                                          fontSize: "11",
                                          fontWeight: "700",
                                          letterSpacing: "2",
                                          fontFamily: "system-ui, -apple-system, sans-serif",
                                          children: "STAND BY"
                                        }
                                      )
                                    ]
                                  }
                                )
                              }
                            ),
                            s === "youtube" ? /* @__PURE__ */ e(
                              Fe,
                              {
                                ref: n,
                                src: r,
                                autoPlay: l,
                                isMuted: g,
                                onPlayStateChange: z,
                                onEnded: P,
                                style: {
                                  display: "block",
                                  width: p && X ? "100dvh" : "100%",
                                  height: p && X ? "100vw" : "100%",
                                  maxWidth: "none",
                                  maxHeight: "none",
                                  flexShrink: 0,
                                  transform: p && X ? "rotate(90deg)" : "none",
                                  opacity: b ? 1 : 0
                                }
                              }
                            ) : /* @__PURE__ */ e(
                              "video",
                              {
                                ref: t,
                                src: r,
                                muted: g,
                                playsInline: !0,
                                preload: "metadata",
                                onPlay: () => z(!0),
                                onPause: () => {
                                  var a;
                                  (a = t.current) != null && a.ended || z(!1);
                                },
                                onEnded: P,
                                style: p ? {
                                  display: "block",
                                  width: X ? "100dvh" : "100%",
                                  height: X ? "100vw" : "100%",
                                  maxWidth: "none",
                                  maxHeight: "none",
                                  flexShrink: 0,
                                  transform: X ? "rotate(90deg)" : "none",
                                  objectFit: "contain",
                                  objectPosition: "center",
                                  opacity: b ? 1 : 0
                                } : {
                                  display: "block",
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  objectPosition: "center",
                                  opacity: b ? 1 : 0
                                }
                              }
                            ),
                            !p && /* @__PURE__ */ e(
                              "span",
                              {
                                "aria-hidden": "true",
                                style: {
                                  position: "absolute",
                                  inset: 0,
                                  pointerEvents: "none",
                                  background: "radial-gradient(ellipse 95% 85% at 22% 14%, rgba(255, 250, 235, 0.14) 0%, transparent 52%), radial-gradient(circle at 50% 50%, transparent 62%, rgba(0, 0, 0, 0.34) 100%)"
                                }
                              }
                            )
                          ]
                        }
                      ),
                      !p && (() => {
                        const a = {
                          width: "clamp(34px, 8vw, 48px)",
                          height: "clamp(34px, 8vw, 48px)",
                          borderRadius: 6,
                          background: "rgba(9, 13, 18, 0.85)",
                          border: "1px solid #2b323d",
                          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.65)",
                          color: "#4ade80",
                          display: "inline-flex",
                          alignItems: "center",
                          justifyContent: "center",
                          padding: 0,
                          cursor: "pointer",
                          pointerEvents: "auto",
                          userSelect: "none",
                          touchAction: "manipulation"
                        };
                        return /* @__PURE__ */ I(
                          "div",
                          {
                            style: {
                              position: "absolute",
                              bottom: "clamp(6px, 2vw, 12px)",
                              right: "clamp(6px, 2vw, 12px)",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "flex-end",
                              gap: "clamp(6px, 1.5vw, 8px)",
                              pointerEvents: "none",
                              zIndex: 5
                            },
                            children: [
                              /* @__PURE__ */ e(
                                "button",
                                {
                                  ref: L,
                                  type: "button",
                                  onClick: (y) => {
                                    ae(L.current, !0), E(), y.currentTarget.blur();
                                  },
                                  onMouseEnter: () => {
                                    H(L.current);
                                  },
                                  onMouseLeave: () => {
                                    V(L.current);
                                  },
                                  onPointerDown: () => {
                                    ie(L.current);
                                  },
                                  onFocus: () => {
                                    H(L.current);
                                  },
                                  onBlur: () => {
                                    V(L.current);
                                  },
                                  "aria-label": h ? `Pause ${o}` : `Play ${o}`,
                                  style: a,
                                  children: h ? /* @__PURE__ */ I(
                                    "svg",
                                    {
                                      width: "44%",
                                      height: "44%",
                                      viewBox: "0 0 24 24",
                                      fill: "currentColor",
                                      "aria-hidden": "true",
                                      children: [
                                        /* @__PURE__ */ e("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }),
                                        /* @__PURE__ */ e("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" })
                                      ]
                                    }
                                  ) : /* @__PURE__ */ e(
                                    "svg",
                                    {
                                      width: "44%",
                                      height: "44%",
                                      viewBox: "0 0 24 24",
                                      fill: "currentColor",
                                      "aria-hidden": "true",
                                      children: /* @__PURE__ */ e("polygon", { points: "6 4 20 12 6 20 6 4" })
                                    }
                                  )
                                }
                              ),
                              m !== void 0 && /* @__PURE__ */ e(
                                "button",
                                {
                                  ref: d,
                                  type: "button",
                                  onClick: (y) => {
                                    ae(d.current, !0), S == null || S(), y.currentTarget.blur();
                                  },
                                  onMouseEnter: () => {
                                    H(d.current);
                                  },
                                  onMouseLeave: () => {
                                    V(d.current);
                                  },
                                  onPointerDown: () => {
                                    ie(d.current);
                                  },
                                  onFocus: () => {
                                    H(d.current);
                                  },
                                  onBlur: () => {
                                    V(d.current);
                                  },
                                  "aria-label": S ? `Open playlist (Channel ${m})` : `Channel ${m}`,
                                  style: {
                                    ...a,
                                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                    fontSize: "clamp(13px, 3vw, 18px)",
                                    fontWeight: 800,
                                    fontVariantNumeric: "tabular-nums",
                                    lineHeight: 1,
                                    cursor: S ? "pointer" : "default"
                                  },
                                  children: String(m).padStart(2, "0")
                                }
                              )
                            ]
                          }
                        );
                      })()
                    ] })
                  ]
                }
              ),
              /* @__PURE__ */ I(
                "div",
                {
                  style: {
                    display: "grid",
                    gridTemplateColumns: O ? "auto 1fr auto" : "1fr auto 1fr",
                    alignItems: "center",
                    gap: "clamp(8px, 2vw, 16px)",
                    padding: "2px 4px 0"
                  },
                  children: [
                    !O && /* @__PURE__ */ e(
                      "div",
                      {
                        "aria-hidden": "true",
                        style: {
                          height: 16,
                          borderRadius: 3,
                          backgroundColor: "#0e1014",
                          backgroundImage: "repeating-linear-gradient(90deg, #272c35 0px, #272c35 2px, #0b0d10 2px, #0b0d10 6px)",
                          border: "1px solid #0a0c0f",
                          boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.85)"
                        }
                      }
                    ),
                    /* @__PURE__ */ I(
                      "div",
                      {
                        "aria-hidden": "true",
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: 10,
                          padding: "3px 12px",
                          borderRadius: 3,
                          background: "linear-gradient(180deg, #232730 0%, #15181e 100%)",
                          border: "1px solid #0c0e12",
                          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.08)"
                        },
                        children: [
                          /* @__PURE__ */ e(
                            "span",
                            {
                              style: {
                                fontFamily: 'Georgia, "Times New Roman", serif',
                                fontSize: "clamp(11px, 2.2vw, 14px)",
                                fontWeight: 700,
                                letterSpacing: "0.18em",
                                color: "#d4d8df",
                                textShadow: "0 1px 1px rgba(0, 0, 0, 0.85)"
                              },
                              children: "TRINITRON"
                            }
                          ),
                          !O && /* @__PURE__ */ e(
                            "span",
                            {
                              style: {
                                fontFamily: "system-ui, -apple-system, sans-serif",
                                fontSize: 9,
                                fontWeight: 700,
                                letterSpacing: "0.12em",
                                color: "#94a3b8"
                              },
                              children: "STEREO"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ I(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "flex-end",
                          gap: 6
                        },
                        children: [
                          M && /* @__PURE__ */ e(
                            "button",
                            {
                              type: "button",
                              onClick: M,
                              "aria-label": "Previous clip",
                              title: "Previous channel",
                              style: {
                                padding: "3px 7px",
                                borderRadius: 3,
                                background: "linear-gradient(180deg, #262b34 0%, #16191f 100%)",
                                border: "1px solid #0a0c0f",
                                color: "#cbd5e1",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 10,
                                fontWeight: 700,
                                cursor: "pointer"
                              },
                              children: "CH-"
                            }
                          ),
                          D && /* @__PURE__ */ e(
                            "button",
                            {
                              type: "button",
                              onClick: D,
                              "aria-label": "Next clip",
                              title: "Next channel",
                              style: {
                                padding: "3px 7px",
                                borderRadius: 3,
                                background: "linear-gradient(180deg, #262b34 0%, #16191f 100%)",
                                border: "1px solid #0a0c0f",
                                color: "#cbd5e1",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 10,
                                fontWeight: 700,
                                cursor: "pointer"
                              },
                              children: "CH+"
                            }
                          ),
                          _ && /* @__PURE__ */ e(
                            "button",
                            {
                              type: "button",
                              onClick: _,
                              "aria-label": g ? "Unmute sound" : "Mute sound",
                              title: g ? "Sound muted (click to unmute)" : "Sound on (click to mute)",
                              style: {
                                padding: "3px 7px",
                                borderRadius: 3,
                                background: "linear-gradient(180deg, #262b34 0%, #16191f 100%)",
                                border: "1px solid #0a0c0f",
                                color: g ? "#fbbf24" : "#4ade80",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 10,
                                fontWeight: 700,
                                cursor: "pointer"
                              },
                              children: g ? "MUTED" : "SOUND"
                            }
                          ),
                          i && /* @__PURE__ */ e(
                            "button",
                            {
                              type: "button",
                              onClick: i,
                              "aria-label": p ? "Exit full screen" : "Full screen",
                              title: p ? "Exit full screen" : "Full screen",
                              style: {
                                padding: "3px 7px",
                                borderRadius: 3,
                                background: "linear-gradient(180deg, #262b34 0%, #16191f 100%)",
                                border: "1px solid #0a0c0f",
                                color: "#4ade80",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 10,
                                fontWeight: 700,
                                cursor: "pointer"
                              },
                              children: "FULL"
                            }
                          ),
                          !O && /* @__PURE__ */ e(
                            "div",
                            {
                              "aria-hidden": "true",
                              style: {
                                flex: 1,
                                height: 16,
                                minWidth: 24,
                                borderRadius: 3,
                                backgroundColor: "#0e1014",
                                backgroundImage: "repeating-linear-gradient(90deg, #272c35 0px, #272c35 2px, #0b0d10 2px, #0b0d10 6px)",
                                border: "1px solid #0a0c0f",
                                boxShadow: "inset 0 1px 3px rgba(0, 0, 0, 0.85)"
                              }
                            }
                          ),
                          /* @__PURE__ */ e(
                            "div",
                            {
                              "aria-hidden": "true",
                              style: {
                                width: 14,
                                height: 10,
                                borderRadius: 2,
                                background: "linear-gradient(180deg, #3b0d14 0%, #1a0609 100%)",
                                border: "1px solid #090b0e"
                              }
                            }
                          ),
                          /* @__PURE__ */ e(
                            "div",
                            {
                              "aria-hidden": "true",
                              style: {
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                background: h ? "#22c55e" : "#ef4444",
                                boxShadow: h ? "0 0 8px rgba(34, 197, 94, 0.9)" : "0 0 6px rgba(239, 68, 68, 0.75)"
                              }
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
        /* @__PURE__ */ e(
          "div",
          {
            "aria-hidden": "true",
            style: {
              display: "flex",
              justifyContent: "space-between",
              width: "86%",
              padding: "0 8px",
              boxSizing: "border-box"
            },
            children: [0, 1].map((a) => /* @__PURE__ */ e(
              "div",
              {
                style: {
                  width: 48,
                  height: 7,
                  borderRadius: "0 0 4px 4px",
                  background: "#0f1217",
                  border: "1.5px solid #07090b",
                  borderTop: "none",
                  boxShadow: `0 4px 10px ${x}`
                }
              },
              a
            ))
          }
        )
      ]
    }
  );
}, K = [
  {
    id: "tv-promo",
    title: "Modern Flash TV",
    source: "local",
    src: "/flash/tv-promo.mp4"
  }
], Ie = ({ active: t }) => {
  const [n, s] = N(0), [r, l] = N(!1), [o, b] = N(!0), h = F(null), p = F(null), g = K[n] ?? {
    title: "Modern Flash TV",
    source: "youtube",
    src: "https://www.youtube.com/watch?v=JIPL6peBaWk"
  }, m = q(() => {
    var E, i;
    if (g.source === "youtube") {
      r ? (E = p.current) == null || E.pause() : (i = p.current) == null || i.play();
      return;
    }
    const v = h.current;
    v && (v.paused ? v.play() : v.pause());
  }, [g.source, r]), R = q(() => {
    b((v) => !v);
  }, []), k = q(() => {
    if (K.length > 1) {
      s((E) => (E + 1) % K.length);
      return;
    }
    const v = h.current;
    v && (v.currentTime = 0, v.play());
  }, []);
  return /* @__PURE__ */ e(
    "div",
    {
      "data-movieclip": "tv-promo-ad",
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        width: "min(520px, 78cqw, calc(74cqh * 1.15))",
        maxWidth: "100%"
      },
      children: t ? /* @__PURE__ */ e(
        Ee,
        {
          videoRef: h,
          youtubeRef: p,
          source: g.source,
          videoUrl: g.src,
          autoPlay: !0,
          title: g.title,
          hasStarted: !0,
          isPlaying: r,
          isMuted: o,
          clipNumber: n + 1,
          mode: "light",
          titleAlign: "center",
          onTogglePlay: m,
          onToggleMute: R,
          onPrevClip: void 0,
          onNextClip: void 0,
          onPlayStateChange: l,
          onEnded: k
        }
      ) : null
    }
  );
}, Re = "'Space Grotesk', 'Inter', system-ui, -apple-system, BlinkMacSystemFont, sans-serif", A = {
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
}, Me = {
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
function se(t, n, s, r = "#FFFFFF") {
  return t.map((l, o) => {
    const b = n + o;
    return /* @__PURE__ */ e(
      "span",
      {
        "data-ident-word": b,
        style: {
          display: "inline-flex",
          whiteSpace: "nowrap"
        },
        children: Array.from(l).map((h, p) => {
          const g = s.current++;
          return /* @__PURE__ */ e(
            ye,
            {
              char: h,
              charIndex: p,
              wordIndex: b,
              totalIndex: g,
              color: r
            },
            `${b}-${p}`
          );
        })
      },
      `${l}-${b}`
    );
  });
}
function Pe({
  width: t = "100%",
  height: n = "100%",
  headline: s = "Modern Flash",
  autoPlay: r = !0,
  loop: l = !0,
  speed: o = 1,
  background: b = "sky",
  onComplete: h,
  className: p,
  style: g
}) {
  const m = F(null), R = F(null), k = F(null), v = F(null), E = F(null), i = F(!1), [_, M] = N(!1), { leadingWords: D, trailingWords: z } = xe(() => {
    const d = s.trim().split(/\s+/).filter(Boolean);
    if (d.length <= 1)
      return { leadingWords: [], trailingWords: d };
    const f = Math.floor(d.length / 2);
    return {
      leadingWords: d.slice(0, f),
      trailingWords: d.slice(f)
    };
  }, [s]), P = q(() => {
    E.current && (E.current.kill(), E.current = null);
  }, []), S = q(() => {
    const d = k.current;
    if (!d || !l || T()) return;
    P();
    const { idle: f, transformOrigin: w } = A, x = c.timeline({
      repeat: -1,
      repeatDelay: f.repeatDelay,
      delay: f.repeatDelay
    });
    x.timeScale(o), x.to(d, { ...f.squash, transformOrigin: w }).to(d, { ...f.rebound, transformOrigin: w }), E.current = x;
  }, [l, o, P]);
  W(() => {
    var y;
    const d = k.current, f = R.current, w = v.current;
    if (!d || !f) return;
    const x = (y = m.current) == null ? void 0 : y.querySelectorAll(
      '[data-movieclip="ident-char"]'
    ), a = c.context(() => {
      if (!r) {
        c.set(f, {
          xPercent: 0,
          rotation: 0,
          rotationX: 0,
          scale: 1,
          opacity: 1,
          pointerEvents: "auto",
          transformPerspective: 900,
          transformOrigin: "50% 50%"
        }), c.set(d, {
          scaleX: 1,
          scaleY: 1,
          rotation: 0,
          y: 0,
          transformOrigin: A.transformOrigin
        }), x && x.length > 0 && c.set(x, {
          opacity: 1,
          scale: 1,
          y: 0,
          rotation: 0
        }), w && c.set(w, {
          opacity: 0,
          scale: 0.9,
          y: 12,
          pointerEvents: "none"
        }), M(!1), h == null || h(), l && !T() && S();
        return;
      }
      if (T()) {
        c.set(f, {
          opacity: 0,
          pointerEvents: "none"
        }), w && c.set(w, {
          opacity: 1,
          scale: 1,
          y: 0,
          pointerEvents: "auto"
        }), M(!0), h == null || h();
        return;
      }
      c.set(f, {
        xPercent: 0,
        rotation: 0,
        rotationX: -540,
        scale: 0.85,
        opacity: 0,
        pointerEvents: "auto",
        transformPerspective: 900,
        transformOrigin: "50% 50%"
      }), c.set(d, {
        scaleX: 1,
        scaleY: 1,
        rotation: 0,
        y: 0,
        transformOrigin: A.transformOrigin
      }), x && x.length > 0 && c.set(x, {
        opacity: 1,
        scale: 1,
        y: 0,
        rotation: 0
      }), w && c.set(w, {
        opacity: 0,
        scale: 0.9,
        y: 12,
        pointerEvents: "none"
      }), M(!1);
      const Y = c.timeline({
        onComplete: () => {
          h == null || h();
        }
      });
      Y.timeScale(o), Y.to(f, {
        rotationX: 0,
        scale: 1,
        opacity: 1,
        duration: 0.55,
        ease: "power3.out",
        transformPerspective: 900,
        transformOrigin: "50% 50%"
      }), Y.to(
        f,
        {
          rotationX: -540,
          scale: 0.85,
          opacity: 0,
          duration: 0.5,
          ease: "power3.in",
          transformPerspective: 900,
          transformOrigin: "50% 50%",
          onComplete: () => {
            c.set(f, { pointerEvents: "none" });
          }
        },
        "+=1"
      ), w && Y.to(
        w,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.3,
          ease: "back.out(1.4)",
          onStart: () => {
            c.set(w, { pointerEvents: "auto" }), M(!0);
          }
        },
        "+=0.18"
      );
    }, m);
    return () => {
      P(), a.revert();
    };
  }, [r, l, o, h, S, P]);
  const O = q(() => {
    var y;
    i.current = !0;
    const d = k.current;
    if (!d || T()) return;
    P(), c.killTweensOf(d);
    const { hover: f, transformOrigin: w } = A, x = c.timeline();
    x.timeScale(o), x.to(d, { ...f.squash, transformOrigin: w }).to(d, { ...f.rebound, transformOrigin: w });
    const a = (y = m.current) == null ? void 0 : y.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    a && a.length > 0 && c.to(a, {
      scale: 1.08,
      duration: 0.16,
      stagger: 0.015,
      yoyo: !0,
      repeat: 1,
      ease: "power1.out"
    });
  }, [o, P]), B = q(() => {
    var a;
    const d = k.current;
    if (!d || T()) return;
    P(), c.killTweensOf(d);
    const { press: f, transformOrigin: w } = A;
    c.to(d, { ...f, transformOrigin: w });
    const x = (a = m.current) == null ? void 0 : a.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    x && x.length > 0 && c.to(x, { y: 2, scale: 0.95, duration: 0.06 });
  }, [P]), X = q(() => {
    var C;
    const d = k.current;
    if (!d || T()) return;
    P(), c.killTweensOf(d);
    const { boing: f, rest: w, transformOrigin: x } = A, a = i.current ? f.rebound : { ...f.rebound, scaleX: w.scaleX, scaleY: w.scaleY, y: w.y }, y = c.timeline({
      onComplete: () => {
        !i.current && l && S();
      }
    });
    y.timeScale(o), y.to(d, { ...f.squash, transformOrigin: x }).to(d, { ...a, transformOrigin: x });
    const Y = (C = m.current) == null ? void 0 : C.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    Y && Y.length > 0 && y.to(
      Y,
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
  }, [l, o, S, P]), J = q(() => {
    var a;
    i.current = !1;
    const d = k.current;
    if (!d || T()) return;
    c.killTweensOf(d);
    const { rest: f, transformOrigin: w } = A;
    c.to(d, {
      ...f,
      transformOrigin: w,
      onComplete: () => {
        l && !i.current && S();
      }
    });
    const x = (a = m.current) == null ? void 0 : a.querySelectorAll(
      '[data-movieclip="ident-char"]'
    );
    x && x.length > 0 && c.to(x, {
      scale: 1,
      y: 0,
      rotation: 0,
      duration: 0.22,
      ease: "power2.out"
    });
  }, [l, S]), $ = D.length > 0, L = { current: 0 };
  return /* @__PURE__ */ I(
    "section",
    {
      ref: m,
      "aria-label": "Modern Flash Ident",
      "data-movieclip": "ident",
      "data-ident-layout": "horizontal",
      className: `flash-ident ${p ?? ""}`.trim(),
      style: {
        position: "relative",
        width: t,
        height: n,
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
        fontFamily: Re,
        ...g
      },
      children: [
        b === "sky" ? /* @__PURE__ */ e(Se, {}) : b && b !== "none" ? b : null,
        /* @__PURE__ */ e("style", { children: `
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
        }
      ` }),
        /* @__PURE__ */ e("h1", { style: Me, children: s }),
        /* @__PURE__ */ I(
          "div",
          {
            ref: R,
            "data-ident-lockup": "horizontal",
            style: {
              position: "relative",
              width: "min(92cqw, 100%)",
              height: "min(92cqh, 100%)",
              willChange: "transform, opacity"
            },
            children: [
              /* @__PURE__ */ e(
                "button",
                {
                  ref: k,
                  type: "button",
                  "aria-label": "Sproing lightning bolt",
                  "data-ident-bolt": "true",
                  onPointerEnter: O,
                  onPointerDown: B,
                  onPointerLeave: J,
                  onClick: X,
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
                  children: /* @__PURE__ */ e(
                    ve,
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
              /* @__PURE__ */ I(
                "div",
                {
                  "aria-hidden": "true",
                  "data-ident-wordmark": "true",
                  style: {
                    pointerEvents: "none",
                    zIndex: 2
                  },
                  children: [
                    $ ? /* @__PURE__ */ e(
                      "div",
                      {
                        "data-ident-tier": "leading",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.2em",
                          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                          fontSize: "clamp(23.28px, min(5.43cqw, 8.25cqh), 62.09px)",
                          fontWeight: 200,
                          lineHeight: 1.02,
                          letterSpacing: "0.02em",
                          color: "#15246B",
                          textShadow: "none",
                          pointerEvents: "none"
                        },
                        children: se(D, 0, L, "#15246B")
                      }
                    ) : null,
                    /* @__PURE__ */ e(
                      "div",
                      {
                        "data-ident-tier": "trailing",
                        style: {
                          display: "flex",
                          flexWrap: "nowrap",
                          gap: "0.2em",
                          fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
                          fontSize: "clamp(34px, min(8.3cqw, 12.8cqh), 100px)",
                          fontWeight: 900,
                          lineHeight: 0.92,
                          letterSpacing: "-0.04em",
                          color: "#FFFFFF",
                          textShadow: "0 8px 28px rgba(15, 23, 42, 0.28)",
                          pointerEvents: "none",
                          zIndex: 3
                        },
                        children: se(z, D.length, L, "#FFFFFF")
                      }
                    )
                  ]
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            ref: v,
            "data-movieclip": "tv-promo-wrapper",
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
            children: /* @__PURE__ */ e(Ie, { active: _ })
          }
        )
      ]
    }
  );
}
const te = {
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
function Ye(t) {
  const n = t.container, s = be(n);
  let r = {
    ...te.defaultProps,
    ...t.props,
    onComplete: () => {
      var o;
      (o = t.onComplete) == null || o.call(t), t.dispatchEvent("flash:complete", { id: te.id });
    }
  };
  const l = (o) => {
    s.render(u.createElement(Pe, o));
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
        s.unmount();
      } catch (o) {
        console.warn("[IdentMovie] Error during root unmount:", o);
      }
    },
    setProps(o) {
      r = {
        ...r,
        ...o
      }, l(r);
    }
  };
}
const Ce = {
  manifest: te,
  mount: Ye
};
var de;
typeof window < "u" && ((de = window.FlashPlayer) == null || de.registerMovie(Ce));
export {
  Ce as default,
  Ce as definition,
  te as manifest,
  Ye as mount
};
