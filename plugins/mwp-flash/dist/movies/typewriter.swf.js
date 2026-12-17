const ce = globalThis.__MODERN_FLASH_RUNTIME__;
if (!ce)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var _e;
const i = ((_e = ce.React) == null ? void 0 : _e.default) ?? ce.React;
i.Children;
i.Component;
i.Fragment;
i.Profiler;
i.PureComponent;
i.StrictMode;
i.Suspense;
i.cloneElement;
i.createContext;
i.createElement;
i.createRef;
i.forwardRef;
i.isValidElement;
i.lazy;
i.memo;
i.startTransition;
i.use;
i.useActionState;
i.useCallback;
i.useContext;
i.useDebugValue;
i.useDeferredValue;
const F = i.useEffect;
i.useId;
i.useImperativeHandle;
i.useInsertionEffect;
const He = i.useLayoutEffect, be = i.useMemo;
i.useOptimistic;
i.useReducer;
const k = i.useRef, X = i.useState;
i.useSyncExternalStore;
i.useTransition;
i.version;
const le = globalThis.__MODERN_FLASH_RUNTIME__;
if (!le)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var Ce;
const ke = ((Ce = le.ReactDOMClient) == null ? void 0 : Ce.default) ?? le.ReactDOMClient, Be = ke.createRoot;
ke.hydrateRoot;
const De = globalThis.__MODERN_FLASH_RUNTIME__;
if (!De)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const fe = De.ReactJSXRuntime;
fe.Fragment;
const v = fe.jsx, z = fe.jsxs, Oe = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Oe)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const Pe = Oe.gsap, g = Pe;
function Ge() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const Ve = /* @__PURE__ */ new Set([
  "P",
  "DIV",
  "H1",
  "H2",
  "H3",
  "H4",
  "H5",
  "H6",
  "BLOCKQUOTE",
  "LI",
  "SECTION",
  "HEADER"
]), We = /* @__PURE__ */ new Set(["SCRIPT", "STYLE", "IFRAME", "OBJECT", "EMBED", "NOSCRIPT"]);
function se(t) {
  const s = Math.sin(t * 12.9898 + 78.233) * 43758.5453;
  return (s - Math.floor(s)) * 2 - 1;
}
function ze(t) {
  const s = {}, e = t.style;
  return e.color && (s.color = e.color), e.fontSize && (s.fontSize = e.fontSize), e.fontWeight && (s.fontWeight = e.fontWeight), e.fontStyle && (s.fontStyle = e.fontStyle), e.textDecoration && (s.textDecoration = e.textDecoration), e.letterSpacing && (s.letterSpacing = e.letterSpacing), s;
}
function $e(t, s) {
  const e = s ? ze(s) : {};
  switch (t) {
    case "STRONG":
    case "B":
      return { ...e, fontWeight: 700 };
    case "EM":
    case "I":
      return { ...e, fontStyle: "italic" };
    case "U":
      return { ...e, textDecoration: "underline" };
    case "S":
    case "DEL":
      return { ...e, textDecoration: "line-through" };
    case "SMALL":
      return { ...e, fontSize: "0.72em" };
    case "H1":
      return { ...e, fontSize: "1.32em", fontWeight: 700 };
    case "H2":
      return { ...e, fontSize: "1.14em", fontWeight: 700 };
    case "H3":
      return { ...e, fontSize: "1.0em", fontWeight: 700 };
    case "MARK":
      return { ...e, color: e.color || "#b91c1c" };
    default:
      return e;
  }
}
function qe(t) {
  const s = (t ?? "").replace(/\r\n/g, `
`), e = [{ lineIndex: 0, tokens: [] }];
  let n = 0;
  const o = () => {
    e.push({ lineIndex: e.length, tokens: [] });
  }, c = (u, p, E) => {
    if (u === `
`) {
      o();
      return;
    }
    const y = Number((se(n + 1) * 0.85).toFixed(2)), S = Number((se(n + 101) * 0.55).toFixed(2)), C = Number((0.91 + se(n + 211) * 0.07).toFixed(2));
    e[e.length - 1].tokens.push({
      index: n,
      char: u,
      isSpace: u === " " || u === " " || u === "	",
      style: p,
      className: E,
      jitterY: y,
      jitterDeg: S,
      inkOpacity: C
    }), n += 1;
  }, w = (u, p, E) => {
    for (const y of u)
      c(y, p, E);
  };
  if (typeof DOMParser < "u") {
    const E = new DOMParser().parseFromString(`<div>${s}</div>`, "text/html").body.firstElementChild, y = (S, C, D) => {
      if (S.nodeType === Node.TEXT_NODE) {
        const V = S.textContent ?? "";
        w(V, C, D);
        return;
      }
      if (S.nodeType !== Node.ELEMENT_NODE) return;
      const O = S, H = O.tagName.toUpperCase();
      if (We.has(H)) return;
      if (H === "BR") {
        o();
        return;
      }
      const U = Ve.has(H), ee = e[e.length - 1];
      U && ee.tokens.length > 0 && o();
      const te = {
        ...C,
        ...$e(H, O)
      }, I = O.getAttribute("class") || void 0, ne = [D, I].filter(Boolean).join(" ") || void 0;
      for (const V of Array.from(O.childNodes))
        y(V, te, ne);
      U && e[e.length - 1].tokens.length > 0 && O.nextSibling && o();
    };
    if (E)
      for (const S of Array.from(E.childNodes))
        y(S, {});
  } else {
    const u = s.replace(/<br\s*\/?>/gi, `
`).replace(/<[^>]+>/g, "");
    w(u, {});
  }
  return e.length > 1 && e[e.length - 1].tokens.length === 0 && e.pop(), e;
}
let ae = null, Z = null;
function Ae() {
  if (typeof window > "u") return null;
  const t = window.AudioContext || window.webkitAudioContext;
  if (!t) return null;
  if (!ae)
    try {
      ae = new t();
    } catch {
      return null;
    }
  return ae;
}
function Ue(t) {
  if (Z && Z.sampleRate === t.sampleRate)
    return Z;
  const s = Math.floor(t.sampleRate * 0.06), e = t.createBuffer(1, s, t.sampleRate), n = e.getChannelData(0);
  for (let o = 0; o < s; o += 1)
    n[o] = (Math.random() * 2 - 1) * Math.exp(-o / (t.sampleRate * 0.012));
  return Z = e, e;
}
function Ye() {
  const t = Ae();
  t && t.state === "suspended" && t.resume().catch(() => {
  });
}
function Re(t = !1, s = 0) {
  try {
    const e = Ae();
    if (!e || e.state !== "running") return;
    const n = e.currentTime, o = e.createBufferSource();
    o.buffer = Ue(e);
    const c = e.createBiquadFilter();
    c.type = "bandpass", c.frequency.setValueAtTime((t ? 900 : 2400) + s * 380, n), c.Q.setValueAtTime(t ? 1.4 : 2.6, n);
    const w = e.createGain();
    w.gain.setValueAtTime(t ? 0.09 : 0.16, n), w.gain.exponentialRampToValueAtTime(1e-3, n + (t ? 0.045 : 0.032)), o.connect(c), c.connect(w), w.connect(e.destination), o.start(n);
    const u = e.createOscillator();
    u.type = "triangle", u.frequency.setValueAtTime((t ? 115 : 175) + s * 22, n), u.frequency.exponentialRampToValueAtTime(48, n + 0.038);
    const p = e.createGain();
    p.gain.setValueAtTime(t ? 0.12 : 0.08, n), p.gain.exponentialRampToValueAtTime(1e-3, n + 0.042), u.connect(p), p.connect(e.destination), u.start(n), u.stop(n + 0.045);
  } catch {
  }
}
const J = 800, $ = 100, q = 400, Q = 50, Ke = 92;
function Le(t, s) {
  let e = t.offsetWidth / 2, n = t.offsetHeight / 2, o = t;
  for (; o && o !== s; )
    e += o.offsetLeft, n += o.offsetTop, o = o.offsetParent;
  return { x: e, y: n };
}
function Xe() {
  if (typeof window < "u") {
    const { pathname: t } = window.location;
    if (t === "/" || t === "")
      return !0;
  }
  return !!(typeof document < "u" && document.body && (document.body.classList.contains("home") || document.body.classList.contains("front-page")));
}
function Ze() {
  var w, u, p, E, y, S, C, D;
  const t = (u = (w = document.querySelector(".wp-block-site-title")) == null ? void 0 : w.textContent) == null ? void 0 : u.trim();
  if (t) return t;
  const s = (E = (p = document.querySelector('meta[property="og:site_name"]')) == null ? void 0 : p.getAttribute("content")) == null ? void 0 : E.trim();
  if (s) return s;
  const e = (S = (y = document.querySelector('meta[name="application-name"]')) == null ? void 0 : y.getAttribute("content")) == null ? void 0 : S.trim();
  if (e) return e;
  const n = document.querySelector("title"), o = ((C = n == null ? void 0 : n.textContent) == null ? void 0 : C.trim()) || ((D = document.title) == null ? void 0 : D.trim()) || "";
  if (!o) return "";
  const [c] = o.split(/\s+(?:\u2013|\u2014|-|\||·|»)\s+/);
  return (c == null ? void 0 : c.trim()) || o;
}
function Me() {
  var t;
  if (typeof document < "u") {
    const s = [document.documentElement, document.body].filter(Boolean);
    for (const e of s) {
      const n = e.getAttribute("data-theme");
      if (e.classList.contains("dark") || n === "dark") return "dark";
      if (e.classList.contains("light") || n === "light") return "light";
    }
  }
  return typeof window < "u" && ((t = window.matchMedia) != null && t.call(window, "(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
const Je = ({
  text: t,
  width: s = "100%",
  height: e = "100%",
  mode: n,
  theme: o,
  autoPlay: c = !0,
  loop: w = !1,
  speed: u = 1,
  holdDuration: p = 3,
  charInterval: E = 0.085,
  sound: y = !0,
  paperColor: S,
  inkColor: C,
  fontSize: D = 36,
  onComplete: O,
  className: H,
  style: U
}) => {
  const ee = () => n || o || Me(), [te, I] = X(ee), [ne, V] = X(1), [de, Ie] = X(!1), [Ne, me] = X(""), pe = k(null), he = k(null), ye = k(null), ge = k(null), we = k(null), xe = k(null), ve = k([]), N = k(null), j = k(O);
  j.current = O, F(() => {
    n ? I(n) : o && I(o);
  }, [n, o]), F(() => {
    var h;
    if (typeof window > "u") return;
    const r = (M) => {
      const R = M.detail;
      if (typeof R == "string" && (R === "dark" || R === "light"))
        I(R);
      else if (R && typeof R == "object") {
        const B = R.mode || R.theme;
        (B === "dark" || B === "light") && I(B);
      }
    };
    window.addEventListener("flash:mode", r), window.addEventListener("typewriter:mode", r), window.addEventListener("theme-change", r);
    const l = () => {
      n || o || I(Me());
    }, x = new MutationObserver(l);
    x.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), document.body && x.observe(document.body, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    });
    const a = (h = window.matchMedia) == null ? void 0 : h.call(window, "(prefers-color-scheme: dark)");
    return a == null || a.addEventListener("change", l), () => {
      window.removeEventListener("flash:mode", r), window.removeEventListener("typewriter:mode", r), window.removeEventListener("theme-change", r), x.disconnect(), a == null || a.removeEventListener("change", l);
    };
  }, [n, o]), F(() => {
    if (!y || typeof window > "u") return;
    const r = () => Ye();
    return window.addEventListener("pointerdown", r, { once: !0, passive: !0 }), window.addEventListener("keydown", r, { once: !0, passive: !0 }), () => {
      window.removeEventListener("pointerdown", r), window.removeEventListener("keydown", r);
    };
  }, [y]), F(() => {
    const r = pe.current;
    if (!r) return;
    const l = () => {
      const a = r.getBoundingClientRect();
      if (a.width > 0 && a.height > 0) {
        const h = Math.min(a.width / J, a.height / $);
        V(h);
      }
    };
    l();
    const x = new ResizeObserver(l);
    return x.observe(r), () => x.disconnect();
  }, []), F(() => {
    if (t !== void 0 || typeof document > "u") return;
    const r = () => {
      var a, h;
      if (Xe()) {
        const M = Ze();
        M && me(M);
        return;
      }
      const l = document.querySelector("title"), x = ((a = l == null ? void 0 : l.textContent) == null ? void 0 : a.trim()) || ((h = document.title) == null ? void 0 : h.trim()) || "";
      x && me(x);
    };
    if (document.readyState === "loading") {
      const l = () => r();
      return document.addEventListener("DOMContentLoaded", l, { once: !0 }), () => {
        document.removeEventListener("DOMContentLoaded", l);
      };
    }
    r();
  }, [t]);
  const Ee = t !== void 0 ? t : Ne, A = be(() => qe(Ee), [Ee]), oe = be(
    () => A.reduce((r, l) => r + l.tokens.length, 0),
    [A]
  );
  He(() => {
    Ie(!0);
  }, [A]), F(() => {
    if (!de || oe === 0) return;
    const r = he.current, l = ye.current, x = ge.current, a = we.current, h = xe.current;
    if (!r || !l || !x) return;
    N.current && (N.current.kill(), N.current = null);
    const M = ve.current.slice(0, oe), W = Le(x, r), R = q - W.x, B = $ / 2 - W.y;
    if (Ge()) {
      M.forEach((d, T) => {
        if (!d) return;
        const _ = A.find((P) => P.tokens.some((G) => G.index === T)), b = _ == null ? void 0 : _.tokens.find((P) => P.index === T);
        g.set(d, {
          opacity: (b == null ? void 0 : b.inkOpacity) ?? 0.94,
          y: (b == null ? void 0 : b.jitterY) ?? 0,
          rotation: (b == null ? void 0 : b.jitterDeg) ?? 0,
          scale: 1
        });
      }), g.set(r, { x: R, y: B }), a && g.set(a, { y: 255 }), h && g.set(h, { y: 255 });
      const f = g.timeline({
        paused: !c,
        repeat: w ? -1 : 0,
        onComplete: () => {
          var d;
          return (d = j.current) == null ? void 0 : d.call(j);
        }
      });
      return f.to({}, { duration: p }), N.current = f, () => {
        f.kill();
      };
    }
    a && g.set(a, { y: 18 }), h && g.set(h, { y: 0 }), M.forEach((f) => {
      f && g.set(f, { opacity: 0, scale: 1.14, y: -1 });
    });
    const ie = [];
    A.forEach((f) => {
      f.tokens.forEach((d) => {
        const T = M[d.index];
        if (T) {
          const _ = Le(T, r);
          ie[d.index] = {
            x: _.x,
            y: _.y,
            lineIdx: f.lineIndex
          };
        }
      });
    });
    const Y = ie[0] ?? { x: W.x, y: W.y };
    g.set(r, {
      x: q - Y.x,
      y: Q - Y.y
    }), g.set(l, { y: 0 });
    const m = g.timeline({
      paused: !c,
      repeat: w ? -1 : 0,
      repeatDelay: 0.4,
      onComplete: () => {
        var f;
        (f = j.current) == null || f.call(j);
      },
      onRepeat: () => {
        M.forEach((f) => {
          f && g.set(f, { opacity: 0, scale: 1.14, y: -1 });
        }), g.set(r, {
          x: q - Y.x,
          y: Q - Y.y
        }), a && g.set(a, { y: 18 }), h && g.set(h, { y: 0 });
      }
    });
    m.timeScale(Math.max(0.1, u));
    let L = 0.25, Se = 0;
    A.forEach((f) => {
      f.tokens.forEach((d) => {
        const T = M[d.index], _ = ie[d.index];
        if (!T || !_) return;
        const b = q - _.x, P = Q - _.y;
        if (f.lineIndex > Se ? (m.to(
          r,
          {
            x: b,
            y: P,
            duration: 0.28,
            ease: "power2.inOut"
          },
          L
        ), L += 0.32, Se = f.lineIndex) : d.index > 0 && m.to(
          r,
          {
            x: b,
            y: P,
            duration: 0.04,
            ease: "power1.out"
          },
          L
        ), d.isSpace) {
          m.call(
            () => {
              y && Re(!0, d.jitterDeg);
            },
            void 0,
            L + 0.01
          ), m.to(
            l,
            { y: 1.2, duration: 0.025, yoyo: !0, repeat: 1, ease: "power1.inOut" },
            L + 0.01
          ), m.set(T, { opacity: 1, scale: 1, y: 0 }, L + 0.02), L += E * 0.85;
          return;
        }
        const G = L + 0.055;
        a && m.to(
          a,
          {
            y: -2,
            duration: 0.05,
            ease: "power2.out"
          },
          L
        ), m.call(
          () => {
            y && Re(!1, d.jitterDeg);
          },
          void 0,
          G
        ), m.to(
          T,
          {
            opacity: d.inkOpacity,
            scale: 1,
            y: d.jitterY,
            rotation: d.jitterDeg,
            duration: 0.025,
            ease: "power3.out"
          },
          G
        ), m.to(
          l,
          {
            y: 2,
            duration: 0.025,
            yoyo: !0,
            repeat: 1,
            ease: "power1.inOut"
          },
          G
        ), a && m.to(
          a,
          {
            y: 18,
            duration: 0.065,
            ease: "power2.inOut"
          },
          G + 0.02
        );
        const Fe = E + Math.abs(d.jitterDeg) * 0.03;
        L += Fe;
      });
    });
    const K = L + 0.22;
    return m.to(
      r,
      {
        x: R,
        y: B,
        duration: 0.65,
        ease: "power3.inOut"
      },
      K
    ), a && m.to(
      a,
      {
        y: 400,
        duration: 0.65,
        ease: "power3.inOut"
      },
      K
    ), h && m.to(
      h,
      {
        y: 400,
        duration: 0.65,
        ease: "power3.inOut"
      },
      K
    ), m.to({}, { duration: Math.max(0.2, p) }, K + 0.65), N.current = m, () => {
      m.kill(), N.current = null;
    };
  }, [de, A, oe, c, w, u, p, E, y]), F(() => {
    const r = N.current;
    r && (r.timeScale(Math.max(0.1, u)), c ? r.play() : r.pause());
  }, [c, u]);
  const re = te === "dark", je = C || (re ? "#f5f5f4" : "#1c1917");
  return /* @__PURE__ */ v(
    "div",
    {
      ref: pe,
      className: H,
      style: {
        position: "relative",
        width: s,
        height: e,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "transparent",
        transition: "background-color 0.35s ease",
        userSelect: "none",
        ...U
      },
      children: /* @__PURE__ */ z(
        "div",
        {
          style: {
            position: "relative",
            width: J,
            height: $,
            flexShrink: 0,
            transform: `scale(${ne})`,
            transformOrigin: "center center",
            overflow: "hidden",
            backgroundColor: "transparent"
          },
          children: [
            /* @__PURE__ */ v(
              "div",
              {
                ref: he,
                style: {
                  position: "absolute",
                  left: 0,
                  top: 0,
                  willChange: "transform"
                },
                children: /* @__PURE__ */ v(
                  "div",
                  {
                    ref: ye,
                    style: {
                      position: "relative",
                      width: 760,
                      minHeight: 84,
                      padding: "8px 20px",
                      boxSizing: "border-box",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center"
                    },
                    children: /* @__PURE__ */ v(
                      "div",
                      {
                        ref: ge,
                        style: {
                          fontSize: D,
                          lineHeight: 1.18,
                          letterSpacing: "0.025em",
                          color: je,
                          textAlign: "center",
                          whiteSpace: "pre",
                          wordBreak: "keep-all",
                          textShadow: re ? "0 0.5px 0.8px rgba(0, 0, 0, 0.45)" : "0 0.5px 0.8px rgba(28, 25, 23, 0.22)"
                        },
                        children: A.map((r) => /* @__PURE__ */ v(
                          "div",
                          {
                            style: {
                              minHeight: "1.18em"
                            },
                            children: r.tokens.map((l) => /* @__PURE__ */ v(
                              "span",
                              {
                                ref: (x) => {
                                  ve.current[l.index] = x;
                                },
                                className: l.className,
                                style: {
                                  display: "inline-block",
                                  whiteSpace: "pre",
                                  opacity: 0,
                                  willChange: "transform, opacity",
                                  ...l.style
                                },
                                children: l.char
                              },
                              l.index
                            ))
                          },
                          r.lineIndex
                        ))
                      }
                    )
                  }
                )
              }
            ),
            /* @__PURE__ */ z(
              "svg",
              {
                width: J,
                height: $,
                viewBox: `0 0 ${J} ${$}`,
                style: {
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  overflow: "visible",
                  filter: re ? "invert(1) hue-rotate(180deg)" : "none",
                  transition: "filter 0.35s ease"
                },
                children: [
                  /* @__PURE__ */ v("defs", { children: /* @__PURE__ */ z("linearGradient", { id: "tw-chrome-rail", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                    /* @__PURE__ */ v("stop", { offset: "0%", stopColor: "#f8fafc" }),
                    /* @__PURE__ */ v("stop", { offset: "45%", stopColor: "#94a3b8" }),
                    /* @__PURE__ */ v("stop", { offset: "100%", stopColor: "#334155" })
                  ] }) }),
                  /* @__PURE__ */ z(
                    "g",
                    {
                      transform: `translate(${q}, ${Q}) scale(${D / Ke}) translate(-600, -305)`,
                      children: [
                        /* @__PURE__ */ v("g", { ref: xe, children: /* @__PURE__ */ v(
                          "path",
                          {
                            d: "M582 324 L594 314 L594 338 L582 338 Z M618 324 L606 314 L606 338 L618 338 Z",
                            fill: "url(#tw-chrome-rail)",
                            stroke: "#0f172a",
                            strokeWidth: "1"
                          }
                        ) }),
                        /* @__PURE__ */ z("g", { ref: we, transform: "translate(0, 18)", children: [
                          /* @__PURE__ */ v(
                            "path",
                            {
                              d: "M -1400 480 Q -200 370 572 304 L 628 304 Q 1400 370 2600 480",
                              fill: "none",
                              stroke: "#1c1917",
                              strokeWidth: "8",
                              strokeLinejoin: "round"
                            }
                          ),
                          /* @__PURE__ */ v(
                            "path",
                            {
                              d: "M570 342 L570 300 L578 300 L578 326 L622 326 L622 300 L630 300 L630 342 Z",
                              fill: "url(#tw-chrome-rail)",
                              stroke: "#1e293b",
                              strokeWidth: "1"
                            }
                          )
                        ] })
                      ]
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
}, ue = {
  id: "typewriter",
  name: "Typewriter Flash Movie",
  version: "1.0.0",
  description: "Mechanical manual typewriter animation with radial steel typebars striking cotton rag paper to stamp plain text or HTML markup.",
  author: "Goldlabel°",
  stage: {
    width: 800,
    height: 100,
    aspectRatio: "800/100",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    fontSize: 36,
    autoPlay: !0,
    loop: !1,
    speed: 1,
    holdDuration: 3,
    sound: !0
  }
};
function Qe(t) {
  const s = t.container, e = Be(s);
  let n = {
    ...ue.defaultProps,
    ...t.props,
    onComplete: () => {
      var c;
      (c = t.onComplete) == null || c.call(t), t.dispatchEvent("flash:complete", { id: ue.id });
    }
  };
  const o = (c) => {
    e.render(i.createElement(Je, c));
  };
  return o(n), {
    play() {
      n = { ...n, autoPlay: !0 }, o(n);
    },
    pause() {
      n = { ...n, autoPlay: !1, loop: !1 }, o(n);
    },
    stop() {
      n = { ...n, autoPlay: !1, loop: !1 }, o(n);
    },
    destroy() {
      try {
        e.unmount();
      } catch (c) {
        console.warn("[TypewriterMovie] Error during root unmount:", c);
      }
    },
    setProps(c) {
      n = {
        ...n,
        ...c
      }, o(n);
    }
  };
}
const et = {
  manifest: ue,
  mount: Qe
};
var Te;
typeof window < "u" && ((Te = window.FlashPlayer) == null || Te.registerMovie(et));
export {
  et as default,
  et as definition,
  ue as manifest,
  Qe as mount
};
