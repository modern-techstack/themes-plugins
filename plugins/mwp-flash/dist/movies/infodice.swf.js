var kr = Object.defineProperty;
var Sr = (e, t, n) => t in e ? kr(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var ve = (e, t, n) => Sr(e, typeof t != "symbol" ? t + "" : t, n);
const rn = globalThis.__MODERN_FLASH_RUNTIME__;
if (!rn)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var io;
const D = ((io = rn.React) == null ? void 0 : io.default) ?? rn.React, mn = D.Children;
D.Component;
D.Fragment;
D.Profiler;
D.PureComponent;
D.StrictMode;
D.Suspense;
const Fr = D.cloneElement;
D.createContext;
D.createElement;
D.createRef;
const Y = D.forwardRef, pn = D.isValidElement;
D.lazy;
D.memo;
D.startTransition;
D.use;
D.useActionState;
const ce = D.useCallback;
D.useContext;
D.useDebugValue;
D.useDeferredValue;
const re = D.useEffect, Br = D.useId, Lr = D.useImperativeHandle;
D.useInsertionEffect;
D.useLayoutEffect;
const ut = D.useMemo;
D.useOptimistic;
D.useReducer;
const ee = D.useRef, H = D.useState, Ar = D.useSyncExternalStore;
D.useTransition;
D.version;
const an = globalThis.__MODERN_FLASH_RUNTIME__;
if (!an)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var so;
const uo = ((so = an.ReactDOMClient) == null ? void 0 : so.default) ?? an.ReactDOMClient, zr = uo.createRoot;
uo.hydrateRoot;
const mo = globalThis.__MODERN_FLASH_RUNTIME__;
if (!mo)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const fn = mo.ReactJSXRuntime, Ue = fn.Fragment, i = fn.jsx, F = fn.jsxs, po = globalThis.__MODERN_FLASH_RUNTIME__;
if (!po)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const _r = po.gsap, G = _r;
var fo = "5.3.0";
function Tr(e, t) {
  for (let n = 0, o = e.length; n < o; ++n)
    if (e[n] === t)
      return !0;
  return !1;
}
function Rr(e, t) {
  return !Tr(e, t);
}
function hn(e) {
  return parseInt(e);
}
function Fe(e) {
  return parseFloat(e);
}
function Re(e, t) {
  return typeof e == "number" && isNaN(e) ? t : e;
}
function le(e) {
  return e.reduce((t, n) => t + (n ? 1 : 0), 0);
}
function ho(e, t = 1) {
  if (Math.abs(t) >= 1)
    return Math.round(e / t) * t;
  {
    const n = 1 / t;
    return Math.round(e * n) / n;
  }
}
function Mr(e) {
  var t, n;
  const o = `Unexpected syntax '${e}'`, r = /^\s*([a-z-]*)(.*)$/i.exec(e), a = r[1] || void 0, c = {}, l = /([.:#][\w-]+|\[.+?\])/gi, d = (m, u) => {
    c[m] = c[m] || [], c[m].push(u);
  };
  for (; ; ) {
    const m = l.exec(r[2]);
    if (!m)
      break;
    const u = m[0];
    switch (u[0]) {
      case ".":
        d("class", u.slice(1));
        break;
      case "#":
        d("id", u.slice(1));
        break;
      case "[": {
        const s = /^\[([\w-]+)([~|^$*]?=("(.*?)"|([\w-]+)))?(\s+[is])?\]$/.exec(u);
        if (s)
          d(s[1], (n = (t = s[4]) !== null && t !== void 0 ? t : s[5]) !== null && n !== void 0 ? n : "");
        else
          throw new Error(o);
        break;
      }
      default:
        throw new Error(o);
    }
  }
  return [a, c];
}
function Ir(e) {
  const t = new Uint8Array(e.length);
  for (let n = 0; n < e.length; n++) {
    const o = e.charCodeAt(n);
    if (o > 127)
      return new TextEncoder().encode(e);
    t[n] = o;
  }
  return t;
}
function Pr(e) {
  var t;
  return {
    name: e.name,
    message: e.message,
    stack: (t = e.stack) === null || t === void 0 ? void 0 : t.split(`
`),
    // The fields are not enumerable, so TS is wrong saying that they will be overridden
    ...e
  };
}
function Er(e) {
  return /^function\s.*?\{\s*\[native code]\s*}$/.test(String(e));
}
function go() {
  const e = window, t = navigator;
  return le([
    "MSCSSMatrix" in e,
    "msSetImmediate" in e,
    "msIndexedDB" in e,
    "msMaxTouchPoints" in t,
    "msPointerEnabled" in t
  ]) >= 4;
}
function Wr() {
  const e = window, t = navigator;
  return le(["msWriteProfilerMark" in e, "MSStream" in e, "msLaunchUri" in t, "msSaveBlob" in t]) >= 3 && !go();
}
function Je() {
  const e = window, t = navigator;
  return le([
    "webkitPersistentStorage" in t,
    "webkitTemporaryStorage" in t,
    (t.vendor || "").indexOf("Google") === 0,
    "webkitResolveLocalFileSystemURL" in e,
    "BatteryManager" in e,
    "webkitMediaStream" in e,
    "webkitSpeechGrammar" in e
  ]) >= 5;
}
function Be() {
  const e = window, t = navigator;
  return le([
    "ApplePayError" in e,
    "CSSPrimitiveValue" in e,
    "Counter" in e,
    t.vendor.indexOf("Apple") === 0,
    "RGBColor" in e,
    "WebKitMediaKeys" in e
  ]) >= 4;
}
function gn() {
  const e = window, { HTMLElement: t, Document: n } = e;
  return le([
    "safari" in e,
    !("ongestureend" in e),
    !("TouchEvent" in e),
    !("orientation" in e),
    t && !("autocapitalize" in t.prototype),
    n && "pointerLockElement" in n.prototype
  ]) >= 4;
}
function wt() {
  const e = window;
  return (
    // Filters-out Chrome, Yandex, DuckDuckGo (macOS and iOS), Edge
    Er(e.print) && // Doesn't work in Safari < 15.4
    String(e.browser) === "[object WebPageNamespace]"
  );
}
function Ct() {
  var e, t;
  const n = window;
  return le([
    "buildID" in navigator,
    "MozAppearance" in ((t = (e = document.documentElement) === null || e === void 0 ? void 0 : e.style) !== null && t !== void 0 ? t : {}),
    "onmozfullscreenchange" in n,
    "mozInnerScreenX" in n,
    "CSSMozDocumentRule" in n,
    "CanvasCaptureMediaStream" in n
  ]) >= 4;
}
function Dr() {
  const e = window, t = navigator, { CSS: n } = e;
  return le([
    // User Activation API - added in Firefox 120
    "userActivation" in t,
    // CSS light-dark() function - added in Firefox 120
    n.supports("color", "light-dark(#000, #fff)"),
    // CSS lh unit - added in Firefox 120
    n.supports("height", "1lh"),
    // Global Privacy Control - added in Firefox 120 (desktop) / Firefox 122 (mobile)
    "globalPrivacyControl" in t
  ]) >= 3;
}
function yo() {
  const { CSS: e } = window;
  return le([
    // CSS ::details-content pseudo-element - added in Firefox 143
    e.supports("selector(::details-content)"),
    // CSS ::before::marker nested pseudo-element - added in Firefox 143
    e.supports("selector(::before::marker)"),
    // CSS ::after::marker nested pseudo-element - added in Firefox 143
    e.supports("selector(::after::marker)"),
    // CompositionEvent.locale property - removed in Firefox 143 (Bug 1700969)
    !("locale" in CompositionEvent.prototype)
  ]) >= 3;
}
function jr() {
  const e = window;
  return le([
    !("MediaSettingsRange" in e),
    "RTCEncodedAudioFrame" in e,
    `${e.Intl}` == "[object Intl]",
    `${e.Reflect}` == "[object Reflect]"
  ]) >= 3;
}
function Nr() {
  const e = window, { URLPattern: t } = e;
  return le([
    "union" in Set.prototype,
    "Iterator" in e,
    t && "hasRegExpGroups" in t.prototype,
    "RGB8" in WebGLRenderingContext.prototype
  ]) >= 3;
}
function Vr() {
  const e = window, t = document, { CSS: n, Promise: o, AudioContext: r } = e;
  return le([
    o && "try" in o,
    "caretPositionFromPoint" in t,
    r && "onerror" in r.prototype,
    n.supports("ruby-align", "space-around")
  ]) >= 3;
}
function Hr() {
  const e = window;
  return le([
    "DOMRectList" in e,
    "RTCPeerConnectionIceEvent" in e,
    "SVGGeometryElement" in e,
    "ontransitioncancel" in e
  ]) >= 3;
}
function vt() {
  const e = window, t = navigator, { CSS: n, HTMLButtonElement: o } = e;
  return le([
    !("getStorageUpdates" in t),
    o && "popover" in o.prototype,
    "CSSCounterStyleRule" in e,
    n.supports("font-size-adjust: ex-height 0.5"),
    n.supports("text-transform: full-width")
  ]) >= 4;
}
function Or() {
  if (navigator.platform === "iPad")
    return !0;
  const e = screen, t = e.width / e.height;
  return le([
    // Since iOS 13. Doesn't work in Chrome on iPadOS <15, but works in desktop mode.
    "MediaSource" in window,
    // Since iOS 12. Doesn't work in Chrome on iPadOS.
    !!Element.prototype.webkitRequestFullscreen,
    // iPhone 4S that runs iOS 9 matches this, but it is not supported
    // Doesn't work in incognito mode of Safari ≥17 with split screen because of tracking prevention
    t > 0.65 && t < 1.53
  ]) >= 2;
}
function $r() {
  const e = document;
  return e.fullscreenElement || e.msFullscreenElement || e.mozFullScreenElement || e.webkitFullscreenElement || null;
}
function Zr() {
  const e = document;
  return (e.exitFullscreen || e.msExitFullscreen || e.mozCancelFullScreen || e.webkitExitFullscreen).call(e);
}
function Ot() {
  var e, t;
  const n = Je(), o = Ct(), r = window, a = navigator;
  return n ? le([
    Kr(),
    "HTMLInputElement" in r && "capture" in HTMLInputElement.prototype,
    // `typechange` is deprecated, but it's still present on Android (tested on Chrome Mobile 117)
    // Removal proposal https://bugs.chromium.org/p/chromium/issues/detail?id=699892
    // Note: this expression returns true on ChromeOS, so additional detectors are required to avoid false-positives
    "NetworkInformation" in r && "ontypechange" in ((t = (e = r.NetworkInformation) === null || e === void 0 ? void 0 : e.prototype) !== null && t !== void 0 ? t : {}),
    !("sinkId" in new Audio())
  ]) >= 2 : o ? le(["onorientationchange" in r, "orientation" in r, /android/i.test(a.appVersion)]) >= 2 : !1;
}
function Gr() {
  const e = navigator, t = window, n = Audio.prototype, { visualViewport: o } = t;
  return le([
    "srLatency" in n,
    "srChannelCount" in n,
    "devicePosture" in e,
    o && "segments" in o,
    "getTextInformation" in Image.prototype
    // Not available in Samsung Internet 21
  ]) >= 3;
}
function Kr() {
  var e, t;
  try {
    return !!(!((t = (e = window.Intl) === null || e === void 0 ? void 0 : e.supportedValuesOf) === null || t === void 0) && t.call(e, "collation").includes("dict"));
  } catch {
    return !1;
  }
}
const Yr = "$ if upgrade to Pro: https://fingerprint.com/github/?utm_source=oss&utm_medium=referral&utm_campaign=confidence_score";
function Xr(e) {
  const t = Qr(e), n = Ur(t);
  return { score: t, comment: Yr.replace(/\$/g, `${n}`) };
}
function Qr(e) {
  if (Ot())
    return 0.4;
  if (Be())
    return gn() && !(vt() && wt()) ? 0.5 : 0.3;
  const t = "value" in e.platform ? e.platform.value : "";
  return /^Win/.test(t) ? 0.6 : /^Mac/.test(t) ? 0.5 : 0.7;
}
function Ur(e) {
  return ho(0.99 + 0.01 * e, 1e-4);
}
function Nt(e, t) {
  return new Promise((n) => setTimeout(n, e, t));
}
function Jr() {
  return new Promise((e) => {
    const t = new MessageChannel();
    t.port1.onmessage = () => e(), t.port2.postMessage(null);
  });
}
function qr(e, t = 1 / 0) {
  const { requestIdleCallback: n } = window;
  return n ? new Promise((o) => n.call(window, () => o(), { timeout: t })) : Nt(Math.min(e, t));
}
function bo(e) {
  return !!e && typeof e.then == "function";
}
function Bn(e, t) {
  try {
    const n = e();
    bo(n) ? n.then((o) => t(!0, o), (o) => t(!1, o)) : t(!0, n);
  } catch (n) {
    t(!1, n);
  }
}
async function Ln(e, t, n = 16) {
  const o = Array(e.length);
  let r = Date.now();
  for (let a = 0; a < e.length; ++a) {
    o[a] = t(e[a], a);
    const c = Date.now();
    c >= r + n && (r = c, await Jr());
  }
  return o;
}
function xt(e) {
  return e.then(void 0, () => {
  }), e;
}
function ea(e) {
  return typeof e != "function";
}
function ta(e, t) {
  const n = xt(new Promise((o) => {
    const r = Date.now();
    Bn(e.bind(null, t), (...a) => {
      const c = Date.now() - r;
      if (!a[0])
        return o(() => ({ error: a[1], duration: c }));
      const l = a[1];
      if (ea(l))
        return o(() => ({ value: l, duration: c }));
      o(() => new Promise((d) => {
        const m = Date.now();
        Bn(l, (...u) => {
          const s = c + Date.now() - m;
          if (!u[0])
            return d({ error: u[1], duration: s });
          d({ value: u[1], duration: s });
        });
      }));
    });
  }));
  return function() {
    return n.then((r) => r());
  };
}
function na(e, t, n, o) {
  const r = Object.keys(e).filter((c) => Rr(n, c)), a = xt(Ln(r, (c) => ta(e[c], t), o));
  return async function() {
    const l = await a, d = await Ln(l, (s) => xt(s()), o), m = await Promise.all(d), u = {};
    for (let s = 0; s < r.length; ++s)
      u[r[s]] = m[s];
    return u;
  };
}
async function xo(e, t, n = 50) {
  var o, r, a;
  const c = document;
  for (; !c.body; )
    await Nt(n);
  const l = c.createElement("iframe");
  try {
    for (await new Promise((d, m) => {
      let u = !1;
      const s = () => {
        u = !0, d();
      }, p = (b) => {
        u = !0, m(b);
      };
      l.onload = s, l.onerror = p;
      const { style: f } = l;
      f.setProperty("display", "block", "important"), f.position = "absolute", f.top = "0", f.left = "0", f.visibility = "hidden", t && "srcdoc" in l ? l.srcdoc = t : l.src = "about:blank", c.body.appendChild(l);
      const g = () => {
        var b, L;
        u || (((L = (b = l.contentWindow) === null || b === void 0 ? void 0 : b.document) === null || L === void 0 ? void 0 : L.readyState) === "complete" ? s() : setTimeout(g, 10));
      };
      g();
    }); !(!((r = (o = l.contentWindow) === null || o === void 0 ? void 0 : o.document) === null || r === void 0) && r.body); )
      await Nt(n);
    return await e(l, l.contentWindow);
  } finally {
    (a = l.parentNode) === null || a === void 0 || a.removeChild(l);
  }
}
function oa(e) {
  const [t, n] = Mr(e), o = document.createElement(t ?? "div");
  for (const r of Object.keys(n)) {
    const a = n[r].join(" ");
    r === "style" ? ra(o.style, a) : o.setAttribute(r, a);
  }
  return o;
}
function ra(e, t) {
  for (const n of t.split(";")) {
    const o = /^\s*([\w-]+)\s*:\s*(.+?)(\s*!([\w-]+))?\s*$/.exec(n);
    if (o) {
      const [, r, a, , c] = o;
      e.setProperty(r, a, c || "");
    }
  }
}
function aa() {
  let e = window;
  for (; ; ) {
    const t = e.parent;
    if (!t || t === e)
      return !1;
    try {
      if (t.location.origin !== e.location.origin)
        return !0;
    } catch (n) {
      if (n instanceof Error && n.name === "SecurityError")
        return !0;
      throw n;
    }
    e = t;
  }
}
function ia() {
  const { ApplePaySession: e } = window;
  if (typeof (e == null ? void 0 : e.canMakePayments) != "function")
    return -1;
  if (sa())
    return -3;
  try {
    return e.canMakePayments() ? 1 : 0;
  } catch (t) {
    return ca(t);
  }
}
const sa = aa;
function ca(e) {
  if (e instanceof Error && e.name === "InvalidAccessError" && /\bfrom\b.*\binsecure\b/i.test(e.message))
    return -2;
  throw e;
}
function la() {
  const e = new Float32Array(1), t = new Uint8Array(e.buffer);
  return e[0] = 1 / 0, e[0] = e[0] - e[0], t[3];
}
function da() {
  return pa() ? -4 : ua();
}
function ua() {
  const e = window, t = e.OfflineAudioContext || e.webkitOfflineAudioContext;
  if (!t)
    return -2;
  if (ma())
    return -1;
  const n = 4500, o = 5e3, r = new t(1, o, 44100), a = r.createOscillator();
  a.type = "triangle", a.frequency.value = 1e4;
  const c = r.createDynamicsCompressor();
  c.threshold.value = -50, c.knee.value = 40, c.ratio.value = 12, c.attack.value = 0, c.release.value = 0.25, a.connect(c), c.connect(r.destination), a.start(0);
  const [l, d] = fa(r), m = xt(l.then((u) => ha(u.getChannelData(0).subarray(n)), (u) => {
    if (u.name === "timeout" || u.name === "suspended")
      return -3;
    throw u;
  }));
  return () => (d(), m);
}
function ma() {
  return Be() && !gn() && !Hr();
}
function pa() {
  return (
    // Safari ≥17
    Be() && vt() && wt() || // Samsung Internet ≥26
    Je() && Gr() && Nr()
  );
}
function fa(e) {
  let a = () => {
  };
  return [new Promise((l, d) => {
    let m = !1, u = 0, s = 0;
    e.oncomplete = (g) => l(g.renderedBuffer);
    const p = () => {
      setTimeout(() => d(An(
        "timeout"
        /* InnerErrorName.Timeout */
      )), Math.min(500, s + 5e3 - Date.now()));
    }, f = () => {
      try {
        const g = e.startRendering();
        switch (bo(g) && xt(g), e.state) {
          case "running":
            s = Date.now(), m && p();
            break;
          // Sometimes the audio context doesn't start after calling `startRendering` (in addition to the cases where
          // audio context doesn't start at all). A known case is starting an audio context when the browser tab is in
          // background on iPhone. Retries usually help in this case.
          case "suspended":
            document.hidden || u++, m && u >= 3 ? d(An(
              "suspended"
              /* InnerErrorName.Suspended */
            )) : setTimeout(f, 500);
            break;
        }
      } catch (g) {
        d(g);
      }
    };
    f(), a = () => {
      m || (m = !0, s > 0 && p());
    };
  }), a];
}
function ha(e) {
  let t = 0;
  for (let n = 0; n < e.length; ++n)
    t += Math.abs(e[n]);
  return t;
}
function An(e) {
  const t = new Error(e);
  return t.name = e, t;
}
function ga() {
  if (!(Ot() || Be()))
    return -2;
  if (!window.AudioContext)
    return -1;
  const t = new AudioContext().baseLatency;
  return t == null ? -1 : isFinite(t) ? t : -3;
}
function ya() {
  return ba(Fa());
}
function ba(e) {
  let t = !1, n, o;
  const [r, a] = xa();
  return wa(r, a) ? (t = Ca(a), e ? n = o = "skipped" : [n, o] = va(r, a)) : n = o = "unsupported", { winding: t, geometry: n, text: o };
}
function xa() {
  const e = document.createElement("canvas");
  return e.width = 1, e.height = 1, [e, e.getContext("2d")];
}
function wa(e, t) {
  return !!(t && e.toDataURL);
}
function Ca(e) {
  return e.rect(0, 0, 10, 10), e.rect(2, 2, 6, 6), !e.isPointInPath(5, 5, "evenodd");
}
function va(e, t) {
  ka(e, t);
  const n = Xt(e), o = Xt(e);
  return n !== o ? [
    "unstable",
    "unstable"
    /* ImageStatus.Unstable */
  ] : (Sa(e, t), [Xt(e), n]);
}
function ka(e, t) {
  e.width = 240, e.height = 60, t.textBaseline = "alphabetic", t.fillStyle = "#f60", t.fillRect(100, 1, 62, 20), t.fillStyle = "#069", t.font = '11pt "Times New Roman"';
  const n = "Cwm fjordbank gly 😃";
  t.fillText(n, 2, 15), t.fillStyle = "rgba(102, 204, 0, 0.2)", t.font = "18pt Arial", t.fillText(n, 4, 45);
}
function Sa(e, t) {
  e.width = 122, e.height = 110, t.globalCompositeOperation = "multiply";
  for (const [n, o, r] of [
    ["#f2f", 40, 40],
    ["#2ff", 80, 40],
    ["#ff2", 60, 80]
  ])
    t.fillStyle = n, t.beginPath(), t.arc(o, r, 40, 0, Math.PI * 2, !0), t.closePath(), t.fill();
  t.fillStyle = "#f9c", t.arc(60, 60, 60, 0, Math.PI * 2, !0), t.arc(60, 60, 20, 0, Math.PI * 2, !0), t.fill("evenodd");
}
function Xt(e) {
  return e.toDataURL();
}
function Fa() {
  const e = Be() && vt() && wt(), t = Ct() && Dr();
  return e || t;
}
function Ba() {
  return window.screen.colorDepth;
}
function La() {
  for (const e of ["rec2020", "p3", "srgb"])
    if (matchMedia(`(color-gamut: ${e})`).matches)
      return e;
}
function Aa() {
  if (Ke("no-preference"))
    return 0;
  if (Ke("high") || Ke("more"))
    return 1;
  if (Ke("low") || Ke("less"))
    return -1;
  if (Ke("forced"))
    return 10;
}
function Ke(e) {
  return matchMedia(`(prefers-contrast: ${e})`).matches;
}
function za() {
  const e = document;
  try {
    e.cookie = "cookietest=1; SameSite=Strict;";
    const t = e.cookie.indexOf("cookietest=") !== -1;
    return e.cookie = "cookietest=1; SameSite=Strict; expires=Thu, 01-Jan-1970 00:00:01 GMT", t;
  } catch {
    return !1;
  }
}
function _a() {
  return navigator.cpuClass;
}
function Ta() {
  if (!window.Intl)
    return -1;
  const e = window.Intl.DateTimeFormat;
  if (!e)
    return -2;
  const t = e().resolvedOptions().locale;
  return !t && t !== "" ? -3 : t;
}
function Ra() {
  return Re(Fe(navigator.deviceMemory), void 0);
}
function Ma() {
  const e = atob;
  return {
    abpIndo: [
      "#Iklan-Melayang",
      "#Kolom-Iklan-728",
      "#SidebarIklan-wrapper",
      '[title="ALIENBOLA" i]',
      e("I0JveC1CYW5uZXItYWRz")
    ],
    abpvn: [".quangcao", "#mobileCatfish", e("LmNsb3NlLWFkcw=="), '[id^="bn_bottom_fixed_"]', "#pmadv"],
    adBlockFinland: [
      ".mainostila",
      e("LnNwb25zb3JpdA=="),
      ".ylamainos",
      e("YVtocmVmKj0iL2NsaWNrdGhyZ2guYXNwPyJd"),
      e("YVtocmVmXj0iaHR0cHM6Ly9hcHAucmVhZHBlYWsuY29tL2FkcyJd")
    ],
    adBlockPersian: [
      "#navbar_notice_50",
      ".kadr",
      'TABLE[width="140px"]',
      "#divAgahi",
      e("YVtocmVmXj0iaHR0cDovL2cxLnYuZndtcm0ubmV0L2FkLyJd")
    ],
    adBlockWarningRemoval: [
      "#adblock-honeypot",
      ".adblocker-root",
      ".wp_adblock_detect",
      e("LmhlYWRlci1ibG9ja2VkLWFk"),
      e("I2FkX2Jsb2NrZXI=")
    ],
    adGuardAnnoyances: [
      ".hs-sosyal",
      "#cookieconsentdiv",
      'div[class^="app_gdpr"]',
      ".as-oil",
      '[data-cypress="soft-push-notification-modal"]'
    ],
    adGuardBase: [
      ".BetterJsPopOverlay",
      e("I2FkXzMwMFgyNTA="),
      e("I2Jhbm5lcmZsb2F0MjI="),
      e("I2NhbXBhaWduLWJhbm5lcg=="),
      e("I0FkLUNvbnRlbnQ=")
    ],
    adGuardChinese: [
      e("LlppX2FkX2FfSA=="),
      e("YVtocmVmKj0iLmh0aGJldDM0LmNvbSJd"),
      "#widget-quan",
      e("YVtocmVmKj0iLzg0OTkyMDIwLnh5eiJd"),
      e("YVtocmVmKj0iLjE5NTZobC5jb20vIl0=")
    ],
    adGuardFrench: [
      "#pavePub",
      e("LmFkLWRlc2t0b3AtcmVjdGFuZ2xl"),
      ".mobile_adhesion",
      ".widgetadv",
      e("LmFkc19iYW4=")
    ],
    adGuardGerman: ['aside[data-portal-id="leaderboard"]'],
    adGuardJapanese: [
      "#kauli_yad_1",
      e("YVtocmVmXj0iaHR0cDovL2FkMi50cmFmZmljZ2F0ZS5uZXQvIl0="),
      e("Ll9wb3BJbl9pbmZpbml0ZV9hZA=="),
      e("LmFkZ29vZ2xl"),
      e("Ll9faXNib29zdFJldHVybkFk")
    ],
    adGuardMobile: [
      e("YW1wLWF1dG8tYWRz"),
      e("LmFtcF9hZA=="),
      'amp-embed[type="24smi"]',
      "#mgid_iframe1",
      e("I2FkX2ludmlld19hcmVh")
    ],
    adGuardRussian: [
      e("YVtocmVmXj0iaHR0cHM6Ly9hZC5sZXRtZWFkcy5jb20vIl0="),
      e("LnJlY2xhbWE="),
      'div[id^="smi2adblock"]',
      e("ZGl2W2lkXj0iQWRGb3hfYmFubmVyXyJd"),
      "#psyduckpockeball"
    ],
    adGuardSocial: [
      e("YVtocmVmXj0iLy93d3cuc3R1bWJsZXVwb24uY29tL3N1Ym1pdD91cmw9Il0="),
      e("YVtocmVmXj0iLy90ZWxlZ3JhbS5tZS9zaGFyZS91cmw/Il0="),
      ".etsy-tweet",
      "#inlineShare",
      ".popup-social"
    ],
    adGuardSpanishPortuguese: ["#barraPublicidade", "#Publicidade", "#publiEspecial", "#queTooltip", ".cnt-publi"],
    adGuardTrackingProtection: [
      "#qoo-counter",
      e("YVtocmVmXj0iaHR0cDovL2NsaWNrLmhvdGxvZy5ydS8iXQ=="),
      e("YVtocmVmXj0iaHR0cDovL2hpdGNvdW50ZXIucnUvdG9wL3N0YXQucGhwIl0="),
      e("YVtocmVmXj0iaHR0cDovL3RvcC5tYWlsLnJ1L2p1bXAiXQ=="),
      "#top100counter"
    ],
    adGuardTurkish: [
      "#backkapat",
      e("I3Jla2xhbWk="),
      e("YVtocmVmXj0iaHR0cDovL2Fkc2Vydi5vbnRlay5jb20udHIvIl0="),
      e("YVtocmVmXj0iaHR0cDovL2l6bGVuemkuY29tL2NhbXBhaWduLyJd"),
      e("YVtocmVmXj0iaHR0cDovL3d3dy5pbnN0YWxsYWRzLm5ldC8iXQ==")
    ],
    bulgarian: [e("dGQjZnJlZW5ldF90YWJsZV9hZHM="), "#ea_intext_div", ".lapni-pop-over", "#xenium_hot_offers"],
    easyList: [
      ".yb-floorad",
      e("LndpZGdldF9wb19hZHNfd2lkZ2V0"),
      e("LnRyYWZmaWNqdW5reS1hZA=="),
      ".textad_headline",
      e("LnNwb25zb3JlZC10ZXh0LWxpbmtz")
    ],
    easyListChina: [
      e("LmFwcGd1aWRlLXdyYXBbb25jbGljayo9ImJjZWJvcy5jb20iXQ=="),
      e("LmZyb250cGFnZUFkdk0="),
      "#taotaole",
      "#aafoot.top_box",
      ".cfa_popup"
    ],
    easyListCookie: [
      ".ezmob-footer",
      ".cc-CookieWarning",
      "[data-cookie-number]",
      e("LmF3LWNvb2tpZS1iYW5uZXI="),
      ".sygnal24-gdpr-modal-wrap"
    ],
    easyListCzechSlovak: [
      "#onlajny-stickers",
      e("I3Jla2xhbW5pLWJveA=="),
      e("LnJla2xhbWEtbWVnYWJvYXJk"),
      ".sklik",
      e("W2lkXj0ic2tsaWtSZWtsYW1hIl0=")
    ],
    easyListDutch: [
      e("I2FkdmVydGVudGll"),
      e("I3ZpcEFkbWFya3RCYW5uZXJCbG9jaw=="),
      ".adstekst",
      e("YVtocmVmXj0iaHR0cHM6Ly94bHR1YmUubmwvY2xpY2svIl0="),
      "#semilo-lrectangle"
    ],
    easyListGermany: [
      "#SSpotIMPopSlider",
      e("LnNwb25zb3JsaW5rZ3J1ZW4="),
      e("I3dlcmJ1bmdza3k="),
      e("I3Jla2xhbWUtcmVjaHRzLW1pdHRl"),
      e("YVtocmVmXj0iaHR0cHM6Ly9iZDc0Mi5jb20vIl0=")
    ],
    easyListItaly: [
      e("LmJveF9hZHZfYW5udW5jaQ=="),
      ".sb-box-pubbliredazionale",
      e("YVtocmVmXj0iaHR0cDovL2FmZmlsaWF6aW9uaWFkcy5zbmFpLml0LyJd"),
      e("YVtocmVmXj0iaHR0cHM6Ly9hZHNlcnZlci5odG1sLml0LyJd"),
      e("YVtocmVmXj0iaHR0cHM6Ly9hZmZpbGlhemlvbmlhZHMuc25haS5pdC8iXQ==")
    ],
    easyListLithuania: [
      e("LnJla2xhbW9zX3RhcnBhcw=="),
      e("LnJla2xhbW9zX251b3JvZG9z"),
      e("aW1nW2FsdD0iUmVrbGFtaW5pcyBza3lkZWxpcyJd"),
      e("aW1nW2FsdD0iRGVkaWt1b3RpLmx0IHNlcnZlcmlhaSJd"),
      e("aW1nW2FsdD0iSG9zdGluZ2FzIFNlcnZlcmlhaS5sdCJd")
    ],
    estonian: [e("QVtocmVmKj0iaHR0cDovL3BheTRyZXN1bHRzMjQuZXUiXQ==")],
    fanboyAnnoyances: ["#ac-lre-player", ".navigate-to-top", "#subscribe_popup", ".newsletter_holder", "#back-top"],
    fanboyAntiFacebook: [".util-bar-module-firefly-visible"],
    fanboyEnhancedTrackers: [
      ".open.pushModal",
      "#issuem-leaky-paywall-articles-zero-remaining-nag",
      "#sovrn_container",
      'div[class$="-hide"][zoompage-fontsize][style="display: block;"]',
      ".BlockNag__Card"
    ],
    fanboySocial: ["#FollowUs", "#meteored_share", "#social_follow", ".article-sharer", ".community__social-desc"],
    frellwitSwedish: [
      e("YVtocmVmKj0iY2FzaW5vcHJvLnNlIl1bdGFyZ2V0PSJfYmxhbmsiXQ=="),
      e("YVtocmVmKj0iZG9rdG9yLXNlLm9uZWxpbmsubWUiXQ=="),
      "article.category-samarbete",
      e("ZGl2LmhvbGlkQWRz"),
      "ul.adsmodern"
    ],
    greekAdBlock: [
      e("QVtocmVmKj0iYWRtYW4ub3RlbmV0LmdyL2NsaWNrPyJd"),
      e("QVtocmVmKj0iaHR0cDovL2F4aWFiYW5uZXJzLmV4b2R1cy5nci8iXQ=="),
      e("QVtocmVmKj0iaHR0cDovL2ludGVyYWN0aXZlLmZvcnRobmV0LmdyL2NsaWNrPyJd"),
      "DIV.agores300",
      "TABLE.advright"
    ],
    hungarian: [
      "#cemp_doboz",
      ".optimonk-iframe-container",
      e("LmFkX19tYWlu"),
      e("W2NsYXNzKj0iR29vZ2xlQWRzIl0="),
      "#hirdetesek_box"
    ],
    iDontCareAboutCookies: [
      '.alert-info[data-block-track*="CookieNotice"]',
      ".ModuleTemplateCookieIndicator",
      ".o--cookies--container",
      "#cookies-policy-sticky",
      "#stickyCookieBar"
    ],
    icelandicAbp: [e("QVtocmVmXj0iL2ZyYW1ld29yay9yZXNvdXJjZXMvZm9ybXMvYWRzLmFzcHgiXQ==")],
    latvian: [
      e("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiAxMjBweDsgaGVpZ2h0OiA0MHB4OyBvdmVyZmxvdzogaGlkZGVuOyBwb3NpdGlvbjogcmVsYXRpdmU7Il0="),
      e("YVtocmVmPSJodHRwOi8vd3d3LnNhbGlkemluaS5sdi8iXVtzdHlsZT0iZGlzcGxheTogYmxvY2s7IHdpZHRoOiA4OHB4OyBoZWlnaHQ6IDMxcHg7IG92ZXJmbG93OiBoaWRkZW47IHBvc2l0aW9uOiByZWxhdGl2ZTsiXQ==")
    ],
    listKr: [
      e("YVtocmVmKj0iLy9hZC5wbGFuYnBsdXMuY28ua3IvIl0="),
      e("I2xpdmVyZUFkV3JhcHBlcg=="),
      e("YVtocmVmKj0iLy9hZHYuaW1hZHJlcC5jby5rci8iXQ=="),
      e("aW5zLmZhc3R2aWV3LWFk"),
      ".revenue_unit_item.dable"
    ],
    listeAr: [
      e("LmdlbWluaUxCMUFk"),
      ".right-and-left-sponsers",
      e("YVtocmVmKj0iLmFmbGFtLmluZm8iXQ=="),
      e("YVtocmVmKj0iYm9vcmFxLm9yZyJd"),
      e("YVtocmVmKj0iZHViaXp6bGUuY29tL2FyLz91dG1fc291cmNlPSJd")
    ],
    listeFr: [
      e("YVtocmVmXj0iaHR0cDovL3Byb21vLnZhZG9yLmNvbS8iXQ=="),
      e("I2FkY29udGFpbmVyX3JlY2hlcmNoZQ=="),
      e("YVtocmVmKj0id2Vib3JhbWEuZnIvZmNnaS1iaW4vIl0="),
      ".site-pub-interstitiel",
      'div[id^="crt-"][data-criteo-id]'
    ],
    officialPolish: [
      "#ceneo-placeholder-ceneo-12",
      e("W2hyZWZePSJodHRwczovL2FmZi5zZW5kaHViLnBsLyJd"),
      e("YVtocmVmXj0iaHR0cDovL2Fkdm1hbmFnZXIudGVjaGZ1bi5wbC9yZWRpcmVjdC8iXQ=="),
      e("YVtocmVmXj0iaHR0cDovL3d3dy50cml6ZXIucGwvP3V0bV9zb3VyY2UiXQ=="),
      e("ZGl2I3NrYXBpZWNfYWQ=")
    ],
    ro: [
      e("YVtocmVmXj0iLy9hZmZ0cmsuYWx0ZXgucm8vQ291bnRlci9DbGljayJd"),
      e("YVtocmVmXj0iaHR0cHM6Ly9ibGFja2ZyaWRheXNhbGVzLnJvL3Ryay9zaG9wLyJd"),
      e("YVtocmVmXj0iaHR0cHM6Ly9ldmVudC4ycGVyZm9ybWFudC5jb20vZXZlbnRzL2NsaWNrIl0="),
      e("YVtocmVmXj0iaHR0cHM6Ly9sLnByb2ZpdHNoYXJlLnJvLyJd"),
      'a[href^="/url/"]'
    ],
    ruAd: [
      e("YVtocmVmKj0iLy9mZWJyYXJlLnJ1LyJd"),
      e("YVtocmVmKj0iLy91dGltZy5ydS8iXQ=="),
      e("YVtocmVmKj0iOi8vY2hpa2lkaWtpLnJ1Il0="),
      "#pgeldiz",
      ".yandex-rtb-block"
    ],
    thaiAds: [
      "a[href*=macau-uta-popup]",
      e("I2Fkcy1nb29nbGUtbWlkZGxlX3JlY3RhbmdsZS1ncm91cA=="),
      e("LmFkczMwMHM="),
      ".bumq",
      ".img-kosana"
    ],
    webAnnoyancesUltralist: [
      "#mod-social-share-2",
      "#social-tools",
      e("LmN0cGwtZnVsbGJhbm5lcg=="),
      ".zergnet-recommend",
      ".yt.btn-link.btn-md.btn"
    ]
  };
}
async function Ia({ debug: e } = {}) {
  if (!Pa())
    return;
  const t = Ma(), n = Object.keys(t), o = [].concat(...n.map((c) => t[c])), r = await Ea(o);
  e && Wa(t, r);
  const a = n.filter((c) => {
    const l = t[c];
    return le(l.map((m) => r[m])) > l.length * 0.6;
  });
  return a.sort(), a;
}
function Pa() {
  return Be() || Ot();
}
async function Ea(e) {
  var t;
  const n = document, o = n.createElement("div"), r = new Array(e.length), a = {};
  zn(o);
  for (let c = 0; c < e.length; ++c) {
    const l = oa(e[c]);
    l.tagName === "DIALOG" && l.show();
    const d = n.createElement("div");
    zn(d), d.appendChild(l), o.appendChild(d), r[c] = l;
  }
  for (; !n.body; )
    await Nt(50);
  n.body.appendChild(o);
  try {
    for (let c = 0; c < e.length; ++c)
      r[c].offsetParent || (a[e[c]] = !0);
  } finally {
    (t = o.parentNode) === null || t === void 0 || t.removeChild(o);
  }
  return a;
}
function zn(e) {
  e.style.setProperty("visibility", "hidden", "important"), e.style.setProperty("display", "block", "important");
}
function Wa(e, t) {
  let n = "DOM blockers debug:\n```";
  for (const o of Object.keys(e)) {
    n += `
${o}:`;
    for (const r of e[o])
      n += `
  ${t[r] ? "🚫" : "➡️"} ${r}`;
  }
  console.log(`${n}
\`\`\``);
}
const Da = "mmMwWLliI0fiflO&1", Qt = {
  /**
   * The default font. User can change it in desktop Chrome, desktop Firefox, IE 11,
   * Android Chrome (but only when the size is ≥ than the default) and Android Firefox.
   */
  default: [],
  /** OS font on macOS. User can change its size and weight. Applies after Safari restart. */
  apple: [{ font: "-apple-system-body" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  serif: [{ fontFamily: "serif" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  sans: [{ fontFamily: "sans-serif" }],
  /** User can change it in desktop Chrome and desktop Firefox. */
  mono: [{ fontFamily: "monospace" }],
  /**
   * Check the smallest allowed font size. User can change it in desktop Chrome, desktop Firefox and desktop Safari.
   * The height can be 0 in Chrome on a retina display.
   */
  min: [{ fontSize: "1px" }],
  /** Tells one OS from another in desktop Chrome. */
  system: [{ fontFamily: "system-ui" }]
};
function ja() {
  return Va((e, t, n) => {
    const o = {}, r = {};
    for (const c of Object.keys(Qt)) {
      const [l = {}, d = Da] = Qt[c], m = e.createElement("span");
      m.textContent = d, m.style.whiteSpace = "nowrap";
      for (const u of Object.keys(l)) {
        const s = l[u];
        s !== void 0 && (m.style[u] = s);
      }
      o[c] = m, t.append(e.createElement("br"), m);
    }
    const a = Je() && Vr();
    for (const c of Object.keys(Qt)) {
      const l = o[c].getBoundingClientRect().width;
      r[c] = a ? Na(l * n.devicePixelRatio) : l;
    }
    return r;
  });
}
function Na(e) {
  const t = Ot() ? 0 : 3, n = Math.pow(10, t);
  return Math.floor(e * n) / n;
}
function Va(e, t = 4e3) {
  return xo((n, o) => {
    const r = o.document, a = r.body, c = a.style;
    c.width = `${t}px`, c.webkitTextSizeAdjust = c.textSizeAdjust = "none", Je() ? a.style.zoom = `${1 / o.devicePixelRatio}` : Be() && (a.style.zoom = "reset");
    const l = r.createElement("div");
    return l.textContent = [...Array(t / 20 << 0)].map(() => "word").join(" "), a.appendChild(l), e(r, a, o);
  }, '<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1">');
}
const Ha = "mmMwWLliI0O&1", Oa = "48px", Ye = ["monospace", "sans-serif", "serif"], _n = [
  // This is android-specific font from "Roboto" family
  "sans-serif-thin",
  "ARNO PRO",
  "Agency FB",
  "Arabic Typesetting",
  "Arial Unicode MS",
  "AvantGarde Bk BT",
  "BankGothic Md BT",
  "Batang",
  "Bitstream Vera Sans Mono",
  "Calibri",
  "Century",
  "Century Gothic",
  "Clarendon",
  "EUROSTILE",
  "Franklin Gothic",
  "Futura Bk BT",
  "Futura Md BT",
  "GOTHAM",
  "Gill Sans",
  "HELV",
  "Haettenschweiler",
  "Helvetica Neue",
  "Humanst521 BT",
  "Leelawadee",
  "Letter Gothic",
  "Levenim MT",
  "Lucida Bright",
  "Lucida Sans",
  "Menlo",
  "MS Mincho",
  "MS Outlook",
  "MS Reference Specialty",
  "MS UI Gothic",
  "MT Extra",
  "MYRIAD PRO",
  "Marlett",
  "Meiryo UI",
  "Microsoft Uighur",
  "Minion Pro",
  "Monotype Corsiva",
  "PMingLiU",
  "Pristina",
  "SCRIPTINA",
  "Segoe UI Light",
  "Serifa",
  "SimHei",
  "Small Fonts",
  "Staccato222 BT",
  "TRAJAN PRO",
  "Univers CE 55 Medium",
  "Vrinda",
  "ZWAdobeF"
];
function $a() {
  return xo((e, { document: t }) => {
    const n = t.body;
    n.style.fontSize = Oa;
    const o = t.createElement("div");
    o.style.setProperty("visibility", "hidden", "important");
    const r = {}, a = {}, c = (f) => {
      const g = t.createElement("span"), { style: b } = g;
      return b.position = "absolute", b.top = "0", b.left = "0", b.fontFamily = f, g.textContent = Ha, o.appendChild(g), g;
    }, l = (f, g) => c(`'${f}',${g}`), d = () => Ye.map(c), m = () => {
      const f = {};
      for (const g of _n)
        f[g] = Ye.map((b) => l(g, b));
      return f;
    }, u = (f) => Ye.some((g, b) => f[b].offsetWidth !== r[g] || f[b].offsetHeight !== a[g]), s = d(), p = m();
    n.appendChild(o);
    for (let f = 0; f < Ye.length; f++)
      r[Ye[f]] = s[f].offsetWidth, a[Ye[f]] = s[f].offsetHeight;
    return _n.filter((f) => u(p[f]));
  });
}
function Za() {
  if (Tn("active"))
    return !0;
  if (Tn("none"))
    return !1;
}
function Tn(e) {
  return matchMedia(`(forced-colors: ${e})`).matches;
}
function Ga() {
  const e = Ka();
  return e !== void 0 && Ct() && yo() ? e >= 8 ? 8 : 4 : e;
}
function Ka() {
  return Re(hn(navigator.hardwareConcurrency), void 0);
}
function Ya() {
  if (Rn("high"))
    return !0;
  if (Rn("standard"))
    return !1;
}
function Rn(e) {
  return matchMedia(`(dynamic-range: ${e})`).matches;
}
function Xa() {
  if (!(go() || Wr()))
    try {
      return !!window.indexedDB;
    } catch {
      return !0;
    }
}
function Qa() {
  if (Mn("inverted"))
    return !0;
  if (Mn("none"))
    return !1;
}
function Mn(e) {
  return matchMedia(`(inverted-colors: ${e})`).matches;
}
function Ua() {
  const e = navigator, t = [], n = e.language || e.userLanguage || e.browserLanguage || e.systemLanguage;
  if (n !== void 0 && t.push([n]), Array.isArray(e.languages))
    Je() && jr() || t.push(e.languages);
  else if (typeof e.languages == "string") {
    const o = e.languages;
    o && t.push(o.split(","));
  }
  return t;
}
function Ja() {
  try {
    return !!window.localStorage;
  } catch {
    return !0;
  }
}
const $ = Math, fe = () => 0;
function qa() {
  const e = $.acos || fe, t = $.acosh || fe, n = $.asin || fe, o = $.asinh || fe, r = $.atanh || fe, a = $.atan || fe, c = $.sin || fe, l = $.sinh || fe, d = $.cos || fe, m = $.cosh || fe, u = $.tan || fe, s = $.tanh || fe, p = $.exp || fe, f = $.expm1 || fe, g = $.log1p || fe, b = (C) => $.pow($.PI, C), L = (C) => $.log(C + $.sqrt(C * C - 1)), _ = (C) => $.log(C + $.sqrt(C * C + 1)), I = (C) => $.log((1 + C) / (1 - C)) / 2, R = (C) => $.exp(C) - 1 / $.exp(C) / 2, K = (C) => ($.exp(C) + 1 / $.exp(C)) / 2, S = (C) => $.exp(C) - 1, A = (C) => ($.exp(2 * C) - 1) / ($.exp(2 * C) + 1), E = (C) => $.log(1 + C);
  return {
    acos: e(0.12312423423423424),
    acosh: t(1e308),
    acoshPf: L(1e154),
    asin: n(0.12312423423423424),
    asinh: o(1),
    asinhPf: _(1),
    atanh: r(0.5),
    atanhPf: I(0.5),
    atan: a(0.5),
    sin: c(-1e300),
    sinh: l(1),
    sinhPf: R(1),
    cos: d(10.000000000123),
    cosh: m(1),
    coshPf: K(1),
    tan: u(-1e300),
    tanh: s(1),
    tanhPf: A(1),
    exp: p(1),
    expm1: f(1),
    expm1Pf: S(1),
    log1p: g(10),
    log1pPf: E(10),
    powPI: b(-100)
  };
}
const ei = 100;
function ti() {
  if (matchMedia("(min-monochrome: 0)").matches) {
    for (let e = 0; e <= ei; ++e)
      if (matchMedia(`(max-monochrome: ${e})`).matches)
        return e;
    throw new Error("Too high value");
  }
}
function ni() {
  return !!window.openDatabase;
}
function oi() {
  return navigator.oscpu;
}
function ri() {
  return navigator.pdfViewerEnabled;
}
function ai() {
  const { platform: e } = navigator;
  return e === "MacIntel" && Be() && !gn() ? Or() ? "iPad" : "iPhone" : e;
}
function ii() {
  const e = navigator.plugins;
  if (!e)
    return;
  const t = [];
  for (let n = 0; n < e.length; ++n) {
    const o = e[n];
    if (!o)
      continue;
    const r = [];
    for (let a = 0; a < o.length; ++a) {
      const c = o[a];
      r.push({
        type: c.type,
        suffixes: c.suffixes
      });
    }
    t.push({
      name: o.name,
      description: o.description,
      mimeTypes: r
    });
  }
  return t;
}
function si() {
  var e;
  const t = document.createElement("a"), n = (e = t.attributionSourceId) !== null && e !== void 0 ? e : t.attributionsourceid;
  return n === void 0 ? void 0 : String(n);
}
function ci() {
  if (In("reduce"))
    return !0;
  if (In("no-preference"))
    return !1;
}
function In(e) {
  return matchMedia(`(prefers-reduced-motion: ${e})`).matches;
}
function li() {
  if (Pn("reduce"))
    return !0;
  if (Pn("no-preference"))
    return !1;
}
function Pn(e) {
  return matchMedia(`(prefers-reduced-transparency: ${e})`).matches;
}
const di = 2500, ui = 10;
let Dt, Ut;
function mi() {
  if (Ut !== void 0)
    return;
  const e = () => {
    const t = sn();
    cn(t) ? Ut = setTimeout(e, di) : (Dt = t, Ut = void 0);
  };
  e();
}
function pi() {
  return mi(), async () => {
    let e = sn();
    if (cn(e)) {
      if (Dt)
        return [...Dt];
      $r() && (await Zr(), e = sn());
    }
    return cn(e) || (Dt = e), e;
  };
}
function fi() {
  const e = Be() && vt() && wt(), t = Ct() && yo();
  if (e || t)
    return () => Promise.resolve(void 0);
  const n = pi();
  return async () => {
    const o = await n(), r = (a) => a === null ? null : ho(a, ui);
    return [r(o[0]), r(o[1]), r(o[2]), r(o[3])];
  };
}
function sn() {
  const e = screen;
  return [
    Re(Fe(e.availTop), null),
    Re(Fe(e.width) - Fe(e.availWidth) - Re(Fe(e.availLeft), 0), null),
    Re(Fe(e.height) - Fe(e.availHeight) - Re(Fe(e.availTop), 0), null),
    Re(Fe(e.availLeft), null)
  ];
}
function cn(e) {
  for (let t = 0; t < 4; ++t)
    if (e[t])
      return !1;
  return !0;
}
function hi() {
  if (!(Be() && vt() && wt()))
    return gi();
}
function gi() {
  const e = screen, t = (o) => Re(hn(o), null), n = [t(e.width), t(e.height)];
  return n.sort().reverse(), n;
}
function yi() {
  try {
    return !!window.sessionStorage;
  } catch {
    return !0;
  }
}
function bi() {
  var e;
  const t = (e = window.Intl) === null || e === void 0 ? void 0 : e.DateTimeFormat;
  if (t) {
    const o = new t().resolvedOptions().timeZone;
    if (o)
      return o;
  }
  const n = -xi();
  return `UTC${n >= 0 ? "+" : ""}${n}`;
}
function xi() {
  const e = (/* @__PURE__ */ new Date()).getFullYear();
  return Math.max(
    // `getTimezoneOffset` returns a number as a string in some unidentified cases
    Fe(new Date(e, 0, 1).getTimezoneOffset()),
    Fe(new Date(e, 6, 1).getTimezoneOffset())
  );
}
function wi() {
  const e = navigator;
  let t = 0, n;
  e.maxTouchPoints !== void 0 ? t = hn(e.maxTouchPoints) : e.msMaxTouchPoints !== void 0 && (t = e.msMaxTouchPoints);
  try {
    document.createEvent("TouchEvent"), n = !0;
  } catch {
    n = !1;
  }
  const o = "ontouchstart" in window;
  return {
    maxTouchPoints: t,
    touchEvent: n,
    touchStart: o
  };
}
function Ci(e) {
  return /not/i.test(e);
}
async function vi() {
  const e = navigator.userAgentData;
  if (!e)
    return;
  const t = e.brands.filter(({ brand: r }) => !Ci(r)).map(({ brand: r }) => r), o = {
    brands: t.length > 1 ? t.filter((r) => r !== "Chromium") : t,
    mobile: e.mobile,
    platform: e.platform
  };
  if (e.getHighEntropyValues)
    try {
      const r = await e.getHighEntropyValues(["architecture", "bitness", "model", "platformVersion"]);
      o.architecture = r.architecture, o.bitness = r.bitness, o.model = r.model, o.platformVersion = r.platformVersion;
    } catch (r) {
      if (r instanceof DOMException && r.name === "NotAllowedError")
        o.highEntropyStatus = "not_allowed";
      else
        throw r;
    }
  return o;
}
function ki() {
  return navigator.vendor || "";
}
function Si() {
  const e = [];
  for (const t of [
    // Blink and some browsers on iOS
    "chrome",
    // Safari on macOS
    "safari",
    // Chrome on iOS (checked in 85 on 13 and 87 on 14)
    "__crWeb",
    "__gCrWeb",
    // Yandex Browser on iOS, macOS and Android (checked in 21.2 on iOS 14, macOS and Android)
    "yandex",
    // Yandex Browser on iOS (checked in 21.2 on 14)
    "__yb",
    "__ybro",
    // Firefox on iOS (checked in 32 on 14)
    "__firefox__",
    // Edge on iOS (checked in 46 on 14)
    "__edgeTrackingPreventionStatistics",
    "webkit",
    // Opera Touch on iOS (checked in 2.6 on 14)
    "oprt",
    // Samsung Internet on Android (checked in 11.1)
    "samsungAr",
    // UC Browser on Android (checked in 12.10 and 13.0)
    "ucweb",
    "UCShellJava",
    // Puffin on Android (checked in 9.0)
    "puffinDevice"
    // UC on iOS and Opera on Android have no specific global variables
    // Edge for Android isn't checked
  ]) {
    const n = window[t];
    n && typeof n == "object" && e.push(t);
  }
  return e.sort();
}
const wo = -1, Co = -2, Fi = /* @__PURE__ */ new Set([
  10752,
  2849,
  2884,
  2885,
  2886,
  2928,
  2929,
  2930,
  2931,
  2932,
  2960,
  2961,
  2962,
  2963,
  2964,
  2965,
  2966,
  2967,
  2968,
  2978,
  3024,
  3042,
  3088,
  3089,
  3106,
  3107,
  32773,
  32777,
  32777,
  32823,
  32824,
  32936,
  32937,
  32938,
  32939,
  32968,
  32969,
  32970,
  32971,
  3317,
  33170,
  3333,
  3379,
  3386,
  33901,
  33902,
  34016,
  34024,
  34076,
  3408,
  3410,
  3411,
  3412,
  3413,
  3414,
  3415,
  34467,
  34816,
  34817,
  34818,
  34819,
  34877,
  34921,
  34930,
  35660,
  35661,
  35724,
  35738,
  35739,
  36003,
  36004,
  36005,
  36347,
  36348,
  36349,
  37440,
  37441,
  37443,
  7936,
  7937,
  7938
  // SAMPLE_ALPHA_TO_COVERAGE (32926) and SAMPLE_COVERAGE (32928) are excluded because they trigger a console warning
  // in IE, Chrome ≤ 59 and Safari ≤ 13 and give no entropy.
]), Bi = /* @__PURE__ */ new Set([
  34047,
  35723,
  36063,
  34852,
  34853,
  34854,
  34229,
  36392,
  36795,
  38449
  // MAX_VIEWS_OVR
]), Li = ["FRAGMENT_SHADER", "VERTEX_SHADER"], Ai = ["LOW_FLOAT", "MEDIUM_FLOAT", "HIGH_FLOAT", "LOW_INT", "MEDIUM_INT", "HIGH_INT"], vo = "WEBGL_debug_renderer_info", zi = "WEBGL_polygon_mode";
function _i({ cache: e }) {
  var t, n, o, r, a, c;
  const l = ko(e);
  if (!l)
    return wo;
  if (!Fo(l))
    return Co;
  const d = So() ? null : l.getExtension(vo);
  return {
    version: ((t = l.getParameter(l.VERSION)) === null || t === void 0 ? void 0 : t.toString()) || "",
    vendor: ((n = l.getParameter(l.VENDOR)) === null || n === void 0 ? void 0 : n.toString()) || "",
    vendorUnmasked: d ? (o = l.getParameter(d.UNMASKED_VENDOR_WEBGL)) === null || o === void 0 ? void 0 : o.toString() : "",
    renderer: ((r = l.getParameter(l.RENDERER)) === null || r === void 0 ? void 0 : r.toString()) || "",
    rendererUnmasked: d ? (a = l.getParameter(d.UNMASKED_RENDERER_WEBGL)) === null || a === void 0 ? void 0 : a.toString() : "",
    shadingLanguageVersion: ((c = l.getParameter(l.SHADING_LANGUAGE_VERSION)) === null || c === void 0 ? void 0 : c.toString()) || ""
  };
}
function Ti({ cache: e }) {
  const t = ko(e);
  if (!t)
    return wo;
  if (!Fo(t))
    return Co;
  const n = t.getSupportedExtensions(), o = t.getContextAttributes(), r = [], a = [], c = [], l = [], d = [];
  if (o)
    for (const u of Object.keys(o))
      a.push(`${u}=${o[u]}`);
  const m = En(t);
  for (const u of m) {
    const s = t[u];
    c.push(`${u}=${s}${Fi.has(s) ? `=${t.getParameter(s)}` : ""}`);
  }
  if (n)
    for (const u of n) {
      if (u === vo && So() || u === zi && Ii())
        continue;
      const s = t.getExtension(u);
      if (!s) {
        r.push(u);
        continue;
      }
      for (const p of En(s)) {
        const f = s[p];
        l.push(`${p}=${f}${Bi.has(f) ? `=${t.getParameter(f)}` : ""}`);
      }
    }
  for (const u of Li)
    for (const s of Ai) {
      const p = Ri(t, u, s);
      d.push(`${u}.${s}=${p.join(",")}`);
    }
  return l.sort(), c.sort(), {
    contextAttributes: a,
    parameters: c,
    shaderPrecisions: d,
    extensions: n,
    extensionParameters: l,
    unsupportedExtensions: r
  };
}
function ko(e) {
  if (e.webgl)
    return e.webgl.context;
  const t = document.createElement("canvas");
  let n;
  t.addEventListener("webglCreateContextError", () => n = void 0);
  for (const o of ["webgl", "experimental-webgl"]) {
    try {
      n = t.getContext(o);
    } catch {
    }
    if (n)
      break;
  }
  return e.webgl = { context: n }, n;
}
function Ri(e, t, n) {
  const o = e.getShaderPrecisionFormat(e[t], e[n]);
  return o ? [o.rangeMin, o.rangeMax, o.precision] : [];
}
function En(e) {
  return Object.keys(e.__proto__).filter(Mi);
}
function Mi(e) {
  return typeof e == "string" && !e.match(/[^A-Z0-9_x]/);
}
function So() {
  return Ct();
}
function Ii() {
  return Je() || Be();
}
function Fo(e) {
  return typeof e.getParameter == "function";
}
const Pi = {
  // READ FIRST:
  // See https://github.com/fingerprintjs/fingerprintjs/blob/master/contributing.md#how-to-add-an-entropy-source
  // to learn how entropy source works and how to make your own.
  // The sources run in this exact order.
  // The asynchronous sources are at the start to run in parallel with other sources.
  userAgentData: vi,
  fonts: $a,
  domBlockers: Ia,
  fontPreferences: ja,
  audio: da,
  screenFrame: fi,
  canvas: ya,
  osCpu: oi,
  languages: Ua,
  colorDepth: Ba,
  deviceMemory: Ra,
  screenResolution: hi,
  hardwareConcurrency: Ga,
  timezone: bi,
  sessionStorage: yi,
  localStorage: Ja,
  indexedDB: Xa,
  openDatabase: ni,
  cpuClass: _a,
  platform: ai,
  plugins: ii,
  touchSupport: wi,
  vendor: ki,
  vendorFlavors: Si,
  cookiesEnabled: za,
  colorGamut: La,
  invertedColors: Qa,
  forcedColors: Za,
  monochrome: ti,
  contrast: Aa,
  reducedMotion: ci,
  reducedTransparency: li,
  hdr: Ya,
  math: qa,
  pdfViewerEnabled: ri,
  architecture: la,
  applePay: ia,
  privateClickMeasurement: si,
  audioBaseLatency: ga,
  dateTimeLocale: Ta,
  // Some sources can affect other sources (e.g. WebGL can affect canvas), so it's important to run these sources
  // after other sources.
  webGlBasics: _i,
  webGlExtensions: Ti
};
function Ei(e) {
  return na(Pi, e, []);
}
function Ie(e, t) {
  const n = e[0] >>> 16, o = e[0] & 65535, r = e[1] >>> 16, a = e[1] & 65535, c = t[0] >>> 16, l = t[0] & 65535, d = t[1] >>> 16, m = t[1] & 65535;
  let u = 0, s = 0, p = 0, f = 0;
  f += a + m, p += f >>> 16, f &= 65535, p += r + d, s += p >>> 16, p &= 65535, s += o + l, u += s >>> 16, s &= 65535, u += n + c, u &= 65535, e[0] = u << 16 | s, e[1] = p << 16 | f;
}
function ke(e, t) {
  const n = e[0] >>> 16, o = e[0] & 65535, r = e[1] >>> 16, a = e[1] & 65535, c = t[0] >>> 16, l = t[0] & 65535, d = t[1] >>> 16, m = t[1] & 65535;
  let u = 0, s = 0, p = 0, f = 0;
  f += a * m, p += f >>> 16, f &= 65535, p += r * m, s += p >>> 16, p &= 65535, p += a * d, s += p >>> 16, p &= 65535, s += o * m, u += s >>> 16, s &= 65535, s += r * d, u += s >>> 16, s &= 65535, s += a * l, u += s >>> 16, s &= 65535, u += n * m + o * d + r * l + a * c, u &= 65535, e[0] = u << 16 | s, e[1] = p << 16 | f;
}
function Xe(e, t) {
  const n = e[0];
  t %= 64, t === 32 ? (e[0] = e[1], e[1] = n) : t < 32 ? (e[0] = n << t | e[1] >>> 32 - t, e[1] = e[1] << t | n >>> 32 - t) : (t -= 32, e[0] = e[1] << t | n >>> 32 - t, e[1] = n << t | e[1] >>> 32 - t);
}
function xe(e, t) {
  t %= 64, t !== 0 && (t < 32 ? (e[0] = e[1] >>> 32 - t, e[1] = e[1] << t) : (e[0] = e[1] << t - 32, e[1] = 0));
}
function q(e, t) {
  e[0] ^= t[0], e[1] ^= t[1];
}
const Wi = [4283543511, 3981806797], Di = [3301882366, 444984403];
function Wn(e) {
  const t = [0, e[0] >>> 1];
  q(e, t), ke(e, Wi), t[1] = e[0] >>> 1, q(e, t), ke(e, Di), t[1] = e[0] >>> 1, q(e, t);
}
const _t = [2277735313, 289559509], Tt = [1291169091, 658871167], Dn = [0, 5], ji = [0, 1390208809], Ni = [0, 944331445];
function Vi(e, t) {
  const n = Ir(e);
  t = t || 0;
  const o = [0, n.length], r = o[1] % 16, a = o[1] - r, c = [0, t], l = [0, t], d = [0, 0], m = [0, 0];
  let u;
  for (u = 0; u < a; u = u + 16)
    d[0] = n[u + 4] | n[u + 5] << 8 | n[u + 6] << 16 | n[u + 7] << 24, d[1] = n[u] | n[u + 1] << 8 | n[u + 2] << 16 | n[u + 3] << 24, m[0] = n[u + 12] | n[u + 13] << 8 | n[u + 14] << 16 | n[u + 15] << 24, m[1] = n[u + 8] | n[u + 9] << 8 | n[u + 10] << 16 | n[u + 11] << 24, ke(d, _t), Xe(d, 31), ke(d, Tt), q(c, d), Xe(c, 27), Ie(c, l), ke(c, Dn), Ie(c, ji), ke(m, Tt), Xe(m, 33), ke(m, _t), q(l, m), Xe(l, 31), Ie(l, c), ke(l, Dn), Ie(l, Ni);
  d[0] = 0, d[1] = 0, m[0] = 0, m[1] = 0;
  const s = [0, 0];
  switch (r) {
    case 15:
      s[1] = n[u + 14], xe(s, 48), q(m, s);
    // fallthrough
    case 14:
      s[1] = n[u + 13], xe(s, 40), q(m, s);
    // fallthrough
    case 13:
      s[1] = n[u + 12], xe(s, 32), q(m, s);
    // fallthrough
    case 12:
      s[1] = n[u + 11], xe(s, 24), q(m, s);
    // fallthrough
    case 11:
      s[1] = n[u + 10], xe(s, 16), q(m, s);
    // fallthrough
    case 10:
      s[1] = n[u + 9], xe(s, 8), q(m, s);
    // fallthrough
    case 9:
      s[1] = n[u + 8], q(m, s), ke(m, Tt), Xe(m, 33), ke(m, _t), q(l, m);
    // fallthrough
    case 8:
      s[1] = n[u + 7], xe(s, 56), q(d, s);
    // fallthrough
    case 7:
      s[1] = n[u + 6], xe(s, 48), q(d, s);
    // fallthrough
    case 6:
      s[1] = n[u + 5], xe(s, 40), q(d, s);
    // fallthrough
    case 5:
      s[1] = n[u + 4], xe(s, 32), q(d, s);
    // fallthrough
    case 4:
      s[1] = n[u + 3], xe(s, 24), q(d, s);
    // fallthrough
    case 3:
      s[1] = n[u + 2], xe(s, 16), q(d, s);
    // fallthrough
    case 2:
      s[1] = n[u + 1], xe(s, 8), q(d, s);
    // fallthrough
    case 1:
      s[1] = n[u], q(d, s), ke(d, _t), Xe(d, 31), ke(d, Tt), q(c, d);
  }
  return q(c, o), q(l, o), Ie(c, l), Ie(l, c), Wn(c), Wn(l), Ie(c, l), Ie(l, c), `00000000${(c[0] >>> 0).toString(16)}`.slice(-8) + `00000000${(c[1] >>> 0).toString(16)}`.slice(-8) + `00000000${(l[0] >>> 0).toString(16)}`.slice(-8) + `00000000${(l[1] >>> 0).toString(16)}`.slice(-8);
}
function Hi(e) {
  let t = "";
  for (const n of Object.keys(e).sort()) {
    const o = e[n], r = "error" in o ? "error" : JSON.stringify(o.value);
    t += `${t ? "|" : ""}${n.replace(/([:|\\])/g, "\\$1")}:${r}`;
  }
  return t;
}
function Bo(e) {
  return JSON.stringify(e, (t, n) => n instanceof Error ? Pr(n) : n, 2);
}
function Lo(e) {
  return Vi(Hi(e));
}
function Oi(e) {
  let t;
  const n = Xr(e);
  return {
    get visitorId() {
      return t === void 0 && (t = Lo(this.components)), t;
    },
    set visitorId(o) {
      t = o;
    },
    confidence: n,
    components: e,
    version: fo
  };
}
function $i(e = 50) {
  return qr(e, e * 2);
}
function Zi(e, t) {
  const n = Date.now();
  return {
    async get(o) {
      const r = Date.now(), a = await e(), c = Oi(a);
      return (t || o != null && o.debug) && console.log(`Copy the text below to get the debug data:

\`\`\`
version: ${c.version}
userAgent: ${navigator.userAgent}
timeBetweenLoadAndGet: ${r - n}
visitorId: ${c.visitorId}
components: ${Bo(a)}
\`\`\``), c;
    }
  };
}
function Gi() {
  if (!(window.__fpjs_d_m || Math.random() >= 1e-3))
    try {
      const e = new XMLHttpRequest();
      e.open("get", `https://m1.openfpcdn.io/fingerprintjs/v${fo}/npm-monitoring`, !0), e.send();
    } catch (e) {
      console.error(e);
    }
}
async function Ki(e = {}) {
  const { delayFallback: t, debug: n, monitoring: o = !0 } = e;
  o && Gi(), await $i(t);
  const r = Ei({ cache: {}, debug: n });
  return Zi(r, n);
}
var Yi = { load: Ki, hashComponents: Lo, componentsToDebugString: Bo };
const mt = {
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
  typography: {
    headlineFontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Icons", "Helvetica Neue", Helvetica, Arial, sans-serif'
  },
  radii: {
    pill: "9999px"
  },
  shadows: {
    subtle: "0 2px 8px rgba(0, 0, 0, 0.24)",
    elevated: "0 8px 32px rgba(0, 0, 0, 0.38)",
    glow: "0 4px 20px rgba(255, 255, 255, 0.55)",
    insetBevel: "inset 0 1px 1px rgba(255, 255, 255, 0.45)"
  }
}, $t = {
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
function ze() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function ht(e) {
  if (!e) return null;
  if (G.killTweensOf(e), ze())
    return G.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: t } = $t, n = G.timeline();
  return n.to(e, {
    scaleX: t.squashScaleX,
    scaleY: t.squashScaleY,
    y: t.squashY,
    duration: t.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(e, {
    scaleX: t.targetScaleX,
    scaleY: t.targetScaleY,
    y: t.targetY,
    duration: t.reboundDuration,
    ease: t.ease,
    transformOrigin: "center center"
  }), n;
}
function gt(e) {
  if (!e) return null;
  if (G.killTweensOf(e), ze())
    return G.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: t } = $t;
  return G.to(e, {
    scaleX: t.scaleX,
    scaleY: t.scaleY,
    y: t.y,
    duration: t.duration,
    ease: t.ease,
    transformOrigin: "center center"
  });
}
function jt(e, t = !1) {
  if (!e) return null;
  if (G.killTweensOf(e), ze())
    return G.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: n, hover: o } = $t, r = t ? o.targetScaleX : 1, a = t ? o.targetScaleY : 1, c = t ? o.targetY : 0, l = G.timeline();
  return l.to(e, {
    scaleX: n.squashScaleX,
    scaleY: n.squashScaleY,
    y: n.squashY,
    duration: n.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(e, {
    scaleX: r,
    scaleY: a,
    y: c,
    duration: n.reboundDuration,
    ease: n.ease,
    transformOrigin: "center center"
  }), l;
}
function yt(e) {
  if (!e) return null;
  if (G.killTweensOf(e), ze())
    return G.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: t } = $t;
  return G.to(e, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: t.duration,
    ease: t.ease,
    transformOrigin: "center center"
  });
}
const Rt = Y(function({
  variant: t = "primary",
  size: n = "fat",
  label: o,
  children: r,
  onClick: a,
  className: c,
  style: l,
  disabled: d = !1,
  ariaLabel: m,
  leadingIcon: u,
  trailingIcon: s,
  selected: p = !1,
  onMouseEnter: f,
  onMouseLeave: g
}, b) {
  const [L, _] = H(!1), [I, R] = H(!1), [K, S] = H(!1), A = ee(null), E = ee(p), C = ce(
    (w) => {
      A.current = w, typeof b == "function" ? b(w) : b && (b.current = w);
    },
    [b]
  );
  re(() => {
    const w = E.current;
    E.current = p, !(d || !A.current) && (p && !w ? ht(A.current) : !p && w && !L && yt(A.current));
  }, [p, d, L]), re(() => () => {
    A.current && G.killTweensOf(A.current);
  }, []);
  const V = {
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
  }, P = V[n] ?? V.fat, { palette: T, shadows: W } = mt, j = p || L || I;
  let J = T.primary, se = T.secondary, x = "1px solid rgba(255, 255, 255, 0.16)", k = `0 3px 12px ${T.primaryGlow}, ${W.insetBevel}`;
  t === "primary" ? d ? (J = "rgba(56, 88, 233, 0.3)", se = "rgba(255, 255, 255, 0.5)", x = "1px solid rgba(255, 255, 255, 0.08)", k = "none") : j ? (J = T.secondary, se = T.textPrimary, k = `${W.glow}, ${W.insetBevel}`) : J = `linear-gradient(180deg, ${T.primaryHover} 0%, ${T.primary} 100%)` : t === "secondary" ? (se = T.textPrimary, J = j ? T.secondaryHover : T.secondary, x = `1px solid ${T.borderLight}`, k = j ? W.glow : W.subtle) : t === "frosted" ? (J = j ? "rgba(255, 255, 255, 0.24)" : T.surfaceFrosted, x = `1px solid ${T.border}`, k = W.elevated) : t === "outline" && (J = j ? T.secondary : "transparent", se = j ? T.textPrimary : T.secondary, x = `2px solid ${T.primary}`, k = "none"), K && !d && (k = `${k ? `${k}, ` : ""}0 0 0 4px ${mt.palette.focusRing}`);
  const ne = {
    position: "relative",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    minHeight: P.minHeight,
    padding: P.padding,
    borderRadius: mt.radii.pill,
    fontFamily: mt.typography.headlineFontFamily,
    fontSize: P.fontSize,
    fontWeight: P.fontWeight,
    letterSpacing: P.letterSpacing,
    lineHeight: 1.2,
    color: d && t !== "primary" ? "rgba(0, 0, 0, 0.35)" : se,
    background: J,
    border: x,
    boxShadow: k,
    transformOrigin: "center center",
    willChange: "transform",
    gap: P.gap,
    cursor: d ? "not-allowed" : "pointer",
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
    ...l
  };
  return /* @__PURE__ */ F(
    "button",
    {
      ref: C,
      type: "button",
      className: `modern-flash-theme-apple-button ${c ?? ""}`.trim(),
      style: ne,
      onClick: () => {
        d || (jt(A.current, L || p), a == null || a());
      },
      onMouseEnter: (w) => {
        d || (_(!0), ht(A.current)), f == null || f(w);
      },
      onMouseLeave: (w) => {
        _(!1), R(!1), !d && !p && yt(A.current), g == null || g(w);
      },
      onMouseDown: () => {
        d || (R(!0), gt(A.current));
      },
      onMouseUp: () => {
        d || R(!1);
      },
      onKeyDown: (w) => {
        !d && (w.key === "Enter" || w.key === " ") && (R(!0), gt(A.current));
      },
      onKeyUp: (w) => {
        !d && (w.key === "Enter" || w.key === " ") && R(!1);
      },
      onFocus: (w) => S(!0),
      onBlur: () => S(!1),
      disabled: d,
      role: p !== void 0 ? "menuitem" : void 0,
      "aria-selected": p,
      "aria-label": m ?? (typeof o == "string" ? o : void 0),
      children: [
        u && /* @__PURE__ */ i("span", { style: { display: "inline-flex", alignItems: "center" }, children: u }),
        /* @__PURE__ */ i(
          "span",
          {
            style: {
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
              display: "inline-block"
            },
            children: o ?? r
          }
        ),
        s && /* @__PURE__ */ i("span", { style: { display: "inline-flex", alignItems: "center" }, children: s })
      ]
    }
  );
}), Ao = {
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
}, ct = Object.fromEntries(
  Ao.sounds.map((e) => [e.id, e])
);
let de = null, bt = null, pt = !0;
function Xi() {
  if (typeof window > "u") return null;
  if (!de) {
    const e = window.AudioContext || window.webkitAudioContext;
    if (e) {
      de = new e();
      const t = de.createDynamicsCompressor();
      t.threshold.setValueAtTime(-10, de.currentTime), t.knee.setValueAtTime(8, de.currentTime), t.ratio.setValueAtTime(4, de.currentTime), t.attack.setValueAtTime(3e-3, de.currentTime), t.release.setValueAtTime(0.2, de.currentTime), t.connect(de.destination), bt = de.createGain(), bt.gain.setValueAtTime(pt ? 0 : 0.8, de.currentTime), bt.connect(t);
    }
  }
  return de && de.state === "suspended" && de.resume().catch(() => {
  }), de;
}
function jn(e) {
  return pt = e, bt && de && bt.gain.setValueAtTime(pt ? 0 : 0.8, de.currentTime), pt || Xi(), pt;
}
const Nn = "modern_flash_sound_muted";
class Qi {
  constructor() {
    ve(this, "audioCtx", null);
    ve(this, "masterGain", null);
    ve(this, "compressor", null);
    ve(this, "bufferCache", /* @__PURE__ */ new Map());
    ve(this, "pendingFetches", /* @__PURE__ */ new Map());
    ve(this, "activeInstances", /* @__PURE__ */ new Set());
    ve(this, "categoryGains", /* @__PURE__ */ new Map());
    ve(this, "masterVolume", 0.8);
    ve(this, "basePath", "");
    ve(this, "muted", !1);
    ve(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(Nn) === "true" && (this.muted = !0, jn(!0));
      } catch {
      }
      const t = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", t), window.removeEventListener("keydown", t);
      };
      window.addEventListener("pointerdown", t, { once: !0 }), window.addEventListener("keydown", t, { once: !0 }), window.addEventListener("modern-flash:mute-change", (n) => {
        const o = n.detail;
        typeof (o == null ? void 0 : o.muted) == "boolean" && o.muted !== this.muted && this.setMuted(o.muted);
      });
    }
  }
  /**
   * Configure base URL prefix for sound assets (e.g. for subpath deployments).
   */
  setBasePath(t) {
    this.basePath = t.endsWith("/") ? t.slice(0, -1) : t;
  }
  /**
   * Lazily initializes and returns the Web Audio API context.
   */
  getAudioContext() {
    if (typeof window > "u") return null;
    if (!this.audioCtx) {
      const t = window.AudioContext || window.webkitAudioContext;
      if (t) {
        this.audioCtx = new t(), this.compressor = this.audioCtx.createDynamicsCompressor(), this.compressor.threshold.setValueAtTime(-8, this.audioCtx.currentTime), this.compressor.knee.setValueAtTime(6, this.audioCtx.currentTime), this.compressor.ratio.setValueAtTime(3.5, this.audioCtx.currentTime), this.compressor.attack.setValueAtTime(2e-3, this.audioCtx.currentTime), this.compressor.release.setValueAtTime(0.15, this.audioCtx.currentTime), this.compressor.connect(this.audioCtx.destination), this.masterGain = this.audioCtx.createGain();
        const n = this.isMuted() ? 0 : this.masterVolume;
        this.masterGain.gain.setValueAtTime(n, this.audioCtx.currentTime), this.masterGain.connect(this.compressor);
      }
    }
    return this.audioCtx && this.audioCtx.state === "suspended" && this.audioCtx.resume().catch(() => {
    }), this.audioCtx;
  }
  /**
   * Retrieves or creates a category gain node for sub-mix control.
   */
  getCategoryGain(t) {
    const n = this.getAudioContext();
    if (!n || !this.masterGain) return null;
    if (!this.categoryGains.has(t)) {
      const o = n.createGain();
      o.gain.setValueAtTime(1, n.currentTime), o.connect(this.masterGain), this.categoryGains.set(t, o);
    }
    return this.categoryGains.get(t) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(t) {
    const n = ct[t];
    if (!n)
      return console.warn(`[Modern Flash Sound] Sound id "${t}" not found in catalog.`), null;
    if (this.bufferCache.has(n.path))
      return this.bufferCache.get(n.path);
    if (this.pendingFetches.has(n.path))
      return this.pendingFetches.get(n.path);
    const o = (async () => {
      try {
        const r = this.getAudioContext();
        if (!r) return null;
        const a = this.basePath ? `${this.basePath}${n.path}` : n.path, c = await fetch(a);
        if (!c.ok)
          throw new Error(`HTTP ${c.status} loading ${a}`);
        const l = await c.arrayBuffer(), d = await r.decodeAudioData(l);
        return this.bufferCache.set(n.path, d), d;
      } catch (r) {
        return console.warn(`[Modern Flash Sound] Failed to load "${n.path}":`, r), null;
      } finally {
        this.pendingFetches.delete(n.path);
      }
    })();
    return this.pendingFetches.set(n.path, o), o;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(t) {
    const n = Object.keys(ct).filter(
      (o) => ct[o].category === t
    );
    await Promise.all(n.map((o) => this.loadSound(o)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(t, n = {}) {
    const o = this.getAudioContext();
    if (!o || this.isMuted()) return null;
    const r = await this.loadSound(t);
    if (!r) return null;
    const a = ct[t], c = this.getCategoryGain(a.category);
    if (!c) return null;
    const l = o.currentTime, d = o.createBufferSource();
    d.buffer = r, d.loop = n.loop ?? !1, n.playbackRate !== void 0 && d.playbackRate.setValueAtTime(n.playbackRate, l);
    const m = o.createGain(), u = Math.max(0, Math.min(1, n.volume ?? 1));
    m.gain.setValueAtTime(u, l);
    let s;
    n.pan !== void 0 && typeof o.createStereoPanner == "function" ? (s = o.createStereoPanner(), s.pan.setValueAtTime(Math.max(-1, Math.min(1, n.pan)), l), d.connect(m), m.connect(s), s.connect(c)) : (d.connect(m), m.connect(c));
    const p = {
      source: d,
      gainNode: m,
      pannerNode: s,
      stop: () => {
        try {
          d.stop(), d.disconnect();
        } catch {
        }
        this.activeInstances.delete(p);
      }
    };
    return d.onended = () => {
      var f;
      this.activeInstances.delete(p), (f = n.onEnded) == null || f.call(n);
    }, this.activeInstances.add(p), d.start(l, Math.max(0, n.offset ?? 0)), p;
  }
  /**
   * Stop all currently playing audio instances.
   */
  stopAll() {
    for (const t of Array.from(this.activeInstances))
      t.stop();
    this.activeInstances.clear();
  }
  /**
   * Set master volume (0.0 to 1.0).
   */
  setMasterVolume(t) {
    this.masterVolume = Math.max(0, Math.min(1, t)), this.masterGain && this.audioCtx && !this.isMuted() && this.masterGain.gain.setValueAtTime(this.masterVolume, this.audioCtx.currentTime);
  }
  getMasterVolume() {
    return this.masterVolume;
  }
  /**
   * Mute / Unmute all sound output across both procedural and sample engines.
   */
  setMuted(t) {
    if (this.muted = t, jn(t), typeof window < "u")
      try {
        window.localStorage.setItem(Nn, String(t));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(t ? 0 : this.masterVolume, this.audioCtx.currentTime), t || this.getAudioContext(), this.muteListeners.forEach((n) => n(t)), t;
  }
  subscribeMuteChange(t) {
    return this.muteListeners.add(t), () => {
      this.muteListeners.delete(t);
    };
  }
  isMuted() {
    return this.muted;
  }
  toggleMuted() {
    const t = !this.isMuted();
    return this.setMuted(t);
  }
  /**
   * Set category-specific volume.
   */
  setCategoryVolume(t, n) {
    const o = this.getCategoryGain(t);
    o && this.audioCtx && o.gain.setValueAtTime(Math.max(0, Math.min(1, n)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return Ao;
  }
  getCatalog() {
    return ct;
  }
}
const Ui = new Qi();
function Vn(e, t) {
  return Ui.play(e, t);
}
const ln = globalThis.__MODERN_FLASH_RUNTIME__;
if (!ln)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var co;
const yn = ((co = ln.ReactDOM) == null ? void 0 : co.default) ?? ln.ReactDOM, Ji = yn.createPortal;
yn.flushSync;
yn.version;
function zo(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Jt = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var Hn;
function qi() {
  return Hn || (Hn = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function n() {
        for (var a = "", c = 0; c < arguments.length; c++) {
          var l = arguments[c];
          l && (a = r(a, o(l)));
        }
        return a;
      }
      function o(a) {
        if (typeof a == "string" || typeof a == "number")
          return a;
        if (typeof a != "object")
          return "";
        if (Array.isArray(a))
          return n.apply(null, a);
        if (a.toString !== Object.prototype.toString && !a.toString.toString().includes("[native code]"))
          return a.toString();
        var c = "";
        for (var l in a)
          t.call(a, l) && a[l] && (c = r(c, l));
        return c;
      }
      function r(a, c) {
        return c ? a ? a + " " + c : a + c : a;
      }
      e.exports ? (n.default = n, e.exports = n) : window.classNames = n;
    })();
  })(Jt)), Jt.exports;
}
var e0 = qi();
const _o = /* @__PURE__ */ zo(e0);
var Mt = { exports: {} }, It = { exports: {} }, qt, On;
function t0() {
  if (On) return qt;
  On = 1;
  var e = 1e3, t = e * 60, n = t * 60, o = n * 24, r = o * 365.25;
  qt = function(m, u) {
    u = u || {};
    var s = typeof m;
    if (s === "string" && m.length > 0)
      return a(m);
    if (s === "number" && isNaN(m) === !1)
      return u.long ? l(m) : c(m);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(m)
    );
  };
  function a(m) {
    if (m = String(m), !(m.length > 100)) {
      var u = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        m
      );
      if (u) {
        var s = parseFloat(u[1]), p = (u[2] || "ms").toLowerCase();
        switch (p) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return s * r;
          case "days":
          case "day":
          case "d":
            return s * o;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return s * n;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return s * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return s * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return s;
          default:
            return;
        }
      }
    }
  }
  function c(m) {
    return m >= o ? Math.round(m / o) + "d" : m >= n ? Math.round(m / n) + "h" : m >= t ? Math.round(m / t) + "m" : m >= e ? Math.round(m / e) + "s" : m + "ms";
  }
  function l(m) {
    return d(m, o, "day") || d(m, n, "hour") || d(m, t, "minute") || d(m, e, "second") || m + " ms";
  }
  function d(m, u, s) {
    if (!(m < u))
      return m < u * 1.5 ? Math.floor(m / u) + " " + s : Math.ceil(m / u) + " " + s + "s";
  }
  return qt;
}
var $n;
function n0() {
  return $n || ($n = 1, (function(e, t) {
    t = e.exports = r.debug = r.default = r, t.coerce = d, t.disable = c, t.enable = a, t.enabled = l, t.humanize = t0(), t.names = [], t.skips = [], t.formatters = {};
    var n;
    function o(m) {
      var u = 0, s;
      for (s in m)
        u = (u << 5) - u + m.charCodeAt(s), u |= 0;
      return t.colors[Math.abs(u) % t.colors.length];
    }
    function r(m) {
      function u() {
        if (u.enabled) {
          var s = u, p = +/* @__PURE__ */ new Date(), f = p - (n || p);
          s.diff = f, s.prev = n, s.curr = p, n = p;
          for (var g = new Array(arguments.length), b = 0; b < g.length; b++)
            g[b] = arguments[b];
          g[0] = t.coerce(g[0]), typeof g[0] != "string" && g.unshift("%O");
          var L = 0;
          g[0] = g[0].replace(/%([a-zA-Z%])/g, function(I, R) {
            if (I === "%%") return I;
            L++;
            var K = t.formatters[R];
            if (typeof K == "function") {
              var S = g[L];
              I = K.call(s, S), g.splice(L, 1), L--;
            }
            return I;
          }), t.formatArgs.call(s, g);
          var _ = u.log || t.log || console.log.bind(console);
          _.apply(s, g);
        }
      }
      return u.namespace = m, u.enabled = t.enabled(m), u.useColors = t.useColors(), u.color = o(m), typeof t.init == "function" && t.init(u), u;
    }
    function a(m) {
      t.save(m), t.names = [], t.skips = [];
      for (var u = (typeof m == "string" ? m : "").split(/[\s,]+/), s = u.length, p = 0; p < s; p++)
        u[p] && (m = u[p].replace(/\*/g, ".*?"), m[0] === "-" ? t.skips.push(new RegExp("^" + m.substr(1) + "$")) : t.names.push(new RegExp("^" + m + "$")));
    }
    function c() {
      t.enable("");
    }
    function l(m) {
      var u, s;
      for (u = 0, s = t.skips.length; u < s; u++)
        if (t.skips[u].test(m))
          return !1;
      for (u = 0, s = t.names.length; u < s; u++)
        if (t.names[u].test(m))
          return !0;
      return !1;
    }
    function d(m) {
      return m instanceof Error ? m.stack || m.message : m;
    }
  })(It, It.exports)), It.exports;
}
var Zn;
function o0() {
  return Zn || (Zn = 1, (function(e, t) {
    t = e.exports = n0(), t.log = r, t.formatArgs = o, t.save = a, t.load = c, t.useColors = n, t.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : l(), t.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function n() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    t.formatters.j = function(d) {
      try {
        return JSON.stringify(d);
      } catch (m) {
        return "[UnexpectedJSONParseError]: " + m.message;
      }
    };
    function o(d) {
      var m = this.useColors;
      if (d[0] = (m ? "%c" : "") + this.namespace + (m ? " %c" : " ") + d[0] + (m ? "%c " : " ") + "+" + t.humanize(this.diff), !!m) {
        var u = "color: " + this.color;
        d.splice(1, 0, u, "color: inherit");
        var s = 0, p = 0;
        d[0].replace(/%[a-zA-Z%]/g, function(f) {
          f !== "%%" && (s++, f === "%c" && (p = s));
        }), d.splice(p, 0, u);
      }
    }
    function r() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function a(d) {
      try {
        d == null ? t.storage.removeItem("debug") : t.storage.debug = d;
      } catch {
      }
    }
    function c() {
      var d;
      try {
        d = t.storage.debug;
      } catch {
      }
      return !d && typeof process < "u" && "env" in process && (d = process.env.DEBUG), d;
    }
    t.enable(c());
    function l() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(Mt, Mt.exports)), Mt.exports;
}
var en, Gn;
function r0() {
  if (Gn) return en;
  Gn = 1;
  var e = o0()("jsonp");
  en = o;
  var t = 0;
  function n() {
  }
  function o(r, a, c) {
    typeof a == "function" && (c = a, a = {}), a || (a = {});
    var l = a.prefix || "__jp", d = a.name || l + t++, m = a.param || "callback", u = a.timeout != null ? a.timeout : 6e4, s = encodeURIComponent, p = document.getElementsByTagName("script")[0] || document.head, f, g;
    u && (g = setTimeout(function() {
      b(), c && c(new Error("Timeout"));
    }, u));
    function b() {
      f.parentNode && f.parentNode.removeChild(f), window[d] = n, g && clearTimeout(g);
    }
    function L() {
      window[d] && b();
    }
    return window[d] = function(_) {
      e("jsonp got", _), b(), c && c(null, _);
    }, r += (~r.indexOf("?") ? "&" : "?") + m + "=" + s(d), r = r.replace("?&", "?"), e('jsonp req "%s"', r), f = document.createElement("script"), f.src = r, p.parentNode.insertBefore(f, p), L;
  }
  return en;
}
var a0 = r0();
const Ve = /* @__PURE__ */ zo(a0);
var i0 = Object.defineProperty, s0 = Object.defineProperties, c0 = Object.getOwnPropertyDescriptors, Vt = Object.getOwnPropertySymbols, To = Object.prototype.hasOwnProperty, Ro = Object.prototype.propertyIsEnumerable, Kn = (e, t, n) => t in e ? i0(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n, B = (e, t) => {
  for (var n in t || (t = {}))
    To.call(t, n) && Kn(e, n, t[n]);
  if (Vt)
    for (var n of Vt(t))
      Ro.call(t, n) && Kn(e, n, t[n]);
  return e;
}, z = (e, t) => s0(e, c0(t)), X = (e, t) => {
  var n = {};
  for (var o in e)
    To.call(e, o) && t.indexOf(o) < 0 && (n[o] = e[o]);
  if (e != null && Vt)
    for (var o of Vt(e))
      t.indexOf(o) < 0 && Ro.call(e, o) && (n[o] = e[o]);
  return n;
};
function l0(e, t) {
  return mn.map(e, (n) => !pn(n) || n.props.fill !== void 0 ? n : Fr(n, { fill: t }));
}
function ae(e) {
  var t = e, {
    bgStyle: n = {},
    borderRadius: o = 0,
    children: r,
    color: a,
    iconFillColor: c = "white",
    round: l = !1,
    size: d = 64
  } = t, m = X(t, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const u = l0(r, c);
  return /* @__PURE__ */ F("svg", z(B({ viewBox: "0 0 64 64", width: d, height: d }, m), { children: [
    l ? /* @__PURE__ */ i("circle", { cx: "32", cy: "32", r: "32", fill: a, style: n }) : /* @__PURE__ */ i(
      "rect",
      {
        width: "64",
        height: "64",
        rx: o,
        ry: o,
        fill: a,
        style: n
      }
    ),
    u
  ] }));
}
function d0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#1185FE" }, e), { children: /* @__PURE__ */ i("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class u0 extends Error {
  constructor(t) {
    super(t), this.name = "AssertionError";
  }
}
function U(e, t) {
  if (!e)
    throw new u0(t);
}
function Q(e) {
  const t = Object.entries(e).filter(([, n]) => n != null).map(([n, o]) => `${encodeURIComponent(n)}=${encodeURIComponent(String(o))}`);
  return t.length > 0 ? `?${t.join("&")}` : "";
}
const m0 = {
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
}, p0 = (e) => !!e && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", f0 = (e, t) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
}), h0 = (e, t) => ({
  top: (window.screen.height - t) / 2,
  left: (window.screen.width - e) / 2
});
function g0(e) {
  var t;
  const n = mn.toArray(e);
  if (n.length !== 1)
    return;
  const [o] = n;
  if (pn(o))
    return o.props.round ? "50%" : (t = o.props.borderRadius) != null ? t : 0;
}
function Mo(e) {
  return mn.toArray(e).some((t) => typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? !0 : pn(t) ? Mo(t.props.children) : !1);
}
function y0(e, t, n) {
  var o = t, { height: r, width: a } = o, c = X(o, ["height", "width"]);
  const l = B({
    height: r,
    width: a,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, c), d = window.open(
    e,
    "",
    Object.keys(l).map((m) => `${m}=${l[m]}`).join(", ")
  );
  if (n) {
    const m = window.setInterval(() => {
      try {
        (d === null || d.closed) && (window.clearInterval(m), n(d));
      } catch (u) {
        console.error(u);
      }
    }, 1e3);
  }
  return d;
}
function te(e) {
  var t = e, {
    "aria-label": n,
    "aria-labelledby": o,
    beforeOnClick: r,
    children: a,
    className: c,
    disabled: l,
    disabledStyle: d = { opacity: 0.6 },
    forwardedRef: m,
    htmlTitle: u,
    networkLink: s,
    networkName: p,
    onClick: f,
    onShareWindowClose: g,
    openShareDialogOnClick: b = !0,
    opts: L,
    resetButtonStyle: _ = !0,
    style: I,
    title: R,
    type: K = "button",
    url: S,
    windowHeight: A = 400,
    windowPosition: E = "windowCenter",
    windowWidth: C = 550
  } = t, V = X(t, [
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
  const P = g0(a), T = !n && !o && !Mo(a) ? m0[p] : void 0, W = async (se) => {
    if (l)
      return;
    const x = s(S, L);
    if (se.preventDefault(), r) {
      const k = r();
      p0(k) && await k;
    }
    if (b) {
      const k = B({
        height: A,
        width: C
      }, E === "windowCenter" ? f0(C, A) : h0(C, A));
      y0(x, k, g);
    }
    f && f(se, x);
  }, j = _o(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!l,
      disabled: !!l
    },
    c
  ), J = B(B(_ ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: P,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, I), l && d);
  return /* @__PURE__ */ i(
    "button",
    z(B({}, V), {
      "aria-label": n || T,
      "aria-labelledby": o,
      className: j,
      disabled: l,
      onClick: W,
      ref: m,
      style: J,
      title: u,
      type: K,
      children: a
    })
  );
}
function b0(e, { title: t, separator: n }) {
  return U(e, "bluesky.url"), "https://bsky.app/intent/compose" + Q({
    text: t ? t + n + e : e
  });
}
const Io = Y(
  (e, t) => {
    var n = e, { separator: o, title: r } = n, a = X(n, ["separator", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "bluesky",
        networkLink: b0,
        opts: {
          title: r,
          separator: o || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Io.displayName = "BlueskyShareButton";
function x0(e, { subject: t, body: n, separator: o }) {
  return "mailto:" + Q({ subject: t, body: n ? n + o + e : e });
}
const w0 = Y(
  (e, t) => {
    var n = e, { body: o, separator: r, subject: a } = n, c = X(n, ["body", "separator", "subject"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, c), {
        forwardedRef: t,
        networkName: "email",
        networkLink: x0,
        onClick: (l, d) => {
          window.location.href = d;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: a,
          body: o,
          separator: r || " "
        }
      })
    );
  }
);
w0.displayName = "EmailShareButton";
function C0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#0866FF" }, e), { children: /* @__PURE__ */ i("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function v0(e, { appId: t, redirectUri: n, to: o }) {
  return "https://www.facebook.com/dialog/send" + Q({
    link: e,
    redirect_uri: n || e,
    app_id: t,
    to: o
  });
}
const k0 = Y((e, t) => {
  var n = e, { appId: o, redirectUri: r, to: a } = n, c = X(n, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ i(
    te,
    z(B({}, c), {
      forwardedRef: t,
      networkName: "facebookmessenger",
      networkLink: v0,
      opts: {
        appId: o,
        redirectUri: r,
        to: a
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
k0.displayName = "FacebookMessengerShareButton";
function S0(e, { hashtag: t }) {
  return U(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + Q({ u: e, hashtag: t });
}
const Po = Y(
  (e, t) => {
    var n = e, { hashtag: o } = n, r = X(n, ["hashtag"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "facebook",
        networkLink: S0,
        opts: { hashtag: o },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Po.displayName = "FacebookShareButton";
function F0() {
  const e = ee(!1);
  return re(() => (e.current = !0, () => {
    e.current = !1;
  }), []), ce(() => e.current, []);
}
function B0(e) {
  var t = e, {
    children: n = (p) => p,
    className: o,
    getCount: r,
    url: a
  } = t, c = X(t, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const l = F0(), [d, m] = H(void 0), [u, s] = H(!1);
  return re(() => {
    s(!0), r(a, (p) => {
      l() && (m(p), s(!1));
    });
  }, [a]), /* @__PURE__ */ i("span", z(B({ className: _o("react-share__ShareCount", o) }, c), { children: !u && d !== void 0 && n(d) }));
}
function He(e) {
  const t = (n) => /* @__PURE__ */ i(B0, B({ getCount: e }, n));
  return t.displayName = `ShareCount(${e.name})`, t;
}
function L0(e, t) {
  const n = `https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`;
  Ve(n, (o, r) => {
    t(
      !o && r && r.og_object && r.og_object.engagement ? r.og_object.engagement.count : void 0
    );
  });
}
He(L0);
function A0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#00A4DE" }, e), { children: /* @__PURE__ */ i("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function z0(e, { title: t }) {
  return U(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`;
}
const Eo = Y(
  (e, t) => {
    var n = e, { title: o } = n, r = X(n, ["title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "hatena",
        networkLink: z0,
        opts: { title: o },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Eo.displayName = "HatenaShareButton";
function _0(e, t) {
  Ve(
    "https://bookmark.hatenaapis.com/count/entry" + Q({
      url: e
    }),
    (o, r) => {
      t(r ?? void 0);
    }
  );
}
He(_0);
function T0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#1F1F1F" }, e), { children: /* @__PURE__ */ i("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function R0(e, { title: t, description: n }) {
  return U(e, "instapaper.url"), "http://www.instapaper.com/hello2" + Q({
    url: e,
    title: t,
    description: n
  });
}
const Wo = Y(
  (e, t) => {
    var n = e, { description: o, title: r } = n, a = X(n, ["description", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "instapaper",
        networkLink: R0,
        opts: {
          title: r,
          description: o
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
Wo.displayName = "InstapaperShareButton";
function M0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#06C755" }, e), { children: /* @__PURE__ */ i("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function I0(e, { title: t }) {
  return U(e, "line.url"), "https://social-plugins.line.me/lineit/share" + Q({
    url: e,
    text: t
  });
}
const Do = Y(
  (e, t) => {
    var n = e, { title: o } = n, r = X(n, ["title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "line",
        networkLink: I0,
        opts: { title: o },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Do.displayName = "LineShareButton";
function P0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#0077B5" }, e), { children: /* @__PURE__ */ i("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function E0(e, { title: t, summary: n, source: o }) {
  return U(e, "linkedin.url"), "https://linkedin.com/shareArticle" + Q({ url: e, mini: "true", title: t, summary: n, source: o });
}
const jo = Y(
  (e, t) => {
    var n = e, { source: o, summary: r, title: a } = n, c = X(n, ["source", "summary", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, c), {
        forwardedRef: t,
        networkName: "linkedin",
        networkLink: E0,
        opts: { title: a, summary: r, source: o },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
jo.displayName = "LinkedinShareButton";
function W0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#00B0EA" }, e), { children: /* @__PURE__ */ i("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function D0(e, { title: t, description: n }) {
  return U(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + Q({
    subject: t,
    event: n
  });
}
const No = Y(
  (e, t) => {
    var n = e, { description: o, title: r } = n, a = X(n, ["description", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "livejournal",
        networkLink: D0,
        opts: {
          title: r,
          description: o
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
No.displayName = "LivejournalShareButton";
function j0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#005FF9" }, e), { children: /* @__PURE__ */ i("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function N0(e, { title: t, description: n, imageUrl: o }) {
  return U(e, "mailru.url"), "https://connect.mail.ru/share" + Q({
    url: e,
    title: t,
    description: n,
    image_url: o
  });
}
const Vo = Y(
  (e, t) => {
    var n = e, { description: o, imageUrl: r, title: a } = n, c = X(n, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, c), {
        forwardedRef: t,
        networkName: "mailru",
        networkLink: N0,
        opts: {
          title: a,
          description: o,
          imageUrl: r
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Vo.displayName = "MailruShareButton";
function V0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#FF7700" }, e), { children: /* @__PURE__ */ i("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function H0(e, { title: t, description: n, image: o }) {
  return U(e, "ok.url"), "https://connect.ok.ru/offer" + Q({
    url: e,
    title: t,
    description: n,
    imageUrl: o
  });
}
const Ho = Y(
  (e, t) => {
    var n = e, { description: o, image: r, title: a } = n, c = X(n, ["description", "image", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, c), {
        forwardedRef: t,
        networkName: "ok",
        networkLink: H0,
        opts: {
          title: a,
          description: o,
          image: r
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
Ho.displayName = "OKShareButton";
function O0(e, t) {
  window.OK || (window.OK = {
    Share: {
      count: function(a, c) {
        var l, d;
        (d = (l = window.OK.callbacks)[a]) == null || d.call(l, c);
      }
    },
    callbacks: []
  });
  const n = "https://connect.ok.ru/dk", o = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(r, a) {
      var c, l;
      const d = r === "" ? 0 : parseInt(r.replace("react-share-", ""), 10);
      (l = (c = window.OK.callbacks)[d]) == null || l.call(c, a === "" ? void 0 : parseInt(a, 10));
    }
  }, window.OK.callbacks.push(t), Ve(
    n + Q({
      "st.cmd": "extLike",
      uid: `react-share-${o}`,
      ref: e
    })
  );
}
He(O0);
function $0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#E60023" }, e), { children: /* @__PURE__ */ i("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function Z0(e, { media: t, description: n, pinId: o }) {
  return o ? `https://pinterest.com/pin/${o}/repin/x/` : (U(e, "pinterest.url"), U(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + Q({
    url: e,
    media: t,
    description: n
  }));
}
const Oo = Y(
  (e, t) => {
    var n = e, { description: o, media: r, pinId: a } = n, c = X(n, ["description", "media", "pinId"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, c), {
        forwardedRef: t,
        networkName: "pinterest",
        networkLink: Z0,
        opts: {
          media: r,
          description: o,
          pinId: a
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
Oo.displayName = "PinterestShareButton";
function G0(e, t) {
  Ve(
    "https://api.pinterest.com/v1/urls/count.json" + Q({
      url: e
    }),
    (o, r) => {
      t(r ? r.count : void 0);
    }
  );
}
He(G0);
function K0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#EF3F56" }, e), { children: /* @__PURE__ */ i("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Y0(e, { title: t }) {
  return U(e, "pocket.url"), "https://getpocket.com/save" + Q({
    url: e,
    title: t
  });
}
const $o = Y(
  (e, t) => {
    var n = e, { title: o } = n, r = X(n, ["title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "pocket",
        networkLink: Y0,
        opts: { title: o },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
$o.displayName = "PocketShareButton";
function X0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#FF4500" }, e), { children: /* @__PURE__ */ i("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function Q0(e, { title: t }) {
  return U(e, "reddit.url"), "https://www.reddit.com/submit" + Q({
    url: e,
    title: t
  });
}
const Zo = Y(
  (e, t) => {
    var n = e, { title: o } = n, r = X(n, ["title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "reddit",
        networkLink: Q0,
        opts: { title: o },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Zo.displayName = "RedditShareButton";
function U0(e, { title: t }) {
  return U(e, "gab.url"), "https://gab.com/compose" + Q({
    url: e,
    text: t
  });
}
const Go = Y(
  (e, t) => {
    var n = e, { title: o } = n, r = X(n, ["title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "gab",
        networkLink: U0,
        opts: { title: o },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Go.displayName = "GabShareButton";
function J0(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#00d178" }, e), { children: /* @__PURE__ */ i("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function q0(e, t) {
  const n = `https://www.reddit.com/api/info.json?limit=1&url=${e}`;
  Ve(n, { param: "jsonp" }, (o, r) => {
    t(
      !o && r && r.data && r.data.children.length > 0 && r.data.children[0].data.score ? r.data.children[0].data.score : void 0
    );
  });
}
He(q0);
function e1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#26A5E4" }, e), { children: /* @__PURE__ */ i("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function t1(e, { title: t }) {
  return U(e, "telegram.url"), "https://telegram.me/share/url" + Q({
    url: e,
    text: t
  });
}
const Ko = Y(
  (e, t) => {
    var n = e, { title: o } = n, r = X(n, ["title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, r), {
        forwardedRef: t,
        networkName: "telegram",
        networkLink: t1,
        opts: { title: o },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Ko.displayName = "TelegramShareButton";
function n1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#000000" }, e), { children: /* @__PURE__ */ i("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function o1(e, { title: t }) {
  return U(e, "threads.url"), "https://threads.net/intent/post" + Q({
    url: e,
    text: t
  });
}
const Yo = Y(
  (e, t) => {
    var n = e, { hashtags: o, related: r, title: a, via: c } = n, l = X(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, l), {
        forwardedRef: t,
        networkName: "threads",
        networkLink: o1,
        opts: { title: a },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
Yo.displayName = "ThreadsShareButton";
function r1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#36465D" }, e), { children: /* @__PURE__ */ i("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function a1(e, {
  title: t,
  caption: n,
  tags: o,
  posttype: r
}) {
  return U(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + Q({
    canonicalUrl: e,
    title: t,
    caption: n,
    tags: o,
    posttype: r
  });
}
const Xo = Y(
  (e, t) => {
    var n = e, { caption: o, posttype: r, tags: a, title: c } = n, l = X(n, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, l), {
        forwardedRef: t,
        networkName: "tumblr",
        networkLink: a1,
        opts: {
          title: c,
          tags: (a || []).join(","),
          caption: o,
          posttype: r || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Xo.displayName = "TumblrShareButton";
function i1(e, t) {
  return Ve(
    "https://api.tumblr.com/v2/share/stats" + Q({
      url: e
    }),
    (o, r) => {
      t(!o && r && r.response ? r.response.note_count : void 0);
    }
  );
}
He(i1);
function s1(e, {
  title: t,
  via: n,
  hashtags: o = [],
  related: r = []
}) {
  return U(e, "x.url"), U(Array.isArray(o), "x.hashtags is not an array"), U(Array.isArray(r), "x.related is not an array"), "https://twitter.com/intent/tweet" + Q({
    url: e,
    text: t,
    via: n,
    hashtags: o.length > 0 ? o.join(",") : void 0,
    related: r.length > 0 ? r.join(",") : void 0
  });
}
const Qo = Y(
  (e, t) => {
    var n = e, { hashtags: o, related: r, title: a, via: c } = n, l = X(n, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, l), {
        forwardedRef: t,
        networkName: "twitter",
        networkLink: s1,
        opts: {
          hashtags: o,
          title: a,
          via: c,
          related: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Qo.displayName = "XShareButton";
const Uo = Y((e, t) => /* @__PURE__ */ i(Qo, z(B({}, e), { ref: t })));
Uo.displayName = "TwitterShareButton";
function c1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#7360F2" }, e), { children: /* @__PURE__ */ i("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function l1(e, { title: t, separator: n }) {
  return U(e, "viber.url"), "viber://forward" + Q({
    text: t ? t + n + e : e
  });
}
const Jo = Y(
  (e, t) => {
    var n = e, { separator: o, title: r } = n, a = X(n, ["separator", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "viber",
        networkLink: l1,
        opts: {
          title: r,
          separator: o || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Jo.displayName = "ViberShareButton";
function d1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#0077FF" }, e), { children: /* @__PURE__ */ i("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function u1(e, { title: t, image: n, noParse: o, noVkLinks: r }) {
  return U(e, "vk.url"), "https://vk.com/share.php" + Q({
    url: e,
    title: t,
    image: n,
    noparse: o ? 1 : 0,
    no_vk_links: r ? 1 : 0
  });
}
const qo = Y(
  (e, t) => {
    var n = e, { image: o, noParse: r, noVkLinks: a, title: c } = n, l = X(n, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, l), {
        forwardedRef: t,
        networkName: "vk",
        networkLink: u1,
        opts: {
          title: c,
          image: o,
          noParse: r,
          noVkLinks: a
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
qo.displayName = "VKShareButton";
function m1(e, t) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (r, a) => {
      var c, l;
      return (l = (c = window.VK.callbacks) == null ? void 0 : c[r]) == null ? void 0 : l.call(c, a);
    }
  }, window.VK.callbacks = [];
  const n = "https://vk.com/share.php", o = window.VK.callbacks.length;
  return window.VK.callbacks.push(t), Ve(
    n + Q({
      act: "count",
      index: o,
      url: e
    })
  );
}
He(m1);
function p1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#E6162D" }, e), { children: /* @__PURE__ */ i("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function f1(e, { title: t, image: n }) {
  return U(e, "weibo.url"), "http://service.weibo.com/share/share.php" + Q({
    url: e,
    title: t,
    pic: n
  });
}
const er = Y(
  (e, t) => {
    var n = e, { image: o, title: r } = n, a = X(n, ["image", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "weibo",
        networkLink: f1,
        opts: {
          title: r,
          image: o
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
er.displayName = "WeiboShareButton";
function h1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#25D366" }, e), { children: /* @__PURE__ */ i("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function g1(e, { title: t, separator: n }) {
  return U(e, "whatsapp.url"), "https://api.whatsapp.com/send" + Q({
    text: t ? t + n + e : e
  });
}
const tr = Y(
  (e, t) => {
    var n = e, { separator: o, title: r } = n, a = X(n, ["separator", "title"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "whatsapp",
        networkLink: g1,
        opts: {
          title: r,
          separator: o || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
tr.displayName = "WhatsappShareButton";
function y1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#4526CE" }, e), { children: /* @__PURE__ */ i("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function b1(e, { quote: t, hashtag: n }) {
  return U(e, "workplace.url"), "https://work.facebook.com/sharer.php" + Q({
    u: e,
    quote: t,
    hashtag: n
  });
}
const nr = Y(
  (e, t) => {
    var n = e, { hashtag: o, quote: r } = n, a = X(n, ["hashtag", "quote"]);
    return /* @__PURE__ */ i(
      te,
      z(B({}, a), {
        forwardedRef: t,
        networkName: "workplace",
        networkLink: b1,
        opts: {
          quote: r,
          hashtag: o
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
nr.displayName = "WorkplaceShareButton";
function x1(e) {
  return /* @__PURE__ */ i(ae, z(B({ color: "#000000" }, e), { children: /* @__PURE__ */ i("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const w1 = "Modern Flash", C1 = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", v1 = "/modern-flash-og.png", bn = "https://modern-flash.pro", k1 = (e) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e)), S1 = () => typeof window < "u" ? window.location.href : bn, F1 = () => bn, or = [
  {
    name: "WhatsApp",
    Button: tr,
    Icon: h1,
    getProps: (e, t) => ({ url: e, title: t, separator: " - " })
  },
  {
    name: "Facebook",
    Button: Po,
    Icon: C0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Twitter",
    Button: Uo,
    Icon: x1,
    getProps: (e, t, n) => ({ url: e, title: `${t} - ${n}` })
  },
  {
    name: "LinkedIn",
    Button: jo,
    Icon: P0,
    getProps: (e, t, n) => ({ url: e, title: t, summary: n })
  },
  {
    name: "Reddit",
    Button: Zo,
    Icon: X0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Telegram",
    Button: Ko,
    Icon: e1,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Bluesky",
    Button: Io,
    Icon: d0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Threads",
    Button: Yo,
    Icon: n1,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Pinterest",
    Button: Oo,
    Icon: $0,
    getProps: (e, t, n, o) => ({ url: e, media: o, description: t })
  },
  {
    name: "Pocket",
    Button: $o,
    Icon: K0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Tumblr",
    Button: Xo,
    Icon: r1,
    getProps: (e, t, n) => ({ url: e, title: t, caption: n })
  },
  {
    name: "Line",
    Button: Do,
    Icon: M0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Viber",
    Button: Jo,
    Icon: c1,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "VK",
    Button: qo,
    Icon: d1,
    getProps: (e, t, n, o) => ({ url: e, title: t, description: n, image: o })
  },
  {
    name: "Weibo",
    Button: er,
    Icon: p1,
    getProps: (e, t, n, o) => ({ url: e, title: t, image: o })
  },
  {
    name: "Workplace",
    Button: nr,
    Icon: y1,
    getProps: (e, t) => ({ url: e, quote: t })
  },
  {
    name: "Hatena",
    Button: Eo,
    Icon: A0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Instapaper",
    Button: Wo,
    Icon: T0,
    getProps: (e, t, n) => ({ url: e, title: t, description: n })
  },
  {
    name: "LiveJournal",
    Button: No,
    Icon: W0,
    getProps: (e, t, n) => ({ url: e, title: t, description: n })
  },
  {
    name: "Mail.ru",
    Button: Vo,
    Icon: j0,
    getProps: (e, t, n, o) => ({ url: e, title: t, description: n, imageUrl: o })
  },
  {
    name: "OK",
    Button: Ho,
    Icon: V0,
    getProps: (e, t, n, o) => ({ url: e, title: t, description: n, image: o })
  },
  {
    name: "Gab",
    Button: Go,
    Icon: J0,
    getProps: (e, t) => ({ url: e, title: t })
  }
], B1 = or.slice(0, 4), L1 = or.slice(4);
function A1(e, t) {
  if (/^https?:\/\//i.test(e)) return e;
  try {
    const n = new URL(t);
    return new URL(e, n.origin).toString();
  } catch {
    return e;
  }
}
function z1(e) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(e) : new Promise((t, n) => {
    try {
      const o = document.createElement("textarea");
      o.value = e, o.style.position = "fixed", o.style.opacity = "0", document.body.appendChild(o), o.select(), document.execCommand("copy"), document.body.removeChild(o), t();
    } catch (o) {
      n(o);
    }
  });
}
function _1({
  isOpen: e,
  onClose: t,
  url: n,
  title: o = w1,
  description: r = C1,
  image: a,
  theme: c = "default"
}) {
  var V;
  const s = c === "trinitron" ? {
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
  }, [p, f] = H(!1), [g, b] = H(!1), L = ee(null), _ = Ar(k1, S1, F1), I = n || _ || bn, R = typeof document < "u" && ((V = document.querySelector('meta[property="og:image"]')) == null ? void 0 : V.getAttribute("content")) || void 0, K = a || R || v1, S = A1(K, I), A = (() => {
    try {
      return new URL(I).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (re(() => {
    if (!e) return;
    const P = (T) => {
      T.key === "Escape" && (T.stopPropagation(), t());
    };
    return window.addEventListener("keydown", P, !0), () => {
      window.removeEventListener("keydown", P, !0);
    };
  }, [e, t]), re(() => () => {
    L.current !== null && window.clearTimeout(L.current);
  }, []), !e || typeof document > "u")
    return null;
  const E = async () => {
    try {
      await z1(I), f(!0), L.current !== null && window.clearTimeout(L.current), L.current = window.setTimeout(() => {
        f(!1);
      }, 2e3);
    } catch {
    }
  }, C = ({ name: P, Button: T, Icon: W, getProps: j }) => {
    const J = j(I, o, r, S);
    return /* @__PURE__ */ i(
      T,
      {
        ...J,
        className: "pd-share-network-btn",
        onClick: () => t(),
        children: /* @__PURE__ */ F(
          "div",
          {
            title: `Share to ${P}`,
            "aria-label": `Share to ${P}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ i(W, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ i("span", { style: { fontSize: "13px", fontWeight: 700 }, children: P })
            ]
          }
        )
      },
      P
    );
  };
  return Ji(
    /* @__PURE__ */ F(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (P) => {
          P.target === P.currentTarget && t();
        },
        children: [
          /* @__PURE__ */ i("style", { children: `
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: ${s.backdrop};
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
          background: ${s.panelBg};
          color: ${s.headingText};
          border: ${s.panelBorder};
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
            border-left: 1px solid ${s.divider};
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid ${s.surfaceBorder};
          background: ${s.surfaceBg};
          color: ${s.bodyText};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: ${s.surfaceHoverBg};
          border-color: ${s.accentBorder};
          color: ${s.headingText};
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid ${s.accent};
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
          border: 1px solid ${s.surfaceBorder};
          background: ${s.surfaceBg};
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: ${s.surfaceHoverBg};
          border-color: ${s.accentBorder};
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
          background: ${s.surfaceBg};
          border: 1px solid ${s.surfaceBorder};
          color: ${s.headingText};
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: ${s.surfaceHoverBg};
          border-color: ${s.accentBorder};
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid ${s.surfaceBorder};
          background: ${s.surfaceBg};
          color: ${s.bodyText};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: ${s.surfaceHoverBg};
          border-color: ${s.accentBorder};
          color: ${s.headingText};
        }
      ` }),
          /* @__PURE__ */ F("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ F(
              "header",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderBottom: `1px solid ${s.divider}`,
                  background: s.headerBg
                },
                children: [
                  /* @__PURE__ */ F("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ i(
                      "div",
                      {
                        style: {
                          color: s.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ F("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ i("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ i("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ i("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ i("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ i("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ i("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: s.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ i(
                    "button",
                    {
                      type: "button",
                      onClick: t,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ F("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ i("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ i("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ F("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ F("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ F(
                  "figure",
                  {
                    style: {
                      margin: 0,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: `1px solid ${s.surfaceBorder}`,
                      background: s.figureBg,
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: [
                      /* @__PURE__ */ F(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1.91 / 1",
                            overflow: "hidden",
                            background: s.previewBg
                          },
                          children: [
                            /* @__PURE__ */ i(
                              "img",
                              {
                                src: K,
                                alt: o,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ F(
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
                                  background: s.previewBadgeBg,
                                  color: s.previewBadgeText,
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  border: `1px solid ${s.previewBadgeBorder}`
                                },
                                children: [
                                  /* @__PURE__ */ F("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                                    /* @__PURE__ */ i("path", { d: "M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" }),
                                    /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "3" })
                                  ] }),
                                  /* @__PURE__ */ i("span", { children: "Preview" })
                                ]
                              }
                            )
                          ]
                        }
                      ),
                      /* @__PURE__ */ F(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${s.divider}`,
                            background: s.figcaptionBg
                          },
                          children: [
                            /* @__PURE__ */ i(
                              "span",
                              {
                                style: {
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  textTransform: "uppercase",
                                  letterSpacing: "0.06em",
                                  color: s.mutedText,
                                  display: "block"
                                },
                                children: A
                              }
                            ),
                            /* @__PURE__ */ i("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: s.headingText }, children: o }),
                            r && /* @__PURE__ */ i("p", { style: { margin: "4px 0 0", fontSize: "11px", color: s.bodyText, lineHeight: 1.4 }, children: r })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ F(
                  "button",
                  {
                    type: "button",
                    onClick: E,
                    className: "pd-share-copy-btn",
                    children: [
                      /* @__PURE__ */ i(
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
                            background: p ? s.copiedIconBg : s.copyIconBg,
                            color: "#ffffff"
                          },
                          children: p ? /* @__PURE__ */ i("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ i("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ F("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ i("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ i("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ F("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ F("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ i("span", { style: { fontSize: "13px", fontWeight: 700, color: s.headingText }, children: p ? "Link Copied!" : "Copy Link" }),
                          p && /* @__PURE__ */ i(
                            "span",
                            {
                              style: {
                                fontSize: "10px",
                                fontWeight: 800,
                                color: s.copiedBadgeText,
                                background: s.copiedBadgeBg,
                                padding: "2px 6px",
                                borderRadius: "6px",
                                border: `1px solid ${s.copiedBadgeBorder}`
                              },
                              children: "Copied"
                            }
                          )
                        ] }),
                        /* @__PURE__ */ i(
                          "span",
                          {
                            style: {
                              fontSize: "11px",
                              color: s.mutedText,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              marginTop: "2px"
                            },
                            children: I
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ F("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                B1.map(C),
                /* @__PURE__ */ F(
                  "button",
                  {
                    type: "button",
                    onClick: () => b((P) => !P),
                    "aria-expanded": g,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ i("span", { children: g ? "Fewer platforms" : "More platforms" }),
                      /* @__PURE__ */ i(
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
                            transform: g ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ i("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                g && /* @__PURE__ */ i("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: L1.map(C) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function T1({ size: e = 20 }) {
  return /* @__PURE__ */ F(
    "svg",
    {
      width: e,
      height: e,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": "true",
      children: [
        /* @__PURE__ */ i("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ i("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ i("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ i("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ i("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const Yn = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, R1 = Y(function({
  size: t = "md",
  onClick: n,
  ariaLabel: o = "Share",
  disabled: r = !1,
  className: a,
  style: c,
  soundEnabled: l = !0,
  url: d,
  title: m,
  description: u,
  image: s,
  tone: p = "light",
  dialogTheme: f = "default"
}, g) {
  const [b, L] = H(!1), [_, I] = H(!1), [R, K] = H(!1), [S, A] = H(!1), E = Yn[t] ?? Yn.md, C = b || _, V = p === "dark" ? "#0F172A" : "#FFFFFF", P = p === "dark" ? "#0F172A" : "#FFFFFF", T = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: E.dimension,
    height: E.dimension,
    minWidth: E.dimension,
    minHeight: E.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: C ? p === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: C ? p === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: C ? p === "dark" ? "#0F172A" : "#FFFFFF" : V,
    boxShadow: C ? p === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: _ ? "scale(0.97)" : C ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: r ? "not-allowed" : "pointer",
    opacity: r ? 0.4 : 1,
    outline: R ? `2px solid ${P}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...c
  }, W = () => {
    if (!r && (L(!0), l))
      try {
        Vn("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, j = (J) => {
    if (!r) {
      if (l)
        try {
          Vn("ui/click-01", { volume: 0.35 });
        } catch {
        }
      n ? n(J) : A(!0);
    }
  };
  return /* @__PURE__ */ F(Ue, { children: [
    /* @__PURE__ */ i(
      "button",
      {
        ref: g,
        type: "button",
        "aria-label": o,
        title: o,
        disabled: r,
        className: `flash-share-btn ${a ?? ""}`.trim(),
        style: T,
        onClick: r ? void 0 : j,
        onMouseEnter: W,
        onMouseLeave: () => {
          L(!1), I(!1);
        },
        onMouseDown: () => !r && I(!0),
        onMouseUp: () => !r && I(!1),
        onFocus: () => K(!0),
        onBlur: () => {
          K(!1), I(!1);
        },
        children: /* @__PURE__ */ i(T1, { size: E.iconSize })
      }
    ),
    !n && /* @__PURE__ */ i(
      _1,
      {
        isOpen: S,
        onClose: () => A(!1),
        url: d,
        title: m,
        description: u,
        image: s,
        theme: f
      }
    )
  ] });
}), M1 = "InfoDice", I1 = [{ id: "face-1", face: 1, chipLabel: "ChipLabel1", title: "Title1", subtitle: "Subtitle1: Short summary for face 1.", body: "Body1: Replace this copy with the main details for face 1." }, { id: "face-2", face: 2, chipLabel: "ChipLabel2", title: "Title2", subtitle: "Subtitle2: Short summary for face 2.", body: "Body2: Replace this copy with the main details for face 2." }, { id: "face-3", face: 3, chipLabel: "ChipLabel3", title: "Title3", subtitle: "Subtitle3: Short summary for face 3.", body: "Body3: Replace this copy with the main details for face 3." }, { id: "face-4", face: 4, chipLabel: "ChipLabel4", title: "Title4", subtitle: "Subtitle4: Short summary for face 4.", body: "Body4: Replace this copy with the main details for face 4." }, { id: "face-5", face: 5, chipLabel: "ChipLabel5", title: "Title5", subtitle: "Subtitle5: Short summary for face 5.", body: "Body5: Replace this copy with the main details for face 5." }, { id: "face-6", face: 6, chipLabel: "ChipLabel6", title: "Title6", subtitle: "Subtitle6: Short summary for face 6.", body: "Body6: Replace this copy with the main details for face 6." }], Xn = {
  appName: M1,
  faces: I1
}, rr = {
  appName: Xn.appName,
  faces: Xn.faces
};
function ar(e) {
  return e.faces.map((t) => ({
    id: t.id,
    title: t.title,
    wLabel: t.chipLabel,
    question: t.title,
    product: e.appName,
    subheader: t.subtitle,
    body: t.body,
    image: t.icon,
    bgHex: e.backgroundColor ?? "#3858E9"
  }));
}
const Qe = ar(
  rr
), tn = Math.PI / 180, ir = [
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
], P1 = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, E1 = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, W1 = D1({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function je(e, t) {
  return { x: e.x + t.x, y: e.y + t.y, z: e.z + t.z };
}
function lt(e, t) {
  return { x: e.x - t.x, y: e.y - t.y, z: e.z - t.z };
}
function nn(e, t) {
  return { x: e.x * t, y: e.y * t, z: e.z * t };
}
function Qn(e, t) {
  return e.x * t.x + e.y * t.y + e.z * t.z;
}
function D1(e) {
  const t = Math.hypot(e.x, e.y, e.z);
  return t === 0 ? { x: 0, y: 0, z: -1 } : { x: e.x / t, y: e.y / t, z: e.z / t };
}
function ft(e, t) {
  const n = t.rx * tn, o = t.ry * tn, r = t.rz * tn, a = Math.cos(n), c = Math.sin(n), l = Math.cos(o), d = Math.sin(o), m = Math.cos(r), u = Math.sin(r), s = e.y * a - e.z * c, p = e.y * c + e.z * a, f = e.x, g = f * l + p * d, b = -f * d + p * l, L = s, _ = g * m - L * u, I = g * u + L * m;
  return { x: _, y: I, z: b };
}
function Ne(e, t) {
  const n = Math.max(1, t.distance + e.z), o = t.focalLength / n;
  return {
    x: t.cx + e.x * o,
    y: t.cy + e.y * o
  };
}
function Ht(e, t, n) {
  return {
    x: e.x + (t.x - e.x) * n,
    y: e.y + (t.y - e.y) * n
  };
}
function j1(e, t = 0.14) {
  const n = Math.max(0, Math.min(0.35, t));
  if (n === 0) {
    const [a, c, l, d] = e;
    return `M${a.x.toFixed(2)},${a.y.toFixed(2)} L${c.x.toFixed(2)},${c.y.toFixed(2)} L${l.x.toFixed(2)},${l.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} Z`;
  }
  const o = e.map((a, c) => {
    const l = e[(c + 3) % 4], d = e[(c + 1) % 4];
    return {
      curr: a,
      inPt: Ht(a, l, n),
      outPt: Ht(a, d, n)
    };
  }), r = [
    `M${o[0].outPt.x.toFixed(2)},${o[0].outPt.y.toFixed(2)}`
  ];
  for (let a = 1; a <= 4; a++) {
    const c = o[a % 4];
    r.push(`L${c.inPt.x.toFixed(2)},${c.inPt.y.toFixed(2)}`), r.push(
      `Q${c.curr.x.toFixed(2)},${c.curr.y.toFixed(2)} ${c.outPt.x.toFixed(2)},${c.outPt.y.toFixed(2)}`
    );
  }
  return r.push("Z"), r.join(" ");
}
function Un(e, t) {
  const n = e.x - t.x, o = e.y - t.y;
  return n * n + o * o;
}
function N1(e, t = 0.14) {
  const n = Math.max(0, Math.min(0.35, t));
  if (n === 0 || e.length < 2)
    return [];
  const o = /* @__PURE__ */ new Map();
  for (const a of e)
    for (let c = 0; c < 4; c++) {
      const l = a.corners[c], d = a.corners[(c + 3) % 4], m = a.corners[(c + 1) % 4], u = `${Math.round(l.x * 10)},${Math.round(l.y * 10)}`, s = {
        face: a,
        curr: l,
        inPt: Ht(l, d, n),
        outPt: Ht(l, m, n)
      }, p = o.get(u);
      p ? p.push(s) : o.set(u, [s]);
    }
  const r = [];
  for (const [a, c] of o.entries())
    if (c.length === 2) {
      const [l, d] = c, m = [l.inPt, l.outPt], u = [d.inPt, d.outPt];
      let s = 0, p = 0, f = 1 / 0;
      for (let I = 0; I < 2; I++)
        for (let R = 0; R < 2; R++) {
          const K = Un(m[I], u[R]);
          K < f && (f = K, s = I, p = R);
        }
      const g = m[s], b = m[1 - s], L = u[1 - p], _ = l.curr;
      r.push({
        key: `bevel-2-${a}`,
        path: `M${b.x.toFixed(2)},${b.y.toFixed(2)} Q${_.x.toFixed(2)},${_.y.toFixed(2)} ${L.x.toFixed(2)},${L.y.toFixed(2)} L${g.x.toFixed(2)},${g.y.toFixed(2)} Z`,
        lightIntensity: (l.face.lightIntensity + d.face.lightIntensity) / 2,
        primaryFaceId: d.face.id
      });
    } else if (c.length >= 3) {
      const l = [];
      for (const d of c)
        for (const m of [d.inPt, d.outPt])
          l.some((u) => Un(u, m) < 1) || l.push(m);
      if (l.length >= 3) {
        const [d, m, u] = l, s = c.reduce((p, f) => p + f.face.lightIntensity, 0) / c.length;
        r.push({
          key: `bevel-3-${a}`,
          path: `M${d.x.toFixed(2)},${d.y.toFixed(2)} L${m.x.toFixed(2)},${m.y.toFixed(2)} L${u.x.toFixed(2)},${u.y.toFixed(2)} Z`,
          lightIntensity: s,
          primaryFaceId: c[c.length - 1].face.id
        });
      }
    }
  return r;
}
function V1({
  halfSize: e,
  rotation: t,
  camera: n = E1,
  lightDir: o = W1,
  offset: r = { x: 0, y: 0, z: 0 },
  cornerRatio: a = 0.14
}) {
  const c = { x: 0, y: 0, z: -n.distance }, l = [];
  for (const d of ir) {
    const m = ft(d.normal, t), u = ft(d.u, t), s = ft(d.v, t), p = je(
      nn(ft(d.center, t), e),
      r
    ), f = lt(c, p);
    if (!(Qn(m, f) > 0))
      continue;
    const b = nn(u, e), L = nn(s, e), _ = lt(lt(p, b), L), I = lt(je(p, b), L), R = je(je(p, b), L), K = je(lt(p, b), L), S = Ne(_, n), A = Ne(I, n), E = Ne(R, n), C = Ne(K, n), V = Ne(p, n), P = Ne(je(p, b), n), T = Ne(je(p, L), n), W = (P.x - V.x) / 50, j = (P.y - V.y) / 50, J = (T.x - V.x) / 50, se = (T.y - V.y) / 50, x = V.x - 50 * W - 50 * J, k = V.y - 50 * j - 50 * se, ne = `matrix(${W.toFixed(4)}, ${j.toFixed(4)}, ${J.toFixed(4)}, ${se.toFixed(4)}, ${x.toFixed(2)}, ${k.toFixed(2)})`, w = `${S.x.toFixed(2)},${S.y.toFixed(2)} ${A.x.toFixed(2)},${A.y.toFixed(2)} ${E.x.toFixed(2)},${E.y.toFixed(2)} ${C.x.toFixed(2)},${C.y.toFixed(2)}`, O = [S, A, E, C], Z = j1(O, a), be = Qn(m, o), Se = Math.max(0.84, Math.min(1, 0.9 + be * 0.14));
    l.push({
      id: d.id,
      corners: O,
      pointsString: w,
      roundedPath: Z,
      center: V,
      depth: p.z,
      normal: m,
      lightIntensity: Se,
      svgMatrix: ne,
      visible: !0
    });
  }
  return l.sort((d, m) => m.depth - d.depth), l;
}
function Jn(e) {
  let t = "front", n = 1 / 0;
  for (const o of ir) {
    const r = ft(o.normal, e);
    r.z < n && (n = r.z, t = o.id);
  }
  return t;
}
function qn(e, t) {
  const n = e.replace("#", "").trim(), o = n.length === 3 ? n.split("").map((d) => d + d).join("") : n;
  if (!/^[0-9a-fA-F]{6}$/.test(o))
    return e;
  const r = (d) => Math.max(0, Math.min(255, Math.round(d))), a = r(parseInt(o.slice(0, 2), 16) * t), c = r(parseInt(o.slice(2, 4), 16) * t), l = r(parseInt(o.slice(4, 6), 16) * t);
  return `rgb(${a}, ${c}, ${l})`;
}
const we = ({ card: e, ...t }, n) => /* @__PURE__ */ i("svg", { ...t, viewBox: "0 0 15 25", children: n });
function eo(e) {
  let t = "#000000", n = "A";
  const { card: o } = e;
  switch (o && (o.color && (t = o.color), o.rank && (n = o.rank)), n) {
    case "A":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return we(
        e,
        /* @__PURE__ */ F("g", { fill: t, children: [
          /* @__PURE__ */ i("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ i("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return we(
        e,
        /* @__PURE__ */ F("g", { fill: t, children: [
          /* @__PURE__ */ i("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ i("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ i("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return we(
        e,
        /* @__PURE__ */ i("g", { fill: t, children: /* @__PURE__ */ i("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const Pt = ({ card: e, ...t }, n) => /* @__PURE__ */ i("svg", { ...t, viewBox: "0 0 512 512", children: n });
function H1(e) {
  let t = "#000000", n = "S";
  const { card: o } = e;
  switch (o && (o.color && (t = o.color), o.suit && (n = o.suit)), n) {
    case "S":
      return Pt(
        e,
        /* @__PURE__ */ i(
          "path",
          {
            fill: t,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return Pt(
        e,
        /* @__PURE__ */ i(
          "path",
          {
            fill: t,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return Pt(
        e,
        /* @__PURE__ */ i(
          "path",
          {
            fill: t,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return Pt(
        e,
        /* @__PURE__ */ i(
          "path",
          {
            fill: t,
            d: "M347.97423,74.2989484 C319.101343,65.3594106 274.241448,81.0867174 257.773071,146.37859 C256.384506,149.952558 254.931142,149.878677 253.635148,146.249299 C229.844407,80.098566 190.631342,65.6549325 163.072962,74.2989484 C122.249162,87.4404385 89.1735522,135.998383 92.191366,197.974869 C93.0059906,306.117418 190.011116,360.576566 255.532853,464 C320.999048,360.576566 419.096511,306.274414 419.401995,197.651642 C425.048825,135.037936 389.899625,87.1910919 347.97423,74.2989484"
          }
        )
      );
    default:
      return null;
  }
}
const O1 = {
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
}, $1 = {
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
}, G1 = {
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
function Et({
  suit: e,
  color: t,
  x: n,
  y: o,
  size: r,
  invert: a = !1
}) {
  const c = e === "S" !== a, l = n + r / 2, d = o + r / 2;
  return /* @__PURE__ */ i("g", { transform: c ? `rotate(180 ${l} ${d})` : void 0, children: /* @__PURE__ */ i(
    H1,
    {
      card: { rank: "A", suit: e, color: t },
      x: n,
      y: o,
      width: r,
      height: r
    }
  ) });
}
function dn({
  faceId: e,
  value: t,
  lightIntensity: n,
  pipColor: o
}) {
  if (typeof t == "object" && t !== null) {
    if (t.render)
      return /* @__PURE__ */ i(Ue, { children: t.render({ faceId: e, lightIntensity: n, pipColor: t.pipColor ?? o }) });
    const l = t.color ?? o ?? "#0F172A";
    return /* @__PURE__ */ F("g", { children: [
      /* @__PURE__ */ i(
        "rect",
        {
          x: "8",
          y: "8",
          width: "84",
          height: "84",
          rx: "10",
          fill: "none",
          stroke: l,
          strokeOpacity: "0.18",
          strokeWidth: "2"
        }
      ),
      t.label && /* @__PURE__ */ i(
        "text",
        {
          x: "50",
          y: t.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: l,
          fontSize: t.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: t.label
        }
      ),
      t.sublabel && /* @__PURE__ */ i(
        "text",
        {
          x: "50",
          y: "78",
          textAnchor: "middle",
          fill: l,
          fillOpacity: "0.72",
          fontSize: "12",
          fontWeight: "700",
          letterSpacing: "1.2",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: t.sublabel
        }
      )
    ] });
  }
  if (typeof t == "number") {
    const l = O1[t], d = t === 1, m = o ?? (d ? "#DC2626" : "#0F172A"), u = d ? 13.5 : 8.5;
    return /* @__PURE__ */ i("g", { children: l.map(([s, p], f) => /* @__PURE__ */ F("g", { children: [
      /* @__PURE__ */ i("circle", { cx: s, cy: p, r: u, fill: m }),
      /* @__PURE__ */ i(
        "circle",
        {
          cx: s - u * 0.25,
          cy: p - u * 0.25,
          r: u * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, f)) });
  }
  const r = Z1[t], a = o ?? r.accent, c = { rank: t, suit: r.suit, color: a };
  return /* @__PURE__ */ F("g", { children: [
    /* @__PURE__ */ i(eo, { card: c, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ i(Et, { suit: r.suit, color: a, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ F("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ i(eo, { card: c, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ i(Et, { suit: r.suit, color: a, x: 10.75, y: 28.5, size: 10 })
    ] }),
    t === "A" && /* @__PURE__ */ i(Et, { suit: r.suit, color: a, x: 24, y: 24, size: 52 }),
    (t === "K" || t === "Q" || t === "J") && /* @__PURE__ */ i("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ i(
      "path",
      {
        d: $1[t],
        fill: a,
        fillRule: "nonzero"
      }
    ) }),
    (t === "9" || t === "10") && /* @__PURE__ */ i("g", { children: G1[t].map((l, d) => /* @__PURE__ */ i(
      Et,
      {
        suit: r.suit,
        color: a,
        x: l.x,
        y: l.y,
        size: 12,
        invert: l.invert
      },
      d
    )) })
  ] });
}
const Wt = 320, K1 = 74, to = 0.14, no = [
  "front",
  "right",
  "back",
  "left",
  "top",
  "bottom"
], Y1 = {
  front: Qe[0],
  right: Qe[1],
  top: Qe[2],
  bottom: Qe[3],
  left: Qe[4],
  back: Qe[5]
}, oo = {
  front: 1,
  right: 2,
  top: 3,
  bottom: 4,
  left: 5,
  back: 6
}, sr = Y(
  ({
    mode: e,
    autoSpin: t,
    isRolling: n,
    speed: o = 1,
    size: r = "min(340px, 72vw, 56dvh)",
    interactive: a = !0,
    draggable: c = !0,
    decorative: l = !1,
    cards: d,
    imagePadding: m = 8,
    onDieClick: u,
    onRollComplete: s
  }, p) => {
    const f = Br(), g = ut(
      () => d && d.length >= 6 ? {
        front: d[0],
        right: d[1],
        top: d[2],
        bottom: d[3],
        left: d[4],
        back: d[5]
      } : Y1,
      [d]
    ), b = ee({
      rx: -22,
      ry: 32,
      rz: 0,
      scale: 0.96,
      liftY: 0
    }), [L, _] = H({
      ...b.current
    }), I = ee(null), R = ee({
      active: !1,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: !1
    }), K = ee({
      vx: 0.28,
      vy: 0.42,
      vz: 0.14,
      phase: Math.random() * Math.PI * 2
    }), S = ce(() => {
      _({ ...b.current });
    }, []);
    re(() => {
      if (!t || n || ze())
        return;
      const x = (k, ne) => {
        if (R.current.active) return;
        const w = Math.min(ne, 50) / 16.667, O = K.current;
        O.phase += 8e-3 * w * o;
        const Z = O.vx + Math.sin(O.phase * 1.1) * 0.14, be = O.vy + Math.cos(O.phase * 0.7) * 0.18, Se = O.vz + Math.sin(O.phase * 0.5) * 0.08;
        b.current.rx += Z * w * o, b.current.ry += be * w * o, b.current.rz += Se * w * o, S();
      };
      return G.ticker.add(x), () => {
        G.ticker.remove(x);
      };
    }, [t, n, o, S]);
    const A = ce(
      (x, k) => {
        var Te;
        (Te = I.current) == null || Te.kill();
        const ne = P1[x], w = g[x];
        if (ze()) {
          b.current.rx = ne.rx, b.current.ry = ne.ry, b.current.rz = ne.rz, b.current.liftY = 0, b.current.scale = 1, S(), s == null || s(w, x);
          return;
        }
        const O = b.current, Z = (k == null ? void 0 : k.dirX) ?? (Math.random() > 0.5 ? 1 : -1), be = (k == null ? void 0 : k.dirY) ?? (Math.random() > 0.5 ? 1 : -1), Se = (k == null ? void 0 : k.turnsX) ?? (Math.floor(Math.random() * 2) + 3) * 360, ge = (k == null ? void 0 : k.turnsY) ?? (Math.floor(Math.random() * 2) + 3) * 360, ye = (k == null ? void 0 : k.turnsZ) ?? 360, Le = (qe, Me, St, Zt) => {
          const Ft = (qe % 360 + 360) % 360, et = (Me % 360 + 360) % 360 - Ft;
          return qe + et + St * Zt;
        }, _e = Le(O.rx, ne.rx, Se, Z), Ae = Le(O.ry, ne.ry, ge, be), Pe = Le(O.rz, ne.rz, ye, Z), Ee = ((k == null ? void 0 : k.duration) ?? 1.85) / Math.max(0.25, o), me = (k == null ? void 0 : k.liftY) ?? -28, kt = (k == null ? void 0 : k.scale) ?? 1.08, Oe = G.timeline({
          onUpdate: S,
          onComplete: () => {
            O.rx = ne.rx, O.ry = ne.ry, O.rz = ne.rz, O.liftY = 0, O.scale = 1, S(), s == null || s(w, x);
          }
        });
        Oe.to(
          O,
          {
            liftY: me,
            scale: kt,
            duration: Ee * 0.35,
            ease: "power2.out"
          },
          0
        ).to(
          O,
          {
            liftY: 0,
            scale: 1,
            duration: Ee * 0.65,
            ease: "bounce.out"
          },
          Ee * 0.35
        ).to(
          O,
          {
            rx: _e,
            ry: Ae,
            rz: Pe,
            duration: Ee,
            ease: "power3.out"
          },
          0
        ), I.current = Oe;
      },
      [g, s, o, S]
    ), E = ce(() => {
      const x = no[Math.floor(Math.random() * no.length)];
      A(x);
    }, [A]), C = ce(
      (x, k = 1) => {
        A(x, {
          turnsX: 0,
          turnsY: 360,
          turnsZ: 0,
          dirX: k,
          dirY: k,
          duration: 0.72,
          liftY: -16,
          scale: 1.05
        });
      },
      [A]
    );
    Lr(
      p,
      () => ({
        roll: E,
        rollToFace: C,
        getFrontCard: () => g[Jn(b.current)]
      }),
      [E, C, g]
    ), re(() => () => {
      var x;
      (x = I.current) == null || x.kill();
    }, []);
    const V = (x) => {
      R.current = {
        active: !0,
        pointerId: x.pointerId,
        startX: x.clientX,
        startY: x.clientY,
        lastX: x.clientX,
        lastY: x.clientY,
        moved: !1
      }, c && x.currentTarget.setPointerCapture(x.pointerId);
    }, P = (x) => {
      if (!R.current.active || R.current.pointerId !== x.pointerId)
        return;
      const k = x.clientX - R.current.lastX, ne = x.clientY - R.current.lastY;
      Math.hypot(
        x.clientX - R.current.startX,
        x.clientY - R.current.startY
      ) > 6 && (R.current.moved = !0), R.current.lastX = x.clientX, R.current.lastY = x.clientY, R.current.moved && (b.current.ry -= k * 0.65, b.current.rx += ne * 0.65, S());
    }, T = (x) => {
      if (!R.current.active || R.current.pointerId !== x.pointerId)
        return;
      const k = !R.current.moved;
      R.current.active = !1, x.currentTarget.hasPointerCapture(x.pointerId) && x.currentTarget.releasePointerCapture(x.pointerId), k && (u == null || u());
    }, W = ut(
      () => V1({
        halfSize: K1 * L.scale,
        rotation: L,
        camera: {
          focalLength: 540,
          distance: 420,
          cx: Wt / 2,
          cy: Wt / 2 - 10
        },
        offset: { x: 0, y: L.liftY, z: 0 },
        cornerRatio: to
      }),
      [L]
    ), j = ut(
      () => N1(W, to),
      [W]
    ), J = ut(() => Jn(L), [L]), se = g[J];
    return /* @__PURE__ */ F(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${Wt} ${Wt}`,
        role: l ? void 0 : "img",
        "aria-hidden": l || void 0,
        "aria-label": l ? void 0 : `3D Die showing ${oo[J]} (${se.title}). Click to open info panel.`,
        onPointerDown: a ? V : void 0,
        onPointerMove: a && c ? P : void 0,
        onPointerUp: a ? T : void 0,
        onPointerCancel: a ? T : void 0,
        style: {
          width: r,
          height: r,
          touchAction: a && c ? "none" : "auto",
          cursor: a ? u ? "pointer" : c ? "grab" : "default" : "inherit",
          pointerEvents: a ? "auto" : "none",
          overflow: "visible",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTapHighlightColor: "transparent",
          WebkitTouchCallout: "none",
          outline: "none"
        },
        children: [
          j.length > 0 && /* @__PURE__ */ i("g", { children: j.map((x) => {
            const k = qn(
              "#FFFFFF",
              0.82 + x.lightIntensity * 0.18
            );
            return /* @__PURE__ */ i(
              "path",
              {
                d: x.path,
                fill: k,
                stroke: k,
                strokeWidth: 0.75,
                strokeLinejoin: "round"
              },
              x.key
            );
          }) }),
          /* @__PURE__ */ i("g", { children: W.map((x) => {
            const k = g[x.id], ne = qn(
              "#FFFFFF",
              0.85 + x.lightIntensity * 0.15
            ), w = `${f}-face-${x.id}`;
            return /* @__PURE__ */ i("g", { children: k.image ? /* @__PURE__ */ F(Ue, { children: [
              /* @__PURE__ */ i("defs", { children: /* @__PURE__ */ i("clipPath", { id: w, children: /* @__PURE__ */ i("path", { d: x.roundedPath }) }) }),
              /* @__PURE__ */ i("path", { d: x.roundedPath, fill: "#FFFFFF" }),
              /* @__PURE__ */ i("g", { clipPath: `url(#${w})`, children: /* @__PURE__ */ i("g", { transform: x.svgMatrix, children: /* @__PURE__ */ i(
                "image",
                {
                  href: k.image,
                  x: m,
                  y: m,
                  width: 100 - m * 2,
                  height: 100 - m * 2,
                  preserveAspectRatio: m === 0 ? "xMidYMid slice" : "xMidYMid meet"
                }
              ) }) }),
              /* @__PURE__ */ i(
                "path",
                {
                  d: x.roundedPath,
                  fill: "none",
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              )
            ] }) : /* @__PURE__ */ F(Ue, { children: [
              /* @__PURE__ */ i(
                "path",
                {
                  d: x.roundedPath,
                  fill: ne,
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ i("g", { transform: x.svgMatrix, children: /* @__PURE__ */ i(
                dn,
                {
                  faceId: x.id,
                  value: oo[x.id],
                  lightIntensity: x.lightIntensity
                }
              ) })
            ] }) }, x.id);
          }) })
        ]
      }
    );
  }
);
sr.displayName = "DieStage";
const cr = () => /* @__PURE__ */ F(
  "svg",
  {
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ i("path", { d: "M12 20h9" }),
      /* @__PURE__ */ i("path", { d: "M16.5 3.5a2.121 2.121 0 1 1 3 3L7 19l-4 1 1-4Z" })
    ]
  }
), dt = ({
  value: e,
  label: t,
  isEditing: n,
  onStartEdit: o,
  onCancel: r,
  onSave: a,
  multiline: c = !1,
  maxLength: l = 200,
  allowEmpty: d = !0,
  containerStyle: m,
  renderDisplay: u
}) => {
  const [s, p] = H(e), [f, g] = H(!1);
  re(() => {
    n && (p(e), g(!1));
  }, [n, e]);
  const b = s !== e && (d || s.trim().length > 0), L = async () => {
    if (!(!b || f)) {
      g(!0);
      try {
        await a(s.trim()) && r();
      } finally {
        g(!1);
      }
    }
  };
  return n ? /* @__PURE__ */ F(
    "div",
    {
      onClick: (_) => _.stopPropagation(),
      style: {
        display: "flex",
        flexDirection: c ? "column" : "row",
        alignItems: c ? "stretch" : "center",
        justifyContent: "center",
        gap: "6px",
        width: "100%",
        maxWidth: "100%",
        ...m
      },
      children: [
        c ? /* @__PURE__ */ i(
          "textarea",
          {
            "aria-label": t,
            value: s,
            maxLength: l,
            rows: 3,
            autoFocus: !0,
            disabled: f,
            onChange: (_) => p(_.target.value),
            onKeyDown: (_) => {
              _.key === "Escape" && (_.preventDefault(), _.stopPropagation(), r());
            },
            style: {
              width: "100%",
              padding: "6px 8px",
              borderRadius: "8px",
              border: "1.5px solid #15868F",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              lineHeight: 1.4,
              fontFamily: "inherit",
              resize: "vertical",
              boxSizing: "border-box"
            }
          }
        ) : /* @__PURE__ */ i(
          "input",
          {
            type: "text",
            "aria-label": t,
            value: s,
            maxLength: l,
            autoFocus: !0,
            disabled: f,
            onChange: (_) => p(_.target.value),
            onKeyDown: (_) => {
              _.key === "Escape" ? (_.preventDefault(), _.stopPropagation(), r()) : _.key === "Enter" && (_.preventDefault(), _.stopPropagation(), L());
            },
            style: {
              flex: 1,
              minWidth: "80px",
              padding: "4px 8px",
              borderRadius: "8px",
              border: "1.5px solid #15868F",
              backgroundColor: "#FFFFFF",
              color: "#0F172A",
              fontSize: "13px",
              fontFamily: "inherit",
              boxSizing: "border-box"
            }
          }
        ),
        /* @__PURE__ */ F(
          "div",
          {
            style: {
              display: "inline-flex",
              alignItems: "center",
              justifyContent: c ? "flex-end" : "center",
              gap: "4px",
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  disabled: !b || f,
                  onClick: () => void L(),
                  style: {
                    padding: "4px 10px",
                    borderRadius: "7px",
                    border: "none",
                    backgroundColor: b && !f ? "#15868F" : "#CBD5E1",
                    color: b && !f ? "#FFFFFF" : "#64748B",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: b && !f ? "pointer" : "not-allowed"
                  },
                  children: f ? "Saving..." : "Save"
                }
              ),
              /* @__PURE__ */ i(
                "button",
                {
                  type: "button",
                  disabled: f,
                  "aria-label": `Cancel editing ${t}`,
                  onClick: r,
                  style: {
                    padding: "4px 8px",
                    borderRadius: "7px",
                    border: "1px solid rgba(15, 23, 42, 0.16)",
                    backgroundColor: "#F8FAFC",
                    color: "#475569",
                    fontSize: "12px",
                    fontWeight: 600,
                    cursor: f ? "not-allowed" : "pointer"
                  },
                  children: "Cancel"
                }
              )
            ]
          }
        )
      ]
    }
  ) : /* @__PURE__ */ F(
    "div",
    {
      style: {
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
        maxWidth: "100%",
        ...m
      },
      children: [
        /* @__PURE__ */ i(
          "button",
          {
            type: "button",
            "aria-label": `Edit ${t}`,
            title: `Edit ${t}`,
            onClick: (_) => {
              _.stopPropagation(), o();
            },
            style: {
              width: "22px",
              height: "22px",
              padding: 0,
              flexShrink: 0,
              borderRadius: "6px",
              border: "1px solid rgba(15, 23, 42, 0.16)",
              backgroundColor: "#F8FAFC",
              color: "#475569",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer"
            },
            children: /* @__PURE__ */ i(cr, {})
          }
        ),
        u(e)
      ]
    }
  );
}, he = 512, X1 = /* @__PURE__ */ new Set([
  "script",
  "foreignobject",
  "iframe",
  "object",
  "embed",
  "link",
  "meta"
]);
function Q1(e) {
  var c;
  if (typeof DOMParser > "u" || typeof XMLSerializer > "u")
    return null;
  const n = new DOMParser().parseFromString(e, "image/svg+xml"), o = n.querySelector("parsererror"), r = n.documentElement;
  if (o || !r || r.tagName.toLowerCase() !== "svg")
    return null;
  const a = (l) => {
    const d = Array.from(l.children);
    for (const m of d) {
      if (X1.has(m.tagName.toLowerCase())) {
        m.remove();
        continue;
      }
      a(m);
    }
    for (const m of Array.from(l.attributes)) {
      const u = m.name.toLowerCase(), s = m.value.trim().toLowerCase();
      if (u.startsWith("on")) {
        l.removeAttribute(m.name);
        continue;
      }
      (u === "href" || u === "xlink:href" || u === "src") && (s.startsWith("javascript:") || s.startsWith("data:text/html")) && l.removeAttribute(m.name);
    }
  };
  if (a(r), r.getAttribute("xmlns") || r.setAttribute("xmlns", "http://www.w3.org/2000/svg"), !r.getAttribute("width") || !r.getAttribute("height")) {
    const l = (c = r.getAttribute("viewBox")) == null ? void 0 : c.trim().split(/[\s,]+/), d = l && l.length === 4 ? Number(l[2]) : NaN, m = l && l.length === 4 ? Number(l[3]) : NaN;
    r.getAttribute("width") || r.setAttribute("width", Number.isFinite(d) && d > 0 ? String(d) : String(he)), r.getAttribute("height") || r.setAttribute("height", Number.isFinite(m) && m > 0 ? String(m) : String(he));
  }
  return new XMLSerializer().serializeToString(r);
}
function U1(e) {
  return e.type === "image/svg+xml" || e.name.toLowerCase().endsWith(".svg");
}
const J1 = ({
  file: e,
  faceNumber: t,
  isUploading: n = !1,
  onCancel: o,
  onConfirm: r
}) => {
  const a = ee(null), c = ee(null), l = ee(null), [d, m] = H(null), [u, s] = H(!1), [p, f] = H(1), [g, b] = H({ x: 0, y: 0 });
  re(() => {
    let S = !1, A = null;
    s(!1), m(null), f(1), b({ x: 0, y: 0 }), c.current = null;
    async function E() {
      try {
        if (U1(e)) {
          const V = await e.text(), P = Q1(V);
          if (!P)
            throw new Error("Invalid or unsafe SVG file.");
          A = URL.createObjectURL(
            new Blob([P], { type: "image/svg+xml;charset=utf-8" })
          );
        } else
          A = URL.createObjectURL(e);
        if (S) return;
        const C = new Image();
        C.onload = () => {
          S || (c.current = C, s(!0));
        }, C.onerror = () => {
          S || m("Could not decode this image file.");
        }, C.src = A;
      } catch (C) {
        S || m(C.message || "Failed to load image.");
      }
    }
    return E(), () => {
      S = !0, A && URL.revokeObjectURL(A);
    };
  }, [e]);
  const L = ce(() => {
    const S = a.current, A = c.current;
    if (!S || !A) return;
    const E = S.getContext("2d");
    if (!E) return;
    const C = A.naturalWidth || he, V = A.naturalHeight || he, T = Math.max(he / C, he / V) * p, W = C * T, j = V * T, J = Math.max(0, (W - he) / 2), se = Math.max(0, (j - he) / 2), x = Math.max(-J, Math.min(J, g.x)), k = Math.max(-se, Math.min(se, g.y));
    E.clearRect(0, 0, he, he), E.imageSmoothingEnabled = !0, E.imageSmoothingQuality = "high", E.drawImage(
      A,
      (he - W) / 2 + x,
      (he - j) / 2 + k,
      W,
      j
    );
  }, [g.x, g.y, p]);
  re(() => {
    u && L();
  }, [u, L]);
  const _ = (S) => {
    !u || n || (S.currentTarget.setPointerCapture(S.pointerId), l.current = {
      startX: S.clientX,
      startY: S.clientY,
      origX: g.x,
      origY: g.y
    });
  }, I = (S) => {
    if (!l.current || !a.current) return;
    const A = a.current.getBoundingClientRect(), E = A.width > 0 ? he / A.width : 1, C = (S.clientX - l.current.startX) * E, V = (S.clientY - l.current.startY) * E;
    b({
      x: l.current.origX + C,
      y: l.current.origY + V
    });
  }, R = () => {
    l.current = null;
  }, K = async () => {
    const S = a.current;
    if (!S || !u || n) return;
    L();
    let A = "image/webp", E = "webp", C = await new Promise(
      (P) => S.toBlob((T) => P(T), "image/webp", 0.85)
    );
    if (C || (A = "image/png", E = "png", C = await new Promise(
      (P) => S.toBlob((T) => P(T), "image/png")
    )), !C) {
      m("Failed to render 512px image.");
      return;
    }
    const V = new File([C], `face-${t}.${E}`, {
      type: A
    });
    await r(V);
  };
  return /* @__PURE__ */ F(
    "div",
    {
      role: "dialog",
      "aria-label": `Create square face ${t} image`,
      onClick: (S) => S.stopPropagation(),
      style: {
        position: "absolute",
        inset: 0,
        zIndex: 25,
        borderRadius: "14px",
        backgroundColor: "#FFFFFF",
        color: "#0F172A",
        padding: "clamp(14px, 2.6vw, 24px)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "12px",
        boxSizing: "border-box"
      },
      children: [
        /* @__PURE__ */ F("div", { style: { textAlign: "center" }, children: [
          /* @__PURE__ */ F("div", { style: { fontSize: "14px", fontWeight: 700, color: "#0F172A" }, children: [
            "Dice Face ",
            t,
            " Preview (512 × 512)"
          ] }),
          /* @__PURE__ */ i("div", { style: { fontSize: "11.5px", color: "#64748B", marginTop: "2px" }, children: "Drag to frame and zoom into a square" })
        ] }),
        /* @__PURE__ */ i(
          "div",
          {
            style: {
              width: "clamp(164px, 34vh, 210px)",
              height: "clamp(164px, 34vh, 210px)",
              padding: 0,
              overflow: "hidden",
              borderRadius: "16px",
              backgroundColor: "transparent",
              border: "2px solid rgba(15, 23, 42, 0.16)",
              boxShadow: "0 8px 20px rgba(15, 23, 42, 0.12)",
              boxSizing: "border-box",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0
            },
            children: d ? /* @__PURE__ */ i(
              "div",
              {
                style: {
                  fontSize: "12px",
                  color: "#DC2626",
                  textAlign: "center",
                  padding: "8px"
                },
                children: d
              }
            ) : /* @__PURE__ */ i(
              "canvas",
              {
                ref: a,
                width: he,
                height: he,
                onPointerDown: _,
                onPointerMove: I,
                onPointerUp: R,
                onPointerCancel: R,
                style: {
                  width: "100%",
                  height: "100%",
                  cursor: u ? "grab" : "wait",
                  touchAction: "none",
                  backgroundColor: "transparent"
                }
              }
            )
          }
        ),
        /* @__PURE__ */ F(
          "label",
          {
            style: {
              display: "flex",
              alignItems: "center",
              gap: "8px",
              width: "100%",
              maxWidth: "220px",
              fontSize: "12px",
              color: "#475569",
              fontWeight: 600
            },
            children: [
              /* @__PURE__ */ i("span", { children: "Zoom" }),
              /* @__PURE__ */ i(
                "input",
                {
                  type: "range",
                  min: 1,
                  max: 3,
                  step: 0.05,
                  value: p,
                  disabled: !u || n,
                  onChange: (S) => f(Number(S.target.value)),
                  style: { flex: 1, accentColor: "#15868F" }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ F("div", { style: { display: "flex", alignItems: "center", gap: "8px" }, children: [
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              disabled: !u || !!d || n,
              onClick: () => void K(),
              style: {
                padding: "7px 14px",
                borderRadius: "8px",
                border: "none",
                backgroundColor: u && !d && !n ? "#15868F" : "#CBD5E1",
                color: u && !d && !n ? "#FFFFFF" : "#64748B",
                fontSize: "13px",
                fontWeight: 600,
                cursor: u && !d && !n ? "pointer" : "not-allowed"
              },
              children: n ? "Saving..." : "Save 512px Face"
            }
          ),
          /* @__PURE__ */ i(
            "button",
            {
              type: "button",
              disabled: n,
              onClick: o,
              style: {
                padding: "7px 12px",
                borderRadius: "8px",
                border: "1px solid rgba(15, 23, 42, 0.16)",
                backgroundColor: "#F8FAFC",
                color: "#475569",
                fontSize: "13px",
                fontWeight: 600,
                cursor: n ? "not-allowed" : "pointer"
              },
              children: "Cancel"
            }
          )
        ] })
      ]
    }
  );
};
function ro() {
  var n;
  if (typeof window > "u" || typeof document > "u")
    return "dark";
  const e = document.documentElement, t = e.getAttribute("data-theme");
  return t === "light" || t === "dark" ? t : e.classList.contains("dark") ? "dark" : (n = window.matchMedia) != null && n.call(window, "(prefers-color-scheme: light)").matches ? "light" : "dark";
}
const ao = () => /* @__PURE__ */ F(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ i("rect", { x: "3", y: "3", width: "18", height: "18", rx: "4" }),
      /* @__PURE__ */ i("circle", { cx: "8.5", cy: "8.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ i("circle", { cx: "15.5", cy: "8.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ i("circle", { cx: "12", cy: "12", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ i("circle", { cx: "8.5", cy: "15.5", r: "1.25", fill: "currentColor", stroke: "none" }),
      /* @__PURE__ */ i("circle", { cx: "15.5", cy: "15.5", r: "1.25", fill: "currentColor", stroke: "none" })
    ]
  }
), on = () => /* @__PURE__ */ F(
  "svg",
  {
    width: "17",
    height: "17",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ i("path", { d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" }),
      /* @__PURE__ */ i("path", { d: "M12 9v4" }),
      /* @__PURE__ */ i("path", { d: "M12 17h.01" })
    ]
  }
), q1 = () => /* @__PURE__ */ F(
  "svg",
  {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    children: [
      /* @__PURE__ */ i("path", { d: "M18 6 6 18" }),
      /* @__PURE__ */ i("path", { d: "m6 6 12 12" })
    ]
  }
), es = ({
  width: e = "100%",
  height: t = "100%",
  mode: n,
  theme: o,
  initialState: r = "unrolled",
  speed: a = 1,
  config: c,
  isLoading: l = !1,
  onConfigSave: d,
  onFaceIconUpload: m,
  onRestart: u,
  fingerprint: s,
  hideControls: p = !1,
  rollOnDieClick: f = !1,
  rollOnMount: g = !1,
  sharePosition: b = "bottom-right",
  shareTheme: L = "default",
  shareTitle: _ = "InfoDice",
  shareDescription: I = "Interactive 3D InfoDice and unrolled card grid on Modern Flash.",
  shareImage: R = "/info-dice-og.png",
  onStateChange: K,
  onCardSelect: S,
  onComplete: A,
  shareRightOffset: E,
  className: C = "",
  style: V
}) => {
  const [P, T] = H(null), W = c ?? P ?? rr, j = ut(() => ar(W), [W]), [J, se] = H(ro), x = n ?? o ?? J, k = x === "dark", ne = !!(g && r === "die"), [w, O] = H(
    ne ? "rolling" : r
  ), [Z, be] = H(null), [Se, ge] = H(null);
  re(() => {
    ge(null), Me(null);
  }, [Z]);
  const [ye, Le] = H(0), [_e, Ae] = H(ne), [Pe, Ee] = H(!1), [me, kt] = H(!1), [Oe, Te] = H(!1), [qe, Me] = H(null), St = ee(null), [Zt, Ft] = H(
    s === void 0 ? "resolving..." : null
  ), [xn, et] = H(
    s !== void 0
  );
  re(() => {
    if (s !== void 0) {
      et(!0);
      return;
    }
    let h = !1;
    et(!1);
    async function v() {
      try {
        const N = await (await Yi.load()).get();
        if (h) return;
        const M = N.visitorId;
        if (Ft(M), c === void 0)
          try {
            const ie = await fetch(`/api/infodice?id=${encodeURIComponent(M)}`);
            if (ie.ok && !h) {
              const Ce = await ie.json();
              !h && Ce.config && T(Ce.config);
            }
          } catch {
          }
      } catch {
        h || Ft("unavailable");
      } finally {
        h || et(!0);
      }
    }
    return v(), () => {
      h = !0;
    };
  }, [s, c]);
  const lr = xn && !l, pe = s !== void 0 ? s : Zt, wn = ee(null), Gt = ee(null), Bt = ee([]), Cn = ee(null), Lt = ee(null), tt = ee(null), nt = ee(null), ot = ee(!1), dr = ee(null), rt = ee(null), at = ee(null), it = ee(ne);
  re(() => {
    var N, M;
    if (n || o || typeof window > "u") return;
    const h = () => se(ro()), v = new MutationObserver(h);
    v.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["data-theme", "class"]
    });
    const y = (N = window.matchMedia) == null ? void 0 : N.call(window, "(prefers-color-scheme: light)");
    return (M = y == null ? void 0 : y.addEventListener) == null || M.call(y, "change", h), () => {
      var ie;
      v.disconnect(), (ie = y == null ? void 0 : y.removeEventListener) == null || ie.call(y, "change", h);
    };
  }, [n, o]), re(() => {
    K == null || K(w);
  }, [w, K]), re(() => () => {
    var h, v;
    (h = at.current) == null || h.kill(), (v = nt.current) == null || v.kill();
  }, []), re(() => {
    var v;
    if (Z === null || !tt.current) return;
    const h = tt.current;
    if ((v = nt.current) == null || v.kill(), ot.current = !1, G.killTweensOf(h), ze()) {
      G.set(h, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    G.fromTo(
      h,
      { opacity: 0, scale: 0.94, y: 8 },
      { opacity: 1, scale: 1, y: 0, duration: 0.28 / Math.max(0.25, a), ease: "back.out(1.3)" }
    );
  }, [Z, a]), re(() => {
    if (w !== "unrolled") return;
    const h = Gt.current, v = Bt.current.filter((y) => y !== null);
    if (v.length !== 0) {
      if (G.killTweensOf(v), G.set(v, {
        opacity: 1,
        x: 0,
        y: 0,
        z: 0,
        scale: 1,
        rotation: 0,
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        borderRadius: "14px"
      }), ze()) {
        h && G.set(h, { opacity: 1 });
        return;
      }
      h && G.fromTo(
        h,
        { opacity: 0 },
        { opacity: 1, duration: 0.25 / Math.max(0.25, a), ease: "power2.out" }
      ), G.fromTo(
        v,
        { scale: 0.88, y: 14 },
        {
          scale: 1,
          y: 0,
          duration: 0.36 / Math.max(0.25, a),
          ease: "back.out(1.25)",
          stagger: 0.035,
          clearProps: "transform"
        }
      );
    }
  }, [w, a]);
  const Kt = ce(
    (h, v) => {
      Le(v), be(v), S == null || S(h.id);
    },
    [S]
  ), $e = ce(() => {
    var v;
    if (ot.current) return;
    const h = tt.current;
    if (!h || ze()) {
      (v = nt.current) == null || v.kill(), ot.current = !1, be(null);
      return;
    }
    ot.current = !0, G.killTweensOf(h), nt.current = G.to(h, {
      opacity: 0,
      scale: 0.92,
      y: 10,
      duration: 0.2 / Math.max(0.25, a),
      ease: "power2.in",
      onComplete: () => {
        ot.current = !1, nt.current = null, be(null);
      }
    });
  }, [a]);
  re(() => {
    if (w !== "unrolled" || Z === null || typeof document > "u")
      return;
    const h = (v) => {
      const y = tt.current;
      y && (y.contains(v.target) || $e());
    };
    return document.addEventListener("pointerdown", h), () => {
      document.removeEventListener("pointerdown", h);
    };
  }, [w, Z, $e]);
  const ur = ce(() => {
    var Sn;
    if (w === "wrapping" || w === "die" || w === "rolling")
      return;
    be(null), Ae(!1);
    const h = Gt.current, v = Bt.current.filter((zt) => zt !== null);
    if (!h || v.length === 0 || ze()) {
      it.current = !0, Ae(!0), O("rolling");
      return;
    }
    O("wrapping"), (Sn = at.current) == null || Sn.kill();
    const N = (h.parentElement ?? h).getBoundingClientRect(), M = 0.62 / Math.max(0.25, a), ie = typeof window < "u" ? Math.min(340, window.innerWidth * 0.72, window.innerHeight * 0.56) : 280, Ce = ie * 0.62, Ze = N.left + N.width / 2, ue = N.top + N.height / 2 - 32 - 10 / 320 * ie, oe = Ce * 0.48, We = [
      { ox: -oe * 0.42, oy: oe * 0.22, rx: -18, ry: 28, rz: 0, z: oe, opacity: 1 },
      { ox: oe * 0.82, oy: oe * 0.14, rx: -18, ry: 72, rz: 0, z: oe * 0.25, opacity: 0.88 },
      { ox: oe * 0.42, oy: -oe * 0.22, rx: 18, ry: -48, rz: 0, z: -oe * 0.6, opacity: 0.42 },
      { ox: -oe * 0.82, oy: -oe * 0.14, rx: -18, ry: -58, rz: 0, z: oe * 0.25, opacity: 0.88 },
      { ox: 0, oy: -oe * 0.85, rx: 58, ry: 0, rz: 24, z: oe * 0.3, opacity: 0.9 },
      { ox: 0, oy: oe * 0.85, rx: -58, ry: 0, rz: -24, z: -oe * 0.3, opacity: 0.55 }
    ], Yt = G.timeline({
      onComplete: () => {
        it.current = !0, Ae(!0), O("rolling");
      }
    });
    v.forEach((zt, Fn) => {
      const Ge = zt.getBoundingClientRect(), br = Ge.left + Ge.width / 2, xr = Ge.top + Ge.height / 2, De = We[Fn % We.length], wr = Ze + De.ox - br, Cr = ue + De.oy - xr, vr = Ge.width > 0 ? Math.max(0.95, Math.min(1.35, Ce / Ge.width)) : 1.05;
      Yt.to(
        zt,
        {
          transformPerspective: 900,
          x: wr,
          y: Cr,
          z: De.z,
          scale: vr,
          rotationX: De.rx,
          rotationY: De.ry,
          rotationZ: De.rz,
          borderRadius: "18px",
          opacity: De.opacity,
          duration: M,
          ease: "power3.in"
        },
        Fn * 0.025
      );
    }), Yt.to(
      v,
      {
        opacity: 0,
        duration: M * 0.32,
        ease: "power2.in"
      },
      M * 0.88
    ), at.current = Yt;
  }, [w, a, A]);
  re(() => {
    if (w !== "rolling" || !it.current) return;
    const h = requestAnimationFrame(() => {
      it.current && rt.current && (it.current = !1, rt.current.roll());
    });
    return () => cancelAnimationFrame(h);
  }, [w]), re(() => {
    w !== "die" && w !== "rolling" || !Lt.current || (G.killTweensOf(Lt.current), G.set(Lt.current, { opacity: 1, scale: 1, y: 0, clearProps: "transform,opacity" }));
  }, [w, _e]);
  const mr = ce(() => {
    var N, M;
    if (_e) return;
    const h = ((N = rt.current) == null ? void 0 : N.getFrontCard()) ?? j[0], v = j.findIndex((ie) => ie.id === h.id), y = v >= 0 ? v : 0;
    (M = at.current) == null || M.kill(), Ae(!1), Le(y), O("unrolled"), be(y), S == null || S(h.id);
  }, [j, _e, S]), vn = ce(() => {
    var h;
    (h = at.current) == null || h.kill(), Ae(!1), be(null), Le(0), O("unrolled");
  }, []), At = ce(() => {
    var h;
    _e || w !== "die" && w !== "rolling" || (O("rolling"), Ae(!0), (h = rt.current) == null || h.roll());
  }, [_e, w]), pr = ce(() => {
    Ae(!1);
  }, []), st = ce(
    async (h, v) => {
      if (Z === null) return !1;
      const y = h === "appName" ? { ...W, appName: v } : {
        ...W,
        faces: W.faces.map(
          (N, M) => M === Z ? { ...N, [h]: v } : N
        )
      };
      if (d) {
        const N = await d(y);
        return N && c === void 0 && T(y), N;
      }
      if (!pe || pe === "resolving..." || pe === "unavailable")
        return T(y), !0;
      try {
        const N = await fetch("/api/infodice", {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ id: pe, config: y })
        });
        if (!N.ok) return !1;
        const M = await N.json();
        return T(M.config ?? y), !0;
      } catch {
        return !1;
      }
    },
    [W, c, d, Z, pe]
  ), fr = ce(
    (h) => {
      var y;
      const v = (y = h.target.files) == null ? void 0 : y[0];
      h.target.value = "", !(!v || Z === null) && Me(v);
    },
    [Z]
  ), hr = ce(
    async (h) => {
      if (Z === null) return;
      const v = Z + 1;
      Ee(!0);
      try {
        if (m) {
          const ie = await m(v, h);
          ie && c === void 0 && T({
            ...W,
            faces: W.faces.map(
              (Ce, Ze) => Ze === Z ? { ...Ce, icon: ie } : Ce
            )
          }), Me(null);
          return;
        }
        if (!pe || pe === "resolving..." || pe === "unavailable")
          return;
        const y = new FormData();
        y.append("id", pe), y.append("face", String(v)), y.append("file", h);
        const N = await fetch("/api/infodice/upload", {
          method: "POST",
          body: y
        });
        if (!N.ok) return;
        const M = await N.json();
        M.config ? T(M.config) : M.iconUrl && T({
          ...W,
          faces: W.faces.map(
            (ie, Ce) => Ce === Z ? { ...ie, icon: M.iconUrl } : ie
          )
        }), Me(null);
      } finally {
        Ee(!1);
      }
    },
    [W, c, m, Z, pe]
  ), gr = ce(async () => {
    if (!me) {
      kt(!0);
      try {
        u ? await u() : pe && pe !== "resolving..." && pe !== "unavailable" && await fetch(
          `/api/infodice?id=${encodeURIComponent(pe)}`,
          { method: "DELETE" }
        ).catch(() => {
        }), T(null), be(null), ge(null), Me(null), Te(!1), A == null || A();
      } finally {
        kt(!1);
      }
    }
  }, [me, A, u, pe]);
  re(() => {
    const h = (v) => {
      var Ze;
      if (v.defaultPrevented) return;
      const y = v.target;
      if (y instanceof HTMLElement && (y.tagName === "INPUT" || y.tagName === "TEXTAREA" || y.isContentEditable))
        return;
      const N = typeof window < "u" && window.innerWidth >= 640 ? 3 : 2, M = j.length, ie = M + 1, Ce = (ue) => {
        var oe, We;
        Le(ue), ue < M ? (oe = Bt.current[ue]) == null || oe.focus() : (We = Cn.current) == null || We.focus();
      };
      if (v.key === "Escape") {
        Oe ? (v.preventDefault(), me || Te(!1)) : w === "unrolled" && Z !== null ? (v.preventDefault(), $e()) : w === "rolling" ? (v.preventDefault(), Ae(!1), O("die")) : w === "die" && (v.preventDefault(), vn());
        return;
      }
      if (v.key === "Enter") {
        if (((Ze = document.activeElement) == null ? void 0 : Ze.closest('[data-role="stage-controls"]')) !== null) return;
        if (w === "die" || w === "rolling") {
          v.preventDefault(), At();
          return;
        }
        if (w === "unrolled")
          if (v.preventDefault(), Z !== null)
            $e();
          else {
            const oe = ye < M ? ye : 0, We = j[oe] ?? j[0];
            Kt(We, oe);
          }
        return;
      }
      if (w === "unrolled" && Z === null) {
        let ue = null;
        v.key === "ArrowRight" ? ue = (ye + 1) % ie : v.key === "ArrowLeft" ? ue = (ye - 1 + ie) % ie : v.key === "ArrowDown" ? ye < M ? ue = ye + N < M ? ye + N : M : ue = 0 : v.key === "ArrowUp" && (ye >= M ? ue = M - 1 : ye - N >= 0 ? ue = ye - N : ue = M), ue !== null && (v.preventDefault(), Ce(ue));
      }
    };
    return window.addEventListener("keydown", h), () => window.removeEventListener("keydown", h);
  }, [
    j,
    ye,
    $e,
    Kt,
    me,
    Z,
    Oe,
    w,
    vn,
    At
  ]);
  const kn = W.backgroundColor ?? mt.palette.primary, yr = "#F8FAFC";
  return lr ? /* @__PURE__ */ F(
    "div",
    {
      ref: wn,
      className: `flash-info-dice ${C}`.trim(),
      role: "region",
      "aria-label": "InfoDice Interactive Stage",
      style: {
        width: e,
        height: t,
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(14px, 2.5vh, 24px)",
        backgroundColor: kn,
        color: yr,
        overflow: "hidden",
        padding: "clamp(12px, 2.5vh, 24px) 16px",
        boxSizing: "border-box",
        userSelect: "none",
        WebkitUserSelect: "none",
        WebkitTapHighlightColor: "transparent",
        WebkitTouchCallout: "none",
        fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, sans-serif',
        ...V
      },
      children: [
        /* @__PURE__ */ i("style", { children: `
        .flash-info-dice,
        .flash-info-dice * {
          -webkit-tap-highlight-color: transparent;
          -webkit-touch-callout: none;
        }
        .flash-info-dice-grid-wrap {
          position: relative;
          width: 100%;
          max-width: min(460px, 86vw);
        }
        .flash-info-dice-grid {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 12px;
        }
        @media (min-width: 640px) {
          .flash-info-dice-grid-wrap {
            max-width: min(600px, 68dvh);
          }
          .flash-info-dice-grid {
            grid-template-columns: repeat(3, minmax(0, 1fr));
            gap: 14px;
          }
        }
        .flash-info-dice-card:focus-visible {
          outline: 3px solid #15868F;
          outline-offset: 3px;
        }
      ` }),
        /* @__PURE__ */ i(
          "div",
          {
            style: b === "bottom-center" ? {
              position: "absolute",
              bottom: "clamp(2px, 0.8vh, 8px)",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 36,
              display: "flex",
              justifyContent: "center"
            } : {
              position: "absolute",
              bottom: "clamp(12px, 2vh, 20px)",
              right: E ?? "clamp(12px, 2vw, 24px)",
              zIndex: 36,
              display: "flex",
              justifyContent: "flex-end"
            },
            children: /* @__PURE__ */ i(
              R1,
              {
                size: "fat",
                tone: "light",
                title: _,
                description: I,
                image: R,
                dialogTheme: L
              }
            )
          }
        ),
        /* @__PURE__ */ F(
          "main",
          {
            style: {
              flex: 1,
              width: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              position: "relative",
              minHeight: 0
            },
            children: [
              (w === "unrolled" || w === "wrapping") && /* @__PURE__ */ i(
                "div",
                {
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ F("div", { className: "flash-info-dice-grid-wrap", children: [
                    /* @__PURE__ */ i(
                      "nav",
                      {
                        ref: Gt,
                        "aria-label": "Six Dice Faces",
                        className: "flash-info-dice-grid",
                        children: j.map((h, v) => {
                          const y = ye === v;
                          return /* @__PURE__ */ i(
                            "button",
                            {
                              ref: (M) => {
                                Bt.current[v] = M;
                              },
                              type: "button",
                              className: "flash-info-dice-card",
                              "aria-label": `${h.question} (${h.title}): ${h.subheader}`,
                              onMouseEnter: (M) => {
                                Le(v), ht(M.currentTarget);
                              },
                              onMouseLeave: (M) => yt(M.currentTarget),
                              onPointerDown: (M) => gt(M.currentTarget),
                              onFocus: () => Le(v),
                              onClick: (M) => {
                                jt(M.currentTarget), Kt(h, v);
                              },
                              style: {
                                position: "relative",
                                width: "100%",
                                aspectRatio: "1 / 1",
                                minHeight: "44px",
                                padding: h.image ? 0 : "10%",
                                borderRadius: "14px",
                                overflow: h.image ? "hidden" : void 0,
                                border: h.image ? y ? "2px solid #15868F" : "none" : w === "wrapping" ? "2px solid #FFFFFF" : y ? "2px solid #15868F" : `2px solid ${k ? "rgba(255, 255, 255, 0.14)" : "rgba(15, 23, 42, 0.16)"}`,
                                backgroundColor: h.image ? "transparent" : "#FFFFFF",
                                boxShadow: y ? "0 0 0 2px rgba(21, 134, 143, 0.35)" : "0 8px 20px rgba(0, 0, 0, 0.22)",
                                cursor: "pointer",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                boxSizing: "border-box",
                                willChange: "transform"
                              },
                              children: h.image ? /* @__PURE__ */ i(
                                "img",
                                {
                                  src: h.image,
                                  alt: h.title,
                                  draggable: !1,
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    objectFit: "cover",
                                    pointerEvents: "none"
                                  }
                                }
                              ) : /* @__PURE__ */ i(
                                "svg",
                                {
                                  viewBox: "0 0 100 100",
                                  "aria-hidden": "true",
                                  style: {
                                    width: "100%",
                                    height: "100%",
                                    pointerEvents: "none"
                                  },
                                  children: /* @__PURE__ */ i(
                                    dn,
                                    {
                                      faceId: "front",
                                      value: v + 1,
                                      lightIntensity: 1
                                    }
                                  )
                                }
                              )
                            },
                            h.id
                          );
                        })
                      }
                    ),
                    w === "unrolled" && Z !== null && (() => {
                      const h = j[Z] ?? j[0], v = Z + 1;
                      return /* @__PURE__ */ F(
                        "article",
                        {
                          ref: tt,
                          "aria-label": h.question,
                          style: {
                            position: "absolute",
                            inset: 0,
                            zIndex: 15,
                            borderRadius: "14px",
                            backgroundColor: "#FFFFFF",
                            color: "#0F172A",
                            border: "2px solid rgba(15, 23, 42, 0.14)",
                            boxShadow: "0 14px 34px rgba(0, 0, 0, 0.28)",
                            padding: "clamp(16px, 3vw, 28px)",
                            display: "flex",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            textAlign: "center",
                            gap: "12px",
                            boxSizing: "border-box",
                            overflow: "hidden"
                          },
                          children: [
                            /* @__PURE__ */ i(
                              "input",
                              {
                                ref: St,
                                type: "file",
                                accept: "image/*,.svg",
                                "aria-label": `Upload image file for face ${v}`,
                                onChange: fr,
                                style: { display: "none" }
                              }
                            ),
                            /* @__PURE__ */ F(
                              "button",
                              {
                                type: "button",
                                disabled: Pe,
                                "aria-label": `Upload image for face ${v}`,
                                title: Pe ? "Uploading..." : "Upload face image",
                                onMouseEnter: (y) => ht(y.currentTarget),
                                onMouseLeave: (y) => yt(y.currentTarget),
                                onPointerDown: (y) => gt(y.currentTarget),
                                onClick: (y) => {
                                  var N;
                                  y.stopPropagation(), jt(y.currentTarget), (N = St.current) == null || N.click();
                                },
                                style: {
                                  position: "relative",
                                  width: "92px",
                                  height: "92px",
                                  padding: h.image ? 0 : "8px",
                                  borderRadius: "16px",
                                  backgroundColor: h.image ? "transparent" : "#F8FAFC",
                                  border: "1.5px solid rgba(15, 23, 42, 0.16)",
                                  boxShadow: "0 4px 10px rgba(15, 23, 42, 0.1)",
                                  boxSizing: "border-box",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  flexShrink: 0,
                                  marginTop: "clamp(-20px, -2.5vh, -10px)",
                                  marginBottom: "clamp(6px, 1.5vh, 12px)",
                                  cursor: Pe ? "wait" : "pointer",
                                  opacity: Pe ? 0.65 : 1,
                                  willChange: "transform"
                                },
                                children: [
                                  h.image ? /* @__PURE__ */ i(
                                    "img",
                                    {
                                      src: h.image,
                                      alt: h.title,
                                      draggable: !1,
                                      style: {
                                        width: "100%",
                                        height: "100%",
                                        objectFit: "cover",
                                        borderRadius: "14px",
                                        pointerEvents: "none"
                                      }
                                    }
                                  ) : /* @__PURE__ */ i(
                                    "svg",
                                    {
                                      viewBox: "0 0 100 100",
                                      "aria-hidden": "true",
                                      style: {
                                        width: "100%",
                                        height: "100%",
                                        pointerEvents: "none"
                                      },
                                      children: /* @__PURE__ */ i(
                                        dn,
                                        {
                                          faceId: "front",
                                          value: v,
                                          lightIntensity: 1
                                        }
                                      )
                                    }
                                  ),
                                  /* @__PURE__ */ i(
                                    "span",
                                    {
                                      "aria-hidden": "true",
                                      style: {
                                        position: "absolute",
                                        bottom: "-6px",
                                        right: "-6px",
                                        width: "26px",
                                        height: "26px",
                                        borderRadius: "9999px",
                                        backgroundColor: "#FFFFFF",
                                        color: "#0F172A",
                                        border: "1.5px solid rgba(15, 23, 42, 0.18)",
                                        boxShadow: "0 2px 6px rgba(15, 23, 42, 0.18)",
                                        display: "inline-flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        pointerEvents: "none"
                                      },
                                      children: /* @__PURE__ */ i(cr, {})
                                    }
                                  )
                                ]
                              }
                            ),
                            /* @__PURE__ */ i(
                              "div",
                              {
                                "data-role": "stage-controls",
                                style: {
                                  position: "absolute",
                                  top: "14px",
                                  right: "14px"
                                },
                                children: /* @__PURE__ */ i(
                                  "button",
                                  {
                                    type: "button",
                                    className: "flash-info-dice-card",
                                    "aria-label": "Close card",
                                    onMouseEnter: (y) => ht(y.currentTarget),
                                    onMouseLeave: (y) => yt(y.currentTarget),
                                    onPointerDown: (y) => gt(y.currentTarget),
                                    onClick: (y) => {
                                      jt(y.currentTarget), $e();
                                    },
                                    style: {
                                      width: "44px",
                                      height: "44px",
                                      padding: 0,
                                      border: "none",
                                      background: "transparent",
                                      color: "#475569",
                                      borderRadius: "9999px",
                                      display: "inline-flex",
                                      alignItems: "center",
                                      justifyContent: "center",
                                      cursor: "pointer",
                                      willChange: "transform"
                                    },
                                    children: /* @__PURE__ */ i(q1, {})
                                  }
                                )
                              }
                            ),
                            /* @__PURE__ */ F("div", { style: { maxWidth: "460px", width: "100%" }, children: [
                              /* @__PURE__ */ i(
                                dt,
                                {
                                  value: h.question,
                                  label: "title",
                                  isEditing: Se === "title",
                                  onStartEdit: () => ge("title"),
                                  onCancel: () => ge(null),
                                  onSave: (y) => st("title", y),
                                  maxLength: 120,
                                  containerStyle: { width: "100%" },
                                  renderDisplay: (y) => /* @__PURE__ */ i(
                                    "h2",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(18px, 2.6vw, 22px)",
                                        fontWeight: 700,
                                        letterSpacing: "-0.02em",
                                        color: "#0F172A"
                                      },
                                      children: y
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ i(
                                dt,
                                {
                                  value: h.subheader,
                                  label: "subtitle",
                                  isEditing: Se === "subtitle",
                                  onStartEdit: () => ge("subtitle"),
                                  onCancel: () => ge(null),
                                  onSave: (y) => st("subtitle", y),
                                  maxLength: 200,
                                  containerStyle: { width: "100%", marginTop: "8px" },
                                  renderDisplay: (y) => /* @__PURE__ */ i(
                                    "p",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(13px, 1.8vw, 14.5px)",
                                        fontWeight: 600,
                                        lineHeight: 1.4,
                                        color: "#1E293B"
                                      },
                                      children: y
                                    }
                                  )
                                }
                              ),
                              /* @__PURE__ */ i(
                                dt,
                                {
                                  value: h.body,
                                  label: "body",
                                  isEditing: Se === "body",
                                  onStartEdit: () => ge("body"),
                                  onCancel: () => ge(null),
                                  onSave: (y) => st("body", y),
                                  multiline: !0,
                                  maxLength: 2e3,
                                  containerStyle: { width: "100%", marginTop: "8px" },
                                  renderDisplay: (y) => /* @__PURE__ */ i(
                                    "p",
                                    {
                                      style: {
                                        margin: 0,
                                        fontSize: "clamp(12px, 1.6vw, 13.5px)",
                                        lineHeight: 1.5,
                                        color: "#475569"
                                      },
                                      children: y
                                    }
                                  )
                                }
                              )
                            ] }),
                            /* @__PURE__ */ F(
                              "div",
                              {
                                style: {
                                  display: "inline-flex",
                                  flexWrap: "wrap",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  gap: "6px",
                                  padding: "4px 10px",
                                  borderRadius: "999px",
                                  fontSize: "11px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  backgroundColor: "#F1F5F9",
                                  color: "#475569",
                                  maxWidth: "100%"
                                },
                                children: [
                                  /* @__PURE__ */ i(
                                    dt,
                                    {
                                      value: h.wLabel,
                                      label: "chip label",
                                      isEditing: Se === "chipLabel",
                                      onStartEdit: () => ge("chipLabel"),
                                      onCancel: () => ge(null),
                                      onSave: (y) => st("chipLabel", y),
                                      maxLength: 40,
                                      renderDisplay: (y) => /* @__PURE__ */ i("span", { children: y })
                                    }
                                  ),
                                  /* @__PURE__ */ i("span", { "aria-hidden": "true", children: "·" }),
                                  /* @__PURE__ */ i(
                                    dt,
                                    {
                                      value: h.product,
                                      label: "app name",
                                      isEditing: Se === "appName",
                                      onStartEdit: () => ge("appName"),
                                      onCancel: () => ge(null),
                                      onSave: (y) => st("appName", y),
                                      maxLength: 64,
                                      allowEmpty: !1,
                                      renderDisplay: (y) => /* @__PURE__ */ i("span", { children: y })
                                    }
                                  )
                                ]
                              }
                            ),
                            qe && /* @__PURE__ */ i(
                              J1,
                              {
                                file: qe,
                                faceNumber: v,
                                isUploading: Pe,
                                onCancel: () => Me(null),
                                onConfirm: hr
                              }
                            )
                          ]
                        }
                      );
                    })()
                  ] })
                }
              ),
              (w === "die" || w === "rolling") && /* @__PURE__ */ i(
                "div",
                {
                  ref: dr,
                  style: {
                    flex: 1,
                    minHeight: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: "100%"
                  },
                  children: /* @__PURE__ */ i(
                    sr,
                    {
                      ref: rt,
                      mode: x,
                      autoSpin: w === "die",
                      isRolling: _e,
                      speed: a,
                      cards: j,
                      onDieClick: f ? At : mr,
                      onRollComplete: pr
                    }
                  )
                }
              ),
              !p && /* @__PURE__ */ F(
                "div",
                {
                  "data-role": "stage-controls",
                  style: {
                    height: "52px",
                    marginTop: "clamp(12px, 2vh, 20px)",
                    marginBottom: "clamp(12px, 2vh, 20px)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "10px",
                    flexShrink: 0
                  },
                  children: [
                    w === "unrolled" && /* @__PURE__ */ F(Ue, { children: [
                      /* @__PURE__ */ i(
                        Rt,
                        {
                          variant: "primary",
                          size: "md",
                          label: "",
                          ariaLabel: "Delete saved InfoDice and return to game menu",
                          leadingIcon: /* @__PURE__ */ i(on, {}),
                          disabled: me,
                          style: { paddingLeft: "14px", paddingRight: "14px", gap: 0 },
                          onClick: () => Te(!0)
                        }
                      ),
                      /* @__PURE__ */ i(
                        Rt,
                        {
                          ref: Cn,
                          variant: "primary",
                          size: "md",
                          label: "Roll",
                          ariaLabel: "Wrap into 3D Die and roll",
                          leadingIcon: /* @__PURE__ */ i(ao, {}),
                          onClick: ur
                        }
                      )
                    ] }),
                    (w === "die" || w === "rolling") && /* @__PURE__ */ F(Ue, { children: [
                      /* @__PURE__ */ i(
                        Rt,
                        {
                          variant: "primary",
                          size: "md",
                          label: "",
                          ariaLabel: "Delete saved InfoDice and return to game menu",
                          leadingIcon: /* @__PURE__ */ i(on, {}),
                          disabled: me,
                          style: { paddingLeft: "14px", paddingRight: "14px", gap: 0 },
                          onClick: () => Te(!0)
                        }
                      ),
                      /* @__PURE__ */ i(
                        Rt,
                        {
                          ref: Lt,
                          variant: "primary",
                          size: "md",
                          label: "Roll again",
                          ariaLabel: "Roll the die again",
                          leadingIcon: /* @__PURE__ */ i(ao, {}),
                          disabled: _e,
                          onClick: At
                        }
                      )
                    ] })
                  ]
                }
              )
            ]
          }
        ),
        Oe && /* @__PURE__ */ i(
          "div",
          {
            role: "alertdialog",
            "aria-modal": "true",
            "aria-labelledby": "infodice-restart-title",
            "aria-describedby": "infodice-restart-desc",
            onClick: () => {
              me || Te(!1);
            },
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 50,
              backgroundColor: "rgba(15, 23, 42, 0.6)",
              backdropFilter: "blur(4px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px"
            },
            children: /* @__PURE__ */ F(
              "div",
              {
                onClick: (h) => h.stopPropagation(),
                style: {
                  width: "100%",
                  maxWidth: "340px",
                  borderRadius: "16px",
                  backgroundColor: "#FFFFFF",
                  color: "#0F172A",
                  border: "1.5px solid rgba(15, 23, 42, 0.14)",
                  boxShadow: "0 20px 44px rgba(0, 0, 0, 0.32)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                  textAlign: "center"
                },
                children: [
                  /* @__PURE__ */ i(
                    "div",
                    {
                      style: {
                        width: "40px",
                        height: "40px",
                        margin: "0 auto",
                        borderRadius: "9999px",
                        backgroundColor: "#FEF2F2",
                        color: "#DC2626",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center"
                      },
                      children: /* @__PURE__ */ i(on, {})
                    }
                  ),
                  /* @__PURE__ */ i(
                    "h3",
                    {
                      id: "infodice-restart-title",
                      style: {
                        margin: 0,
                        fontSize: "16px",
                        fontWeight: 700,
                        color: "#0F172A"
                      },
                      children: "Delete customisation?"
                    }
                  ),
                  /* @__PURE__ */ i(
                    "p",
                    {
                      id: "infodice-restart-desc",
                      style: {
                        margin: 0,
                        fontSize: "13px",
                        lineHeight: 1.45,
                        color: "#475569"
                      },
                      children: "This will delete your saved text and custom dice face images and return to the game menu."
                    }
                  ),
                  /* @__PURE__ */ F(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "8px",
                        marginTop: "4px"
                      },
                      children: [
                        /* @__PURE__ */ i(
                          "button",
                          {
                            type: "button",
                            disabled: me,
                            onClick: () => Te(!1),
                            style: {
                              padding: "8px 14px",
                              borderRadius: "8px",
                              border: "1px solid rgba(15, 23, 42, 0.16)",
                              backgroundColor: "#F8FAFC",
                              color: "#334155",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: me ? "not-allowed" : "pointer"
                            },
                            children: "No"
                          }
                        ),
                        /* @__PURE__ */ i(
                          "button",
                          {
                            type: "button",
                            disabled: me,
                            onClick: () => void gr(),
                            style: {
                              padding: "8px 14px",
                              borderRadius: "8px",
                              border: "none",
                              backgroundColor: me ? "#FCA5A5" : "#DC2626",
                              color: "#FFFFFF",
                              fontSize: "13px",
                              fontWeight: 600,
                              cursor: me ? "wait" : "pointer"
                            },
                            children: me ? "Deleting..." : "Yes"
                          }
                        )
                      ]
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  ) : /* @__PURE__ */ i(
    "div",
    {
      ref: wn,
      className: C,
      "aria-busy": "true",
      "aria-label": "InfoDice Interactive Stage",
      style: {
        position: "relative",
        width: e,
        height: t,
        overflow: "hidden",
        backgroundColor: kn,
        ...V
      }
    }
  );
}, un = {
  id: "infodice",
  name: "InfoDice Flash Movie",
  version: "1.0.0",
  description: "Interactive 3D InfoDice and unrolled card grid on the Modern Flash stage.",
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
    height: "100%"
  }
};
function ts(e) {
  const t = e.container, n = zr(t);
  let o = {
    ...un.defaultProps,
    ...e.props,
    onComplete: () => {
      var a;
      (a = e.onComplete) == null || a.call(e), e.dispatchEvent("flash:complete", { id: un.id });
    }
  };
  const r = (a) => {
    n.render(D.createElement(es, a));
  };
  return r(o), {
    play() {
      r(o);
    },
    pause() {
      r(o);
    },
    stop() {
      r(o);
    },
    destroy() {
      try {
        n.unmount();
      } catch (a) {
        console.warn("[InfoDiceMovie] Error during root unmount:", a);
      }
    },
    setProps(a) {
      o = {
        ...o,
        ...a
      }, r(o);
    }
  };
}
const ns = {
  manifest: un,
  mount: ts
};
var lo;
typeof window < "u" && ((lo = window.FlashPlayer) == null || lo.registerMovie(ns));
export {
  ns as default,
  ns as definition,
  un as manifest,
  ts as mount
};
