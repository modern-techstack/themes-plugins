const U = globalThis.__MODERN_FLASH_RUNTIME__;
if (!U)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var ie;
const h = ((ie = U.React) == null ? void 0 : ie.default) ?? U.React;
h.Children;
h.Component;
h.Fragment;
h.Profiler;
h.PureComponent;
h.StrictMode;
h.Suspense;
h.cloneElement;
h.createContext;
h.createElement;
h.createRef;
h.forwardRef;
h.isValidElement;
h.lazy;
h.memo;
h.startTransition;
h.use;
h.useActionState;
const me = h.useCallback;
h.useContext;
h.useDebugValue;
h.useDeferredValue;
const H = h.useEffect;
h.useId;
h.useImperativeHandle;
h.useInsertionEffect;
h.useLayoutEffect;
h.useMemo;
h.useOptimistic;
h.useReducer;
const v = h.useRef, V = h.useState;
h.useSyncExternalStore;
h.useTransition;
h.version;
const $ = globalThis.__MODERN_FLASH_RUNTIME__;
if (!$)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var se;
const le = ((se = $.ReactDOMClient) == null ? void 0 : se.default) ?? $.ReactDOMClient, ke = le.createRoot;
le.hydrateRoot;
const ce = globalThis.__MODERN_FLASH_RUNTIME__;
if (!ce)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const K = ce.ReactJSXRuntime;
K.Fragment;
const e = K.jsx, l = K.jsxs, de = globalThis.__MODERN_FLASH_RUNTIME__;
if (!de)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const Le = de.gsap, B = Le;
let F = null, D = null, pe = !0;
function fe() {
  if (typeof window > "u") return null;
  if (!F) {
    const a = window.AudioContext || window.webkitAudioContext;
    if (a) {
      F = new a();
      const s = F.createDynamicsCompressor();
      s.threshold.setValueAtTime(-10, F.currentTime), s.knee.setValueAtTime(8, F.currentTime), s.ratio.setValueAtTime(4, F.currentTime), s.attack.setValueAtTime(3e-3, F.currentTime), s.release.setValueAtTime(0.2, F.currentTime), s.connect(F.destination), D = F.createGain(), D.gain.setValueAtTime(0, F.currentTime), D.connect(s);
    }
  }
  return F && F.state === "suspended" && F.resume().catch(() => {
  }), F;
}
function we(a, s = 3) {
  const r = a.sampleRate * s, o = a.createBuffer(1, r, a.sampleRate), d = o.getChannelData(0);
  let u = 0;
  for (let p = 0; p < r; p++) {
    const n = Math.random() * 2 - 1;
    u = (u + 0.02 * n) / 1.02, d[p] = u * 3.5;
  }
  return o;
}
function Me() {
  const a = fe();
  if (!a || !D || pe) return;
  const s = a.currentTime, r = 0.16, o = a.createOscillator(), d = a.createGain(), u = a.createBiquadFilter();
  o.type = "sawtooth", o.frequency.setValueAtTime(920, s), o.frequency.exponentialRampToValueAtTime(75, s + r), u.type = "lowpass", u.frequency.setValueAtTime(2400, s), u.frequency.exponentialRampToValueAtTime(260, s + r), d.gain.setValueAtTime(0.55, s), d.gain.exponentialRampToValueAtTime(1e-3, s + r), o.connect(u), u.connect(d), d.connect(D), o.start(s), o.stop(s + r);
}
function Ce(a = 0) {
  const s = fe();
  if (!s || !D || pe) return;
  const r = s.currentTime, o = 0.85, d = s.createOscillator(), u = s.createGain();
  d.type = "sine", d.frequency.setValueAtTime(145, r), d.frequency.exponentialRampToValueAtTime(28, r + 0.42), u.gain.setValueAtTime(0.9, r), u.gain.exponentialRampToValueAtTime(1e-3, r + 0.48), d.connect(u);
  const p = we(s, o), n = s.createBufferSource();
  n.buffer = p;
  const c = s.createBiquadFilter();
  c.type = "lowpass", c.Q.setValueAtTime(1.8, r), c.frequency.setValueAtTime(1800, r), c.frequency.exponentialRampToValueAtTime(110, r + o);
  const k = s.createGain();
  if (k.gain.setValueAtTime(0.95, r), k.gain.exponentialRampToValueAtTime(2e-3, r + o), n.connect(c), c.connect(k), typeof s.createStereoPanner == "function") {
    const m = s.createStereoPanner();
    m.pan.setValueAtTime(Math.max(-1, Math.min(1, a)), r), u.connect(m), k.connect(m), m.connect(D);
  } else
    u.connect(D), k.connect(D);
  d.start(r), d.stop(r + 0.5), n.start(r), n.stop(r + o);
}
const Fe = "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 L231.719826,93.0257201 Z M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 L232.110696,89 Z M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 L175.724742,132.41536 Z M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 L270,115 Z", be = [
  "M258.878016,41.1855427 L249.0453,75.8135012 L239,79 L251.824278,39.0621663 L256.099037,38 C258.66447,38.4244841 259.305107,39.4866503 258.878016,41.1855427 Z",
  "M231.719826,93.0257201 L233,99 L169.407124,68.4900767 C167.912787,67.636471 167.700545,66.5697039 168.340152,64.8634526 C170.047691,63.7966855 171.968433,63.7966855 173.035405,64.4371298 L231.719826,92.1740348 L231.719826,93.0257201 Z",
  "M232.110696,89 L204.239946,42.0162492 C203.591404,40.5285133 204.239946,39.4646147 206.400454,39.0398207 C208.560962,38.8274237 210.072929,39.4646147 211.154155,40.9533073 L236,81.9842013 L232.110696,89 Z",
  "M251,76.7899027 L297.188502,57.4255798 C299.113184,56.5742429 301.252467,57 303.388863,58.7021063 C305.100867,60.6173749 305.100867,61.8939014 303.388863,62.9578331 L265.968247,79.7681454 L267.678326,80.4068874 L331.187036,93.8128098 C334.395479,94.6641467 336.534763,96.3668205 337.175682,98.9198735 C337.601999,101.686479 336.106521,102.750411 332.470798,102.111669 L279.439091,91.0462044 L339.741282,130.412635 C343.590644,132.965688 345.087084,135.732293 343.162403,138.925046 C341.880565,141.691651 338.886723,141.691651 334.610081,138.925046 L281.149171,102.750411 L280.936493,97.8559418 C279.011812,89.5570831 274.734208,84.0248298 267.678326,80.4068874 L265.112726,79.7681454 L265.968247,79.7681454 C262.759803,78.279024 258.697763,77.2141347 254.206519,76.7889451 L251,76.7889451 L251,76.7899027 Z",
  "M175.724742,132.41536 L236.436658,104 C239.665933,108.736216 244.186724,112.395183 250,114.547744 L184.767293,147.484258 C178.954017,150.282975 174.648317,149.205725 171.419042,144.254447 C168.620918,138.873044 169.912435,134.998046 175.724742,132.41536 Z",
  "M318.081668,177.354452 C313.747999,179.084896 310.278528,177.354452 307.02852,171.94499 L273,113.737032 C276.90157,111.573247 279.936016,108.32757 281.020653,104 L320.032453,166.750737 C323.284412,172.1602 322.417288,175.406851 318.081668,177.354452 Z",
  "M270,115 L254.655035,182.10175 C253.163603,188.357886 249.327123,190.516413 243.360436,187.927734 C237.179865,185.337113 234.835775,181.455065 236.540132,175.412548 L254.016261,115 L259.982948,116.078778 L270,115 Z"
];
function Ee() {
  return /* @__PURE__ */ l("g", { "data-part": "starfield-static", children: [
    /* @__PURE__ */ e("rect", { x: "-360", y: "-220", width: "1360", height: "800", fill: "url(#earthSkyGrad)" }),
    /* @__PURE__ */ e(
      "ellipse",
      {
        cx: "320",
        cy: "340",
        rx: "620",
        ry: "150",
        fill: "url(#horizonGlow)",
        opacity: "0.7"
      }
    ),
    /* @__PURE__ */ l("g", { "data-part": "backdrop-far", children: [
      /* @__PURE__ */ l("g", { fill: "#53A89E", stroke: "#113A38", strokeWidth: "1.2", opacity: "0.75", children: [
        /* @__PURE__ */ e("path", { d: "M -60,255 L 150,255 C 145,243 130,238 118,243 C 110,226 84,225 74,239 C 60,226 32,230 25,244 C 10,238 -10,242 -18,249 C -32,245 -50,248 -60,255 Z" }),
        /* @__PURE__ */ e("path", { d: "M 410,232 L 700,232 C 690,218 672,216 658,222 C 646,200 612,198 598,216 C 580,202 548,205 538,220 C 520,212 496,216 486,224 C 468,216 432,220 410,232 Z" }),
        /* @__PURE__ */ e("path", { d: "M 470,130 L 660,130 C 652,121 638,119 628,124 C 618,112 595,112 586,123 C 570,118 552,122 544,127 C 524,122 492,124 470,130 Z", opacity: "0.55" }),
        /* @__PURE__ */ e("path", { d: "M -20,112 L 160,112 C 150,104 138,103 128,107 C 116,96 94,97 84,106 C 68,100 44,103 34,109 C 16,105 -6,107 -20,112 Z", opacity: "0.5" })
      ] }),
      /* @__PURE__ */ l("g", { fill: "#195957", stroke: "#0C2E2D", strokeWidth: "1.2", children: [
        /* @__PURE__ */ e("path", { d: "M -80,380 L -80,295 L -48,295 L -48,275 L -22,275 L -22,292 L 6,292 L 6,262 L 32,262 L 32,285 L 58,285 L 58,250 L 82,250 L 82,300 L 110,300 L 110,380 Z" }),
        /* @__PURE__ */ e("path", { d: "M 470,380 L 470,305 L 496,305 L 496,274 L 522,274 L 522,290 L 548,290 L 548,254 L 574,254 L 574,268 L 598,268 L 598,242 L 622,242 L 622,286 L 654,286 L 654,265 L 700,265 L 700,380 Z" }),
        /* @__PURE__ */ e("line", { x1: "610", y1: "242", x2: "610", y2: "220", stroke: "#0C2E2D", strokeWidth: "1.4" }),
        /* @__PURE__ */ e("line", { x1: "70", y1: "250", x2: "70", y2: "232", stroke: "#0C2E2D", strokeWidth: "1.4" })
      ] })
    ] }),
    /* @__PURE__ */ e("g", { "data-part": "backdrop-mid", children: /* @__PURE__ */ l("g", { transform: "translate(168, 128)", stroke: "#0B2625", strokeWidth: "1.6", strokeLinejoin: "round", children: [
      /* @__PURE__ */ e("line", { x1: "64", y1: "14", x2: "64", y2: "-10", stroke: "#0B2625", strokeWidth: "1.6" }),
      /* @__PURE__ */ e("line", { x1: "88", y1: "20", x2: "88", y2: "4", stroke: "#0B2625", strokeWidth: "1.4" }),
      /* @__PURE__ */ e("polygon", { points: "52,14 96,14 96,36 52,36", fill: "#2A7B76" }),
      /* @__PURE__ */ e("polygon", { points: "36,24 52,14 52,36 36,42", fill: "#184C4A" }),
      /* @__PURE__ */ e("polygon", { points: "32,32 106,32 106,150 32,150", fill: "#2F8680" }),
      /* @__PURE__ */ e("polygon", { points: "10,48 32,32 32,150 10,164", fill: "#184F4C" }),
      /* @__PURE__ */ e("polygon", { points: "106,42 126,52 126,156 106,150", fill: "#226863" }),
      /* @__PURE__ */ e("line", { x1: "44", y1: "36", x2: "44", y2: "148", stroke: "#113836", strokeWidth: "1.1" }),
      /* @__PURE__ */ e("line", { x1: "94", y1: "36", x2: "94", y2: "148", stroke: "#113836", strokeWidth: "1.1" }),
      /* @__PURE__ */ e("line", { x1: "21", y1: "42", x2: "21", y2: "156", stroke: "#0F302E", strokeWidth: "1" }),
      /* @__PURE__ */ e("polygon", { points: "-24,158 148,158 164,256 -40,256", fill: "#26736E" }),
      /* @__PURE__ */ e("polygon", { points: "-40,174 -24,158 -24,256 -48,256", fill: "#133F3D" }),
      /* @__PURE__ */ e("polygon", { points: "148,158 168,172 178,256 164,256", fill: "#1A5451" }),
      /* @__PURE__ */ e("rect", { x: "50", y: "168", width: "38", height: "72", fill: "#154745" }),
      /* @__PURE__ */ e("line", { x1: "60", y1: "170", x2: "60", y2: "238", stroke: "#0B2625", strokeWidth: "1.2" }),
      /* @__PURE__ */ e("line", { x1: "69", y1: "170", x2: "69", y2: "238", stroke: "#0B2625", strokeWidth: "1.2" }),
      /* @__PURE__ */ e("line", { x1: "78", y1: "170", x2: "78", y2: "238", stroke: "#0B2625", strokeWidth: "1.2" }),
      /* @__PURE__ */ l("g", { transform: "translate(45, 52)", children: [
        /* @__PURE__ */ e(
          "rect",
          {
            x: "0",
            y: "0",
            width: "48",
            height: "52",
            rx: "6",
            fill: "#17615D",
            stroke: "#D8F3DC",
            strokeWidth: "2.4",
            filter: "url(#kiEmblemGlow)"
          }
        ),
        /* @__PURE__ */ e(
          "rect",
          {
            x: "4",
            y: "4",
            width: "40",
            height: "44",
            rx: "3",
            fill: "#1E7B75",
            stroke: "none"
          }
        ),
        /* @__PURE__ */ e(
          "path",
          {
            d: "M 10,12 L 15,12 L 15,24 L 24,12 L 30,12 L 20,25 L 30,40 L 24,40 L 15,27 L 15,40 L 10,40 Z",
            fill: "#EAF7E4",
            stroke: "none"
          }
        ),
        /* @__PURE__ */ e("rect", { x: "33", y: "12", width: "5", height: "28", fill: "#EAF7E4", stroke: "none" })
      ] })
    ] }) }),
    /* @__PURE__ */ l("g", { "data-part": "backdrop-near", opacity: "0.65", children: [
      /* @__PURE__ */ e(
        "path",
        {
          d: "M -90,322 L 95,322 C 86,308 66,306 52,312 C 38,295 8,296 -4,310 C -24,302 -56,305 -90,322 Z",
          fill: "#6FC2B5",
          stroke: "#123D3B",
          strokeWidth: "1.3"
        }
      ),
      /* @__PURE__ */ e(
        "path",
        {
          d: "M 455,330 L 730,330 C 710,312 678,310 658,318 C 640,298 604,300 588,315 C 566,306 534,310 518,320 C 498,314 472,318 455,330 Z",
          fill: "#6FC2B5",
          stroke: "#123D3B",
          strokeWidth: "1.3"
        }
      )
    ] })
  ] });
}
function Ae({ type: a, hitFlash: s = !1 }) {
  const r = s ? "#FFF3D6" : "#256E6A", o = s ? "#FFD166" : "#133F3D", d = s ? "#FFFFFF" : "#45A097", u = "#092221", p = "#FFD166", n = "#FF5A1F";
  return a === "tie" ? /* @__PURE__ */ l("g", { stroke: u, strokeWidth: "1.6", strokeLinejoin: "round", strokeLinecap: "round", children: [
    /* @__PURE__ */ e("polygon", { points: "-28,-22 -16,-26 -14,26 -28,22 -33,0", fill: o }),
    /* @__PURE__ */ e("polygon", { points: "-26,-18 -18,-21 -17,21 -26,18 -30,0", fill: "#0F3130", strokeWidth: "1" }),
    /* @__PURE__ */ e("line", { x1: "-30", y1: "0", x2: "-17", y2: "0", stroke: d, strokeWidth: "1" }),
    /* @__PURE__ */ e("line", { x1: "-26", y1: "-18", x2: "-17", y2: "0", stroke: d, strokeWidth: "0.9" }),
    /* @__PURE__ */ e("line", { x1: "-26", y1: "18", x2: "-17", y2: "0", stroke: d, strokeWidth: "0.9" }),
    /* @__PURE__ */ e("polygon", { points: "28,-22 16,-26 14,26 28,22 33,0", fill: o }),
    /* @__PURE__ */ e("polygon", { points: "26,-18 18,-21 17,21 26,18 30,0", fill: "#0F3130", strokeWidth: "1" }),
    /* @__PURE__ */ e("line", { x1: "30", y1: "0", x2: "17", y2: "0", stroke: d, strokeWidth: "1" }),
    /* @__PURE__ */ e("line", { x1: "26", y1: "-18", x2: "17", y2: "0", stroke: d, strokeWidth: "0.9" }),
    /* @__PURE__ */ e("line", { x1: "26", y1: "18", x2: "17", y2: "0", stroke: d, strokeWidth: "0.9" }),
    /* @__PURE__ */ e("rect", { x: "-17", y: "-3", width: "34", height: "6", fill: r }),
    /* @__PURE__ */ e("circle", { cx: "0", cy: "0", r: "11", fill: r }),
    /* @__PURE__ */ e("path", { d: "M -8,-7 A 10,10 0 0 1 8,-7", fill: "none", stroke: d, strokeWidth: "1.4" }),
    /* @__PURE__ */ e("circle", { cx: "0", cy: "0", r: "5.5", fill: n }),
    /* @__PURE__ */ e("circle", { cx: "0", cy: "0", r: "3", fill: p, stroke: "none" }),
    /* @__PURE__ */ e("line", { x1: "-5", y1: "0", x2: "5", y2: "0", stroke: u, strokeWidth: "1" }),
    /* @__PURE__ */ e("line", { x1: "0", y1: "-5", x2: "0", y2: "5", stroke: u, strokeWidth: "1" })
  ] }) : a === "xwing" ? /* @__PURE__ */ l("g", { stroke: u, strokeWidth: "1.5", strokeLinejoin: "round", strokeLinecap: "round", children: [
    /* @__PURE__ */ e("ellipse", { cx: "-7", cy: "4", rx: "3.2", ry: "3.2", fill: n }),
    /* @__PURE__ */ e("ellipse", { cx: "7", cy: "4", rx: "3.2", ry: "3.2", fill: n }),
    /* @__PURE__ */ e("circle", { cx: "-7", cy: "4", r: "1.6", fill: p, stroke: "none" }),
    /* @__PURE__ */ e("circle", { cx: "7", cy: "4", r: "1.6", fill: p, stroke: "none" }),
    /* @__PURE__ */ e("polygon", { points: "-5,-2 -30,-18 -27,-22 -3,-5", fill: r }),
    /* @__PURE__ */ e("polygon", { points: "5,-2 30,-18 27,-22 3,-5", fill: r }),
    /* @__PURE__ */ e("polygon", { points: "-5,3 -30,18 -27,22 -3,6", fill: o }),
    /* @__PURE__ */ e("polygon", { points: "5,3 30,18 27,22 3,6", fill: o }),
    /* @__PURE__ */ e("line", { x1: "-30", y1: "-19", x2: "-33", y2: "-23", stroke: d, strokeWidth: "2" }),
    /* @__PURE__ */ e("line", { x1: "30", y1: "-19", x2: "33", y2: "-23", stroke: d, strokeWidth: "2" }),
    /* @__PURE__ */ e("line", { x1: "-30", y1: "19", x2: "-33", y2: "23", stroke: d, strokeWidth: "2" }),
    /* @__PURE__ */ e("line", { x1: "30", y1: "19", x2: "33", y2: "23", stroke: d, strokeWidth: "2" }),
    /* @__PURE__ */ e("polygon", { points: "0,-13 6,-2 4,9 -4,9 -6,-2", fill: d }),
    /* @__PURE__ */ e("polygon", { points: "0,-13 3,-2 2,7 -2,7 -3,-2", fill: r, strokeWidth: "1" }),
    /* @__PURE__ */ e("polygon", { points: "0,-7 3,-1 0,3 -3,-1", fill: "#0F3130" }),
    /* @__PURE__ */ e("line", { x1: "-1", y1: "-5", x2: "1", y2: "-1", stroke: p, strokeWidth: "1" })
  ] }) : /* @__PURE__ */ l("g", { stroke: u, strokeWidth: "1.5", strokeLinejoin: "round", strokeLinecap: "round", children: [
    /* @__PURE__ */ e("polygon", { points: "-3,7 0,18 3,7", fill: n, stroke: "none", opacity: "0.9" }),
    /* @__PURE__ */ e("polygon", { points: "-1.5,7 0,14 1.5,7", fill: p, stroke: "none" }),
    /* @__PURE__ */ e("polygon", { points: "0,-6 -32,9 -28,13 -5,5", fill: o }),
    /* @__PURE__ */ e("polygon", { points: "0,-6 32,9 28,13 5,5", fill: r }),
    /* @__PURE__ */ e("polygon", { points: "-3,4 -11,12 -7,13 -2,7", fill: o }),
    /* @__PURE__ */ e("polygon", { points: "3,4 11,12 7,13 2,7", fill: r }),
    /* @__PURE__ */ e("polygon", { points: "0,-16 5,0 3,8 -3,8 -5,0", fill: d }),
    /* @__PURE__ */ e("line", { x1: "0", y1: "-4", x2: "0", y2: "7", stroke: u, strokeWidth: "1.6" }),
    /* @__PURE__ */ e("ellipse", { cx: "0", cy: "-5", rx: "2.3", ry: "4.5", fill: "#0F3130" }),
    /* @__PURE__ */ e("circle", { cx: "0", cy: "-6", r: "1.2", fill: p, stroke: "none" })
  ] });
}
const Se = [-2.6, -1.9, -1.1, -0.35, 0.45, 1.25, 2.1, 2.85];
function Te({ progress: a, scale: s, seed: r }) {
  const o = Math.max(0, Math.min(1, a)), d = Math.max(0.45, s), u = o < 0.22 ? 0.3 + o / 0.22 * 1.05 : 1.35 - (o - 0.22) / 0.78 * 0.45, p = o < 0.55 ? 1 : Math.max(0, 1 - (o - 0.55) / 0.45), n = o < 0.2 ? o / 0.2 : Math.max(0, 1 - (o - 0.2) / 0.8);
  return /* @__PURE__ */ l("g", { transform: `scale(${d.toFixed(3)})`, pointerEvents: "none", children: [
    o < 0.55 && /* @__PURE__ */ e(
      "circle",
      {
        cx: "0",
        cy: "0",
        r: 12 + o * 110,
        fill: "none",
        stroke: "#FFD166",
        strokeWidth: Math.max(0.8, 3.5 * (1 - o / 0.55)),
        opacity: Math.max(0, 0.85 * (1 - o / 0.55))
      }
    ),
    /* @__PURE__ */ e("g", { opacity: n * 0.9, fill: "#123836", stroke: "#081E1D", strokeWidth: "1.4", children: [0, 1, 2, 3, 4].map((c) => {
      const k = (c * 1.25 + r) % (Math.PI * 2), m = 10 + o * (28 + c % 2 * 14), z = Math.cos(k) * m, I = Math.sin(k) * m - o * 10, _ = 8 + Math.sin(o * Math.PI) * 9;
      return /* @__PURE__ */ e("circle", { cx: z, cy: I, r: _ }, `smoke-${c}`);
    }) }),
    p > 0.02 && /* @__PURE__ */ l(
      "g",
      {
        transform: `scale(${u.toFixed(3)}) rotate(${r * 37 % 360})`,
        opacity: p,
        children: [
          /* @__PURE__ */ e(
            "polygon",
            {
              points: "0,-48 9,-22 30,-38 20,-15 48,-16 24,-2 44,18 19,12 26,40 7,22 -4,46 -11,20 -36,34 -20,12 -46,6 -22,-6 -38,-28 -14,-19",
              fill: "#E84A1A",
              stroke: "#092221",
              strokeWidth: "1.8",
              strokeLinejoin: "round"
            }
          ),
          /* @__PURE__ */ e(
            "polygon",
            {
              points: "0,-34 8,-16 23,-26 15,-10 34,-8 17,2 30,16 13,10 16,29 4,15 -5,32 -9,14 -26,22 -14,7 -32,2 -15,-6 -26,-20 -10,-13",
              fill: "#FF7B25"
            }
          ),
          /* @__PURE__ */ e(
            "polygon",
            {
              points: "0,-20 6,-9 15,-14 9,-5 20,-2 10,3 16,12 7,7 8,18 2,9 -4,19 -6,8 -16,12 -8,4 -18,0 -8,-4 -14,-13 -5,-8",
              fill: "#FFD166"
            }
          ),
          o < 0.25 && /* @__PURE__ */ e(
            "circle",
            {
              cx: "0",
              cy: "0",
              r: 16 * (1 - o / 0.25),
              fill: "#FFFFFF",
              opacity: 1 - o / 0.25
            }
          )
        ]
      }
    ),
    /* @__PURE__ */ e("g", { opacity: Math.max(0, 1 - o * 0.9), children: Se.map((c, k) => {
      const m = c + r % 5 * 0.15, z = 38 + k % 3 * 22, I = Math.cos(m) * o * z, _ = Math.sin(m) * o * z + o * o * 14, P = o * (k % 2 === 0 ? 320 : -280) + k * 45;
      return /* @__PURE__ */ e(
        "polygon",
        {
          points: "-4,-2 4,-1 2,3 -3,2",
          fill: k % 3 === 0 ? "#FF7B25" : "#256E6A",
          stroke: "#092221",
          strokeWidth: "1",
          transform: `translate(${I.toFixed(1)}, ${_.toFixed(1)}) rotate(${P.toFixed(0)})`
        },
        `debris-${k}`
      );
    }) })
  ] });
}
const ne = ["tie", "xwing", "raider"], ve = 3;
function N(a, s = 0.08) {
  const r = ne[a % ne.length];
  return {
    id: a,
    type: r,
    worldX: (Math.random() - 0.5) * 400,
    worldY: (Math.random() - 0.5) * 180 - 20,
    z: s,
    speed: 0.14 + Math.random() * 0.1,
    driftPhase: Math.random() * Math.PI * 2,
    driftAmp: 18 + Math.random() * 24,
    hp: r === "xwing" ? 2 : 1,
    hitFlashUntil: 0
  };
}
function X(a, s) {
  const r = 0.45 + a.z * 0.75, o = Math.sin(a.driftPhase) * a.driftAmp, d = Math.cos(a.driftPhase * 0.7) * (a.driftAmp * 0.35), u = 320 + (a.worldX + o - s.x) * r, p = 165 + (a.worldY + d - s.y) * r, n = 0.16 + Math.pow(a.z, 1.55) * 1.15, c = Math.cos(a.driftPhase) * 14, k = a.z < 0.12 ? a.z / 0.12 : a.z > 0.96 ? Math.max(0, (1.08 - a.z) / 0.12) : 1, m = Math.max(18, 28 * n);
  return { screenX: u, screenY: p, scale: n, bank: c, opacity: k, hitRadius: m };
}
function De({
  width: a = "100%",
  height: s = "100%",
  color: r = "#99F6E4",
  className: o,
  style: d,
  showLogo: u = !1
}) {
  const p = v(null), [n, c] = V({
    up: !1,
    down: !1,
    left: !1,
    right: !1,
    space: !1
  }), [k, m] = V({
    up: !1,
    down: !1,
    left: !1,
    right: !1,
    space: !1
  }), [z, I] = V(!1), _ = v(null), P = v(n);
  P.current = n;
  const ue = v(4), T = v({ x: 0, y: 0 }), R = v({ vx: 0, vy: 0 }), [O, ye] = V({ x: 0, y: 0 }), [G, J] = V(() => [
    N(1, 0.18),
    N(2, 0.42),
    N(3, 0.66)
  ]), Q = v(G);
  Q.current = G;
  const [Z, ee] = V(null), q = v(null), [xe, te] = V([]), ge = v(1);
  H(() => {
    let t = 0, x = performance.now();
    const i = (f) => {
      const y = Math.min((f - x) / 1e3, 0.05);
      x = f;
      const b = P.current, A = (b.right ? 1 : 0) - (b.left ? 1 : 0), g = (b.down ? 1 : 0) - (b.up ? 1 : 0), L = 780, E = 280, S = 190, W = Math.exp(-8 * y);
      if (R.current.vx = A !== 0 ? Math.max(-E, Math.min(E, R.current.vx + A * L * y)) : R.current.vx * W, R.current.vy = g !== 0 ? Math.max(-S, Math.min(S, R.current.vy + g * L * y)) : R.current.vy * W, T.current.x = Math.max(-240, Math.min(240, T.current.x + R.current.vx * y)), T.current.y = Math.max(-120, Math.min(120, T.current.y + R.current.vy * y)), ye({ x: T.current.x, y: T.current.y }), p.current) {
        const M = T.current.x, w = T.current.y, C = p.current.querySelector('[data-part="backdrop-far"]'), oe = p.current.querySelector('[data-part="backdrop-mid"]'), re = p.current.querySelector('[data-part="backdrop-near"]');
        C && B.set(C, { x: -M * 0.16, y: -w * 0.12 }), oe && B.set(oe, { x: -M * 0.36, y: -w * 0.24, rotation: A * -1.4, transformOrigin: "50% 80%" }), re && B.set(re, { x: -M * 0.55, y: -w * 0.35 });
      }
      J((M) => {
        const w = M.map((C) => ({
          ...C,
          z: C.z + C.speed * y,
          driftPhase: C.driftPhase + y * 1.4
        })).filter((C) => C.z < 1.08);
        for (; w.length < ve; ) {
          const C = ue.current++;
          w.push(N(C, 0.06 + Math.random() * 0.06));
        }
        return w;
      }), te(
        (M) => M.length === 0 ? M : M.map((w) => ({ ...w, progress: w.progress + y / 0.72 })).filter((w) => w.progress < 1)
      ), t = requestAnimationFrame(i);
    };
    return t = requestAnimationFrame(i), () => cancelAnimationFrame(t);
  }, []);
  const j = me(() => {
    Me(), I(!0);
    const t = P.current, x = 320 + (t.left && !t.right ? -26 : t.right && !t.left ? 26 : 0), i = 180 + (t.up && !t.down ? -18 : t.down && !t.up ? 18 : 0), f = T.current, y = performance.now();
    let b = null, A = 1 / 0;
    for (const g of Q.current) {
      const L = X(g, f), E = Math.hypot(L.screenX - x, L.screenY - i);
      E <= L.hitRadius + 14 && E < A && (A = E, b = { enemy: g, x: L.screenX, y: L.screenY });
    }
    if (b) {
      const { enemy: g, x: L, y: E } = b;
      ee({ x: L, y: E }), q.current && window.clearTimeout(q.current), q.current = window.setTimeout(() => ee(null), 160);
      const S = g.hp - 1 <= 0;
      if (J(
        (W) => W.flatMap((M) => {
          if (M.id !== g.id) return [M];
          const w = M.hp - 1;
          return w <= 0 ? [] : [{ ...M, hp: w, hitFlashUntil: y + 130 }];
        })
      ), S) {
        const W = Math.sin(g.driftPhase) * g.driftAmp, M = Math.cos(g.driftPhase * 0.7) * (g.driftAmp * 0.35), w = ge.current++;
        if (te((C) => [
          ...C,
          {
            id: w,
            worldX: g.worldX + W,
            worldY: g.worldY + M,
            z: g.z,
            progress: 0,
            seed: g.id * 17 + w
          }
        ]), Ce((L - 320) / 320), p.current) {
          const C = p.current.querySelector('[data-part="hud-assembly"]');
          C && B.fromTo(
            C,
            { x: (Math.random() > 0.5 ? 1 : -1) * 5, y: -4 },
            { x: 0, y: 0, duration: 0.28, ease: "elastic.out(1, 0.4)" }
          );
        }
      }
    }
    if (p.current) {
      const g = p.current.querySelector('[data-part="bracket-left"]'), L = p.current.querySelector('[data-part="bracket-right"]');
      g && L && B.fromTo(
        [g, L],
        { scale: 0.78, transformOrigin: "50% 50%" },
        { scale: 1, transformOrigin: "50% 50%", duration: 0.22, ease: "back.out(2.5)" }
      );
    }
    _.current && window.clearTimeout(_.current), _.current = window.setTimeout(() => {
      I(!1);
    }, 150);
  }, []);
  H(() => {
    const t = (i) => {
      var f;
      ["INPUT", "TEXTAREA"].includes((f = i.target) == null ? void 0 : f.tagName) || (i.code === "Space" ? (i.preventDefault(), c((y) => ({ ...y, space: !0 })), j()) : i.code === "ArrowUp" || i.code === "KeyW" ? (i.preventDefault(), c((y) => ({ ...y, up: !0 }))) : i.code === "ArrowDown" || i.code === "KeyS" ? (i.preventDefault(), c((y) => ({ ...y, down: !0 }))) : i.code === "ArrowLeft" || i.code === "KeyA" ? (i.preventDefault(), c((y) => ({ ...y, left: !0 }))) : (i.code === "ArrowRight" || i.code === "KeyD") && (i.preventDefault(), c((y) => ({ ...y, right: !0 }))));
    }, x = (i) => {
      i.code === "Space" ? c((f) => ({ ...f, space: !1 })) : i.code === "ArrowUp" || i.code === "KeyW" ? c((f) => ({ ...f, up: !1 })) : i.code === "ArrowDown" || i.code === "KeyS" ? c((f) => ({ ...f, down: !1 })) : i.code === "ArrowLeft" || i.code === "KeyA" ? c((f) => ({ ...f, left: !1 })) : (i.code === "ArrowRight" || i.code === "KeyD") && c((f) => ({ ...f, right: !1 }));
    };
    return window.addEventListener("keydown", t), window.addEventListener("keyup", x), () => {
      window.removeEventListener("keydown", t), window.removeEventListener("keyup", x);
    };
  }, [j]), H(() => {
    if (!p.current) return;
    const t = p.current.querySelector('[data-part="reticle"]'), x = p.current.querySelector('[data-part="pitch-ladder"]'), i = p.current.querySelector('[data-part="telemetry-pitch"]'), f = p.current.querySelector('[data-part="telemetry-azimuth"]'), y = p.current.querySelector('[data-part="telemetry-velocity"]'), b = p.current.querySelector('[data-part="telemetry-gforce"]');
    let A = 0, g = 0;
    n.left && !n.right ? (A = -26, g = -7.5, f && (f.textContent = "AZM -018.5° // VEC: L-BANK")) : n.right && !n.left ? (A = 26, g = 7.5, f && (f.textContent = "AZM +018.5° // VEC: R-BANK")) : f && (f.textContent = "AZM +000.0° // VEC: HOLD");
    let L = 0, E = 0;
    n.up && !n.down ? (L = -18, E = 16, i && (i.textContent = "PCH +10.0° // ELEV: CLMB")) : n.down && !n.up ? (L = 18, E = -16, i && (i.textContent = "PCH -10.0° // ELEV: DIVE")) : i && (i.textContent = "PCH +00.0° // ELEV: LVL");
    const S = n.left || n.right || n.up || n.down;
    y && (y.textContent = S ? "VEL 0.65c // THR 45%" : "VEL 0.00c // THR 0%"), b && (b.textContent = S ? "ACC +1.4G" : "ACC +0.0G"), t && B.to(t, {
      x: A,
      y: L,
      rotation: g,
      transformOrigin: "50% 50%",
      duration: S ? 0.22 : 0.35,
      ease: S ? "power2.out" : "sine.out"
    }), x && B.to(x, {
      y: E,
      transformOrigin: "50% 50%",
      duration: S ? 0.22 : 0.35,
      ease: S ? "power2.out" : "sine.out"
    });
  }, [n]), H(() => {
    if (!p.current) return;
    const t = p.current.querySelector('[data-part="reticle"]');
    t && B.set(t, {
      scale: 1,
      transformOrigin: "50% 50%",
      x: 0,
      y: 0,
      rotation: 0
    });
  }, []);
  const Y = (t) => {
    const x = n[t], i = k[t];
    return {
      pointerEvents: "auto",
      minWidth: t === "up" || t === "down" ? 56 : 44,
      minHeight: 32,
      padding: "4px 8px",
      fontFamily: "inherit",
      fontSize: "10px",
      fontWeight: 700,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: x || i ? "#ffffff" : "#94a3b8",
      backgroundColor: x ? "#15868F" : i ? "rgba(30, 41, 59, 0.95)" : "rgba(15, 23, 42, 0.85)",
      border: x ? "2px solid #38bdf8" : i ? "2px solid #4C979C" : "2px solid #334155",
      boxShadow: x ? "0 0 10px rgba(56, 189, 248, 0.7), inset 1px 1px 2px rgba(0,0,0,0.5)" : i ? "0 0 6px rgba(76, 151, 156, 0.4)" : "2px 2px 0px 0px #1e293b",
      transform: x ? "scale(0.92)" : "scale(1)",
      borderRadius: 4,
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      userSelect: "none",
      transition: "background-color 0.08s, border-color 0.08s, box-shadow 0.08s, transform 0.08s"
    };
  };
  return /* @__PURE__ */ l(
    "div",
    {
      ref: p,
      className: o,
      "data-movieclip": "starfighter",
      style: {
        position: "relative",
        width: a,
        height: s,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        userSelect: "none",
        overflow: "hidden",
        background: "#19615E",
        ...d
      },
      children: [
        /* @__PURE__ */ l(
          "svg",
          {
            viewBox: "0 0 640 360",
            preserveAspectRatio: "xMidYMid slice",
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
              overflow: "hidden",
              pointerEvents: "none"
            },
            "aria-hidden": "true",
            children: [
              /* @__PURE__ */ l("defs", { children: [
                /* @__PURE__ */ l("linearGradient", { id: "earthSkyGrad", x1: "0%", y1: "0%", x2: "0%", y2: "100%", children: [
                  /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#144D4B" }),
                  /* @__PURE__ */ e("stop", { offset: "55%", stopColor: "#247B76" }),
                  /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#4EA79B" })
                ] }),
                /* @__PURE__ */ l("radialGradient", { id: "horizonGlow", cx: "50%", cy: "60%", r: "60%", children: [
                  /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#85D7C6", stopOpacity: "0.55" }),
                  /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#4EA79B", stopOpacity: "0" })
                ] }),
                /* @__PURE__ */ l("filter", { id: "kiEmblemGlow", x: "-30%", y: "-30%", width: "160%", height: "160%", children: [
                  /* @__PURE__ */ e("feGaussianBlur", { in: "SourceGraphic", stdDeviation: "2.5", result: "blur" }),
                  /* @__PURE__ */ l("feMerge", { children: [
                    /* @__PURE__ */ e("feMergeNode", { in: "blur" }),
                    /* @__PURE__ */ e("feMergeNode", { in: "SourceGraphic" })
                  ] })
                ] }),
                /* @__PURE__ */ l("radialGradient", { id: "cockpitVignette", cx: "50%", cy: "50%", r: "68%", children: [
                  /* @__PURE__ */ e("stop", { offset: "0%", stopColor: "#0D3B39", stopOpacity: "0" }),
                  /* @__PURE__ */ e("stop", { offset: "72%", stopColor: "#072221", stopOpacity: "0.32" }),
                  /* @__PURE__ */ e("stop", { offset: "100%", stopColor: "#031212", stopOpacity: "0.78" })
                ] })
              ] }),
              /* @__PURE__ */ e(Ee, {}),
              /* @__PURE__ */ e(
                "rect",
                {
                  x: "-640",
                  y: "-140",
                  width: "2560",
                  height: "640",
                  fill: "url(#cockpitVignette)",
                  pointerEvents: "none"
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ l(
          "svg",
          {
            viewBox: "0 0 640 360",
            preserveAspectRatio: "xMidYMid meet",
            style: {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              display: "block",
              overflow: "visible",
              pointerEvents: "none",
              filter: "drop-shadow(0 1px 2px rgba(3, 20, 20, 0.85))"
            },
            "aria-label": "Starfighter Cockpit HUD & Dynamic Telemetry",
            children: [
              /* @__PURE__ */ e("defs", { children: /* @__PURE__ */ e("clipPath", { id: "starFighterLogoClip", children: /* @__PURE__ */ e("path", { d: Fe }) }) }),
              /* @__PURE__ */ l("g", { "data-part": "enemies-layer", children: [
                (() => {
                  const t = 320 + (n.left && !n.right ? -26 : n.right && !n.left ? 26 : 0), x = 180 + (n.up && !n.down ? -18 : n.down && !n.up ? 18 : 0), i = performance.now();
                  return [...G].sort((f, y) => f.z - y.z).map((f) => {
                    const { screenX: y, screenY: b, scale: A, bank: g, opacity: L, hitRadius: E } = X(f, O), S = Math.hypot(y - t, b - x) <= E + 14, W = i < f.hitFlashUntil;
                    return /* @__PURE__ */ l(
                      "g",
                      {
                        "data-enemy-id": f.id,
                        transform: `translate(${y.toFixed(1)}, ${b.toFixed(1)}) rotate(${g.toFixed(1)}) scale(${A.toFixed(3)})`,
                        opacity: L,
                        children: [
                          /* @__PURE__ */ e(Ae, { type: f.type, hitFlash: W }),
                          S && /* @__PURE__ */ e(
                            "polygon",
                            {
                              points: "0,-30 30,0 0,30 -30,0",
                              fill: "none",
                              stroke: "#FF6B1A",
                              strokeWidth: 2 / Math.max(A, 0.35),
                              strokeDasharray: "6 4",
                              opacity: "0.9"
                            }
                          )
                        ]
                      },
                      f.id
                    );
                  });
                })(),
                xe.map((t) => {
                  const x = 0.45 + t.z * 0.75, i = 320 + (t.worldX - O.x) * x, f = 165 + (t.worldY - O.y) * x, y = 0.35 + Math.pow(t.z, 1.4) * 1.25;
                  return /* @__PURE__ */ e(
                    "g",
                    {
                      transform: `translate(${i.toFixed(1)}, ${f.toFixed(1)})`,
                      children: /* @__PURE__ */ e(Te, { progress: t.progress, scale: y, seed: t.seed })
                    },
                    `explosion-${t.id}`
                  );
                }),
                Z && /* @__PURE__ */ l(
                  "g",
                  {
                    transform: `translate(${Z.x.toFixed(1)}, ${Z.y.toFixed(1)})`,
                    stroke: "#FFD166",
                    strokeWidth: "2.4",
                    strokeLinecap: "round",
                    children: [
                      /* @__PURE__ */ e("line", { x1: "-10", y1: "-10", x2: "-4", y2: "-4" }),
                      /* @__PURE__ */ e("line", { x1: "10", y1: "-10", x2: "4", y2: "-4" }),
                      /* @__PURE__ */ e("line", { x1: "-10", y1: "10", x2: "-4", y2: "4" }),
                      /* @__PURE__ */ e("line", { x1: "10", y1: "10", x2: "4", y2: "4" })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ e("g", { "data-part": "hud-assembly", children: /* @__PURE__ */ l("g", { "data-part": "reticle", children: [
                /* @__PURE__ */ l("g", { "data-part": "crosshairs", stroke: r, strokeWidth: "2.0", opacity: "0.75", children: [
                  /* @__PURE__ */ e("line", { x1: "320", y1: "40", x2: "320", y2: "76" }),
                  /* @__PURE__ */ e("line", { x1: "320", y1: "284", x2: "320", y2: "320" }),
                  /* @__PURE__ */ e("line", { x1: "180", y1: "180", x2: "216", y2: "180" }),
                  /* @__PURE__ */ e("line", { x1: "424", y1: "180", x2: "460", y2: "180" })
                ] }),
                /* @__PURE__ */ l("g", { "data-part": "pitch-ladder", stroke: r, strokeWidth: "1.8", opacity: "0.75", children: [
                  /* @__PURE__ */ e("path", { d: "M 276,120 L 302,120 L 302,126 M 338,126 L 338,120 L 364,120", fill: "none" }),
                  /* @__PURE__ */ e("text", { x: "268", y: "123", textAnchor: "end", fontSize: "10", fill: r, stroke: "none", fontWeight: "700", children: "+10" }),
                  /* @__PURE__ */ e("text", { x: "372", y: "123", textAnchor: "start", fontSize: "10", fill: r, stroke: "none", fontWeight: "700", children: "+10" }),
                  /* @__PURE__ */ e("line", { x1: "290", y1: "150", x2: "304", y2: "150" }),
                  /* @__PURE__ */ e("line", { x1: "336", y1: "150", x2: "350", y2: "150" }),
                  /* @__PURE__ */ e("line", { x1: "256", y1: "180", x2: "288", y2: "180", strokeDasharray: "6 3" }),
                  /* @__PURE__ */ e("line", { x1: "352", y1: "180", x2: "384", y2: "180", strokeDasharray: "6 3" }),
                  /* @__PURE__ */ e("text", { x: "246", y: "184", textAnchor: "end", fontSize: "10", fill: r, stroke: "none", fontWeight: "700", children: "00" }),
                  /* @__PURE__ */ e("text", { x: "394", y: "184", textAnchor: "start", fontSize: "10", fill: r, stroke: "none", fontWeight: "700", children: "00" }),
                  /* @__PURE__ */ e("line", { x1: "290", y1: "210", x2: "304", y2: "210", strokeDasharray: "3 3" }),
                  /* @__PURE__ */ e("line", { x1: "336", y1: "210", x2: "350", y2: "210", strokeDasharray: "3 3" }),
                  /* @__PURE__ */ e("path", { d: "M 276,240 L 302,240 L 302,234 M 338,234 L 338,240 L 364,240", strokeDasharray: "4 3", fill: "none" }),
                  /* @__PURE__ */ e("text", { x: "268", y: "244", textAnchor: "end", fontSize: "10", fill: r, stroke: "none", fontWeight: "700", children: "-10" }),
                  /* @__PURE__ */ e("text", { x: "372", y: "244", textAnchor: "start", fontSize: "10", fill: r, stroke: "none", fontWeight: "700", children: "-10" })
                ] }),
                z && /* @__PURE__ */ l("g", { "data-part": "laser-burst", pointerEvents: "none", children: [
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: "150",
                      y1: "348",
                      x2: "314",
                      y2: "184",
                      stroke: "#FF5A1F",
                      strokeWidth: "5",
                      strokeLinecap: "round",
                      opacity: "0.95"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: "150",
                      y1: "348",
                      x2: "314",
                      y2: "184",
                      stroke: "#FFD166",
                      strokeWidth: "2",
                      strokeLinecap: "round"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: "490",
                      y1: "348",
                      x2: "326",
                      y2: "184",
                      stroke: "#FF5A1F",
                      strokeWidth: "5",
                      strokeLinecap: "round",
                      opacity: "0.95"
                    }
                  ),
                  /* @__PURE__ */ e(
                    "line",
                    {
                      x1: "490",
                      y1: "348",
                      x2: "326",
                      y2: "184",
                      stroke: "#FFD166",
                      strokeWidth: "2",
                      strokeLinecap: "round"
                    }
                  ),
                  /* @__PURE__ */ e("circle", { cx: "320", cy: "180", r: "15", fill: "#FF5A1F", opacity: "0.65" }),
                  /* @__PURE__ */ e("circle", { cx: "320", cy: "180", r: "7", fill: "#FFD166", opacity: "0.95" }),
                  /* @__PURE__ */ e("circle", { cx: "320", cy: "180", r: "3", fill: "#FFFFFF" })
                ] }),
                (() => {
                  const t = 320 + (n.left && !n.right ? -26 : n.right && !n.left ? 26 : 0), x = 180 + (n.up && !n.down ? -18 : n.down && !n.up ? 18 : 0), i = G.some((f) => {
                    const y = X(f, O);
                    return Math.hypot(y.screenX - t, y.screenY - x) <= y.hitRadius + 14;
                  });
                  return /* @__PURE__ */ l(
                    "g",
                    {
                      "data-part": "target-brackets",
                      stroke: i ? "#FF6B1A" : r,
                      strokeWidth: "2.8",
                      fill: "none",
                      opacity: "0.95",
                      children: [
                        /* @__PURE__ */ e(
                          "path",
                          {
                            "data-part": "bracket-left",
                            d: "M 276,160 L 260,160 L 260,200 L 276,200"
                          }
                        ),
                        /* @__PURE__ */ e(
                          "path",
                          {
                            "data-part": "bracket-right",
                            d: "M 364,160 L 380,160 L 380,200 L 364,200"
                          }
                        )
                      ]
                    }
                  );
                })()
              ] }) }),
              u && /* @__PURE__ */ l("g", { "data-part": "emblem", transform: "translate(64, 66)", children: [
                be.map((t, x) => /* @__PURE__ */ e(
                  "path",
                  {
                    "data-part": `ray-${x + 1}`,
                    d: t,
                    fill: r,
                    style: {
                      transformOrigin: "256px 114px"
                    }
                  },
                  x
                )),
                /* @__PURE__ */ e("g", { clipPath: "url(#starFighterLogoClip)", children: /* @__PURE__ */ e(
                  "rect",
                  {
                    "data-part": "beam",
                    x: "120",
                    y: "20",
                    width: "80",
                    height: "190",
                    fill: "url(#starFighterBeamGrad)",
                    transform: "skewX(-28)",
                    opacity: "0"
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            "data-part": "hud-top",
            style: {
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-start",
              padding: "16px 20px",
              pointerEvents: "none",
              boxSizing: "border-box",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: r,
              userSelect: "none",
              zIndex: 10
            },
            children: [
              /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "flex-start", gap: 10 }, children: [
                /* @__PURE__ */ e(
                  "svg",
                  {
                    "data-part": "corner-markers",
                    width: "36",
                    height: "36",
                    viewBox: "0 0 36 36",
                    fill: "none",
                    stroke: "#475569",
                    strokeWidth: "2",
                    style: { flexShrink: 0 },
                    children: /* @__PURE__ */ e("path", { d: "M 36,2 L 2,2 L 2,36" })
                  }
                ),
                /* @__PURE__ */ l("div", { style: { display: "flex", flexDirection: "column", gap: 4, marginTop: 2 }, children: [
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-heading", children: "HDG 082° // SYS: READY" }),
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-pitch", children: "PCH +00.0° // ELEV: LVL" })
                ] })
              ] }),
              /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "flex-start", gap: 10 }, children: [
                /* @__PURE__ */ l("div", { style: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 4, marginTop: 2 }, children: [
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-azimuth", children: "AZM +000.0° // VEC: HOLD" }),
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-velocity", children: "VEL 0.00c // THR 0%" })
                ] }),
                /* @__PURE__ */ e(
                  "svg",
                  {
                    width: "36",
                    height: "36",
                    viewBox: "0 0 36 36",
                    fill: "none",
                    stroke: "#475569",
                    strokeWidth: "2",
                    style: { flexShrink: 0 },
                    children: /* @__PURE__ */ e("path", { d: "M 0,2 L 34,2 L 34,36" })
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ e(
          "div",
          {
            style: {
              position: "absolute",
              right: 20,
              top: "50%",
              transform: "translateY(-50%)",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: "#94a3b8",
              userSelect: "none",
              pointerEvents: "none",
              zIndex: 10
            },
            children: /* @__PURE__ */ e("span", { "data-part": "telemetry-gforce", children: "ACC +0.0G" })
          }
        ),
        /* @__PURE__ */ l(
          "div",
          {
            "data-part": "hud-bottom",
            style: {
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              padding: "16px 20px",
              pointerEvents: "none",
              boxSizing: "border-box",
              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, monospace",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.12em",
              color: r,
              userSelect: "none",
              zIndex: 10
            },
            children: [
              /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "flex-end", gap: 12 }, children: [
                /* @__PURE__ */ e(
                  "svg",
                  {
                    width: "36",
                    height: "36",
                    viewBox: "0 0 36 36",
                    fill: "none",
                    stroke: "#475569",
                    strokeWidth: "2",
                    style: { flexShrink: 0 },
                    children: /* @__PURE__ */ e("path", { d: "M 36,34 L 2,34 L 2,0" })
                  }
                ),
                /* @__PURE__ */ l("div", { style: { display: "flex", flexDirection: "column", gap: 6 }, children: [
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-range", style: { display: "none" }, children: "RNG HOLD // STATIONARY" }),
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-sensor", style: { display: "none" }, children: "RADAR: ACQUIRED // 4-B" }),
                  /* @__PURE__ */ l(
                    "button",
                    {
                      type: "button",
                      "data-control": "fire",
                      onClick: j,
                      onMouseEnter: () => m((t) => ({ ...t, space: !0 })),
                      onMouseLeave: () => m((t) => ({ ...t, space: !1 })),
                      style: {
                        pointerEvents: "auto",
                        minWidth: 150,
                        minHeight: 38,
                        padding: "6px 14px",
                        fontFamily: "inherit",
                        fontSize: "11px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        color: n.space || k.space ? "#ffffff" : "#e2e8f0",
                        backgroundColor: n.space ? "#15868F" : k.space ? "rgba(30, 41, 59, 0.95)" : "rgba(15, 23, 42, 0.85)",
                        border: n.space ? "2px solid #38bdf8" : k.space ? "2px solid #4C979C" : "2px solid #334155",
                        boxShadow: n.space ? "0 0 14px rgba(56, 189, 248, 0.8), inset 1px 1px 2px rgba(0,0,0,0.5)" : k.space ? "0 0 8px rgba(76, 151, 156, 0.5)" : "3px 3px 0px 0px #1e293b",
                        transform: n.space ? "scale(0.95)" : "scale(1)",
                        borderRadius: 4,
                        cursor: "pointer",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        userSelect: "none",
                        transition: "background-color 0.08s, border-color 0.08s, box-shadow 0.08s, transform 0.08s"
                      },
                      "aria-label": "Fire Lasers (Spacebar)",
                      children: [
                        /* @__PURE__ */ e("span", { style: { fontSize: "14px", lineHeight: 1 }, children: "⎵" }),
                        /* @__PURE__ */ e("span", { children: "SPACEBAR // FIRE" })
                      ]
                    }
                  ),
                  /* @__PURE__ */ e("span", { style: { fontSize: "9px", color: "#64748b", letterSpacing: "0.08em" }, children: "WEAPONS: DUAL PHOTON CANNONS" })
                ] })
              ] }),
              /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "flex-end", gap: 12 }, children: [
                /* @__PURE__ */ l("div", { style: { display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }, children: [
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-lock", style: { display: "none" }, children: "TGT LOCK: STANDBY" }),
                  /* @__PURE__ */ e("span", { "data-part": "telemetry-status", style: { display: "none" }, children: "AUTO-TRIM: REST" }),
                  /* @__PURE__ */ e(
                    "button",
                    {
                      type: "button",
                      "data-control": "up",
                      style: Y("up"),
                      onMouseEnter: () => m((t) => ({ ...t, up: !0 })),
                      onMouseLeave: () => m((t) => ({ ...t, up: !1 })),
                      onMouseDown: () => c((t) => ({ ...t, up: !0 })),
                      onMouseUp: () => c((t) => ({ ...t, up: !1 })),
                      onTouchStart: () => c((t) => ({ ...t, up: !0 })),
                      onTouchEnd: () => c((t) => ({ ...t, up: !1 })),
                      "aria-label": "Pitch Climb (Up Arrow)",
                      children: "▲ UP"
                    }
                  ),
                  /* @__PURE__ */ l("div", { style: { display: "flex", alignItems: "center", gap: 4 }, children: [
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-control": "left",
                        style: Y("left"),
                        onMouseEnter: () => m((t) => ({ ...t, left: !0 })),
                        onMouseLeave: () => m((t) => ({ ...t, left: !1 })),
                        onMouseDown: () => c((t) => ({ ...t, left: !0 })),
                        onMouseUp: () => c((t) => ({ ...t, left: !1 })),
                        onTouchStart: () => c((t) => ({ ...t, left: !0 })),
                        onTouchEnd: () => c((t) => ({ ...t, left: !1 })),
                        "aria-label": "Bank Port (Left Arrow)",
                        children: "◀ L"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-control": "down",
                        style: Y("down"),
                        onMouseEnter: () => m((t) => ({ ...t, down: !0 })),
                        onMouseLeave: () => m((t) => ({ ...t, down: !1 })),
                        onMouseDown: () => c((t) => ({ ...t, down: !0 })),
                        onMouseUp: () => c((t) => ({ ...t, down: !1 })),
                        onTouchStart: () => c((t) => ({ ...t, down: !0 })),
                        onTouchEnd: () => c((t) => ({ ...t, down: !1 })),
                        "aria-label": "Pitch Dive (Down Arrow)",
                        children: "▼ DN"
                      }
                    ),
                    /* @__PURE__ */ e(
                      "button",
                      {
                        type: "button",
                        "data-control": "right",
                        style: Y("right"),
                        onMouseEnter: () => m((t) => ({ ...t, right: !0 })),
                        onMouseLeave: () => m((t) => ({ ...t, right: !1 })),
                        onMouseDown: () => c((t) => ({ ...t, right: !0 })),
                        onMouseUp: () => c((t) => ({ ...t, right: !1 })),
                        onTouchStart: () => c((t) => ({ ...t, right: !0 })),
                        onTouchEnd: () => c((t) => ({ ...t, right: !1 })),
                        "aria-label": "Bank Starboard (Right Arrow)",
                        children: "▶ R"
                      }
                    )
                  ] }),
                  /* @__PURE__ */ e("span", { style: { fontSize: "9px", color: "#64748b", letterSpacing: "0.08em", marginTop: 2 }, children: "NAV: MANUAL VECTOR" })
                ] }),
                /* @__PURE__ */ e(
                  "svg",
                  {
                    width: "36",
                    height: "36",
                    viewBox: "0 0 36 36",
                    fill: "none",
                    stroke: "#475569",
                    strokeWidth: "2",
                    style: { flexShrink: 0 },
                    children: /* @__PURE__ */ e("path", { d: "M 0,34 L 34,34 L 34,0" })
                  }
                )
              ] })
            ]
          }
        )
      ]
    }
  );
}
const he = {
  id: "starfighter",
  name: "Starfighter Flash Movie",
  version: "1.0.0",
  description: "First-person Earth Invasion Starfighter HUD with parallax KI tower backdrop, incoming comic-inked enemy craft, lock-on targeting, and starburst explosions.",
  author: "Goldlabel°",
  stage: {
    width: 640,
    height: 360,
    aspectRatio: "16/9",
    backgroundColor: "#19615E",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%",
    color: "#99F6E4",
    showLogo: !1
  }
};
function Re(a) {
  const s = a.container, r = ke(s);
  let o = {
    ...he.defaultProps,
    ...a.props
  };
  const d = (u) => {
    r.render(h.createElement(De, u));
  };
  return d(o), {
    play() {
      d(o);
    },
    pause() {
      d(o);
    },
    stop() {
      d(o);
    },
    destroy() {
      try {
        r.unmount();
      } catch (u) {
        console.warn("[StarfighterMovie] Error during root unmount:", u);
      }
    },
    setProps(u) {
      o = {
        ...o,
        ...u
      }, d(o);
    }
  };
}
const We = {
  manifest: he,
  mount: Re
};
var ae;
typeof window < "u" && ((ae = window.FlashPlayer) == null || ae.registerMovie(We));
export {
  We as default,
  We as definition,
  he as manifest,
  Re as mount
};
