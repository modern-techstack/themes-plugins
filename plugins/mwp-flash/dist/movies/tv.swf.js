var ha = Object.defineProperty;
var fa = (e, t, a) => t in e ? ha(e, t, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[t] = a;
var oe = (e, t, a) => fa(e, typeof t != "symbol" ? t + "" : t, a);
const Ee = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Ee)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var bt;
const B = ((bt = Ee.React) == null ? void 0 : bt.default) ?? Ee.React, De = B.Children;
B.Component;
B.Fragment;
B.Profiler;
B.PureComponent;
B.StrictMode;
B.Suspense;
const ga = B.cloneElement;
B.createContext;
B.createElement;
B.createRef;
const M = B.forwardRef, He = B.isValidElement;
B.lazy;
B.memo;
B.startTransition;
B.use;
B.useActionState;
const Se = B.useCallback;
B.useContext;
B.useDebugValue;
B.useDeferredValue;
const W = B.useEffect;
B.useId;
const ya = B.useImperativeHandle;
B.useInsertionEffect;
B.useLayoutEffect;
const ba = B.useMemo;
B.useOptimistic;
B.useReducer;
const K = B.useRef, O = B.useState, wa = B.useSyncExternalStore;
B.useTransition;
B.version;
const Ke = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Ke)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var wt;
const vt = ((wt = Ke.ReactDOMClient) == null ? void 0 : wt.default) ?? Ke.ReactDOMClient, xa = vt.createRoot;
vt.hydrateRoot;
const kt = globalThis.__MODERN_FLASH_RUNTIME__;
if (!kt)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const $e = kt.ReactJSXRuntime, Ct = $e.Fragment, o = $e.jsx, w = $e.jsxs, Bt = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Bt)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const va = Bt.gsap, Y = va, ze = {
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
function he() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
function me(e) {
  if (!e) return null;
  if (Y.killTweensOf(e), he())
    return Y.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { hover: t } = ze, a = Y.timeline();
  return a.to(e, {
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
  }), a;
}
function je(e) {
  if (!e) return null;
  if (Y.killTweensOf(e), he())
    return Y.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { press: t } = ze;
  return Y.to(e, {
    scaleX: t.scaleX,
    scaleY: t.scaleY,
    y: t.y,
    duration: t.duration,
    ease: t.ease,
    transformOrigin: "center center"
  });
}
function Ne(e, t = !1) {
  if (!e) return null;
  if (Y.killTweensOf(e), he())
    return Y.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { activate: a, hover: n } = ze, r = t ? n.targetScaleX : 1, i = t ? n.targetScaleY : 1, d = t ? n.targetY : 0, m = Y.timeline();
  return m.to(e, {
    scaleX: a.squashScaleX,
    scaleY: a.squashScaleY,
    y: a.squashY,
    duration: a.squashDuration,
    ease: "power2.out",
    transformOrigin: "center center"
  }).to(e, {
    scaleX: r,
    scaleY: i,
    y: d,
    duration: a.reboundDuration,
    ease: a.ease,
    transformOrigin: "center center"
  }), m;
}
function pe(e) {
  if (!e) return null;
  if (Y.killTweensOf(e), he())
    return Y.set(e, { scaleX: 1, scaleY: 1, y: 0 }), null;
  const { rest: t } = ze;
  return Y.to(e, {
    scaleX: 1,
    scaleY: 1,
    y: 0,
    duration: t.duration,
    ease: t.ease,
    transformOrigin: "center center"
  });
}
const Ye = {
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
}, ue = Object.fromEntries(
  Ye.sounds.map((e) => [e.id, e])
);
let Z = null, we = null, be = !0;
function ka() {
  if (typeof window > "u") return null;
  if (!Z) {
    const e = window.AudioContext || window.webkitAudioContext;
    if (e) {
      Z = new e();
      const t = Z.createDynamicsCompressor();
      t.threshold.setValueAtTime(-10, Z.currentTime), t.knee.setValueAtTime(8, Z.currentTime), t.ratio.setValueAtTime(4, Z.currentTime), t.attack.setValueAtTime(3e-3, Z.currentTime), t.release.setValueAtTime(0.2, Z.currentTime), t.connect(Z.destination), we = Z.createGain(), we.gain.setValueAtTime(be ? 0 : 0.8, Z.currentTime), we.connect(t);
    }
  }
  return Z && Z.state === "suspended" && Z.resume().catch(() => {
  }), Z;
}
function it(e) {
  return be = e, we && Z && we.gain.setValueAtTime(be ? 0 : 0.8, Z.currentTime), be || ka(), be;
}
const st = "modern_flash_sound_muted";
class Ca {
  constructor() {
    oe(this, "audioCtx", null);
    oe(this, "masterGain", null);
    oe(this, "compressor", null);
    oe(this, "bufferCache", /* @__PURE__ */ new Map());
    oe(this, "pendingFetches", /* @__PURE__ */ new Map());
    oe(this, "activeInstances", /* @__PURE__ */ new Set());
    oe(this, "categoryGains", /* @__PURE__ */ new Map());
    oe(this, "masterVolume", 0.8);
    oe(this, "basePath", "");
    oe(this, "muted", !1);
    oe(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(st) === "true" && (this.muted = !0, it(!0));
      } catch {
      }
      const t = () => {
        this.getAudioContext(), window.removeEventListener("pointerdown", t), window.removeEventListener("keydown", t);
      };
      window.addEventListener("pointerdown", t, { once: !0 }), window.addEventListener("keydown", t, { once: !0 }), window.addEventListener("modern-flash:mute-change", (a) => {
        const n = a.detail;
        typeof (n == null ? void 0 : n.muted) == "boolean" && n.muted !== this.muted && this.setMuted(n.muted);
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
        const a = this.isMuted() ? 0 : this.masterVolume;
        this.masterGain.gain.setValueAtTime(a, this.audioCtx.currentTime), this.masterGain.connect(this.compressor);
      }
    }
    return this.audioCtx && this.audioCtx.state === "suspended" && this.audioCtx.resume().catch(() => {
    }), this.audioCtx;
  }
  /**
   * Retrieves or creates a category gain node for sub-mix control.
   */
  getCategoryGain(t) {
    const a = this.getAudioContext();
    if (!a || !this.masterGain) return null;
    if (!this.categoryGains.has(t)) {
      const n = a.createGain();
      n.gain.setValueAtTime(1, a.currentTime), n.connect(this.masterGain), this.categoryGains.set(t, n);
    }
    return this.categoryGains.get(t) ?? null;
  }
  /**
   * Preload an individual audio buffer into memory.
   */
  async loadSound(t) {
    const a = ue[t];
    if (!a)
      return console.warn(`[Modern Flash Sound] Sound id "${t}" not found in catalog.`), null;
    if (this.bufferCache.has(a.path))
      return this.bufferCache.get(a.path);
    if (this.pendingFetches.has(a.path))
      return this.pendingFetches.get(a.path);
    const n = (async () => {
      try {
        const r = this.getAudioContext();
        if (!r) return null;
        const i = this.basePath ? `${this.basePath}${a.path}` : a.path, d = await fetch(i);
        if (!d.ok)
          throw new Error(`HTTP ${d.status} loading ${i}`);
        const m = await d.arrayBuffer(), l = await r.decodeAudioData(m);
        return this.bufferCache.set(a.path, l), l;
      } catch (r) {
        return console.warn(`[Modern Flash Sound] Failed to load "${a.path}":`, r), null;
      } finally {
        this.pendingFetches.delete(a.path);
      }
    })();
    return this.pendingFetches.set(a.path, n), n;
  }
  /**
   * Preload an entire category of sounds (e.g. 'ui' or 'combat').
   */
  async preloadCategory(t) {
    const a = Object.keys(ue).filter(
      (n) => ue[n].category === t
    );
    await Promise.all(a.map((n) => this.loadSound(n)));
  }
  /**
   * Play a curated sound effect by catalog ID.
   */
  async play(t, a = {}) {
    const n = this.getAudioContext();
    if (!n || this.isMuted()) return null;
    const r = await this.loadSound(t);
    if (!r) return null;
    const i = ue[t], d = this.getCategoryGain(i.category);
    if (!d) return null;
    const m = n.currentTime, l = n.createBufferSource();
    l.buffer = r, l.loop = a.loop ?? !1, a.playbackRate !== void 0 && l.playbackRate.setValueAtTime(a.playbackRate, m);
    const c = n.createGain(), p = Math.max(0, Math.min(1, a.volume ?? 1));
    c.gain.setValueAtTime(p, m);
    let s;
    a.pan !== void 0 && typeof n.createStereoPanner == "function" ? (s = n.createStereoPanner(), s.pan.setValueAtTime(Math.max(-1, Math.min(1, a.pan)), m), l.connect(c), c.connect(s), s.connect(d)) : (l.connect(c), c.connect(d));
    const f = {
      source: l,
      gainNode: c,
      pannerNode: s,
      stop: () => {
        try {
          l.stop(), l.disconnect();
        } catch {
        }
        this.activeInstances.delete(f);
      }
    };
    return l.onended = () => {
      var v;
      this.activeInstances.delete(f), (v = a.onEnded) == null || v.call(a);
    }, this.activeInstances.add(f), l.start(m, Math.max(0, a.offset ?? 0)), f;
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
    if (this.muted = t, it(t), typeof window < "u")
      try {
        window.localStorage.setItem(st, String(t));
      } catch {
      }
    return this.masterGain && this.audioCtx && this.masterGain.gain.setValueAtTime(t ? 0 : this.masterVolume, this.audioCtx.currentTime), t || this.getAudioContext(), this.muteListeners.forEach((a) => a(t)), t;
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
  setCategoryVolume(t, a) {
    const n = this.getCategoryGain(t);
    n && this.audioCtx && n.gain.setValueAtTime(Math.max(0, Math.min(1, a)), this.audioCtx.currentTime);
  }
  /**
   * Access the full sound manifest metadata.
   */
  getManifest() {
    return Ye;
  }
  getCatalog() {
    return ue;
  }
}
const ce = new Ca();
function Oe(e, t) {
  return ce.play(e, t);
}
function Ba(e) {
  return ce.loadSound(e);
}
function Sa() {
  return ce.toggleMuted();
}
function ct() {
  return ce.isMuted();
}
function Aa() {
  const [e, t] = O(() => ct()), [a, n] = O(() => ce.getMasterVolume());
  W(() => (t(ct()), ce.subscribeMuteChange(t)), []);
  const r = Se(() => {
    const m = Sa();
    return t(m), m;
  }, []), i = Se((m) => {
    const l = ce.setMuted(m);
    return t(l), l;
  }, []), d = Se((m) => {
    ce.setMasterVolume(m), n(m);
  }, []);
  return {
    play: Oe,
    preload: Ba,
    isMuted: e,
    toggleMuted: r,
    setMuted: i,
    masterVolume: a,
    setMasterVolume: d,
    manifest: Ye,
    catalog: ue
  };
}
const We = globalThis.__MODERN_FLASH_RUNTIME__;
if (!We)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var xt;
const Ge = ((xt = We.ReactDOM) == null ? void 0 : xt.default) ?? We.ReactDOM, _a = Ge.createPortal;
Ge.flushSync;
Ge.version;
function St(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Le = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var dt;
function za() {
  return dt || (dt = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function a() {
        for (var i = "", d = 0; d < arguments.length; d++) {
          var m = arguments[d];
          m && (i = r(i, n(m)));
        }
        return i;
      }
      function n(i) {
        if (typeof i == "string" || typeof i == "number")
          return i;
        if (typeof i != "object")
          return "";
        if (Array.isArray(i))
          return a.apply(null, i);
        if (i.toString !== Object.prototype.toString && !i.toString.toString().includes("[native code]"))
          return i.toString();
        var d = "";
        for (var m in i)
          t.call(i, m) && i[m] && (d = r(d, m));
        return d;
      }
      function r(i, d) {
        return d ? i ? i + " " + d : i + d : i;
      }
      e.exports ? (a.default = a, e.exports = a) : window.classNames = a;
    })();
  })(Le)), Le.exports;
}
var Ta = za();
const At = /* @__PURE__ */ St(Ta);
var ke = { exports: {} }, Ce = { exports: {} }, Ie, lt;
function Fa() {
  if (lt) return Ie;
  lt = 1;
  var e = 1e3, t = e * 60, a = t * 60, n = a * 24, r = n * 365.25;
  Ie = function(c, p) {
    p = p || {};
    var s = typeof c;
    if (s === "string" && c.length > 0)
      return i(c);
    if (s === "number" && isNaN(c) === !1)
      return p.long ? m(c) : d(c);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(c)
    );
  };
  function i(c) {
    if (c = String(c), !(c.length > 100)) {
      var p = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        c
      );
      if (p) {
        var s = parseFloat(p[1]), f = (p[2] || "ms").toLowerCase();
        switch (f) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return s * r;
          case "days":
          case "day":
          case "d":
            return s * n;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return s * a;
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
  function d(c) {
    return c >= n ? Math.round(c / n) + "d" : c >= a ? Math.round(c / a) + "h" : c >= t ? Math.round(c / t) + "m" : c >= e ? Math.round(c / e) + "s" : c + "ms";
  }
  function m(c) {
    return l(c, n, "day") || l(c, a, "hour") || l(c, t, "minute") || l(c, e, "second") || c + " ms";
  }
  function l(c, p, s) {
    if (!(c < p))
      return c < p * 1.5 ? Math.floor(c / p) + " " + s : Math.ceil(c / p) + " " + s + "s";
  }
  return Ie;
}
var ut;
function Ra() {
  return ut || (ut = 1, (function(e, t) {
    t = e.exports = r.debug = r.default = r, t.coerce = l, t.disable = d, t.enable = i, t.enabled = m, t.humanize = Fa(), t.names = [], t.skips = [], t.formatters = {};
    var a;
    function n(c) {
      var p = 0, s;
      for (s in c)
        p = (p << 5) - p + c.charCodeAt(s), p |= 0;
      return t.colors[Math.abs(p) % t.colors.length];
    }
    function r(c) {
      function p() {
        if (p.enabled) {
          var s = p, f = +/* @__PURE__ */ new Date(), v = f - (a || f);
          s.diff = v, s.prev = a, s.curr = f, a = f;
          for (var C = new Array(arguments.length), y = 0; y < C.length; y++)
            C[y] = arguments[y];
          C[0] = t.coerce(C[0]), typeof C[0] != "string" && C.unshift("%O");
          var S = 0;
          C[0] = C[0].replace(/%([a-zA-Z%])/g, function(_, D) {
            if (_ === "%%") return _;
            S++;
            var q = t.formatters[D];
            if (typeof q == "function") {
              var L = C[S];
              _ = q.call(s, L), C.splice(S, 1), S--;
            }
            return _;
          }), t.formatArgs.call(s, C);
          var z = p.log || t.log || console.log.bind(console);
          z.apply(s, C);
        }
      }
      return p.namespace = c, p.enabled = t.enabled(c), p.useColors = t.useColors(), p.color = n(c), typeof t.init == "function" && t.init(p), p;
    }
    function i(c) {
      t.save(c), t.names = [], t.skips = [];
      for (var p = (typeof c == "string" ? c : "").split(/[\s,]+/), s = p.length, f = 0; f < s; f++)
        p[f] && (c = p[f].replace(/\*/g, ".*?"), c[0] === "-" ? t.skips.push(new RegExp("^" + c.substr(1) + "$")) : t.names.push(new RegExp("^" + c + "$")));
    }
    function d() {
      t.enable("");
    }
    function m(c) {
      var p, s;
      for (p = 0, s = t.skips.length; p < s; p++)
        if (t.skips[p].test(c))
          return !1;
      for (p = 0, s = t.names.length; p < s; p++)
        if (t.names[p].test(c))
          return !0;
      return !1;
    }
    function l(c) {
      return c instanceof Error ? c.stack || c.message : c;
    }
  })(Ce, Ce.exports)), Ce.exports;
}
var mt;
function Ma() {
  return mt || (mt = 1, (function(e, t) {
    t = e.exports = Ra(), t.log = r, t.formatArgs = n, t.save = i, t.load = d, t.useColors = a, t.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : m(), t.colors = [
      "lightseagreen",
      "forestgreen",
      "goldenrod",
      "dodgerblue",
      "darkorchid",
      "crimson"
    ];
    function a() {
      return typeof window < "u" && window.process && window.process.type === "renderer" ? !0 : typeof document < "u" && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || // is firebug? http://stackoverflow.com/a/398120/376773
      typeof window < "u" && window.console && (window.console.firebug || window.console.exception && window.console.table) || // is firefox >= v31?
      // https://developer.mozilla.org/en-US/docs/Tools/Web_Console#Styling_messages
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/) && parseInt(RegExp.$1, 10) >= 31 || // double check webkit in userAgent just in case we are in a worker
      typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    t.formatters.j = function(l) {
      try {
        return JSON.stringify(l);
      } catch (c) {
        return "[UnexpectedJSONParseError]: " + c.message;
      }
    };
    function n(l) {
      var c = this.useColors;
      if (l[0] = (c ? "%c" : "") + this.namespace + (c ? " %c" : " ") + l[0] + (c ? "%c " : " ") + "+" + t.humanize(this.diff), !!c) {
        var p = "color: " + this.color;
        l.splice(1, 0, p, "color: inherit");
        var s = 0, f = 0;
        l[0].replace(/%[a-zA-Z%]/g, function(v) {
          v !== "%%" && (s++, v === "%c" && (f = s));
        }), l.splice(f, 0, p);
      }
    }
    function r() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function i(l) {
      try {
        l == null ? t.storage.removeItem("debug") : t.storage.debug = l;
      } catch {
      }
    }
    function d() {
      var l;
      try {
        l = t.storage.debug;
      } catch {
      }
      return !l && typeof process < "u" && "env" in process && (l = process.env.DEBUG), l;
    }
    t.enable(d());
    function m() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(ke, ke.exports)), ke.exports;
}
var Pe, pt;
function La() {
  if (pt) return Pe;
  pt = 1;
  var e = Ma()("jsonp");
  Pe = n;
  var t = 0;
  function a() {
  }
  function n(r, i, d) {
    typeof i == "function" && (d = i, i = {}), i || (i = {});
    var m = i.prefix || "__jp", l = i.name || m + t++, c = i.param || "callback", p = i.timeout != null ? i.timeout : 6e4, s = encodeURIComponent, f = document.getElementsByTagName("script")[0] || document.head, v, C;
    p && (C = setTimeout(function() {
      y(), d && d(new Error("Timeout"));
    }, p));
    function y() {
      v.parentNode && v.parentNode.removeChild(v), window[l] = a, C && clearTimeout(C);
    }
    function S() {
      window[l] && y();
    }
    return window[l] = function(z) {
      e("jsonp got", z), y(), d && d(null, z);
    }, r += (~r.indexOf("?") ? "&" : "?") + c + "=" + s(l), r = r.replace("?&", "?"), e('jsonp req "%s"', r), v = document.createElement("script"), v.src = r, f.parentNode.insertBefore(v, f), S;
  }
  return Pe;
}
var Ia = La();
const de = /* @__PURE__ */ St(Ia);
var Pa = Object.defineProperty, Ea = Object.defineProperties, Ka = Object.getOwnPropertyDescriptors, _e = Object.getOwnPropertySymbols, _t = Object.prototype.hasOwnProperty, zt = Object.prototype.propertyIsEnumerable, ht = (e, t, a) => t in e ? Pa(e, t, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[t] = a, g = (e, t) => {
  for (var a in t || (t = {}))
    _t.call(t, a) && ht(e, a, t[a]);
  if (_e)
    for (var a of _e(t))
      zt.call(t, a) && ht(e, a, t[a]);
  return e;
}, b = (e, t) => Ea(e, Ka(t)), T = (e, t) => {
  var a = {};
  for (var n in e)
    _t.call(e, n) && t.indexOf(n) < 0 && (a[n] = e[n]);
  if (e != null && _e)
    for (var n of _e(e))
      t.indexOf(n) < 0 && zt.call(e, n) && (a[n] = e[n]);
  return a;
};
function ja(e, t) {
  return De.map(e, (a) => !He(a) || a.props.fill !== void 0 ? a : ga(a, { fill: t }));
}
function V(e) {
  var t = e, {
    bgStyle: a = {},
    borderRadius: n = 0,
    children: r,
    color: i,
    iconFillColor: d = "white",
    round: m = !1,
    size: l = 64
  } = t, c = T(t, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const p = ja(r, d);
  return /* @__PURE__ */ w("svg", b(g({ viewBox: "0 0 64 64", width: l, height: l }, c), { children: [
    m ? /* @__PURE__ */ o("circle", { cx: "32", cy: "32", r: "32", fill: i, style: a }) : /* @__PURE__ */ o(
      "rect",
      {
        width: "64",
        height: "64",
        rx: n,
        ry: n,
        fill: i,
        style: a
      }
    ),
    p
  ] }));
}
function Na(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#1185FE" }, e), { children: /* @__PURE__ */ o("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class Oa extends Error {
  constructor(t) {
    super(t), this.name = "AssertionError";
  }
}
function E(e, t) {
  if (!e)
    throw new Oa(t);
}
function F(e) {
  const t = Object.entries(e).filter(([, a]) => a != null).map(([a, n]) => `${encodeURIComponent(a)}=${encodeURIComponent(String(n))}`);
  return t.length > 0 ? `?${t.join("&")}` : "";
}
const Wa = {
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
}, Va = (e) => !!e && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", Da = (e, t) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
}), Ha = (e, t) => ({
  top: (window.screen.height - t) / 2,
  left: (window.screen.width - e) / 2
});
function $a(e) {
  var t;
  const a = De.toArray(e);
  if (a.length !== 1)
    return;
  const [n] = a;
  if (He(n))
    return n.props.round ? "50%" : (t = n.props.borderRadius) != null ? t : 0;
}
function Tt(e) {
  return De.toArray(e).some((t) => typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? !0 : He(t) ? Tt(t.props.children) : !1);
}
function Ya(e, t, a) {
  var n = t, { height: r, width: i } = n, d = T(n, ["height", "width"]);
  const m = g({
    height: r,
    width: i,
    location: "no",
    toolbar: "no",
    status: "no",
    directories: "no",
    menubar: "no",
    scrollbars: "yes",
    resizable: "no",
    centerscreen: "yes",
    chrome: "yes"
  }, d), l = window.open(
    e,
    "",
    Object.keys(m).map((c) => `${c}=${m[c]}`).join(", ")
  );
  if (a) {
    const c = window.setInterval(() => {
      try {
        (l === null || l.closed) && (window.clearInterval(c), a(l));
      } catch (p) {
        console.error(p);
      }
    }, 1e3);
  }
  return l;
}
function j(e) {
  var t = e, {
    "aria-label": a,
    "aria-labelledby": n,
    beforeOnClick: r,
    children: i,
    className: d,
    disabled: m,
    disabledStyle: l = { opacity: 0.6 },
    forwardedRef: c,
    htmlTitle: p,
    networkLink: s,
    networkName: f,
    onClick: v,
    onShareWindowClose: C,
    openShareDialogOnClick: y = !0,
    opts: S,
    resetButtonStyle: z = !0,
    style: _,
    title: D,
    type: q = "button",
    url: L,
    windowHeight: H = 400,
    windowPosition: X = "windowCenter",
    windowWidth: N = 550
  } = t, re = T(t, [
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
  const k = $a(i), $ = !a && !n && !Tt(i) ? Wa[f] : void 0, R = async (ee) => {
    if (m)
      return;
    const x = s(L, S);
    if (ee.preventDefault(), r) {
      const A = r();
      Va(A) && await A;
    }
    if (y) {
      const A = g({
        height: H,
        width: N
      }, X === "windowCenter" ? Da(N, H) : Ha(N, H));
      Ya(x, A, C);
    }
    v && v(ee, x);
  }, J = At(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!m,
      disabled: !!m
    },
    d
  ), se = g(g(z ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: k,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, _), m && l);
  return /* @__PURE__ */ o(
    "button",
    b(g({}, re), {
      "aria-label": a || $,
      "aria-labelledby": n,
      className: J,
      disabled: m,
      onClick: R,
      ref: c,
      style: se,
      title: p,
      type: q,
      children: i
    })
  );
}
function Ga(e, { title: t, separator: a }) {
  return E(e, "bluesky.url"), "https://bsky.app/intent/compose" + F({
    text: t ? t + a + e : e
  });
}
const Ft = M(
  (e, t) => {
    var a = e, { separator: n, title: r } = a, i = T(a, ["separator", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "bluesky",
        networkLink: Ga,
        opts: {
          title: r,
          separator: n || " "
        },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Ft.displayName = "BlueskyShareButton";
function Ua(e, { subject: t, body: a, separator: n }) {
  return "mailto:" + F({ subject: t, body: a ? a + n + e : e });
}
const qa = M(
  (e, t) => {
    var a = e, { body: n, separator: r, subject: i } = a, d = T(a, ["body", "separator", "subject"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, d), {
        forwardedRef: t,
        networkName: "email",
        networkLink: Ua,
        onClick: (m, l) => {
          window.location.href = l;
        },
        openShareDialogOnClick: !1,
        opts: {
          subject: i,
          body: n,
          separator: r || " "
        }
      })
    );
  }
);
qa.displayName = "EmailShareButton";
function Za(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#0866FF" }, e), { children: /* @__PURE__ */ o("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function Xa(e, { appId: t, redirectUri: a, to: n }) {
  return "https://www.facebook.com/dialog/send" + F({
    link: e,
    redirect_uri: a || e,
    app_id: t,
    to: n
  });
}
const Ja = M((e, t) => {
  var a = e, { appId: n, redirectUri: r, to: i } = a, d = T(a, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ o(
    j,
    b(g({}, d), {
      forwardedRef: t,
      networkName: "facebookmessenger",
      networkLink: Xa,
      opts: {
        appId: n,
        redirectUri: r,
        to: i
      },
      windowHeight: 820,
      windowWidth: 1e3
    })
  );
});
Ja.displayName = "FacebookMessengerShareButton";
function Qa(e, { hashtag: t }) {
  return E(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + F({ u: e, hashtag: t });
}
const Rt = M(
  (e, t) => {
    var a = e, { hashtag: n } = a, r = T(a, ["hashtag"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "facebook",
        networkLink: Qa,
        opts: { hashtag: n },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Rt.displayName = "FacebookShareButton";
function en() {
  const e = K(!1);
  return W(() => (e.current = !0, () => {
    e.current = !1;
  }), []), Se(() => e.current, []);
}
function tn(e) {
  var t = e, {
    children: a = (f) => f,
    className: n,
    getCount: r,
    url: i
  } = t, d = T(t, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const m = en(), [l, c] = O(void 0), [p, s] = O(!1);
  return W(() => {
    s(!0), r(i, (f) => {
      m() && (c(f), s(!1));
    });
  }, [i]), /* @__PURE__ */ o("span", b(g({ className: At("react-share__ShareCount", n) }, d), { children: !p && l !== void 0 && a(l) }));
}
function le(e) {
  const t = (a) => /* @__PURE__ */ o(tn, g({ getCount: e }, a));
  return t.displayName = `ShareCount(${e.name})`, t;
}
function an(e, t) {
  const a = `https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`;
  de(a, (n, r) => {
    t(
      !n && r && r.og_object && r.og_object.engagement ? r.og_object.engagement.count : void 0
    );
  });
}
le(an);
function nn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#00A4DE" }, e), { children: /* @__PURE__ */ o("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function on(e, { title: t }) {
  return E(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`;
}
const Mt = M(
  (e, t) => {
    var a = e, { title: n } = a, r = T(a, ["title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "hatena",
        networkLink: on,
        opts: { title: n },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Mt.displayName = "HatenaShareButton";
function rn(e, t) {
  de(
    "https://bookmark.hatenaapis.com/count/entry" + F({
      url: e
    }),
    (n, r) => {
      t(r ?? void 0);
    }
  );
}
le(rn);
function sn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#1F1F1F" }, e), { children: /* @__PURE__ */ o("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function cn(e, { title: t, description: a }) {
  return E(e, "instapaper.url"), "http://www.instapaper.com/hello2" + F({
    url: e,
    title: t,
    description: a
  });
}
const Lt = M(
  (e, t) => {
    var a = e, { description: n, title: r } = a, i = T(a, ["description", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "instapaper",
        networkLink: cn,
        opts: {
          title: r,
          description: n
        },
        windowHeight: 500,
        windowPosition: "windowCenter",
        windowWidth: 500
      })
    );
  }
);
Lt.displayName = "InstapaperShareButton";
function dn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#06C755" }, e), { children: /* @__PURE__ */ o("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function ln(e, { title: t }) {
  return E(e, "line.url"), "https://social-plugins.line.me/lineit/share" + F({
    url: e,
    text: t
  });
}
const It = M(
  (e, t) => {
    var a = e, { title: n } = a, r = T(a, ["title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "line",
        networkLink: ln,
        opts: { title: n },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
It.displayName = "LineShareButton";
function un(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#0077B5" }, e), { children: /* @__PURE__ */ o("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function mn(e, { title: t, summary: a, source: n }) {
  return E(e, "linkedin.url"), "https://linkedin.com/shareArticle" + F({ url: e, mini: "true", title: t, summary: a, source: n });
}
const Pt = M(
  (e, t) => {
    var a = e, { source: n, summary: r, title: i } = a, d = T(a, ["source", "summary", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, d), {
        forwardedRef: t,
        networkName: "linkedin",
        networkLink: mn,
        opts: { title: i, summary: r, source: n },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
Pt.displayName = "LinkedinShareButton";
function pn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#00B0EA" }, e), { children: /* @__PURE__ */ o("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function hn(e, { title: t, description: a }) {
  return E(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + F({
    subject: t,
    event: a
  });
}
const Et = M(
  (e, t) => {
    var a = e, { description: n, title: r } = a, i = T(a, ["description", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "livejournal",
        networkLink: hn,
        opts: {
          title: r,
          description: n
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Et.displayName = "LivejournalShareButton";
function fn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#005FF9" }, e), { children: /* @__PURE__ */ o("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function gn(e, { title: t, description: a, imageUrl: n }) {
  return E(e, "mailru.url"), "https://connect.mail.ru/share" + F({
    url: e,
    title: t,
    description: a,
    image_url: n
  });
}
const Kt = M(
  (e, t) => {
    var a = e, { description: n, imageUrl: r, title: i } = a, d = T(a, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, d), {
        forwardedRef: t,
        networkName: "mailru",
        networkLink: gn,
        opts: {
          title: i,
          description: n,
          imageUrl: r
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Kt.displayName = "MailruShareButton";
function yn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#FF7700" }, e), { children: /* @__PURE__ */ o("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function bn(e, { title: t, description: a, image: n }) {
  return E(e, "ok.url"), "https://connect.ok.ru/offer" + F({
    url: e,
    title: t,
    description: a,
    imageUrl: n
  });
}
const jt = M(
  (e, t) => {
    var a = e, { description: n, image: r, title: i } = a, d = T(a, ["description", "image", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, d), {
        forwardedRef: t,
        networkName: "ok",
        networkLink: bn,
        opts: {
          title: i,
          description: n,
          image: r
        },
        windowHeight: 480,
        windowPosition: "screenCenter",
        windowWidth: 588
      })
    );
  }
);
jt.displayName = "OKShareButton";
function wn(e, t) {
  window.OK || (window.OK = {
    Share: {
      count: function(i, d) {
        var m, l;
        (l = (m = window.OK.callbacks)[i]) == null || l.call(m, d);
      }
    },
    callbacks: []
  });
  const a = "https://connect.ok.ru/dk", n = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(r, i) {
      var d, m;
      const l = r === "" ? 0 : parseInt(r.replace("react-share-", ""), 10);
      (m = (d = window.OK.callbacks)[l]) == null || m.call(d, i === "" ? void 0 : parseInt(i, 10));
    }
  }, window.OK.callbacks.push(t), de(
    a + F({
      "st.cmd": "extLike",
      uid: `react-share-${n}`,
      ref: e
    })
  );
}
le(wn);
function xn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#E60023" }, e), { children: /* @__PURE__ */ o("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function vn(e, { media: t, description: a, pinId: n }) {
  return n ? `https://pinterest.com/pin/${n}/repin/x/` : (E(e, "pinterest.url"), E(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + F({
    url: e,
    media: t,
    description: a
  }));
}
const Nt = M(
  (e, t) => {
    var a = e, { description: n, media: r, pinId: i } = a, d = T(a, ["description", "media", "pinId"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, d), {
        forwardedRef: t,
        networkName: "pinterest",
        networkLink: vn,
        opts: {
          media: r,
          description: n,
          pinId: i
        },
        windowHeight: 730,
        windowWidth: 1e3
      })
    );
  }
);
Nt.displayName = "PinterestShareButton";
function kn(e, t) {
  de(
    "https://api.pinterest.com/v1/urls/count.json" + F({
      url: e
    }),
    (n, r) => {
      t(r ? r.count : void 0);
    }
  );
}
le(kn);
function Cn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#EF3F56" }, e), { children: /* @__PURE__ */ o("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function Bn(e, { title: t }) {
  return E(e, "pocket.url"), "https://getpocket.com/save" + F({
    url: e,
    title: t
  });
}
const Ot = M(
  (e, t) => {
    var a = e, { title: n } = a, r = T(a, ["title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "pocket",
        networkLink: Bn,
        opts: { title: n },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Ot.displayName = "PocketShareButton";
function Sn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#FF4500" }, e), { children: /* @__PURE__ */ o("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function An(e, { title: t }) {
  return E(e, "reddit.url"), "https://www.reddit.com/submit" + F({
    url: e,
    title: t
  });
}
const Wt = M(
  (e, t) => {
    var a = e, { title: n } = a, r = T(a, ["title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "reddit",
        networkLink: An,
        opts: { title: n },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Wt.displayName = "RedditShareButton";
function _n(e, { title: t }) {
  return E(e, "gab.url"), "https://gab.com/compose" + F({
    url: e,
    text: t
  });
}
const Vt = M(
  (e, t) => {
    var a = e, { title: n } = a, r = T(a, ["title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "gab",
        networkLink: _n,
        opts: { title: n },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Vt.displayName = "GabShareButton";
function zn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#00d178" }, e), { children: /* @__PURE__ */ o("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function Tn(e, t) {
  const a = `https://www.reddit.com/api/info.json?limit=1&url=${e}`;
  de(a, { param: "jsonp" }, (n, r) => {
    t(
      !n && r && r.data && r.data.children.length > 0 && r.data.children[0].data.score ? r.data.children[0].data.score : void 0
    );
  });
}
le(Tn);
function Fn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#26A5E4" }, e), { children: /* @__PURE__ */ o("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function Rn(e, { title: t }) {
  return E(e, "telegram.url"), "https://telegram.me/share/url" + F({
    url: e,
    text: t
  });
}
const Dt = M(
  (e, t) => {
    var a = e, { title: n } = a, r = T(a, ["title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, r), {
        forwardedRef: t,
        networkName: "telegram",
        networkLink: Rn,
        opts: { title: n },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Dt.displayName = "TelegramShareButton";
function Mn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#000000" }, e), { children: /* @__PURE__ */ o("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function Ln(e, { title: t }) {
  return E(e, "threads.url"), "https://threads.net/intent/post" + F({
    url: e,
    text: t
  });
}
const Ht = M(
  (e, t) => {
    var a = e, { hashtags: n, related: r, title: i, via: d } = a, m = T(a, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, m), {
        forwardedRef: t,
        networkName: "threads",
        networkLink: Ln,
        opts: { title: i },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
Ht.displayName = "ThreadsShareButton";
function In(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#36465D" }, e), { children: /* @__PURE__ */ o("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function Pn(e, {
  title: t,
  caption: a,
  tags: n,
  posttype: r
}) {
  return E(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + F({
    canonicalUrl: e,
    title: t,
    caption: a,
    tags: n,
    posttype: r
  });
}
const $t = M(
  (e, t) => {
    var a = e, { caption: n, posttype: r, tags: i, title: d } = a, m = T(a, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, m), {
        forwardedRef: t,
        networkName: "tumblr",
        networkLink: Pn,
        opts: {
          title: d,
          tags: (i || []).join(","),
          caption: n,
          posttype: r || "link"
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
$t.displayName = "TumblrShareButton";
function En(e, t) {
  return de(
    "https://api.tumblr.com/v2/share/stats" + F({
      url: e
    }),
    (n, r) => {
      t(!n && r && r.response ? r.response.note_count : void 0);
    }
  );
}
le(En);
function Kn(e, {
  title: t,
  via: a,
  hashtags: n = [],
  related: r = []
}) {
  return E(e, "x.url"), E(Array.isArray(n), "x.hashtags is not an array"), E(Array.isArray(r), "x.related is not an array"), "https://twitter.com/intent/tweet" + F({
    url: e,
    text: t,
    via: a,
    hashtags: n.length > 0 ? n.join(",") : void 0,
    related: r.length > 0 ? r.join(",") : void 0
  });
}
const Yt = M(
  (e, t) => {
    var a = e, { hashtags: n, related: r, title: i, via: d } = a, m = T(a, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, m), {
        forwardedRef: t,
        networkName: "twitter",
        networkLink: Kn,
        opts: {
          hashtags: n,
          title: i,
          via: d,
          related: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Yt.displayName = "XShareButton";
const Gt = M((e, t) => /* @__PURE__ */ o(Yt, b(g({}, e), { ref: t })));
Gt.displayName = "TwitterShareButton";
function jn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#7360F2" }, e), { children: /* @__PURE__ */ o("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function Nn(e, { title: t, separator: a }) {
  return E(e, "viber.url"), "viber://forward" + F({
    text: t ? t + a + e : e
  });
}
const Ut = M(
  (e, t) => {
    var a = e, { separator: n, title: r } = a, i = T(a, ["separator", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "viber",
        networkLink: Nn,
        opts: {
          title: r,
          separator: n || " "
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
Ut.displayName = "ViberShareButton";
function On(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#0077FF" }, e), { children: /* @__PURE__ */ o("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function Wn(e, { title: t, image: a, noParse: n, noVkLinks: r }) {
  return E(e, "vk.url"), "https://vk.com/share.php" + F({
    url: e,
    title: t,
    image: a,
    noparse: n ? 1 : 0,
    no_vk_links: r ? 1 : 0
  });
}
const qt = M(
  (e, t) => {
    var a = e, { image: n, noParse: r, noVkLinks: i, title: d } = a, m = T(a, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, m), {
        forwardedRef: t,
        networkName: "vk",
        networkLink: Wn,
        opts: {
          title: d,
          image: n,
          noParse: r,
          noVkLinks: i
        },
        windowHeight: 460,
        windowWidth: 660
      })
    );
  }
);
qt.displayName = "VKShareButton";
function Vn(e, t) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (r, i) => {
      var d, m;
      return (m = (d = window.VK.callbacks) == null ? void 0 : d[r]) == null ? void 0 : m.call(d, i);
    }
  }, window.VK.callbacks = [];
  const a = "https://vk.com/share.php", n = window.VK.callbacks.length;
  return window.VK.callbacks.push(t), de(
    a + F({
      act: "count",
      index: n,
      url: e
    })
  );
}
le(Vn);
function Dn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#E6162D" }, e), { children: /* @__PURE__ */ o("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function Hn(e, { title: t, image: a }) {
  return E(e, "weibo.url"), "http://service.weibo.com/share/share.php" + F({
    url: e,
    title: t,
    pic: a
  });
}
const Zt = M(
  (e, t) => {
    var a = e, { image: n, title: r } = a, i = T(a, ["image", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "weibo",
        networkLink: Hn,
        opts: {
          title: r,
          image: n
        },
        windowHeight: 550,
        windowPosition: "screenCenter",
        windowWidth: 660
      })
    );
  }
);
Zt.displayName = "WeiboShareButton";
function $n(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#25D366" }, e), { children: /* @__PURE__ */ o("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function Yn(e, { title: t, separator: a }) {
  return E(e, "whatsapp.url"), "https://api.whatsapp.com/send" + F({
    text: t ? t + a + e : e
  });
}
const Xt = M(
  (e, t) => {
    var a = e, { separator: n, title: r } = a, i = T(a, ["separator", "title"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "whatsapp",
        networkLink: Yn,
        opts: {
          title: r,
          separator: n || " "
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Xt.displayName = "WhatsappShareButton";
function Gn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#4526CE" }, e), { children: /* @__PURE__ */ o("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function Un(e, { quote: t, hashtag: a }) {
  return E(e, "workplace.url"), "https://work.facebook.com/sharer.php" + F({
    u: e,
    quote: t,
    hashtag: a
  });
}
const Jt = M(
  (e, t) => {
    var a = e, { hashtag: n, quote: r } = a, i = T(a, ["hashtag", "quote"]);
    return /* @__PURE__ */ o(
      j,
      b(g({}, i), {
        forwardedRef: t,
        networkName: "workplace",
        networkLink: Un,
        opts: {
          quote: r,
          hashtag: n
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Jt.displayName = "WorkplaceShareButton";
function qn(e) {
  return /* @__PURE__ */ o(V, b(g({ color: "#000000" }, e), { children: /* @__PURE__ */ o("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const Zn = "Modern Flash", Xn = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", Jn = "/modern-flash-og.png", Ue = "https://modern-flash.pro", Qn = (e) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e)), eo = () => typeof window < "u" ? window.location.href : Ue, to = () => Ue, Qt = [
  {
    name: "WhatsApp",
    Button: Xt,
    Icon: $n,
    getProps: (e, t) => ({ url: e, title: t, separator: " - " })
  },
  {
    name: "Facebook",
    Button: Rt,
    Icon: Za,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Twitter",
    Button: Gt,
    Icon: qn,
    getProps: (e, t, a) => ({ url: e, title: `${t} - ${a}` })
  },
  {
    name: "LinkedIn",
    Button: Pt,
    Icon: un,
    getProps: (e, t, a) => ({ url: e, title: t, summary: a })
  },
  {
    name: "Reddit",
    Button: Wt,
    Icon: Sn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Telegram",
    Button: Dt,
    Icon: Fn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Bluesky",
    Button: Ft,
    Icon: Na,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Threads",
    Button: Ht,
    Icon: Mn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Pinterest",
    Button: Nt,
    Icon: xn,
    getProps: (e, t, a, n) => ({ url: e, media: n, description: t })
  },
  {
    name: "Pocket",
    Button: Ot,
    Icon: Cn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Tumblr",
    Button: $t,
    Icon: In,
    getProps: (e, t, a) => ({ url: e, title: t, caption: a })
  },
  {
    name: "Line",
    Button: It,
    Icon: dn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Viber",
    Button: Ut,
    Icon: jn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "VK",
    Button: qt,
    Icon: On,
    getProps: (e, t, a, n) => ({ url: e, title: t, description: a, image: n })
  },
  {
    name: "Weibo",
    Button: Zt,
    Icon: Dn,
    getProps: (e, t, a, n) => ({ url: e, title: t, image: n })
  },
  {
    name: "Workplace",
    Button: Jt,
    Icon: Gn,
    getProps: (e, t) => ({ url: e, quote: t })
  },
  {
    name: "Hatena",
    Button: Mt,
    Icon: nn,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Instapaper",
    Button: Lt,
    Icon: sn,
    getProps: (e, t, a) => ({ url: e, title: t, description: a })
  },
  {
    name: "LiveJournal",
    Button: Et,
    Icon: pn,
    getProps: (e, t, a) => ({ url: e, title: t, description: a })
  },
  {
    name: "Mail.ru",
    Button: Kt,
    Icon: fn,
    getProps: (e, t, a, n) => ({ url: e, title: t, description: a, imageUrl: n })
  },
  {
    name: "OK",
    Button: jt,
    Icon: yn,
    getProps: (e, t, a, n) => ({ url: e, title: t, description: a, image: n })
  },
  {
    name: "Gab",
    Button: Vt,
    Icon: zn,
    getProps: (e, t) => ({ url: e, title: t })
  }
], ao = Qt.slice(0, 4), no = Qt.slice(4);
function oo(e, t) {
  if (/^https?:\/\//i.test(e)) return e;
  try {
    const a = new URL(t);
    return new URL(e, a.origin).toString();
  } catch {
    return e;
  }
}
function ro(e) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(e) : new Promise((t, a) => {
    try {
      const n = document.createElement("textarea");
      n.value = e, n.style.position = "fixed", n.style.opacity = "0", document.body.appendChild(n), n.select(), document.execCommand("copy"), document.body.removeChild(n), t();
    } catch (n) {
      a(n);
    }
  });
}
function io({
  isOpen: e,
  onClose: t,
  url: a,
  title: n = Zn,
  description: r = Xn,
  image: i,
  theme: d = "default"
}) {
  var re;
  const s = d === "trinitron" ? {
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
  } : d === "budbuddies" ? {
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
  } : d === "light" ? {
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
  } : d === "solvx" ? {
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
  }, [f, v] = O(!1), [C, y] = O(!1), S = K(null), z = wa(Qn, eo, to), _ = a || z || Ue, D = typeof document < "u" && ((re = document.querySelector('meta[property="og:image"]')) == null ? void 0 : re.getAttribute("content")) || void 0, q = i || D || Jn, L = oo(q, _), H = (() => {
    try {
      return new URL(_).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (W(() => {
    if (!e) return;
    const k = ($) => {
      $.key === "Escape" && ($.stopPropagation(), t());
    };
    return window.addEventListener("keydown", k, !0), () => {
      window.removeEventListener("keydown", k, !0);
    };
  }, [e, t]), W(() => () => {
    S.current !== null && window.clearTimeout(S.current);
  }, []), !e || typeof document > "u")
    return null;
  const X = async () => {
    try {
      await ro(_), v(!0), S.current !== null && window.clearTimeout(S.current), S.current = window.setTimeout(() => {
        v(!1);
      }, 2e3);
    } catch {
    }
  }, N = ({ name: k, Button: $, Icon: R, getProps: J }) => {
    const se = J(_, n, r, L);
    return /* @__PURE__ */ o(
      $,
      {
        ...se,
        className: "pd-share-network-btn",
        onClick: () => t(),
        children: /* @__PURE__ */ w(
          "div",
          {
            title: `Share to ${k}`,
            "aria-label": `Share to ${k}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ o(R, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ o("span", { style: { fontSize: "13px", fontWeight: 700 }, children: k })
            ]
          }
        )
      },
      k
    );
  };
  return _a(
    /* @__PURE__ */ w(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (k) => {
          k.target === k.currentTarget && t();
        },
        children: [
          /* @__PURE__ */ o("style", { children: `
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
          /* @__PURE__ */ w("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ w(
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
                  /* @__PURE__ */ w("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          color: s.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ w("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ o("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ o("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ o("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ o("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ o("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ o("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: s.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      onClick: t,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ w("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ o("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ o("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ w("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ w("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ w(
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
                      /* @__PURE__ */ w(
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
                            /* @__PURE__ */ o(
                              "img",
                              {
                                src: q,
                                alt: n,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ w(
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
                                  /* @__PURE__ */ w("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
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
                      /* @__PURE__ */ w(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${s.divider}`,
                            background: s.figcaptionBg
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
                                  color: s.mutedText,
                                  display: "block"
                                },
                                children: H
                              }
                            ),
                            /* @__PURE__ */ o("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: s.headingText }, children: n }),
                            r && /* @__PURE__ */ o("p", { style: { margin: "4px 0 0", fontSize: "11px", color: s.bodyText, lineHeight: 1.4 }, children: r })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ w(
                  "button",
                  {
                    type: "button",
                    onClick: X,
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
                            background: f ? s.copiedIconBg : s.copyIconBg,
                            color: "#ffffff"
                          },
                          children: f ? /* @__PURE__ */ o("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ o("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ w("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ o("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ o("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ w("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ w("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ o("span", { style: { fontSize: "13px", fontWeight: 700, color: s.headingText }, children: f ? "Link Copied!" : "Copy Link" }),
                          f && /* @__PURE__ */ o(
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
                        /* @__PURE__ */ o(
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
                            children: _
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ w("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                ao.map(N),
                /* @__PURE__ */ w(
                  "button",
                  {
                    type: "button",
                    onClick: () => y((k) => !k),
                    "aria-expanded": C,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ o("span", { children: C ? "Fewer platforms" : "More platforms" }),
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
                            transform: C ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ o("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                C && /* @__PURE__ */ o("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: no.map(N) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function so({ size: e = 20 }) {
  return /* @__PURE__ */ w(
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
        /* @__PURE__ */ o("circle", { cx: "18", cy: "5", r: "3" }),
        /* @__PURE__ */ o("circle", { cx: "6", cy: "12", r: "3" }),
        /* @__PURE__ */ o("circle", { cx: "18", cy: "19", r: "3" }),
        /* @__PURE__ */ o("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
        /* @__PURE__ */ o("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
      ]
    }
  );
}
const ft = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, co = M(function({
  size: t = "md",
  onClick: a,
  ariaLabel: n = "Share",
  disabled: r = !1,
  className: i,
  style: d,
  soundEnabled: m = !0,
  url: l,
  title: c,
  description: p,
  image: s,
  tone: f = "light",
  dialogTheme: v = "default"
}, C) {
  const [y, S] = O(!1), [z, _] = O(!1), [D, q] = O(!1), [L, H] = O(!1), X = ft[t] ?? ft.md, N = y || z, re = f === "dark" ? "#0F172A" : "#FFFFFF", k = f === "dark" ? "#0F172A" : "#FFFFFF", $ = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: X.dimension,
    height: X.dimension,
    minWidth: X.dimension,
    minHeight: X.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: N ? f === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: N ? f === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: N ? f === "dark" ? "#0F172A" : "#FFFFFF" : re,
    boxShadow: N ? f === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: z ? "scale(0.97)" : N ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: r ? "not-allowed" : "pointer",
    opacity: r ? 0.4 : 1,
    outline: D ? `2px solid ${k}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...d
  }, R = () => {
    if (!r && (S(!0), m))
      try {
        Oe("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, J = (se) => {
    if (!r) {
      if (m)
        try {
          Oe("ui/click-01", { volume: 0.35 });
        } catch {
        }
      a ? a(se) : H(!0);
    }
  };
  return /* @__PURE__ */ w(Ct, { children: [
    /* @__PURE__ */ o(
      "button",
      {
        ref: C,
        type: "button",
        "aria-label": n,
        title: n,
        disabled: r,
        className: `flash-share-btn ${i ?? ""}`.trim(),
        style: $,
        onClick: r ? void 0 : J,
        onMouseEnter: R,
        onMouseLeave: () => {
          S(!1), _(!1);
        },
        onMouseDown: () => !r && _(!0),
        onMouseUp: () => !r && _(!1),
        onFocus: () => q(!0),
        onBlur: () => {
          q(!1), _(!1);
        },
        children: /* @__PURE__ */ o(so, { size: X.iconSize })
      }
    ),
    !a && /* @__PURE__ */ o(
      io,
      {
        isOpen: L,
        onClose: () => H(!1),
        url: l,
        title: c,
        description: p,
        image: s,
        theme: v
      }
    )
  ] });
}), lo = [
  {
    id: "lane-cove-national-park",
    title: "Lane Cove National Park",
    description: "Milky Lacks Toes",
    source: "youtube",
    src: "https://www.youtube.com/watch?v=JIPL6peBaWk",
    channels: [
      "YouTube"
    ],
    tags: [
      "youtube"
    ]
  },
  {
    id: "freds-50th",
    title: "Fred's 50th",
    description: "Milky Lacks Toes",
    source: "youtube",
    src: "https://www.youtube.com/watch?v=9sJLo2PRleA",
    channels: [
      "YouTube"
    ],
    tags: [
      "youtube"
    ]
  },
  {
    id: "its-not-who-you-know",
    title: "It's Not Who You Know",
    description: "Milky Lacks Toes",
    source: "youtube",
    src: "https://www.youtube.com/watch?v=Qe2ZLYzQToQ",
    channels: [
      "YouTube"
    ],
    tags: [
      "youtube"
    ]
  },
  {
    id: "protected",
    title: "Protected",
    description: "Milky Lacks Toes",
    source: "youtube",
    src: "https://www.youtube.com/watch?v=2TBkoS-BfCc",
    channels: [
      "YouTube"
    ],
    tags: [
      "youtube"
    ]
  }
], Be = /^[a-zA-Z0-9_-]{11}$/;
function Ae(e) {
  const t = e.trim();
  if (!t) return null;
  if (Be.test(t)) return t;
  try {
    const a = new URL(t), n = a.hostname.replace(/^www\./, "");
    if (n === "youtu.be") {
      const r = a.pathname.replace(/^\//, "").split("/")[0];
      return Be.test(r) ? r : null;
    }
    if (n === "youtube.com" || n === "m.youtube.com" || n === "youtube-nocookie.com") {
      const r = a.searchParams.get("v");
      if (r && Be.test(r)) return r;
      const i = a.pathname.split("/").filter(Boolean);
      if ((i[0] === "embed" || i[0] === "shorts" || i[0] === "v") && i[1] && Be.test(i[1]))
        return i[1];
    }
  } catch {
  }
  return null;
}
function uo(e) {
  const t = Ae(e);
  return t ? `https://i.ytimg.com/vi/${t}/hqdefault.jpg` : "";
}
let ye = null;
function mo() {
  if (typeof window > "u")
    return Promise.reject(new Error("YouTube API requires a browser environment"));
  const e = window;
  return e.YT && typeof e.YT.Player == "function" ? Promise.resolve(e.YT) : ye || (ye = new Promise((t, a) => {
    const n = e.onYouTubeIframeAPIReady;
    if (e.onYouTubeIframeAPIReady = () => {
      n == null || n(), e.YT && typeof e.YT.Player == "function" ? t(e.YT) : a(new Error("YouTube IFrame API failed to initialise"));
    }, !document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    )) {
      const i = document.createElement("script");
      i.src = "https://www.youtube.com/iframe_api", i.async = !0, i.onerror = () => {
        ye = null, a(new Error("Failed to load YouTube IFrame API script"));
      }, document.head.appendChild(i);
    }
  }), ye);
}
function po(e) {
  return e.thumbnail ? e.thumbnail.startsWith("http://") || e.thumbnail.startsWith("https://") || e.thumbnail.startsWith("/") ? e.thumbnail : `/tv/thumbs/${e.thumbnail.replace(/^\.\//, "").replace(/^assets\/jpg\/thumbs\//, "")}` : e.source === "youtube" ? uo(e.src) : "";
}
const gt = ({
  clip: e,
  clipNumber: t,
  selected: a = !1,
  onSelect: n
}) => {
  const r = t !== void 0 ? `CH ${String(t).padStart(2, "0")}` : "", i = r ? `${r} · ${e.title}` : e.title, d = po(e);
  return /* @__PURE__ */ w(
    "button",
    {
      type: "button",
      "aria-label": `Select ${i}`,
      "aria-pressed": a,
      onClick: () => n(e),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-start",
        textAlign: "left",
        padding: "8px 10px",
        gap: 12,
        borderRadius: 6,
        background: a ? "rgba(74, 222, 128, 0.14)" : "#090d12",
        border: a ? "1px solid #4ade80" : "1px solid #2b323d",
        boxShadow: a ? "0 0 12px rgba(74, 222, 128, 0.18), inset 0 1px 0 rgba(74, 222, 128, 0.2)" : "inset 0 1px 3px rgba(0, 0, 0, 0.65)",
        color: a ? "#86efac" : "#4ade80",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
        cursor: "pointer",
        boxSizing: "border-box"
      },
      children: [
        d ? /* @__PURE__ */ o(
          "img",
          {
            src: d,
            alt: "",
            "aria-hidden": "true",
            loading: "lazy",
            style: {
              width: 56,
              height: 42,
              objectFit: "cover",
              borderRadius: 4,
              border: a ? "1px solid #4ade80" : "1px solid #2b323d",
              flexShrink: 0,
              display: "block"
            }
          }
        ) : /* @__PURE__ */ o(
          "span",
          {
            "aria-hidden": "true",
            style: {
              width: 56,
              height: 42,
              borderRadius: 4,
              border: "1px solid #2b323d",
              background: "#11161f",
              color: "#4ade80",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 10,
              fontWeight: 700,
              letterSpacing: "0.08em",
              flexShrink: 0
            },
            children: e.source === "youtube" ? "YT" : "MP4"
          }
        ),
        /* @__PURE__ */ w(
          "span",
          {
            style: {
              display: "flex",
              flexDirection: "column",
              gap: 3,
              minWidth: 0,
              flex: 1
            },
            children: [
              /* @__PURE__ */ o(
                "span",
                {
                  style: {
                    display: "block",
                    fontSize: 13,
                    fontWeight: 700,
                    letterSpacing: "0.05em",
                    lineHeight: 1.3,
                    textTransform: "uppercase",
                    textShadow: "0 0 8px rgba(74, 222, 128, 0.35)",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap"
                  },
                  children: i
                }
              ),
              /* @__PURE__ */ o(
                "span",
                {
                  style: {
                    display: "block",
                    fontSize: 10,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                    color: "#94a3b8"
                  },
                  children: e.source === "youtube" ? "YOUTUBE STREAM" : "LOCAL MP4"
                }
              )
            ]
          }
        )
      ]
    }
  );
}, yt = ({
  icon: e,
  label: t,
  onClick: a,
  size: n = 40,
  className: r,
  style: i
}) => {
  const d = K(null);
  return /* @__PURE__ */ o(
    "button",
    {
      ref: d,
      type: "button",
      "aria-label": t,
      title: t,
      className: r,
      onClick: () => {
        d.current && Ne(d.current), a();
      },
      onPointerEnter: () => {
        d.current && me(d.current);
      },
      onPointerLeave: () => {
        d.current && pe(d.current);
      },
      onPointerDown: () => {
        d.current && je(d.current);
      },
      onFocus: () => {
        d.current && me(d.current);
      },
      onBlur: () => {
        d.current && pe(d.current);
      },
      style: {
        width: n,
        height: n,
        borderRadius: 6,
        background: "#090d12",
        border: "1px solid #2b323d",
        boxShadow: "0 2px 6px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.06)",
        color: "#4ade80",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 0,
        cursor: "pointer",
        outline: "none",
        flexShrink: 0,
        ...i
      },
      children: e
    }
  );
}, ho = M(
  function({ src: t, autoPlay: a, isMuted: n, onPlayStateChange: r, onEnded: i, style: d }, m) {
    const l = K(null), c = K(null), p = K(!1), s = K(!1), f = K(!1), v = K({ onPlayStateChange: r, onEnded: i });
    v.current = { onPlayStateChange: r, onEnded: i };
    const C = K({ autoPlay: a, isMuted: n, videoId: Ae(t) ?? "" });
    return C.current = {
      autoPlay: a,
      isMuted: n,
      videoId: Ae(t) ?? ""
    }, ya(
      m,
      () => ({
        play: () => {
          const y = c.current;
          !y || !p.current || (f.current && (f.current = !1, y.seekTo(0, !0)), y.playVideo());
        },
        pause: () => {
          const y = c.current;
          !y || !p.current || y.pauseVideo();
        },
        seekToStart: () => {
          const y = c.current;
          !y || !p.current || (f.current = !1, y.seekTo(0, !0));
        },
        unMute: () => {
          const y = c.current;
          !y || !p.current || y.unMute();
        },
        mute: () => {
          const y = c.current;
          !y || !p.current || y.mute();
        },
        isPaused: () => !s.current || f.current
      }),
      []
    ), W(() => {
      if (!l.current) return;
      let S = !1;
      return mo().then((z) => {
        if (S || !l.current) return;
        const _ = document.createElement("div");
        _.style.width = "100%", _.style.height = "100%", l.current.innerHTML = "", l.current.appendChild(_);
        const { videoId: D, autoPlay: q } = C.current;
        c.current = new z.Player(_, {
          videoId: D,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: q ? 1 : 0,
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
            onReady: (L) => {
              S || (p.current = !0, C.current.isMuted ? L.target.mute() : L.target.unMute(), C.current.autoPlay && L.target.playVideo());
            },
            onStateChange: (L) => {
              S || (L.data === z.PlayerState.PLAYING ? (s.current = !0, f.current = !1, v.current.onPlayStateChange(!0)) : L.data === z.PlayerState.PAUSED ? (s.current = !1, v.current.onPlayStateChange(!1)) : L.data === z.PlayerState.ENDED && (s.current = !1, f.current = !0, v.current.onEnded()));
            }
          }
        });
      }).catch(() => {
        s.current = !1, v.current.onPlayStateChange(!1);
      }), () => {
        var z;
        S = !0, p.current = !1, s.current = !1;
        try {
          (z = c.current) == null || z.destroy();
        } catch {
        }
        c.current = null;
      };
    }, []), W(() => {
      const y = c.current, S = Ae(t);
      !y || !p.current || !S || (f.current = !1, a ? y.loadVideoById(S) : (y.cueVideoById(S), s.current = !1, v.current.onPlayStateChange(!1)));
    }, [t, a]), W(() => {
      const y = c.current;
      !y || !p.current || (n ? y.mute() : y.unMute());
    }, [n]), /* @__PURE__ */ o(
      "div",
      {
        ref: l,
        style: {
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          ...d
        }
      }
    );
  }
), fo = ({
  videoRef: e,
  youtubeRef: t,
  source: a,
  videoUrl: n,
  autoPlay: r = !0,
  title: i,
  hasStarted: d,
  isPlaying: m = !1,
  isFullscreen: l = !1,
  isMuted: c = !1,
  clipNumber: p,
  mode: s = "light",
  titleAlign: f = "left",
  surroundSrc: v,
  onTogglePlay: C,
  onToggleFullscreen: y,
  onToggleMute: S,
  onPrevClip: z,
  onNextClip: _,
  onPlayStateChange: D,
  onEnded: q,
  onPlaqueClick: L
}) => {
  const [H, X] = O(
    () => typeof window < "u" ? window.matchMedia("(max-width: 560px)").matches : !1
  ), [N, re] = O(
    () => typeof window < "u" ? window.innerHeight > window.innerWidth : !1
  ), k = K(null), $ = K(null), R = K(null), J = K(!1);
  W(() => {
    const x = $.current, A = R.current;
    return () => {
      x && Y.killTweensOf(x), A && Y.killTweensOf(A);
    };
  }, []), W(() => {
    if (typeof window > "u") return;
    const x = window.matchMedia("(max-width: 560px)");
    X(x.matches);
    const A = (te) => X(te.matches);
    return x.addEventListener("change", A), () => x.removeEventListener("change", A);
  }, []), W(() => {
    if (typeof window > "u") return;
    const x = () => {
      re(window.innerHeight > window.innerWidth);
    };
    return x(), window.addEventListener("resize", x), window.addEventListener("orientationchange", x), () => {
      window.removeEventListener("resize", x), window.removeEventListener("orientationchange", x);
    };
  }, []), W(() => {
    var A, te;
    const x = k.current;
    if (x)
      if (l)
        he() || Y.fromTo(
          x,
          { scale: 0.72, opacity: 0.85 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            ease: "back.out(1.4)",
            clearProps: "transform,opacity"
          }
        ), typeof x.requestFullscreen == "function" && x.requestFullscreen().then(() => {
          var xe, fe;
          J.current = !0;
          const G = screen.orientation;
          (fe = (xe = G == null ? void 0 : G.lock) == null ? void 0 : xe.call(G, "landscape")) == null || fe.catch(() => {
          });
        }).catch(() => {
          J.current = !1;
        });
      else {
        typeof document < "u" && document.fullscreenElement === x && (J.current = !1, (A = document.exitFullscreen) == null || A.call(document).catch(() => {
        }));
        try {
          const G = screen.orientation;
          (te = G == null ? void 0 : G.unlock) == null || te.call(G);
        } catch {
        }
      }
  }, [l]), W(() => {
    if (!l || typeof document > "u") return;
    const x = () => {
      J.current && !document.fullscreenElement && (J.current = !1, y == null || y());
    }, A = (te) => {
      te.key === "Escape" && !document.fullscreenElement && (y == null || y());
    };
    return document.addEventListener("fullscreenchange", x), window.addEventListener("keydown", A), () => {
      document.removeEventListener("fullscreenchange", x), window.removeEventListener("keydown", A);
    };
  }, [l, y]);
  const ee = s === "dark" ? "rgba(2, 6, 23, 0.72)" : "rgba(42, 27, 16, 0.36)";
  return /* @__PURE__ */ w(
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
        /* @__PURE__ */ w(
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
              boxShadow: `0 18px 36px ${ee}, 0 4px 10px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255, 255, 255, 0.14), inset 0 -2px 0 rgba(0, 0, 0, 0.65)`,
              display: "flex",
              flexDirection: "column",
              gap: "clamp(8px, 1.8vw, 14px)"
            },
            children: [
              v && /* @__PURE__ */ o(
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
              /* @__PURE__ */ w(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    gap: H ? 6 : "clamp(6px, 1.4vw, 10px)",
                    padding: H ? 0 : "clamp(8px, 1.8vw, 12px) clamp(8px, 1.8vw, 12px) clamp(6px, 1.4vw, 10px)",
                    borderRadius: H ? 0 : 8,
                    background: H ? "transparent" : "linear-gradient(180deg, #22262e 0%, #171a20 100%)",
                    border: H ? "none" : "1.5px solid #0c0e12",
                    boxShadow: H ? "none" : "inset 0 2px 6px rgba(0, 0, 0, 0.65), 0 1px 0 rgba(255, 255, 255, 0.08)",
                    minWidth: 0
                  },
                  children: [
                    (() => {
                      const A = `${p !== void 0 ? `CH ${String(p).padStart(2, "0")} · ` : ""}${i}`;
                      return /* @__PURE__ */ o(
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
                          children: /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: L,
                              title: A,
                              "aria-label": L ? `Open playlist (${A})` : A,
                              style: {
                                display: "block",
                                width: "100%",
                                boxSizing: "border-box",
                                overflow: "hidden",
                                textOverflow: "ellipsis",
                                textAlign: f,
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
                                cursor: L ? "pointer" : "default"
                              },
                              children: A
                            }
                          )
                        }
                      );
                    })(),
                    /* @__PURE__ */ w("div", { style: { position: "relative", width: "100%" }, children: [
                      /* @__PURE__ */ w(
                        "button",
                        {
                          ref: k,
                          type: "button",
                          onClick: l ? y : C,
                          "aria-label": l ? `Exit full screen for ${i}` : m ? `Pause ${i}` : `Play ${i}`,
                          style: l ? {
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
                            !d && /* @__PURE__ */ o(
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
                                children: /* @__PURE__ */ w(
                                  "svg",
                                  {
                                    viewBox: "0 0 240 180",
                                    width: "100%",
                                    height: "100%",
                                    "aria-hidden": "true",
                                    style: { display: "block" },
                                    children: [
                                      /* @__PURE__ */ o("rect", { x: "24", y: "24", width: "32", height: "84", fill: "#e2e8f0", opacity: "0.85" }),
                                      /* @__PURE__ */ o("rect", { x: "56", y: "24", width: "32", height: "84", fill: "#f59e0b", opacity: "0.85" }),
                                      /* @__PURE__ */ o("rect", { x: "88", y: "24", width: "32", height: "84", fill: "#14b8a6", opacity: "0.85" }),
                                      /* @__PURE__ */ o("rect", { x: "120", y: "24", width: "32", height: "84", fill: "#22c55e", opacity: "0.85" }),
                                      /* @__PURE__ */ o("rect", { x: "152", y: "24", width: "32", height: "84", fill: "#a855f7", opacity: "0.85" }),
                                      /* @__PURE__ */ o("rect", { x: "184", y: "24", width: "32", height: "84", fill: "#ef4444", opacity: "0.85" }),
                                      /* @__PURE__ */ o(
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
                                      /* @__PURE__ */ o("line", { x1: "120", y1: "42", x2: "120", y2: "138", stroke: "#f8fafc", strokeWidth: "1.5", opacity: "0.6" }),
                                      /* @__PURE__ */ o("line", { x1: "72", y1: "90", x2: "168", y2: "90", stroke: "#f8fafc", strokeWidth: "1.5", opacity: "0.6" }),
                                      /* @__PURE__ */ o("rect", { x: "64", y: "132", width: "112", height: "24", rx: "4", fill: "#0f172a", stroke: "#475569", strokeWidth: "1.5" }),
                                      /* @__PURE__ */ o(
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
                            a === "youtube" ? /* @__PURE__ */ o(
                              ho,
                              {
                                ref: t,
                                src: n,
                                autoPlay: r,
                                isMuted: c,
                                onPlayStateChange: D,
                                onEnded: q,
                                style: {
                                  display: "block",
                                  width: l && N ? "100dvh" : "100%",
                                  height: l && N ? "100vw" : "100%",
                                  maxWidth: "none",
                                  maxHeight: "none",
                                  flexShrink: 0,
                                  transform: l && N ? "rotate(90deg)" : "none",
                                  opacity: d ? 1 : 0
                                }
                              }
                            ) : /* @__PURE__ */ o(
                              "video",
                              {
                                ref: e,
                                src: n,
                                muted: c,
                                playsInline: !0,
                                preload: "metadata",
                                onPlay: () => D(!0),
                                onPause: () => {
                                  var x;
                                  (x = e.current) != null && x.ended || D(!1);
                                },
                                onEnded: q,
                                style: l ? {
                                  display: "block",
                                  width: N ? "100dvh" : "100%",
                                  height: N ? "100vw" : "100%",
                                  maxWidth: "none",
                                  maxHeight: "none",
                                  flexShrink: 0,
                                  transform: N ? "rotate(90deg)" : "none",
                                  objectFit: "contain",
                                  objectPosition: "center",
                                  opacity: d ? 1 : 0
                                } : {
                                  display: "block",
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  objectPosition: "center",
                                  opacity: d ? 1 : 0
                                }
                              }
                            ),
                            !l && /* @__PURE__ */ o(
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
                      !l && (() => {
                        const x = {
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
                        return /* @__PURE__ */ w(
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
                              /* @__PURE__ */ o(
                                "button",
                                {
                                  ref: $,
                                  type: "button",
                                  onClick: (A) => {
                                    Ne($.current, !0), C(), A.currentTarget.blur();
                                  },
                                  onMouseEnter: () => {
                                    me($.current);
                                  },
                                  onMouseLeave: () => {
                                    pe($.current);
                                  },
                                  onPointerDown: () => {
                                    je($.current);
                                  },
                                  onFocus: () => {
                                    me($.current);
                                  },
                                  onBlur: () => {
                                    pe($.current);
                                  },
                                  "aria-label": m ? `Pause ${i}` : `Play ${i}`,
                                  style: x,
                                  children: m ? /* @__PURE__ */ w(
                                    "svg",
                                    {
                                      width: "44%",
                                      height: "44%",
                                      viewBox: "0 0 24 24",
                                      fill: "currentColor",
                                      "aria-hidden": "true",
                                      children: [
                                        /* @__PURE__ */ o("rect", { x: "6", y: "4", width: "4", height: "16", rx: "1" }),
                                        /* @__PURE__ */ o("rect", { x: "14", y: "4", width: "4", height: "16", rx: "1" })
                                      ]
                                    }
                                  ) : /* @__PURE__ */ o(
                                    "svg",
                                    {
                                      width: "44%",
                                      height: "44%",
                                      viewBox: "0 0 24 24",
                                      fill: "currentColor",
                                      "aria-hidden": "true",
                                      children: /* @__PURE__ */ o("polygon", { points: "6 4 20 12 6 20 6 4" })
                                    }
                                  )
                                }
                              ),
                              p !== void 0 && /* @__PURE__ */ o(
                                "button",
                                {
                                  ref: R,
                                  type: "button",
                                  onClick: (A) => {
                                    Ne(R.current, !0), L == null || L(), A.currentTarget.blur();
                                  },
                                  onMouseEnter: () => {
                                    me(R.current);
                                  },
                                  onMouseLeave: () => {
                                    pe(R.current);
                                  },
                                  onPointerDown: () => {
                                    je(R.current);
                                  },
                                  onFocus: () => {
                                    me(R.current);
                                  },
                                  onBlur: () => {
                                    pe(R.current);
                                  },
                                  "aria-label": L ? `Open playlist (Channel ${p})` : `Channel ${p}`,
                                  style: {
                                    ...x,
                                    fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                    fontSize: "clamp(13px, 3vw, 18px)",
                                    fontWeight: 800,
                                    fontVariantNumeric: "tabular-nums",
                                    lineHeight: 1,
                                    cursor: L ? "pointer" : "default"
                                  },
                                  children: String(p).padStart(2, "0")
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
              /* @__PURE__ */ w(
                "div",
                {
                  style: {
                    display: "grid",
                    gridTemplateColumns: H ? "auto 1fr auto" : "1fr auto 1fr",
                    alignItems: "center",
                    gap: "clamp(8px, 2vw, 16px)",
                    padding: "2px 4px 0"
                  },
                  children: [
                    !H && /* @__PURE__ */ o(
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
                    /* @__PURE__ */ w(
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
                          /* @__PURE__ */ o(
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
                          !H && /* @__PURE__ */ o(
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
                    /* @__PURE__ */ w(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "flex-end",
                          gap: 6
                        },
                        children: [
                          z && /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: z,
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
                          _ && /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: _,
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
                          S && /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: S,
                              "aria-label": c ? "Unmute sound" : "Mute sound",
                              title: c ? "Sound muted (click to unmute)" : "Sound on (click to mute)",
                              style: {
                                padding: "3px 7px",
                                borderRadius: 3,
                                background: "linear-gradient(180deg, #262b34 0%, #16191f 100%)",
                                border: "1px solid #0a0c0f",
                                color: c ? "#fbbf24" : "#4ade80",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 10,
                                fontWeight: 700,
                                cursor: "pointer"
                              },
                              children: c ? "MUTED" : "SOUND"
                            }
                          ),
                          y && /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: y,
                              "aria-label": l ? "Exit full screen" : "Full screen",
                              title: l ? "Exit full screen" : "Full screen",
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
                          !H && /* @__PURE__ */ o(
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
                          /* @__PURE__ */ o(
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
                          /* @__PURE__ */ o(
                            "div",
                            {
                              "aria-hidden": "true",
                              style: {
                                width: 7,
                                height: 7,
                                borderRadius: "50%",
                                background: m ? "#22c55e" : "#ef4444",
                                boxShadow: m ? "0 0 8px rgba(34, 197, 94, 0.9)" : "0 0 6px rgba(239, 68, 68, 0.75)"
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
        /* @__PURE__ */ o(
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
            children: [0, 1].map((x) => /* @__PURE__ */ o(
              "div",
              {
                style: {
                  width: 48,
                  height: 7,
                  borderRadius: "0 0 4px 4px",
                  background: "#0f1217",
                  border: "1.5px solid #07090b",
                  borderTop: "none",
                  boxShadow: `0 4px 10px ${ee}`
                }
              },
              x
            ))
          }
        )
      ]
    }
  );
}, go = lo, ea = "tv:current-clip";
function yo(e) {
  if (e.length === 0)
    return {
      id: "empty",
      title: "No clips configured",
      source: "local",
      src: ""
    };
  if (typeof window > "u") return e[0];
  try {
    const t = window.localStorage.getItem(ea);
    return t ? e.find((a) => a.id === t) ?? e[0] : e[0];
  } catch {
    return e[0];
  }
}
function bo(e) {
  if (!(typeof window > "u"))
    try {
      window.localStorage.setItem(ea, e);
    } catch {
    }
}
function wo(e) {
  if (e.source === "youtube" || e.src.startsWith("http://") || e.src.startsWith("https://") || e.src.startsWith("/"))
    return e.src;
  const a = `/tv/mp4/${e.src.replace(/^\.\//, "").replace(/^assets\/mp4\//, "")}`;
  if (typeof window < "u") {
    const { hostname: n, port: r } = window.location;
    if (!(n === "modern-flash.pro" || n === "studio.modern-flash.pro" || (n === "localhost" || n === "127.0.0.1") && (r === "3800" || r === "3830" || r === "3880")))
      return `https://modern-flash.pro${a}`;
  }
  return a;
}
function xo() {
  var e;
  if (typeof document < "u") {
    const t = [document.documentElement, document.body].filter(Boolean);
    for (const a of t) {
      const n = a.getAttribute("data-theme");
      if (a.classList.contains("dark") || n === "dark") return "dark";
      if (a.classList.contains("light") || n === "light") return "light";
    }
  }
  return typeof window < "u" && ((e = window.matchMedia) != null && e.call(window, "(prefers-color-scheme: dark)").matches) ? "dark" : "light";
}
const vo = ({
  width: e = "100%",
  height: t = "100%",
  mode: a,
  theme: n,
  clips: r,
  autoPlay: i = !0,
  loop: d = !0,
  speed: m = 1,
  onComplete: l,
  className: c,
  style: p,
  shareRightOffset: s
}) => {
  const { isMuted: f } = Aa(), v = r && r.length > 0 ? r : go, C = ba(
    () => Array.from(
      new Set(v.flatMap((u) => u.channels ?? []))
    ).sort((u, h) => u.localeCompare(h)),
    [v]
  ), y = () => a || n || "light", [S, z] = O(y), [_, D] = O(!1), [q, L] = O(!1), [H, X] = O(i ? !0 : f), N = K(!1), re = K(!1), [k, $] = O(() => yo(v)), [R, J] = O(null), [se, ee] = O(!1), [x, A] = O(null), [te, G] = O(!1), [xe, fe] = O(
    () => typeof window < "u" ? window.matchMedia("(min-width: 1201px)").matches : !1
  ), [qe, Ze] = O(
    () => typeof window < "u" ? window.matchMedia("(max-width: 560px)").matches : !1
  ), ta = K(null), Xe = K(null), Je = K(null), ae = K(null), ne = K(null), Te = K(null), ie = K(i), Fe = K(i), Qe = R ? v.filter((u) => {
    var h;
    return (h = u.channels) == null ? void 0 : h.includes(R);
  }) : v, U = Qe.length > 0 ? Qe : v, Re = Math.max(
    0,
    U.findIndex((u) => u.id === k.id)
  ), et = x ? v.filter((u) => {
    var h;
    return (h = u.channels) == null ? void 0 : h.includes(x);
  }) : [];
  W(() => {
    a ? z(a) : n && z(n);
  }, [a, n]), W(() => {
    if (typeof window > "u") return;
    const u = (I) => {
      const P = I;
      if (typeof P.detail == "string")
        (P.detail === "dark" || P.detail === "light") && z(P.detail);
      else if (P.detail) {
        const Q = P.detail.mode ?? P.detail.theme;
        (Q === "dark" || Q === "light") && z(Q);
      }
    };
    window.addEventListener("flash:theme", u), window.addEventListener("flash:mode", u);
    const h = new MutationObserver(() => {
      !a && !n && z(xo());
    });
    return h.observe(document.documentElement, {
      attributes: !0,
      attributeFilter: ["class", "data-theme"]
    }), () => {
      window.removeEventListener("flash:theme", u), window.removeEventListener("flash:mode", u), h.disconnect();
    };
  }, [a, n]), W(() => {
    if (typeof window > "u") return;
    const u = window.matchMedia("(min-width: 1201px)"), h = window.matchMedia("(max-width: 560px)");
    fe(u.matches), Ze(h.matches);
    const I = (Q) => fe(Q.matches), P = (Q) => Ze(Q.matches);
    return u.addEventListener("change", I), h.addEventListener("change", P), () => {
      u.removeEventListener("change", I), h.removeEventListener("change", P);
    };
  }, []), W(() => {
    var I;
    const u = Xe.current;
    if (!u) return;
    if ((I = Te.current) == null || I.kill(), he()) {
      Y.set(u, { opacity: 1, scale: 1, y: 0 });
      return;
    }
    const h = Y.timeline({
      paused: !i,
      onComplete: () => {
        Y.set(u, { clearProps: "transform" }), l == null || l();
      }
    });
    return h.timeScale(m), Y.set(u, {
      transformOrigin: "50% 50%",
      scale: 0.9,
      opacity: 0,
      y: 12
    }), h.to(u, {
      opacity: 1,
      scale: 1,
      y: 0,
      duration: 0.55,
      ease: "back.out(1.4)"
    }), Te.current = h, () => {
      h.kill(), Te.current = null;
    };
  }, [i, d, m, l]);
  const aa = "#f3efe7", na = "#0f172a", tt = wo(k);
  W(() => {
    if (k.source !== "local") return;
    const u = ae.current;
    if (!u) return;
    if (u.currentTime = 0, !ie.current) {
      u.pause(), D(!1);
      return;
    }
    const h = u.play();
    h && typeof h.catch == "function" && h.catch(() => {
      D(!1);
    });
  }, [k.id, k.source, tt]), W(() => {
    bo(k.id);
  }, [k.id]), W(() => {
    if (!se && !te || typeof window > "u") return;
    const u = (h) => {
      h.key === "Escape" && (ee(!1), A(null), G(!1));
    };
    return window.addEventListener("keydown", u), () => window.removeEventListener("keydown", u);
  }, [se, te]), W(() => {
    var u;
    te && ((u = Je.current) == null || u.scrollIntoView({
      block: "center",
      behavior: "auto"
    }));
  }, [te]);
  const ve = () => {
    var u;
    if (ie.current = !1, k.source === "youtube")
      (u = ne.current) == null || u.pause();
    else {
      const h = ae.current;
      h && !h.paused && h.pause();
    }
    D(!1);
  }, oa = () => {
    var I, P;
    if (ie.current = !0, k.source === "youtube") {
      (I = ne.current) == null || I.seekToStart(), (P = ne.current) == null || P.play();
      return;
    }
    const u = ae.current;
    if (!u) return;
    u.currentTime = 0;
    const h = u.play();
    h && typeof h.catch == "function" && h.catch(() => {
      D(!1);
    });
  }, at = () => {
    var u;
    N.current || (Fe.current = !1, X(!1), ae.current && (ae.current.muted = !1), (u = ne.current) == null || u.unMute());
  }, ra = () => {
    X((u) => {
      var I, P;
      const h = !u;
      return N.current = h, Fe.current = !1, ae.current && (ae.current.muted = h), h ? (I = ne.current) == null || I.mute() : (P = ne.current) == null || P.unMute(), h;
    });
  }, ge = (u) => {
    if (ie.current = !0, at(), u.id === k.id) {
      oa();
      return;
    }
    $(u);
  }, ia = () => {
    ve(), G(!1), A(null), ee(!0);
  }, nt = () => {
    ee(!1), A(null);
  }, sa = () => {
    ve(), ee(!1), A(null), G(!0);
  }, ot = () => {
    G(!1);
  }, ca = (u) => {
    G(!1), ge(u);
  }, rt = (u, h) => {
    const I = v.filter((P) => {
      var Q;
      return (Q = P.channels) == null ? void 0 : Q.includes(u);
    });
    I.length !== 0 && (J(u), ee(!1), A(null), ge(h ?? I[0]));
  }, Me = () => {
    v.length !== 0 && (J(null), ee(!1), G(!1), A(null), ge(v[0]));
  }, da = () => {
    if (at(), k.source === "youtube") {
      const h = ne.current;
      if (!h) return;
      h.isPaused() ? (ie.current = !0, h.play()) : ve();
      return;
    }
    const u = ae.current;
    if (u)
      if (u.paused || u.ended) {
        u.ended && (u.currentTime = 0), ie.current = !0;
        const h = u.play();
        h && typeof h.catch == "function" && h.catch(() => {
          D(!1);
        });
      } else
        ve();
  }, la = () => {
    L((u) => {
      var I;
      const h = !u;
      if (h)
        if (k.source === "youtube")
          (I = ne.current) != null && I.isPaused() && (ie.current = !0, ne.current.play());
        else {
          const P = ae.current;
          if (P && (P.paused || P.ended)) {
            P.ended && (P.currentTime = 0), ie.current = !0;
            const Q = P.play();
            Q && typeof Q.catch == "function" && Q.catch(() => {
              D(!1);
            });
          }
        }
      return h;
    });
  };
  W(() => {
    var u, h;
    if (!re.current) {
      re.current = !0;
      return;
    }
    Fe.current = !1, N.current = f, X(f), ae.current && (ae.current.muted = f), f ? (u = ne.current) == null || u.mute() : (h = ne.current) == null || h.unMute();
  }, [f]);
  const ua = () => {
    if (D(!1), !i || U.length === 0) return;
    const h = U.findIndex((I) => I.id === k.id) + 1;
    if (h >= U.length) {
      if (!d) return;
      ie.current = !0, $(U[0]);
      return;
    }
    ie.current = !0, $(U[h]);
  }, ma = () => {
    if (U.length <= 1) return;
    const u = (Re - 1 + U.length) % U.length;
    ge(U[u]);
  }, pa = () => {
    if (U.length <= 1) return;
    const u = (Re + 1) % U.length;
    ge(U[u]);
  };
  return /* @__PURE__ */ w(
    "div",
    {
      ref: ta,
      "data-testid": "tv-movie-clip",
      "data-playing": _ ? "true" : "false",
      className: c,
      style: {
        position: "relative",
        width: e,
        height: t,
        background: aa,
        color: na,
        overflow: "hidden",
        userSelect: "none",
        ...p
      },
      children: [
        /* @__PURE__ */ w(
          "div",
          {
            "aria-hidden": "true",
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 0,
              pointerEvents: "none",
              overflow: "hidden",
              background: "linear-gradient(180deg, #f8f6f1 0%, #efeae0 62%, #e3ddd0 100%)"
            },
            children: [
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "-8%",
                    left: "-4%",
                    width: "34%",
                    height: "68%",
                    background: "linear-gradient(135deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 252, 242, 0.72) 55%, rgba(248, 246, 241, 0) 100%)",
                    filter: "blur(18px)",
                    borderRadius: 12
                  }
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "6%",
                    left: "4%",
                    width: "18%",
                    height: "46%",
                    borderRadius: 6,
                    border: "8px solid rgba(226, 220, 208, 0.45)",
                    boxShadow: "inset 0 0 24px rgba(255, 255, 255, 0.9)",
                    filter: "blur(7px)",
                    opacity: 0.75
                  }
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    position: "absolute",
                    top: "12%",
                    right: "8%",
                    width: "13%",
                    aspectRatio: "3 / 4",
                    minWidth: 72,
                    maxWidth: 140,
                    borderRadius: 4,
                    background: "#faf8f4",
                    border: "5px solid #d6cec0",
                    boxShadow: "0 8px 20px rgba(15, 23, 42, 0.08)",
                    filter: "blur(4px)",
                    opacity: 0.8,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center"
                  },
                  children: /* @__PURE__ */ o(
                    "div",
                    {
                      style: {
                        width: "56%",
                        height: "56%",
                        borderRadius: "50%",
                        background: "radial-gradient(circle at 40% 35%, #cbd5e1 0%, #94a3b8 100%)",
                        opacity: 0.55
                      }
                    }
                  )
                }
              ),
              /* @__PURE__ */ w(
                "svg",
                {
                  viewBox: "0 0 180 240",
                  style: {
                    position: "absolute",
                    bottom: "16%",
                    right: "3%",
                    width: "clamp(90px, 14vw, 180px)",
                    height: "auto",
                    filter: "blur(5px)",
                    opacity: 0.72
                  },
                  children: [
                    /* @__PURE__ */ o("ellipse", { cx: "90", cy: "120", rx: "22", ry: "62", transform: "rotate(-24 90 120)", fill: "#7d9b76" }),
                    /* @__PURE__ */ o("ellipse", { cx: "102", cy: "115", rx: "20", ry: "58", transform: "rotate(22 102 115)", fill: "#6a8863" }),
                    /* @__PURE__ */ o("ellipse", { cx: "95", cy: "95", rx: "18", ry: "54", transform: "rotate(-4 95 95)", fill: "#89a882" }),
                    /* @__PURE__ */ o("rect", { x: "64", y: "168", width: "52", height: "58", rx: "8", fill: "#d6cfc2" })
                  ]
                }
              ),
              /* @__PURE__ */ o(
                "div",
                {
                  style: {
                    position: "absolute",
                    left: 0,
                    right: 0,
                    bottom: 0,
                    height: "20%",
                    minHeight: 72,
                    background: "linear-gradient(180deg, #dcc4a1 0%, #c8aa80 22%, #b59467 100%)",
                    borderTop: "2px solid rgba(255, 250, 240, 0.75)",
                    boxShadow: "inset 0 6px 14px rgba(120, 90, 50, 0.14)"
                  }
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            style: {
              position: "absolute",
              bottom: "clamp(12px, 2vh, 20px)",
              right: s ?? "clamp(12px, 2vw, 24px)",
              zIndex: 36,
              display: "flex",
              justifyContent: "flex-end"
            },
            children: /* @__PURE__ */ o(
              co,
              {
                size: "fat",
                tone: "dark",
                dialogTheme: "trinitron",
                image: "/tv-og.png",
                title: "Modern Flash TV",
                description: "1990s Sony Trinitron clip sequencer supporting local MP4s and YouTube streams."
              }
            )
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            style: {
              position: "relative",
              zIndex: 1,
              width: "100%",
              height: "100%",
              overflowX: "hidden",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "flex-start",
              padding: qe ? "12px 10px 24px" : "16px 16px 24px",
              boxSizing: "border-box",
              gap: 12
            },
            children: /* @__PURE__ */ o(
              "div",
              {
                style: {
                  position: "relative",
                  zIndex: 1,
                  marginTop: "auto",
                  marginBottom: "auto",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 14,
                  width: "min(1000px, 100%)"
                },
                children: /* @__PURE__ */ o(
                  "div",
                  {
                    ref: Xe,
                    style: {
                      width: qe ? "100%" : "90%",
                      minWidth: 0,
                      maxWidth: xe ? 684 : 900
                    },
                    children: /* @__PURE__ */ o(
                      fo,
                      {
                        videoRef: ae,
                        youtubeRef: ne,
                        source: k.source,
                        videoUrl: tt,
                        autoPlay: ie.current,
                        title: k.title,
                        hasStarted: !0,
                        isPlaying: _,
                        isFullscreen: q,
                        isMuted: H,
                        clipNumber: Re + 1,
                        mode: S,
                        onTogglePlay: da,
                        onToggleFullscreen: la,
                        onToggleMute: ra,
                        onPrevClip: U.length > 1 ? ma : void 0,
                        onNextClip: U.length > 1 ? pa : void 0,
                        onPlayStateChange: D,
                        onEnded: ua,
                        onPlaqueClick: sa
                      }
                    )
                  }
                )
              }
            )
          }
        ),
        se && /* @__PURE__ */ o(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": x ? `${x} clips` : "Pick a Channel",
            onClick: nt,
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 40,
              background: "rgba(5, 8, 20, 0.72)",
              backdropFilter: "blur(6px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
              boxSizing: "border-box"
            },
            children: /* @__PURE__ */ w(
              "div",
              {
                onClick: (u) => u.stopPropagation(),
                style: {
                  width: "min(520px, 100%)",
                  maxHeight: "82%",
                  background: "linear-gradient(175deg, #1d222b 0%, #12151b 100%)",
                  color: "#f8fafc",
                  border: "1px solid rgba(148, 163, 184, 0.28)",
                  borderRadius: 20,
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
                  padding: 20,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14
                },
                children: [
                  /* @__PURE__ */ w(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12
                      },
                      children: [
                        /* @__PURE__ */ o(
                          "h2",
                          {
                            style: {
                              margin: 0,
                              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                              fontSize: 15,
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: "#4ade80",
                              textShadow: "0 0 8px rgba(74, 222, 128, 0.45)",
                              lineHeight: 1.25
                            },
                            children: x ? `${x} (${et.length})` : "PICK A CHANNEL"
                          }
                        ),
                        /* @__PURE__ */ o(
                          yt,
                          {
                            label: "Close",
                            mode: S,
                            size: 38,
                            onClick: nt,
                            icon: /* @__PURE__ */ w(
                              "svg",
                              {
                                width: "18",
                                height: "18",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2.4",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                "aria-hidden": "true",
                                children: [
                                  /* @__PURE__ */ o("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                                  /* @__PURE__ */ o("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                                ]
                              }
                            )
                          }
                        )
                      ]
                    }
                  ),
                  x === null ? /* @__PURE__ */ w(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 8,
                        overflowY: "auto",
                        padding: "2px 0"
                      },
                      children: [
                        C.map((u) => {
                          const h = R === u;
                          return /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: () => A(u),
                              style: {
                                padding: "8px 14px",
                                borderRadius: 6,
                                background: h ? "rgba(74, 222, 128, 0.16)" : "#090d12",
                                border: h ? "1px solid #4ade80" : "1px solid #2b323d",
                                color: h ? "#86efac" : "#4ade80",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                cursor: "pointer"
                              },
                              children: u
                            },
                            u
                          );
                        }),
                        R !== null && /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: Me,
                            style: {
                              padding: "8px 14px",
                              borderRadius: 6,
                              background: "#090d12",
                              border: "1px solid #2b323d",
                              color: "#cbd5e1",
                              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                              fontSize: 12,
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              cursor: "pointer"
                            },
                            children: "ALL CLIPS"
                          }
                        )
                      ]
                    }
                  ) : /* @__PURE__ */ w(Ct, { children: [
                    /* @__PURE__ */ w(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          flexWrap: "wrap"
                        },
                        children: [
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: Me,
                              style: {
                                padding: "6px 12px",
                                borderRadius: 6,
                                background: "#090d12",
                                border: "1px solid #2b323d",
                                color: "#cbd5e1",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                cursor: "pointer"
                              },
                              children: "CLEAR"
                            }
                          ),
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              onClick: () => rt(x),
                              style: {
                                padding: "6px 14px",
                                borderRadius: 6,
                                background: "rgba(74, 222, 128, 0.16)",
                                border: "1px solid #4ade80",
                                color: "#86efac",
                                fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                                fontSize: 12,
                                fontWeight: 700,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                cursor: "pointer"
                              },
                              children: "PLAY ALL"
                            }
                          )
                        ]
                      }
                    ),
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          display: "flex",
                          flexDirection: "column",
                          gap: 8,
                          overflowY: "auto",
                          padding: "2px 4px 4px 2px"
                        },
                        children: et.map((u, h) => /* @__PURE__ */ o(
                          gt,
                          {
                            clip: u,
                            clipNumber: h + 1,
                            mode: S,
                            selected: u.id === k.id && R === x,
                            onSelect: (I) => rt(x, I)
                          },
                          u.id
                        ))
                      }
                    )
                  ] })
                ]
              }
            )
          }
        ),
        te && /* @__PURE__ */ o(
          "div",
          {
            role: "dialog",
            "aria-modal": "true",
            "aria-label": R ? `${R} playlist` : "Playlist",
            onClick: ot,
            style: {
              position: "absolute",
              inset: 0,
              zIndex: 40,
              background: "rgba(5, 8, 20, 0.72)",
              backdropFilter: "blur(6px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: 16,
              boxSizing: "border-box"
            },
            children: /* @__PURE__ */ w(
              "div",
              {
                onClick: (u) => u.stopPropagation(),
                style: {
                  width: "min(520px, 100%)",
                  maxHeight: "82%",
                  background: "linear-gradient(175deg, #1d222b 0%, #12151b 100%)",
                  color: "#f8fafc",
                  border: "1px solid rgba(148, 163, 184, 0.28)",
                  borderRadius: 20,
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.35)",
                  padding: 20,
                  boxSizing: "border-box",
                  display: "flex",
                  flexDirection: "column",
                  gap: 14
                },
                children: [
                  /* @__PURE__ */ w(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: 12
                      },
                      children: [
                        /* @__PURE__ */ o(
                          "h2",
                          {
                            style: {
                              margin: 0,
                              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                              fontSize: 15,
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              color: "#4ade80",
                              textShadow: "0 0 8px rgba(74, 222, 128, 0.45)",
                              lineHeight: 1.25
                            },
                            children: R ? `${R} (${U.length})` : `ALL CLIPS (${U.length})`
                          }
                        ),
                        /* @__PURE__ */ o(
                          yt,
                          {
                            label: "Close",
                            mode: S,
                            size: 38,
                            onClick: ot,
                            icon: /* @__PURE__ */ w(
                              "svg",
                              {
                                width: "18",
                                height: "18",
                                viewBox: "0 0 24 24",
                                fill: "none",
                                stroke: "currentColor",
                                strokeWidth: "2.4",
                                strokeLinecap: "round",
                                strokeLinejoin: "round",
                                "aria-hidden": "true",
                                children: [
                                  /* @__PURE__ */ o("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                                  /* @__PURE__ */ o("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                                ]
                              }
                            )
                          }
                        )
                      ]
                    }
                  ),
                  C.length > 0 && /* @__PURE__ */ w(
                    "div",
                    {
                      style: {
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        width: "100%"
                      },
                      children: [
                        /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: ia,
                            style: {
                              flex: 1,
                              padding: "8px 12px",
                              borderRadius: 6,
                              background: "#090d12",
                              border: "1px solid #2b323d",
                              color: "#4ade80",
                              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                              fontSize: 12,
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              cursor: "pointer"
                            },
                            children: R ? `CHANNEL (${R})` : "PICK A CHANNEL"
                          }
                        ),
                        R !== null && /* @__PURE__ */ o(
                          "button",
                          {
                            type: "button",
                            onClick: Me,
                            style: {
                              padding: "8px 12px",
                              borderRadius: 6,
                              background: "#090d12",
                              border: "1px solid #2b323d",
                              color: "#cbd5e1",
                              fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
                              fontSize: 12,
                              fontWeight: 700,
                              letterSpacing: "0.08em",
                              textTransform: "uppercase",
                              cursor: "pointer"
                            },
                            children: "CLEAR"
                          }
                        )
                      ]
                    }
                  ),
                  /* @__PURE__ */ o(
                    "div",
                    {
                      style: {
                        display: "flex",
                        flexDirection: "column",
                        gap: 8,
                        overflowY: "auto",
                        padding: "2px 4px 4px 2px"
                      },
                      children: U.map((u, h) => {
                        const I = u.id === k.id;
                        return /* @__PURE__ */ o(
                          "div",
                          {
                            ref: I ? Je : void 0,
                            children: /* @__PURE__ */ o(
                              gt,
                              {
                                clip: u,
                                clipNumber: h + 1,
                                mode: S,
                                selected: I,
                                onSelect: ca
                              }
                            )
                          },
                          u.id
                        );
                      })
                    }
                  )
                ]
              }
            )
          }
        )
      ]
    }
  );
}, Ve = {
  id: "tv",
  name: "TV Flash Movie",
  version: "1.0.0",
  description: "RetroTV sequential clip player supporting local MP4s and YouTube streams.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 700,
    aspectRatio: "1200/700",
    backgroundColor: "transparent",
    fps: 60
  },
  defaultProps: {
    autoPlay: !0,
    loop: !0,
    speed: 1
  }
};
function ko(e) {
  const t = e.container, a = xa(t);
  let n = {
    ...Ve.defaultProps,
    ...e.props,
    onComplete: () => {
      var i;
      (i = e.onComplete) == null || i.call(e), e.dispatchEvent("flash:complete", { id: Ve.id });
    }
  };
  const r = (i) => {
    a.render(B.createElement(vo, i));
  };
  return r(n), {
    play() {
      n = { ...n, autoPlay: !0 }, r(n);
    },
    pause() {
      n = { ...n, autoPlay: !1, loop: !1 }, r(n);
    },
    stop() {
      n = { ...n, autoPlay: !1, loop: !1 }, r(n);
    },
    destroy() {
      try {
        a.unmount();
      } catch (i) {
        console.warn("[TVMovie] Error during root unmount:", i);
      }
    },
    setProps(i) {
      n = {
        ...n,
        ...i
      }, r(n);
    }
  };
}
const Co = {
  manifest: Ve,
  mount: ko
};
if (typeof window < "u") {
  const e = window;
  e.FlashPlayer && typeof e.FlashPlayer.registerMovie == "function" && e.FlashPlayer.registerMovie(Co);
}
export {
  Co as definition,
  Ve as manifest,
  ko as mount
};
