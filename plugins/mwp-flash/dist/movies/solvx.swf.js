var p1 = Object.defineProperty;
var u1 = (e, t, a) => t in e ? p1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[t] = a;
var ee = (e, t, a) => u1(e, typeof t != "symbol" ? t + "" : t, a);
const We = globalThis.__MODERN_FLASH_RUNTIME__;
if (!We)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var vt;
const A = ((vt = We.React) == null ? void 0 : vt.default) ?? We.React, Ue = A.Children;
A.Component;
A.Fragment;
A.Profiler;
A.PureComponent;
A.StrictMode;
A.Suspense;
const h1 = A.cloneElement;
A.createContext;
A.createElement;
A.createRef;
const P = A.forwardRef, Xe = A.isValidElement;
A.lazy;
A.memo;
A.startTransition;
A.use;
A.useActionState;
const ne = A.useCallback;
A.useContext;
A.useDebugValue;
A.useDeferredValue;
const oe = A.useEffect, f1 = A.useId, g1 = A.useImperativeHandle;
A.useInsertionEffect;
A.useLayoutEffect;
const xe = A.useMemo;
A.useOptimistic;
A.useReducer;
const le = A.useRef, Z = A.useState, y1 = A.useSyncExternalStore;
A.useTransition;
A.version;
const He = globalThis.__MODERN_FLASH_RUNTIME__;
if (!He)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var Bt;
const Ft = ((Bt = He.ReactDOMClient) == null ? void 0 : Bt.default) ?? He.ReactDOMClient, C1 = Ft.createRoot;
Ft.hydrateRoot;
const At = globalThis.__MODERN_FLASH_RUNTIME__;
if (!At)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const Ye = At.ReactJSXRuntime, ke = Ye.Fragment, o = Ye.jsx, b = Ye.jsxs, St = globalThis.__MODERN_FLASH_RUNTIME__;
if (!St)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
const x1 = St.gsap, Ee = x1;
function Qe() {
  return typeof window > "u" || typeof window.matchMedia != "function" ? !1 : window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
const _t = {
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
}, ye = Object.fromEntries(
  _t.sounds.map((e) => [e.id, e])
);
let G = null, Be = null, be = !0;
function b1() {
  if (typeof window > "u") return null;
  if (!G) {
    const e = window.AudioContext || window.webkitAudioContext;
    if (e) {
      G = new e();
      const t = G.createDynamicsCompressor();
      t.threshold.setValueAtTime(-10, G.currentTime), t.knee.setValueAtTime(8, G.currentTime), t.ratio.setValueAtTime(4, G.currentTime), t.attack.setValueAtTime(3e-3, G.currentTime), t.release.setValueAtTime(0.2, G.currentTime), t.connect(G.destination), Be = G.createGain(), Be.gain.setValueAtTime(be ? 0 : 0.8, G.currentTime), Be.connect(t);
    }
  }
  return G && G.state === "suspended" && G.resume().catch(() => {
  }), G;
}
function nt(e) {
  return be = e, Be && G && Be.gain.setValueAtTime(be ? 0 : 0.8, G.currentTime), be || b1(), be;
}
const ot = "modern_flash_sound_muted";
class w1 {
  constructor() {
    ee(this, "audioCtx", null);
    ee(this, "masterGain", null);
    ee(this, "compressor", null);
    ee(this, "bufferCache", /* @__PURE__ */ new Map());
    ee(this, "pendingFetches", /* @__PURE__ */ new Map());
    ee(this, "activeInstances", /* @__PURE__ */ new Set());
    ee(this, "categoryGains", /* @__PURE__ */ new Map());
    ee(this, "masterVolume", 0.8);
    ee(this, "basePath", "");
    ee(this, "muted", !1);
    ee(this, "muteListeners", /* @__PURE__ */ new Set());
    if (typeof window < "u") {
      try {
        window.localStorage.getItem(ot) === "true" && (this.muted = !0, nt(!0));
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
    const a = ye[t];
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
        const i = this.basePath ? `${this.basePath}${a.path}` : a.path, s = await fetch(i);
        if (!s.ok)
          throw new Error(`HTTP ${s.status} loading ${i}`);
        const m = await s.arrayBuffer(), d = await r.decodeAudioData(m);
        return this.bufferCache.set(a.path, d), d;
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
    const a = Object.keys(ye).filter(
      (n) => ye[n].category === t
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
    const i = ye[t], s = this.getCategoryGain(i.category);
    if (!s) return null;
    const m = n.currentTime, d = n.createBufferSource();
    d.buffer = r, d.loop = a.loop ?? !1, a.playbackRate !== void 0 && d.playbackRate.setValueAtTime(a.playbackRate, m);
    const l = n.createGain(), p = Math.max(0, Math.min(1, a.volume ?? 1));
    l.gain.setValueAtTime(p, m);
    let c;
    a.pan !== void 0 && typeof n.createStereoPanner == "function" ? (c = n.createStereoPanner(), c.pan.setValueAtTime(Math.max(-1, Math.min(1, a.pan)), m), d.connect(l), l.connect(c), c.connect(s)) : (d.connect(l), l.connect(s));
    const u = {
      source: d,
      gainNode: l,
      pannerNode: c,
      stop: () => {
        try {
          d.stop(), d.disconnect();
        } catch {
        }
        this.activeInstances.delete(u);
      }
    };
    return d.onended = () => {
      var B;
      this.activeInstances.delete(u), (B = a.onEnded) == null || B.call(a);
    }, this.activeInstances.add(u), d.start(m, Math.max(0, a.offset ?? 0)), u;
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
    if (this.muted = t, nt(t), typeof window < "u")
      try {
        window.localStorage.setItem(ot, String(t));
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
    return _t;
  }
  getCatalog() {
    return ye;
  }
}
const v1 = new w1();
function rt(e, t) {
  return v1.play(e, t);
}
const Ve = globalThis.__MODERN_FLASH_RUNTIME__;
if (!Ve)
  throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");
var kt;
const qe = ((kt = Ve.ReactDOM) == null ? void 0 : kt.default) ?? Ve.ReactDOM, B1 = qe.createPortal;
qe.flushSync;
qe.version;
function Lt(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Pe = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
var it;
function k1() {
  return it || (it = 1, (function(e) {
    (function() {
      var t = {}.hasOwnProperty;
      function a() {
        for (var i = "", s = 0; s < arguments.length; s++) {
          var m = arguments[s];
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
        var s = "";
        for (var m in i)
          t.call(i, m) && i[m] && (s = r(s, m));
        return s;
      }
      function r(i, s) {
        return s ? i ? i + " " + s : i + s : i;
      }
      e.exports ? (a.default = a, e.exports = a) : window.classNames = a;
    })();
  })(Pe)), Pe.exports;
}
var F1 = k1();
const zt = /* @__PURE__ */ Lt(F1);
var Ae = { exports: {} }, Se = { exports: {} }, $e, st;
function A1() {
  if (st) return $e;
  st = 1;
  var e = 1e3, t = e * 60, a = t * 60, n = a * 24, r = n * 365.25;
  $e = function(l, p) {
    p = p || {};
    var c = typeof l;
    if (c === "string" && l.length > 0)
      return i(l);
    if (c === "number" && isNaN(l) === !1)
      return p.long ? m(l) : s(l);
    throw new Error(
      "val is not a non-empty string or a valid number. val=" + JSON.stringify(l)
    );
  };
  function i(l) {
    if (l = String(l), !(l.length > 100)) {
      var p = /^((?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|years?|yrs?|y)?$/i.exec(
        l
      );
      if (p) {
        var c = parseFloat(p[1]), u = (p[2] || "ms").toLowerCase();
        switch (u) {
          case "years":
          case "year":
          case "yrs":
          case "yr":
          case "y":
            return c * r;
          case "days":
          case "day":
          case "d":
            return c * n;
          case "hours":
          case "hour":
          case "hrs":
          case "hr":
          case "h":
            return c * a;
          case "minutes":
          case "minute":
          case "mins":
          case "min":
          case "m":
            return c * t;
          case "seconds":
          case "second":
          case "secs":
          case "sec":
          case "s":
            return c * e;
          case "milliseconds":
          case "millisecond":
          case "msecs":
          case "msec":
          case "ms":
            return c;
          default:
            return;
        }
      }
    }
  }
  function s(l) {
    return l >= n ? Math.round(l / n) + "d" : l >= a ? Math.round(l / a) + "h" : l >= t ? Math.round(l / t) + "m" : l >= e ? Math.round(l / e) + "s" : l + "ms";
  }
  function m(l) {
    return d(l, n, "day") || d(l, a, "hour") || d(l, t, "minute") || d(l, e, "second") || l + " ms";
  }
  function d(l, p, c) {
    if (!(l < p))
      return l < p * 1.5 ? Math.floor(l / p) + " " + c : Math.ceil(l / p) + " " + c + "s";
  }
  return $e;
}
var ct;
function S1() {
  return ct || (ct = 1, (function(e, t) {
    t = e.exports = r.debug = r.default = r, t.coerce = d, t.disable = s, t.enable = i, t.enabled = m, t.humanize = A1(), t.names = [], t.skips = [], t.formatters = {};
    var a;
    function n(l) {
      var p = 0, c;
      for (c in l)
        p = (p << 5) - p + l.charCodeAt(c), p |= 0;
      return t.colors[Math.abs(p) % t.colors.length];
    }
    function r(l) {
      function p() {
        if (p.enabled) {
          var c = p, u = +/* @__PURE__ */ new Date(), B = u - (a || u);
          c.diff = B, c.prev = a, c.curr = u, a = u;
          for (var x = new Array(arguments.length), v = 0; v < x.length; v++)
            x[v] = arguments[v];
          x[0] = t.coerce(x[0]), typeof x[0] != "string" && x.unshift("%O");
          var w = 0;
          x[0] = x[0].replace(/%([a-zA-Z%])/g, function(k, S) {
            if (k === "%%") return k;
            w++;
            var _ = t.formatters[S];
            if (typeof _ == "function") {
              var $ = x[w];
              k = _.call(c, $), x.splice(w, 1), w--;
            }
            return k;
          }), t.formatArgs.call(c, x);
          var j = p.log || t.log || console.log.bind(console);
          j.apply(c, x);
        }
      }
      return p.namespace = l, p.enabled = t.enabled(l), p.useColors = t.useColors(), p.color = n(l), typeof t.init == "function" && t.init(p), p;
    }
    function i(l) {
      t.save(l), t.names = [], t.skips = [];
      for (var p = (typeof l == "string" ? l : "").split(/[\s,]+/), c = p.length, u = 0; u < c; u++)
        p[u] && (l = p[u].replace(/\*/g, ".*?"), l[0] === "-" ? t.skips.push(new RegExp("^" + l.substr(1) + "$")) : t.names.push(new RegExp("^" + l + "$")));
    }
    function s() {
      t.enable("");
    }
    function m(l) {
      var p, c;
      for (p = 0, c = t.skips.length; p < c; p++)
        if (t.skips[p].test(l))
          return !1;
      for (p = 0, c = t.names.length; p < c; p++)
        if (t.names[p].test(l))
          return !0;
      return !1;
    }
    function d(l) {
      return l instanceof Error ? l.stack || l.message : l;
    }
  })(Se, Se.exports)), Se.exports;
}
var dt;
function _1() {
  return dt || (dt = 1, (function(e, t) {
    t = e.exports = S1(), t.log = r, t.formatArgs = n, t.save = i, t.load = s, t.useColors = a, t.storage = typeof chrome < "u" && typeof chrome.storage < "u" ? chrome.storage.local : m(), t.colors = [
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
    t.formatters.j = function(d) {
      try {
        return JSON.stringify(d);
      } catch (l) {
        return "[UnexpectedJSONParseError]: " + l.message;
      }
    };
    function n(d) {
      var l = this.useColors;
      if (d[0] = (l ? "%c" : "") + this.namespace + (l ? " %c" : " ") + d[0] + (l ? "%c " : " ") + "+" + t.humanize(this.diff), !!l) {
        var p = "color: " + this.color;
        d.splice(1, 0, p, "color: inherit");
        var c = 0, u = 0;
        d[0].replace(/%[a-zA-Z%]/g, function(B) {
          B !== "%%" && (c++, B === "%c" && (u = c));
        }), d.splice(u, 0, p);
      }
    }
    function r() {
      return typeof console == "object" && console.log && Function.prototype.apply.call(console.log, console, arguments);
    }
    function i(d) {
      try {
        d == null ? t.storage.removeItem("debug") : t.storage.debug = d;
      } catch {
      }
    }
    function s() {
      var d;
      try {
        d = t.storage.debug;
      } catch {
      }
      return !d && typeof process < "u" && "env" in process && (d = process.env.DEBUG), d;
    }
    t.enable(s());
    function m() {
      try {
        return window.localStorage;
      } catch {
      }
    }
  })(Ae, Ae.exports)), Ae.exports;
}
var Ke, lt;
function L1() {
  if (lt) return Ke;
  lt = 1;
  var e = _1()("jsonp");
  Ke = n;
  var t = 0;
  function a() {
  }
  function n(r, i, s) {
    typeof i == "function" && (s = i, i = {}), i || (i = {});
    var m = i.prefix || "__jp", d = i.name || m + t++, l = i.param || "callback", p = i.timeout != null ? i.timeout : 6e4, c = encodeURIComponent, u = document.getElementsByTagName("script")[0] || document.head, B, x;
    p && (x = setTimeout(function() {
      v(), s && s(new Error("Timeout"));
    }, p));
    function v() {
      B.parentNode && B.parentNode.removeChild(B), window[d] = a, x && clearTimeout(x);
    }
    function w() {
      window[d] && v();
    }
    return window[d] = function(j) {
      e("jsonp got", j), v(), s && s(null, j);
    }, r += (~r.indexOf("?") ? "&" : "?") + l + "=" + c(d), r = r.replace("?&", "?"), e('jsonp req "%s"', r), B = document.createElement("script"), B.src = r, u.parentNode.insertBefore(B, u), w;
  }
  return Ke;
}
var z1 = L1();
const he = /* @__PURE__ */ Lt(z1);
var T1 = Object.defineProperty, R1 = Object.defineProperties, I1 = Object.getOwnPropertyDescriptors, Te = Object.getOwnPropertySymbols, Tt = Object.prototype.hasOwnProperty, Rt = Object.prototype.propertyIsEnumerable, mt = (e, t, a) => t in e ? T1(e, t, { enumerable: !0, configurable: !0, writable: !0, value: a }) : e[t] = a, g = (e, t) => {
  for (var a in t || (t = {}))
    Tt.call(t, a) && mt(e, a, t[a]);
  if (Te)
    for (var a of Te(t))
      Rt.call(t, a) && mt(e, a, t[a]);
  return e;
}, C = (e, t) => R1(e, I1(t)), M = (e, t) => {
  var a = {};
  for (var n in e)
    Tt.call(e, n) && t.indexOf(n) < 0 && (a[n] = e[n]);
  if (e != null && Te)
    for (var n of Te(e))
      t.indexOf(n) < 0 && Rt.call(e, n) && (a[n] = e[n]);
  return a;
};
function M1(e, t) {
  return Ue.map(e, (a) => !Xe(a) || a.props.fill !== void 0 ? a : h1(a, { fill: t }));
}
function O(e) {
  var t = e, {
    bgStyle: a = {},
    borderRadius: n = 0,
    children: r,
    color: i,
    iconFillColor: s = "white",
    round: m = !1,
    size: d = 64
  } = t, l = M(t, [
    "bgStyle",
    "borderRadius",
    "children",
    "color",
    "iconFillColor",
    "round",
    "size"
  ]);
  const p = M1(r, s);
  return /* @__PURE__ */ b("svg", C(g({ viewBox: "0 0 64 64", width: d, height: d }, l), { children: [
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
function E1(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#1185FE" }, e), { children: /* @__PURE__ */ o("path", { d: "M21.945 18.886C26.015 21.941 30.393 28.137 32 31.461 33.607 28.137 37.985 21.941 42.055 18.886 44.992 16.681 49.75 14.975 49.75 20.403 49.75 21.487 49.128 29.51 48.764 30.813 47.497 35.341 42.879 36.496 38.772 35.797 45.951 37.019 47.778 41.067 43.833 45.114 36.342 52.801 33.066 43.186 32.227 40.722 32.073 40.27 32.001 40.059 32 40.238 31.999 40.059 31.927 40.27 31.773 40.722 30.934 43.186 27.658 52.801 20.167 45.114 16.222 41.067 18.049 37.019 25.228 35.797 21.121 36.496 16.503 35.341 15.236 30.813 14.872 29.51 14.25 21.487 14.25 20.403 14.25 14.975 19.008 16.681 21.945 18.886Z" }) }));
}
class P1 extends Error {
  constructor(t) {
    super(t), this.name = "AssertionError";
  }
}
function K(e, t) {
  if (!e)
    throw new P1(t);
}
function E(e) {
  const t = Object.entries(e).filter(([, a]) => a != null).map(([a, n]) => `${encodeURIComponent(a)}=${encodeURIComponent(String(n))}`);
  return t.length > 0 ? `?${t.join("&")}` : "";
}
const $1 = {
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
}, K1 = (e) => !!e && (typeof e == "object" || typeof e == "function") && "then" in e && typeof e.then == "function", j1 = (e, t) => ({
  left: window.outerWidth / 2 + (window.screenX || window.screenLeft || 0) - e / 2,
  top: window.outerHeight / 2 + (window.screenY || window.screenTop || 0) - t / 2
}), N1 = (e, t) => ({
  top: (window.screen.height - t) / 2,
  left: (window.screen.width - e) / 2
});
function D1(e) {
  var t;
  const a = Ue.toArray(e);
  if (a.length !== 1)
    return;
  const [n] = a;
  if (Xe(n))
    return n.props.round ? "50%" : (t = n.props.borderRadius) != null ? t : 0;
}
function It(e) {
  return Ue.toArray(e).some((t) => typeof t == "string" ? t.trim().length > 0 : typeof t == "number" ? !0 : Xe(t) ? It(t.props.children) : !1);
}
function O1(e, t, a) {
  var n = t, { height: r, width: i } = n, s = M(n, ["height", "width"]);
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
  }, s), d = window.open(
    e,
    "",
    Object.keys(m).map((l) => `${l}=${m[l]}`).join(", ")
  );
  if (a) {
    const l = window.setInterval(() => {
      try {
        (d === null || d.closed) && (window.clearInterval(l), a(d));
      } catch (p) {
        console.error(p);
      }
    }, 1e3);
  }
  return d;
}
function N(e) {
  var t = e, {
    "aria-label": a,
    "aria-labelledby": n,
    beforeOnClick: r,
    children: i,
    className: s,
    disabled: m,
    disabledStyle: d = { opacity: 0.6 },
    forwardedRef: l,
    htmlTitle: p,
    networkLink: c,
    networkName: u,
    onClick: B,
    onShareWindowClose: x,
    openShareDialogOnClick: v = !0,
    opts: w,
    resetButtonStyle: j = !0,
    style: k,
    title: S,
    type: _ = "button",
    url: $,
    windowHeight: R = 400,
    windowPosition: W = "windowCenter",
    windowWidth: D = 550
  } = t, Q = M(t, [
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
  const I = D1(i), U = !a && !n && !It(i) ? $1[u] : void 0, Y = async (te) => {
    if (m)
      return;
    const f = c($, w);
    if (te.preventDefault(), r) {
      const h = r();
      K1(h) && await h;
    }
    if (v) {
      const h = g({
        height: R,
        width: D
      }, W === "windowCenter" ? j1(D, R) : N1(D, R));
      O1(f, h, x);
    }
    B && B(te, f);
  }, y = zt(
    "react-share__ShareButton",
    {
      "react-share__ShareButton--disabled": !!m,
      disabled: !!m
    },
    s
  ), q = g(g(j ? {
    backgroundColor: "transparent",
    border: "none",
    padding: 0,
    display: "inline-flex",
    borderRadius: I,
    outlineOffset: 2,
    font: "inherit",
    color: "inherit",
    cursor: "pointer"
  } : {}, k), m && d);
  return /* @__PURE__ */ o(
    "button",
    C(g({}, Q), {
      "aria-label": a || U,
      "aria-labelledby": n,
      className: y,
      disabled: m,
      onClick: Y,
      ref: l,
      style: q,
      title: p,
      type: _,
      children: i
    })
  );
}
function W1(e, { title: t, separator: a }) {
  return K(e, "bluesky.url"), "https://bsky.app/intent/compose" + E({
    text: t ? t + a + e : e
  });
}
const Mt = P(
  (e, t) => {
    var a = e, { separator: n, title: r } = a, i = M(a, ["separator", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "bluesky",
        networkLink: W1,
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
Mt.displayName = "BlueskyShareButton";
function H1(e, { subject: t, body: a, separator: n }) {
  return "mailto:" + E({ subject: t, body: a ? a + n + e : e });
}
const Q1 = P(
  (e, t) => {
    var a = e, { body: n, separator: r, subject: i } = a, s = M(a, ["body", "separator", "subject"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, s), {
        forwardedRef: t,
        networkName: "email",
        networkLink: H1,
        onClick: (m, d) => {
          window.location.href = d;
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
Q1.displayName = "EmailShareButton";
function V1(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#0866FF" }, e), { children: /* @__PURE__ */ o("path", { d: "M34.1,47V33.3h4.6l0.7-5.3h-5.3v-3.4c0-1.5,0.4-2.6,2.6-2.6l2.8,0v-4.8c-0.5-0.1-2.2-0.2-4.1-0.2 c-4.1,0-6.9,2.5-6.9,7V28H24v5.3h4.6V47H34.1z" }) }));
}
function G1(e, { appId: t, redirectUri: a, to: n }) {
  return "https://www.facebook.com/dialog/send" + E({
    link: e,
    redirect_uri: a || e,
    app_id: t,
    to: n
  });
}
const Z1 = P((e, t) => {
  var a = e, { appId: n, redirectUri: r, to: i } = a, s = M(a, ["appId", "redirectUri", "to"]);
  return /* @__PURE__ */ o(
    N,
    C(g({}, s), {
      forwardedRef: t,
      networkName: "facebookmessenger",
      networkLink: G1,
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
Z1.displayName = "FacebookMessengerShareButton";
function U1(e, { hashtag: t }) {
  return K(e, "facebook.url"), "https://www.facebook.com/sharer/sharer.php" + E({ u: e, hashtag: t });
}
const Et = P(
  (e, t) => {
    var a = e, { hashtag: n } = a, r = M(a, ["hashtag"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "facebook",
        networkLink: U1,
        opts: { hashtag: n },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Et.displayName = "FacebookShareButton";
function X1() {
  const e = le(!1);
  return oe(() => (e.current = !0, () => {
    e.current = !1;
  }), []), ne(() => e.current, []);
}
function Y1(e) {
  var t = e, {
    children: a = (u) => u,
    className: n,
    getCount: r,
    url: i
  } = t, s = M(t, [
    "children",
    "className",
    "getCount",
    "url"
  ]);
  const m = X1(), [d, l] = Z(void 0), [p, c] = Z(!1);
  return oe(() => {
    c(!0), r(i, (u) => {
      m() && (l(u), c(!1));
    });
  }, [i]), /* @__PURE__ */ o("span", C(g({ className: zt("react-share__ShareCount", n) }, s), { children: !p && d !== void 0 && a(d) }));
}
function fe(e) {
  const t = (a) => /* @__PURE__ */ o(Y1, g({ getCount: e }, a));
  return t.displayName = `ShareCount(${e.name})`, t;
}
function q1(e, t) {
  const a = `https://graph.facebook.com/?id=${e}&fields=og_object{engagement}`;
  he(a, (n, r) => {
    t(
      !n && r && r.og_object && r.og_object.engagement ? r.og_object.engagement.count : void 0
    );
  });
}
fe(q1);
function J1(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#00A4DE" }, e), { children: /* @__PURE__ */ o("path", { d: "M 36.164062 33.554688 C 34.988281 32.234375 33.347656 31.5 31.253906 31.34375 C 33.125 30.835938 34.476562 30.09375 35.335938 29.09375 C 36.191406 28.09375 36.609375 26.78125 36.609375 25.101562 C 36.628906 23.875 36.332031 22.660156 35.75 21.578125 C 35.160156 20.558594 34.292969 19.71875 33.253906 19.160156 C 32.304688 18.640625 31.175781 18.265625 29.847656 18.042969 C 28.523438 17.824219 26.195312 17.730469 22.867188 17.730469 L 14.769531 17.730469 L 14.769531 47.269531 L 23.113281 47.269531 C 26.46875 47.269531 28.886719 47.15625 30.367188 46.929688 C 31.851562 46.695312 33.085938 46.304688 34.085938 45.773438 C 35.289062 45.148438 36.28125 44.179688 36.933594 42.992188 C 37.597656 41.796875 37.933594 40.402344 37.933594 38.816406 C 37.933594 36.621094 37.347656 34.867188 36.164062 33.554688 Z M 22.257812 24.269531 L 23.984375 24.269531 C 25.988281 24.269531 27.332031 24.496094 28.015625 24.945312 C 28.703125 25.402344 29.042969 26.183594 29.042969 27.285156 C 29.042969 28.390625 28.664062 29.105469 27.9375 29.550781 C 27.210938 29.992188 25.84375 30.199219 23.855469 30.199219 L 22.257812 30.199219 Z M 29.121094 41.210938 C 28.328125 41.691406 26.976562 41.925781 25.078125 41.925781 L 22.257812 41.925781 L 22.257812 35.488281 L 25.195312 35.488281 C 27.144531 35.488281 28.496094 35.738281 29.210938 36.230469 C 29.925781 36.726562 30.304688 37.582031 30.304688 38.832031 C 30.304688 40.078125 29.914062 40.742188 29.105469 41.222656 Z M 29.121094 41.210938 M 46.488281 39.792969 C 44.421875 39.792969 42.742188 41.46875 42.742188 43.535156 C 42.742188 45.605469 44.421875 47.28125 46.488281 47.28125 C 48.554688 47.28125 50.230469 45.605469 50.230469 43.535156 C 50.230469 41.46875 48.554688 39.792969 46.488281 39.792969 Z M 46.488281 39.792969 M 43.238281 17.730469 L 49.738281 17.730469 L 49.738281 37.429688 L 43.238281 37.429688 Z M 43.238281 17.730469 " }) }));
}
function e0(e, { title: t }) {
  return K(e, "hatena.url"), `http://b.hatena.ne.jp/add?mode=confirm&url=${e}&title=${t}`;
}
const Pt = P(
  (e, t) => {
    var a = e, { title: n } = a, r = M(a, ["title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "hatena",
        networkLink: e0,
        opts: { title: n },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Pt.displayName = "HatenaShareButton";
function t0(e, t) {
  he(
    "https://bookmark.hatenaapis.com/count/entry" + E({
      url: e
    }),
    (n, r) => {
      t(r ?? void 0);
    }
  );
}
fe(t0);
function a0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#1F1F1F" }, e), { children: /* @__PURE__ */ o("path", { d: "M35.688 43.012c0 2.425.361 2.785 3.912 3.056V48H24.401v-1.932c3.555-.27 3.912-.63 3.912-3.056V20.944c0-2.379-.36-2.785-3.912-3.056V16H39.6v1.888c-3.55.27-3.912.675-3.912 3.056v22.068h.001z" }) }));
}
function n0(e, { title: t, description: a }) {
  return K(e, "instapaper.url"), "http://www.instapaper.com/hello2" + E({
    url: e,
    title: t,
    description: a
  });
}
const $t = P(
  (e, t) => {
    var a = e, { description: n, title: r } = a, i = M(a, ["description", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "instapaper",
        networkLink: n0,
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
$t.displayName = "InstapaperShareButton";
function o0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#06C755" }, e), { children: /* @__PURE__ */ o("path", { d: "M52.62 30.138c0 3.693-1.432 7.019-4.42 10.296h.001c-4.326 4.979-14 11.044-16.201 11.972-2.2.927-1.876-.591-1.786-1.112l.294-1.765c.069-.527.142-1.343-.066-1.865-.232-.574-1.146-.872-1.817-1.016-9.909-1.31-17.245-8.238-17.245-16.51 0-9.226 9.251-16.733 20.62-16.733 11.37 0 20.62 7.507 20.62 16.733zM27.81 25.68h-1.446a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-8.985a.402.402 0 0 0-.402-.401zm9.956 0H36.32a.402.402 0 0 0-.402.401v5.338L31.8 25.858a.39.39 0 0 0-.031-.04l-.002-.003-.024-.025-.008-.007a.313.313 0 0 0-.032-.026.255.255 0 0 1-.021-.014l-.012-.007-.021-.012-.013-.006-.023-.01-.013-.005-.024-.008-.014-.003-.023-.005-.017-.002-.021-.003-.021-.002h-1.46a.402.402 0 0 0-.402.401v8.985c0 .221.18.4.402.4h1.446a.401.401 0 0 0 .402-.4v-5.337l4.123 5.568c.028.04.063.072.101.099l.004.003a.236.236 0 0 0 .025.015l.012.006.019.01a.154.154 0 0 1 .019.008l.012.004.028.01.005.001a.442.442 0 0 0 .104.013h1.446a.4.4 0 0 0 .401-.4v-8.985a.402.402 0 0 0-.401-.401zm-13.442 7.537h-3.93v-7.136a.401.401 0 0 0-.401-.401h-1.447a.4.4 0 0 0-.401.401v8.984a.392.392 0 0 0 .123.29c.072.068.17.111.278.111h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401zm21.429-5.287c.222 0 .401-.18.401-.402v-1.446a.401.401 0 0 0-.401-.402h-5.778a.398.398 0 0 0-.279.113l-.005.004-.006.008a.397.397 0 0 0-.111.276v8.984c0 .108.043.206.112.278l.005.006a.401.401 0 0 0 .284.117h5.778a.4.4 0 0 0 .401-.401v-1.447a.401.401 0 0 0-.401-.401h-3.93v-1.519h3.93c.222 0 .401-.18.401-.402V29.85a.401.401 0 0 0-.401-.402h-3.93V27.93h3.93z" }) }));
}
function r0(e, { title: t }) {
  return K(e, "line.url"), "https://social-plugins.line.me/lineit/share" + E({
    url: e,
    text: t
  });
}
const Kt = P(
  (e, t) => {
    var a = e, { title: n } = a, r = M(a, ["title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "line",
        networkLink: r0,
        opts: { title: n },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Kt.displayName = "LineShareButton";
function i0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#0077B5" }, e), { children: /* @__PURE__ */ o("path", { d: "M20.4,44h5.4V26.6h-5.4V44z M23.1,18c-1.7,0-3.1,1.4-3.1,3.1c0,1.7,1.4,3.1,3.1,3.1 c1.7,0,3.1-1.4,3.1-3.1C26.2,19.4,24.8,18,23.1,18z M39.5,26.2c-2.6,0-4.4,1.4-5.1,2.8h-0.1v-2.4h-5.2V44h5.4v-8.6 c0-2.3,0.4-4.5,3.2-4.5c2.8,0,2.8,2.6,2.8,4.6V44H46v-9.5C46,29.8,45,26.2,39.5,26.2z" }) }));
}
function s0(e, { title: t, summary: a, source: n }) {
  return K(e, "linkedin.url"), "https://linkedin.com/shareArticle" + E({ url: e, mini: "true", title: t, summary: a, source: n });
}
const jt = P(
  (e, t) => {
    var a = e, { source: n, summary: r, title: i } = a, s = M(a, ["source", "summary", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, s), {
        forwardedRef: t,
        networkName: "linkedin",
        networkLink: s0,
        opts: { title: i, summary: r, source: n },
        windowHeight: 600,
        windowWidth: 750
      })
    );
  }
);
jt.displayName = "LinkedinShareButton";
function c0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#00B0EA" }, e), { children: /* @__PURE__ */ o("path", { d: "M18.3407821,28.1764706 L21.9441341,31.789916 L33.0055865,42.882353 C33.0055865,42.882353 33.0893855,42.9663866 33.0893855,42.9663866 L46.6648046,47 C46.6648046,47 46.6648046,47 46.7486034,47 C46.8324022,47 46.8324022,47 46.9162012,46.9159664 C47,46.8319327 47,46.8319327 47,46.7478991 L42.9776536,33.1344537 C42.9776536,33.1344537 42.9776536,33.1344537 42.8938548,33.0504202 L31.1620111,21.3697479 L31.1620111,21.3697479 L28.1452514,18.2605042 C27.3072626,17.4201681 26.5530726,17 25.7150838,17 C24.2905028,17 23.0335195,18.3445378 21.5251397,19.8571429 C21.273743,20.1092437 20.9385475,20.4453781 20.6871508,20.697479 C20.3519553,21.0336134 20.1005586,21.2857143 19.849162,21.5378151 C18.3407821,22.9663866 17.0837989,24.2268908 17,25.7394958 C17.0837989,26.4957983 17.5027933,27.3361345 18.3407821,28.1764706 Z M39.9012319,39.6134454 C39.7336341,39.4453781 39.4822374,37.6806724 40.2364275,36.8403362 C40.9906174,36.0840337 41.6610084,36 42.1638017,36 C42.3313995,36 42.4989973,36 42.5827961,36 L44.8453659,43.5630253 L43.5883828,44.8235295 L36.0464833,42.5546218 C35.9626843,42.2184874 35.8788855,41.2100841 36.8844722,40.2016807 C37.2196676,39.8655463 37.8900587,39.6134454 38.5604498,39.6134454 C39.147042,39.6134454 39.5660364,39.7815126 39.5660364,39.7815126 C39.6498353,39.8655463 39.8174331,39.8655463 39.8174331,39.7815126 C39.9850307,39.7815126 39.9850307,39.697479 39.9012319,39.6134454 Z" }) }));
}
function d0(e, { title: t, description: a }) {
  return K(e, "livejournal.url"), "https://www.livejournal.com/update.bml" + E({
    subject: t,
    event: a
  });
}
const Nt = P(
  (e, t) => {
    var a = e, { description: n, title: r } = a, i = M(a, ["description", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "livejournal",
        networkLink: d0,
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
Nt.displayName = "LivejournalShareButton";
function l0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#005FF9" }, e), { children: /* @__PURE__ */ o("path", { d: "M39.7107745,17 C41.6619755,17 43.3204965,18.732852 43.3204965,21.0072202 C43.3204965,23.2815885 41.7595357,25.0144404 39.7107745,25.0144404 C37.7595732,25.0144404 36.1010522,23.2815885 36.1010522,21.0072202 C36.1010522,18.732852 37.7595732,17 39.7107745,17 Z M24.3938451,17 C26.3450463,17 28.0035672,18.732852 28.0035672,21.0072202 C28.0035672,23.2815885 26.4426063,25.0144404 24.3938451,25.0144404 C22.4426439,25.0144404 20.7841229,23.2815885 20.7841229,21.0072202 C20.7841229,18.732852 22.4426439,17 24.3938451,17 Z M51.9057817,43.4259928 C51.7106617,44.0758123 51.4179815,44.6173285 50.9301812,44.9422383 C50.637501,45.1588448 50.2472607,45.267148 49.8570205,45.267148 C49.07654,45.267148 48.3936197,44.833935 48.0033795,44.0758123 L46.2472985,40.7184115 L45.759498,41.2599278 C42.5400162,44.9422383 37.466893,47 32.0035297,47 C26.5401664,47 21.5646034,44.9422383 18.2475614,41.2599278 L17.7597611,40.7184115 L16.00368,44.0758123 C15.6134398,44.833935 14.9305194,45.267148 14.1500389,45.267148 C13.7597986,45.267148 13.3695584,45.1588448 13.0768782,44.9422383 C12.0037176,44.2924187 11.7110374,42.7761733 12.2963978,41.5848375 L16.7841605,33.0288807 C17.1744007,32.270758 17.8573211,31.8375453 18.6378016,31.8375453 C19.0280418,31.8375453 19.4182821,31.9458485 19.7109623,32.1624548 C20.7841229,32.8122743 21.0768031,34.3285197 20.4914427,35.5198555 L20.1012025,36.2779783 L20.2963226,36.602888 C22.4426439,39.9602888 27.0279667,42.234657 31.9059697,42.234657 C36.7839727,42.234657 41.3692955,40.068592 43.5156167,36.602888 L43.7107367,36.2779783 L43.3204965,35.6281587 C43.0278165,35.0866425 42.9302562,34.436823 43.1253765,33.7870035 C43.3204965,33.137184 43.6131767,32.5956678 44.100977,32.270758 C44.3936572,32.0541515 44.7838975,31.9458485 45.1741377,31.9458485 C45.9546182,31.9458485 46.6375385,32.3790613 47.0277787,33.137184 L51.5155415,41.6931408 C52.003342,42.234657 52.100902,42.8844765 51.9057817,43.4259928 Z" }) }));
}
function m0(e, { title: t, description: a, imageUrl: n }) {
  return K(e, "mailru.url"), "https://connect.mail.ru/share" + E({
    url: e,
    title: t,
    description: a,
    image_url: n
  });
}
const Dt = P(
  (e, t) => {
    var a = e, { description: n, imageUrl: r, title: i } = a, s = M(a, ["description", "imageUrl", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, s), {
        forwardedRef: t,
        networkName: "mailru",
        networkLink: m0,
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
Dt.displayName = "MailruShareButton";
function p0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#FF7700" }, e), { children: /* @__PURE__ */ o("path", { d: "M39,30c-1,0-3,2-7,2s-6-2-7-2c-1.1,0-2,0.9-2,2c0,1,0.6,1.5,1,1.7c1.2,0.7,5,2.3,5,2.3l-4.3,5.4   c0,0-0.8,0.9-0.8,1.6c0,1.1,0.9,2,2,2c1,0,1.5-0.7,1.5-0.7S32,39,32,39c0,0,4.5,5.3,4.5,5.3S37,45,38,45c1.1,0,2-0.9,2-2   c0-0.6-0.8-1.6-0.8-1.6L35,36c0,0,3.8-1.6,5-2.3c0.4-0.3,1-0.7,1-1.7C41,30.9,40.1,30,39,30z M32,15c-3.9,0-7,3.1-7,7s3.1,7,7,7c3.9,0,7-3.1,7-7S35.9,15,32,15z M32,25.5   c-1.9,0-3.5-1.6-3.5-3.5c0-1.9,1.6-3.5,3.5-3.5c1.9,0,3.5,1.6,3.5,3.5C35.5,23.9,33.9,22.5,35,22.5z " }) }));
}
function u0(e, { title: t, description: a, image: n }) {
  return K(e, "ok.url"), "https://connect.ok.ru/offer" + E({
    url: e,
    title: t,
    description: a,
    imageUrl: n
  });
}
const Ot = P(
  (e, t) => {
    var a = e, { description: n, image: r, title: i } = a, s = M(a, ["description", "image", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, s), {
        forwardedRef: t,
        networkName: "ok",
        networkLink: u0,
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
Ot.displayName = "OKShareButton";
function h0(e, t) {
  window.OK || (window.OK = {
    Share: {
      count: function(i, s) {
        var m, d;
        (d = (m = window.OK.callbacks)[i]) == null || d.call(m, s);
      }
    },
    callbacks: []
  });
  const a = "https://connect.ok.ru/dk", n = window.OK.callbacks.length;
  return window.ODKL = {
    updateCount(r, i) {
      var s, m;
      const d = r === "" ? 0 : parseInt(r.replace("react-share-", ""), 10);
      (m = (s = window.OK.callbacks)[d]) == null || m.call(s, i === "" ? void 0 : parseInt(i, 10));
    }
  }, window.OK.callbacks.push(t), he(
    a + E({
      "st.cmd": "extLike",
      uid: `react-share-${n}`,
      ref: e
    })
  );
}
fe(h0);
function f0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#E60023" }, e), { children: /* @__PURE__ */ o("path", { d: "M32,16c-8.8,0-16,7.2-16,16c0,6.6,3.9,12.2,9.6,14.7c0-1.1,0-2.5,0.3-3.7 c0.3-1.3,2.1-8.7,2.1-8.7s-0.5-1-0.5-2.5c0-2.4,1.4-4.1,3.1-4.1c1.5,0,2.2,1.1,2.2,2.4c0,1.5-0.9,3.7-1.4,5.7 c-0.4,1.7,0.9,3.1,2.5,3.1c3,0,5.1-3.9,5.1-8.5c0-3.5-2.4-6.1-6.7-6.1c-4.9,0-7.9,3.6-7.9,7.7c0,1.4,0.4,2.4,1.1,3.1 c0.3,0.3,0.3,0.5,0.2,0.9c-0.1,0.3-0.3,1-0.3,1.3c-0.1,0.4-0.4,0.6-0.8,0.4c-2.2-0.9-3.3-3.4-3.3-6.1c0-4.5,3.8-10,11.4-10 c6.1,0,10.1,4.4,10.1,9.2c0,6.3-3.5,11-8.6,11c-1.7,0-3.4-0.9-3.9-2c0,0-0.9,3.7-1.1,4.4c-0.3,1.2-1,2.5-1.6,3.4 c1.4,0.4,3,0.7,4.5,0.7c8.8,0,16-7.2,16-16C48,23.2,40.8,16,32,16z" }) }));
}
function g0(e, { media: t, description: a, pinId: n }) {
  return n ? `https://pinterest.com/pin/${n}/repin/x/` : (K(e, "pinterest.url"), K(t, "pinterest.media"), "https://pinterest.com/pin/create/button/" + E({
    url: e,
    media: t,
    description: a
  }));
}
const Wt = P(
  (e, t) => {
    var a = e, { description: n, media: r, pinId: i } = a, s = M(a, ["description", "media", "pinId"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, s), {
        forwardedRef: t,
        networkName: "pinterest",
        networkLink: g0,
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
Wt.displayName = "PinterestShareButton";
function y0(e, t) {
  he(
    "https://api.pinterest.com/v1/urls/count.json" + E({
      url: e
    }),
    (n, r) => {
      t(r ? r.count : void 0);
    }
  );
}
fe(y0);
function C0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#EF3F56" }, e), { children: /* @__PURE__ */ o("path", { d: "M41.084 29.065l-7.528 7.882a2.104 2.104 0 0 1-1.521.666 2.106 2.106 0 0 1-1.522-.666l-7.528-7.882c-.876-.914-.902-2.43-.065-3.384.84-.955 2.228-.987 3.1-.072l6.015 6.286 6.022-6.286c.88-.918 2.263-.883 3.102.071.841.938.82 2.465-.06 3.383l-.015.002zm6.777-10.976C47.463 16.84 46.361 16 45.14 16H18.905c-1.2 0-2.289.82-2.716 2.044-.125.363-.189.743-.189 1.125v10.539l.112 2.096c.464 4.766 2.73 8.933 6.243 11.838.06.053.125.102.19.153l.04.033c1.882 1.499 3.986 2.514 6.259 3.014a14.662 14.662 0 0 0 6.13.052c.118-.042.235-.065.353-.087.03 0 .065-.022.098-.042a15.395 15.395 0 0 0 6.011-2.945l.039-.045.18-.153c3.502-2.902 5.765-7.072 6.248-11.852L48 29.674v-10.52c0-.366-.041-.728-.161-1.08l.022.015z" }) }));
}
function x0(e, { title: t }) {
  return K(e, "pocket.url"), "https://getpocket.com/save" + E({
    url: e,
    title: t
  });
}
const Ht = P(
  (e, t) => {
    var a = e, { title: n } = a, r = M(a, ["title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "pocket",
        networkLink: x0,
        opts: { title: n },
        windowHeight: 500,
        windowWidth: 500
      })
    );
  }
);
Ht.displayName = "PocketShareButton";
function b0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#FF4500" }, e), { children: /* @__PURE__ */ o("path", { d: "M 53.34375 32 C 53.277344 30.160156 52.136719 28.53125 50.429688 27.839844 C 48.722656 27.148438 46.769531 27.523438 45.441406 28.800781 C 41.800781 26.324219 37.519531 24.957031 33.121094 24.863281 L 35.199219 14.878906 L 42.046875 16.320312 C 42.214844 17.882812 43.496094 19.09375 45.066406 19.171875 C 46.636719 19.253906 48.03125 18.183594 48.359375 16.644531 C 48.6875 15.105469 47.847656 13.558594 46.382812 12.992188 C 44.914062 12.425781 43.253906 13.007812 42.464844 14.367188 L 34.625 12.800781 C 34.363281 12.742188 34.09375 12.792969 33.871094 12.9375 C 33.648438 13.082031 33.492188 13.308594 33.441406 13.566406 L 31.070312 24.671875 C 26.617188 24.738281 22.277344 26.105469 18.59375 28.609375 C 17.242188 27.339844 15.273438 26.988281 13.570312 27.707031 C 11.863281 28.429688 10.746094 30.089844 10.71875 31.941406 C 10.691406 33.789062 11.757812 35.484375 13.441406 36.257812 C 13.402344 36.726562 13.402344 37.195312 13.441406 37.664062 C 13.441406 44.832031 21.792969 50.65625 32.097656 50.65625 C 42.398438 50.65625 50.753906 44.832031 50.753906 37.664062 C 50.789062 37.195312 50.789062 36.726562 50.753906 36.257812 C 52.363281 35.453125 53.371094 33.800781 53.34375 32 Z M 21.34375 35.199219 C 21.34375 33.433594 22.777344 32 24.542969 32 C 26.3125 32 27.742188 33.433594 27.742188 35.199219 C 27.742188 36.96875 26.3125 38.398438 24.542969 38.398438 C 22.777344 38.398438 21.34375 36.96875 21.34375 35.199219 Z M 39.9375 44 C 37.664062 45.710938 34.871094 46.582031 32.03125 46.464844 C 29.191406 46.582031 26.398438 45.710938 24.128906 44 C 23.847656 43.65625 23.871094 43.15625 24.183594 42.839844 C 24.5 42.527344 25 42.503906 25.34375 42.785156 C 27.269531 44.195312 29.617188 44.90625 32 44.800781 C 34.386719 44.929688 36.746094 44.242188 38.6875 42.847656 C 39.042969 42.503906 39.605469 42.511719 39.953125 42.863281 C 40.296875 43.21875 40.289062 43.785156 39.9375 44.128906 Z M 39.359375 38.527344 C 37.59375 38.527344 36.160156 37.09375 36.160156 35.328125 C 36.160156 33.5625 37.59375 32.128906 39.359375 32.128906 C 41.128906 32.128906 42.558594 33.5625 42.558594 35.328125 C 42.59375 36.203125 42.269531 37.054688 41.65625 37.6875 C 41.046875 38.316406 40.203125 38.664062 39.328125 38.65625 Z M 39.359375 38.527344" }) }));
}
function w0(e, { title: t }) {
  return K(e, "reddit.url"), "https://www.reddit.com/submit" + E({
    url: e,
    title: t
  });
}
const Qt = P(
  (e, t) => {
    var a = e, { title: n } = a, r = M(a, ["title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "reddit",
        networkLink: w0,
        opts: { title: n },
        windowHeight: 460,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Qt.displayName = "RedditShareButton";
function v0(e, { title: t }) {
  return K(e, "gab.url"), "https://gab.com/compose" + E({
    url: e,
    text: t
  });
}
const Vt = P(
  (e, t) => {
    var a = e, { title: n } = a, r = M(a, ["title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "gab",
        networkLink: v0,
        opts: { title: n },
        windowHeight: 640,
        windowPosition: "windowCenter",
        windowWidth: 660
      })
    );
  }
);
Vt.displayName = "GabShareButton";
function B0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#00d178" }, e), { children: /* @__PURE__ */ o("path", { d: "m17.0506,23.97457l5.18518,0l0,14.23933c0,6.82699 -3.72695,10.09328 -9.33471,10.09328c-2.55969,0 -4.82842,-0.87286 -6.22084,-2.0713l2.07477,-3.88283c1.19844,0.81051 2.33108,1.29543 3.85511,1.29543c2.75366,0 4.44049,-1.97432 4.44049,-4.82149l0,-0.87286c-1.16728,1.39242 -2.81947,2.0713 -4.63446,2.0713c-4.44048,0 -7.81068,-3.68885 -7.81068,-8.28521c0,-4.59289 3.37019,-8.28174 7.81068,-8.28174c1.81499,0 3.46718,0.67888 4.63446,2.0713l0,-1.55521zm-3.62997,11.39217c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm25.7077,4.13913l-5.18518,0l0,-1.29197c-1.00448,1.13264 -2.3969,1.81152 -4.21188,1.81152c-3.62997,0 -5.63893,-2.52504 -5.63893,-5.4034c0,-4.27076 5.251,-5.85715 9.78846,-4.49937c-0.09698,-1.39241 -0.9733,-2.39343 -2.78829,-2.39343c-1.26426,0 -2.72248,0.48492 -3.62997,1.00102l-1.5552,-3.72003c1.19844,-0.77587 3.40136,-1.55174 5.96452,-1.55174c3.78931,0 7.25648,2.13365 7.25648,7.95962l0,8.08777zm-5.18518,-6.14809c-2.42806,-0.77587 -4.66563,-0.3533 -4.66563,1.36124c0,1.00101 0.84168,1.6799 1.84616,1.6799c1.20191,0 2.56315,-0.96984 2.81947,-3.04115zm13.00626,-17.66495l0,9.83695c1.16727,-1.39242 2.81946,-2.0713 4.63445,-2.0713c4.44048,0 7.81068,3.68885 7.81068,8.28174c0,4.59636 -3.37019,8.28521 -7.81068,8.28521c-1.81499,0 -3.46718,-0.67888 -4.63445,-2.0713l0,1.55174l-5.18519,0l0,-23.81304l5.18519,0zm3.62997,19.67391c1.97777,0 3.62997,-1.6522 3.62997,-3.62652c0,-1.97432 -1.6522,-3.62305 -3.62997,-3.62305c-1.97778,0 -3.62997,1.64873 -3.62997,3.62305c0,1.97432 1.65219,3.62652 3.62997,3.62652zm0,0" }) }));
}
function k0(e, t) {
  const a = `https://www.reddit.com/api/info.json?limit=1&url=${e}`;
  he(a, { param: "jsonp" }, (n, r) => {
    t(
      !n && r && r.data && r.data.children.length > 0 && r.data.children[0].data.score ? r.data.children[0].data.score : void 0
    );
  });
}
fe(k0);
function F0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#26A5E4" }, e), { children: /* @__PURE__ */ o("path", { d: "m45.90873,15.44335c-0.6901,-0.0281 -1.37668,0.14048 -1.96142,0.41265c-0.84989,0.32661 -8.63939,3.33986 -16.5237,6.39174c-3.9685,1.53296 -7.93349,3.06593 -10.98537,4.24067c-3.05012,1.1765 -5.34694,2.05098 -5.4681,2.09312c-0.80775,0.28096 -1.89996,0.63566 -2.82712,1.72788c-0.23354,0.27218 -0.46884,0.62161 -0.58825,1.10275c-0.11941,0.48114 -0.06673,1.09222 0.16682,1.5716c0.46533,0.96052 1.25376,1.35737 2.18443,1.71383c3.09051,0.99037 6.28638,1.93508 8.93263,2.8236c0.97632,3.44171 1.91401,6.89571 2.84116,10.34268c0.30554,0.69185 0.97105,0.94823 1.65764,0.95525l-0.00351,0.03512c0,0 0.53908,0.05268 1.06412,-0.07375c0.52679,-0.12292 1.18879,-0.42846 1.79109,-0.99212c0.662,-0.62161 2.45836,-2.38812 3.47683,-3.38552l7.6736,5.66477l0.06146,0.03512c0,0 0.84989,0.59703 2.09312,0.68132c0.62161,0.04214 1.4399,-0.07726 2.14229,-0.59176c0.70766,-0.51626 1.1765,-1.34683 1.396,-2.29506c0.65673,-2.86224 5.00979,-23.57745 5.75257,-27.00686l-0.02107,0.08077c0.51977,-1.93157 0.32837,-3.70159 -0.87096,-4.74991c-0.60054,-0.52152 -1.2924,-0.7498 -1.98425,-0.77965l0,0.00176zm-0.2072,3.29069c0.04741,0.0439 0.0439,0.0439 0.00351,0.04741c-0.01229,-0.00351 0.14048,0.2072 -0.15804,1.32576l-0.01229,0.04214l-0.00878,0.03863c-0.75858,3.50668 -5.15554,24.40802 -5.74203,26.96472c-0.08077,0.34417 -0.11414,0.31959 -0.09482,0.29852c-0.1756,-0.02634 -0.50045,-0.16506 -0.52679,-0.1756l-13.13468,-9.70175c4.4988,-4.33199 9.09945,-8.25307 13.744,-12.43229c0.8218,-0.41265 0.68483,-1.68573 -0.29852,-1.70681c-1.04305,0.24584 -1.92279,0.99564 -2.8798,1.47502c-5.49971,3.2626 -11.11882,6.13186 -16.55882,9.49279c-2.792,-0.97105 -5.57873,-1.77704 -8.15298,-2.57601c2.2336,-0.89555 4.00889,-1.55579 5.75608,-2.23009c3.05188,-1.1765 7.01687,-2.7042 10.98537,-4.24067c7.94051,-3.06944 15.92667,-6.16346 16.62028,-6.43037l0.05619,-0.02283l0.05268,-0.02283c0.19316,-0.0878 0.30378,-0.09658 0.35471,-0.10009c0,0 -0.01756,-0.05795 -0.00351,-0.04566l-0.00176,0zm-20.91715,22.0638l2.16687,1.60145c-0.93418,0.91311 -1.81743,1.77353 -2.45485,2.38812l0.28798,-3.98957" }) }));
}
function A0(e, { title: t }) {
  return K(e, "telegram.url"), "https://telegram.me/share/url" + E({
    url: e,
    text: t
  });
}
const Gt = P(
  (e, t) => {
    var a = e, { title: n } = a, r = M(a, ["title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, r), {
        forwardedRef: t,
        networkName: "telegram",
        networkLink: A0,
        opts: { title: n },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Gt.displayName = "TelegramShareButton";
function S0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#000000" }, e), { children: /* @__PURE__ */ o("path", { d: "M41.4569 31.0027C41.2867 30.9181 41.1138 30.8366 40.9386 30.7586C40.6336 24.9274 37.5624 21.5891 32.4055 21.5549C32.3821 21.5548 32.3589 21.5548 32.3355 21.5548C29.251 21.5548 26.6857 22.9207 25.1067 25.4063L27.9429 27.4247C29.1224 25.5681 30.9736 25.1723 32.3369 25.1723C32.3526 25.1723 32.3684 25.1723 32.384 25.1724C34.082 25.1837 35.3633 25.6958 36.1926 26.6947C36.7961 27.4218 37.1997 28.4267 37.3996 29.6949C35.8941 29.4294 34.266 29.3478 32.5255 29.4513C27.6225 29.7443 24.4705 32.711 24.6822 36.8332C24.7896 38.9242 25.7937 40.7231 27.5094 41.8982C28.96 42.8916 30.8282 43.3774 32.7699 43.2674C35.3341 43.1216 37.3456 42.1066 38.749 40.2507C39.8148 38.8413 40.4889 37.0149 40.7865 34.7136C42.0085 35.4787 42.9142 36.4855 43.4144 37.6959C44.2649 39.7534 44.3145 43.1344 41.6553 45.8908C39.3255 48.3055 36.525 49.3501 32.2926 49.3824C27.5977 49.3463 24.0471 47.7842 21.7385 44.7396C19.5768 41.8886 18.4595 37.7706 18.4179 32.5C18.4595 27.2293 19.5768 23.1113 21.7385 20.2604C24.0471 17.2157 27.5977 15.6537 32.2925 15.6175C37.0215 15.654 40.634 17.2235 43.0309 20.2829C44.2062 21.7831 45.0923 23.6698 45.6764 25.8696L49 24.9496C48.2919 22.2419 47.1778 19.9087 45.6616 17.9736C42.5888 14.0514 38.0947 12.0417 32.3041 12H32.2809C26.5022 12.0415 22.0584 14.0589 19.073 17.9961C16.4165 21.4997 15.0462 26.3747 15.0001 32.4856L15 32.5L15.0001 32.5144C15.0462 38.6252 16.4165 43.5004 19.073 47.004C22.0584 50.941 26.5022 52.9586 32.2809 53H32.3041C37.4418 52.9631 41.0632 51.5676 44.0465 48.4753C47.9496 44.4297 47.8321 39.3587 46.5457 36.2457C45.6227 34.0134 43.8631 32.2002 41.4569 31.0027ZM32.5863 39.6551C30.4374 39.7807 28.205 38.78 28.0949 36.6367C28.0133 35.0476 29.185 33.2743 32.7182 33.0631C33.1228 33.0389 33.5199 33.027 33.9099 33.027C35.1933 33.027 36.3939 33.1564 37.4854 33.4039C37.0783 38.6788 34.6902 39.5353 32.5863 39.6551Z" }) }));
}
function _0(e, { title: t }) {
  return K(e, "threads.url"), "https://threads.net/intent/post" + E({
    url: e,
    text: t
  });
}
const Zt = P(
  (e, t) => {
    var a = e, { hashtags: n, related: r, title: i, via: s } = a, m = M(a, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, m), {
        forwardedRef: t,
        networkName: "threads",
        networkLink: _0,
        opts: { title: i },
        windowHeight: 600,
        windowWidth: 550
      })
    );
  }
);
Zt.displayName = "ThreadsShareButton";
function L0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#36465D" }, e), { children: /* @__PURE__ */ o("path", { d: "M39.2,41c-0.6,0.3-1.6,0.5-2.4,0.5c-2.4,0.1-2.9-1.7-2.9-3v-9.3h6v-4.5h-6V17c0,0-4.3,0-4.4,0 c-0.1,0-0.2,0.1-0.2,0.2c-0.3,2.3-1.4,6.4-5.9,8.1v3.9h3V39c0,3.4,2.5,8.1,9,8c2.2,0,4.7-1,5.2-1.8L39.2,41z" }) }));
}
function z0(e, {
  title: t,
  caption: a,
  tags: n,
  posttype: r
}) {
  return K(e, "tumblr.url"), "https://www.tumblr.com/widgets/share/tool" + E({
    canonicalUrl: e,
    title: t,
    caption: a,
    tags: n,
    posttype: r
  });
}
const Ut = P(
  (e, t) => {
    var a = e, { caption: n, posttype: r, tags: i, title: s } = a, m = M(a, ["caption", "posttype", "tags", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, m), {
        forwardedRef: t,
        networkName: "tumblr",
        networkLink: z0,
        opts: {
          title: s,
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
Ut.displayName = "TumblrShareButton";
function T0(e, t) {
  return he(
    "https://api.tumblr.com/v2/share/stats" + E({
      url: e
    }),
    (n, r) => {
      t(!n && r && r.response ? r.response.note_count : void 0);
    }
  );
}
fe(T0);
function R0(e, {
  title: t,
  via: a,
  hashtags: n = [],
  related: r = []
}) {
  return K(e, "x.url"), K(Array.isArray(n), "x.hashtags is not an array"), K(Array.isArray(r), "x.related is not an array"), "https://twitter.com/intent/tweet" + E({
    url: e,
    text: t,
    via: a,
    hashtags: n.length > 0 ? n.join(",") : void 0,
    related: r.length > 0 ? r.join(",") : void 0
  });
}
const Xt = P(
  (e, t) => {
    var a = e, { hashtags: n, related: r, title: i, via: s } = a, m = M(a, ["hashtags", "related", "title", "via"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, m), {
        forwardedRef: t,
        networkName: "twitter",
        networkLink: R0,
        opts: {
          hashtags: n,
          title: i,
          via: s,
          related: r
        },
        windowHeight: 400,
        windowWidth: 550
      })
    );
  }
);
Xt.displayName = "XShareButton";
const Yt = P((e, t) => /* @__PURE__ */ o(Xt, C(g({}, e), { ref: t })));
Yt.displayName = "TwitterShareButton";
function I0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#7360F2" }, e), { children: /* @__PURE__ */ o("path", { d: "m31.0,12.3c9.0,0.2 16.4,6.2 18.0,15.2c0.2,1.5 0.3,3.0 0.4,4.6a1.0,1.0 0 0 1 -0.8,1.2l-0.1,0a1.1,1.1 0 0 1 -1.0,-1.2l0,0c-0.0,-1.2 -0.1,-2.5 -0.3,-3.8a16.1,16.1 0 0 0 -13.0,-13.5c-1.0,-0.1 -2.0,-0.2 -3.0,-0.3c-0.6,-0.0 -1.4,-0.1 -1.6,-0.8a1.1,1.1 0 0 1 0.9,-1.2l0.6,0l0.0,-0.0zm10.6,39.2a19.9,19.9 0 0 1 -2.1,-0.6c-6.9,-2.9 -13.2,-6.6 -18.3,-12.2a47.5,47.5 0 0 1 -7.0,-10.7c-0.8,-1.8 -1.6,-3.7 -2.4,-5.6c-0.6,-1.7 0.3,-3.4 1.4,-4.7a11.3,11.3 0 0 1 3.7,-2.8a2.4,2.4 0 0 1 3.0,0.7a39.0,39.0 0 0 1 4.7,6.5a3.1,3.1 0 0 1 -0.8,4.2c-0.3,0.2 -0.6,0.5 -1.0,0.8a3.3,3.3 0 0 0 -0.7,0.7a2.1,2.1 0 0 0 -0.1,1.9c1.7,4.9 4.7,8.7 9.7,10.8a5.0,5.0 0 0 0 2.5,0.6c1.5,-0.1 2.0,-1.8 3.1,-2.7a2.9,2.9 0 0 1 3.5,-0.1c1.1,0.7 2.2,1.4 3.3,2.2a37.8,37.8 0 0 1 3.1,2.4a2.4,2.4 0 0 1 0.7,3.0a10.4,10.4 0 0 1 -4.4,4.8a10.8,10.8 0 0 1 -1.9,0.6c-0.7,-0.2 0.6,-0.2 0,0l0.0,0l0,-0.0zm3.1,-21.4a4.2,4.2 0 0 1 -0.0,0.6a1.0,1.0 0 0 1 -1.9,0.1a2.7,2.7 0 0 1 -0.1,-0.8a10.9,10.9 0 0 0 -1.4,-5.5a10.2,10.2 0 0 0 -4.2,-4.0a12.3,12.3 0 0 0 -3.4,-1.0c-0.5,-0.0 -1.0,-0.1 -1.5,-0.2a0.9,0.9 0 0 1 -0.9,-1.0l0,-0.1a0.9,0.9 0 0 1 0.9,-0.9l0.1,0a14.1,14.1 0 0 1 5.9,1.5a11.9,11.9 0 0 1 6.5,9.3c0,0.1 0.0,0.3 0.0,0.5c0,0.4 0.0,0.9 0.0,1.5l0,0l0.0,0.0zm-5.6,-0.2a1.1,1.1 0 0 1 -1.2,-0.9l0,-0.1a11.3,11.3 0 0 0 -0.2,-1.4a4.0,4.0 0 0 0 -1.5,-2.3a3.9,3.9 0 0 0 -1.2,-0.5c-0.5,-0.1 -1.1,-0.1 -1.6,-0.2a1.0,1.0 0 0 1 -0.8,-1.1l0,0l0,0a1.0,1.0 0 0 1 1.1,-0.8c3.4,0.2 6.0,2.0 6.3,6.2a2.8,2.8 0 0 1 0,0.8a0.8,0.8 0 0 1 -0.8,0.7l0,0l0.0,-0.0z" }) }));
}
function M0(e, { title: t, separator: a }) {
  return K(e, "viber.url"), "viber://forward" + E({
    text: t ? t + a + e : e
  });
}
const qt = P(
  (e, t) => {
    var a = e, { separator: n, title: r } = a, i = M(a, ["separator", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "viber",
        networkLink: M0,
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
qt.displayName = "ViberShareButton";
function E0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#0077FF" }, e), { children: /* @__PURE__ */ o("path", { d: "M44.94,44.84h-0.2c-2.17-.36-3.66-1.92-4.92-3.37C39.1,40.66,38,38.81,36.7,39c-1.85.3-.93,3.52-1.71,4.9-0.62,1.11-3.29.91-5.12,0.71-5.79-.62-8.75-3.77-11.35-7.14A64.13,64.13,0,0,1,11.6,26a10.59,10.59,0,0,1-1.51-4.49C11,20.7,12.56,21,14.11,21c1.31,0,3.36-.29,4.32.2C19,21.46,19.57,23,20,24a37.18,37.18,0,0,0,3.31,5.82c0.56,0.81,1.41,2.35,2.41,2.14s1.06-2.63,1.1-4.18c0-1.77,0-4-.5-4.9S25,22,24.15,21.47c0.73-1.49,2.72-1.63,5.12-1.63,2,0,4.84-.23,5.62,1.12s0.25,3.85.2,5.71c-0.06,2.09-.41,4.25,1,5.21,1.09-.12,1.68-1.2,2.31-2A28,28,0,0,0,41.72,24c0.44-1,.91-2.65,1.71-3,1.21-.47,3.15-0.1,4.92-0.1,1.46,0,4.05-.41,4.52.61,0.39,0.85-.75,3-1.1,3.57a61.88,61.88,0,0,1-4.12,5.61c-0.58.78-1.78,2-1.71,3.27,0.05,0.94,1,1.67,1.71,2.35a33.12,33.12,0,0,1,3.92,4.18c0.47,0.62,1.5,2,1.4,2.76C52.66,45.81,46.88,44.24,44.94,44.84Z" }) }));
}
function P0(e, { title: t, image: a, noParse: n, noVkLinks: r }) {
  return K(e, "vk.url"), "https://vk.com/share.php" + E({
    url: e,
    title: t,
    image: a,
    noparse: n ? 1 : 0,
    no_vk_links: r ? 1 : 0
  });
}
const Jt = P(
  (e, t) => {
    var a = e, { image: n, noParse: r, noVkLinks: i, title: s } = a, m = M(a, ["image", "noParse", "noVkLinks", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, m), {
        forwardedRef: t,
        networkName: "vk",
        networkLink: P0,
        opts: {
          title: s,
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
Jt.displayName = "VKShareButton";
function $0(e, t) {
  window.VK || (window.VK = {}), window.VK.Share = {
    count: (r, i) => {
      var s, m;
      return (m = (s = window.VK.callbacks) == null ? void 0 : s[r]) == null ? void 0 : m.call(s, i);
    }
  }, window.VK.callbacks = [];
  const a = "https://vk.com/share.php", n = window.VK.callbacks.length;
  return window.VK.callbacks.push(t), he(
    a + E({
      act: "count",
      index: n,
      url: e
    })
  );
}
fe($0);
function K0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#E6162D" }, e), { children: /* @__PURE__ */ o("path", { d: "M40.9756152,15.0217119 C40.5000732,15.0546301 39.9999314,15.1204666 39.5325878,15.2192213 C38.6634928,15.4085016 38.0977589,16.2643757 38.2863368,17.1284787 C38.4667163,18.0008129 39.3194143,18.5686519 40.1885094,18.3793715 C42.8613908,17.8115326 45.7720411,18.6427174 47.7316073,20.8153207 C49.6911735,22.996153 50.2077122,25.975254 49.3714112,28.5840234 C49.1008441,29.4316684 49.5763861,30.3533789 50.4208857,30.6249537 C51.2653852,30.8965286 52.1754769,30.4192153 52.4542425,29.5715703 C53.6349013,25.9011885 52.9133876,21.7699494 50.1585171,18.7085538 C48.0923641,16.4042776 45.2063093,15.1533848 42.3530505,15.0217119 C41.8775084,14.9970227 41.4511594,14.9887937 40.9756152,15.0217119 Z M27.9227762,19.8277737 C24.9957268,20.140498 20.863421,22.4365431 17.2312548,26.0822378 C13.2711279,30.0571148 11,34.2871065 11,37.9328012 C11,44.9032373 19.8713401,49.125 28.5786978,49.125 C39.9917329,49.125 47.600423,42.4261409 47.600423,37.1427636 C47.600423,33.9496952 44.9603397,32.1638816 42.549827,31.4149913 C41.9594976,31.2339421 41.5167516,31.1434164 41.8283133,30.3616079 C42.5006339,28.66632 42.6236176,27.1932286 41.8939054,26.1480742 C40.5328692,24.1894405 36.7203236,24.2881952 32.448635,26.0822378 C32.448635,26.0822378 31.1203949,26.6912261 31.4647526,25.6213825 C32.1206742,23.4981576 32.0304845,21.712342 31.0056075,20.6836478 C30.2840938,19.9512176 29.2510184,19.6878718 27.9227762,19.8277737 Z M42.0906819,20.6836478 C41.6233383,20.6589586 41.1723917,20.716566 40.7132466,20.8153207 C39.9671353,20.9716828 39.4997917,21.7781784 39.6637721,22.5270687 C39.8277525,23.275959 40.5574647,23.7450433 41.303576,23.5804521 C42.1972686,23.3911718 43.2057485,23.6380596 43.8616701,24.3704897 C44.5175916,25.1029198 44.6733735,26.0657797 44.3864073,26.9381118 C44.1486363,27.6705419 44.5093932,28.4770397 45.2391054,28.7156963 C45.9688176,28.9461239 46.780521,28.5922524 47.0100936,27.8598223 C47.584026,26.0740087 47.2396661,24.0248493 45.8950269,22.5270687 C44.886547,21.4078489 43.4845162,20.7494842 42.0906819,20.6836478 Z M29.496988,29.9665891 C35.3100922,30.1723275 39.9917329,33.0691319 40.3852858,37.0769272 C40.8362324,41.6607904 35.5970585,45.9319315 28.6442899,46.6232144 C21.6915214,47.3144973 15.6488446,44.154347 15.197898,39.5787128 C14.7469514,34.9948495 20.059916,30.7237084 27.004486,30.0324256 C27.8735831,29.950131 28.6688875,29.9336709 29.496988,29.9665891 Z M25.5614586,34.3776322 C23.183744,34.5916017 20.9372116,35.9577073 19.9205332,37.9328012 C18.5348994,40.6238672 19.9041362,43.6029661 23.0689567,44.582284 C26.340366,45.5945202 30.1857056,44.0638213 31.5303448,41.1587879 C32.8503864,38.3195909 31.1613894,35.3734082 27.9227762,34.5751416 C27.1438688,34.3776322 26.356763,34.3035667 25.5614586,34.3776322 Z M24.052839,38.7228388 C24.3316067,38.7310678 24.5857748,38.8215935 24.8399449,38.9203482 C25.8648218,39.3400561 26.1845841,40.4428158 25.5614586,41.4221338 C24.9219361,42.3932227 23.5690963,42.8623069 22.5442194,42.4096807 C21.5357395,41.9652856 21.2487754,40.8542948 21.8882979,39.9078951 C22.3638421,39.2001542 23.2247386,38.7146097 24.052839,38.7228388 Z" }) }));
}
function j0(e, { title: t, image: a }) {
  return K(e, "weibo.url"), "http://service.weibo.com/share/share.php" + E({
    url: e,
    title: t,
    pic: a
  });
}
const e1 = P(
  (e, t) => {
    var a = e, { image: n, title: r } = a, i = M(a, ["image", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "weibo",
        networkLink: j0,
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
e1.displayName = "WeiboShareButton";
function N0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#25D366" }, e), { children: /* @__PURE__ */ o("path", { d: "m42.32286,33.93287c-0.5178,-0.2589 -3.04726,-1.49644 -3.52105,-1.66732c-0.4712,-0.17346 -0.81554,-0.2589 -1.15987,0.2589c-0.34175,0.51004 -1.33075,1.66474 -1.63108,2.00648c-0.30032,0.33658 -0.60064,0.36247 -1.11327,0.12945c-0.5178,-0.2589 -2.17994,-0.80259 -4.14759,-2.56312c-1.53269,-1.37217 -2.56312,-3.05503 -2.86603,-3.57283c-0.30033,-0.5178 -0.03366,-0.80259 0.22524,-1.06149c0.23301,-0.23301 0.5178,-0.59547 0.7767,-0.90616c0.25372,-0.31068 0.33657,-0.5178 0.51262,-0.85437c0.17088,-0.36246 0.08544,-0.64725 -0.04402,-0.90615c-0.12945,-0.2589 -1.15987,-2.79613 -1.58964,-3.80584c-0.41424,-1.00971 -0.84142,-0.88027 -1.15987,-0.88027c-0.29773,-0.02588 -0.64208,-0.02588 -0.98382,-0.02588c-0.34693,0 -0.90616,0.12945 -1.37736,0.62136c-0.4712,0.5178 -1.80194,1.76053 -1.80194,4.27186c0,2.51134 1.84596,4.945 2.10227,5.30747c0.2589,0.33657 3.63497,5.51458 8.80262,7.74113c1.23237,0.5178 2.1903,0.82848 2.94111,1.08738c1.23237,0.38836 2.35599,0.33657 3.24402,0.20712c0.99159,-0.15534 3.04985,-1.24272 3.47963,-2.45956c0.44013,-1.21683 0.44013,-2.22654 0.31068,-2.45955c-0.12945,-0.23301 -0.46601,-0.36247 -0.98382,-0.59548m-9.40068,12.84407l-0.02589,0c-3.05503,0 -6.08417,-0.82849 -8.72495,-2.38189l-0.62136,-0.37023l-6.47252,1.68286l1.73463,-6.29129l-0.41424,-0.64725c-1.70875,-2.71846 -2.6149,-5.85116 -2.6149,-9.07706c0,-9.39809 7.68934,-17.06155 17.15993,-17.06155c4.58253,0 8.88029,1.78642 12.11655,5.02268c3.23625,3.21036 5.02267,7.50812 5.02267,12.06476c-0.0078,9.3981 -7.69712,17.06155 -17.14699,17.06155m14.58906,-31.58846c-3.93529,-3.80584 -9.1133,-5.95471 -14.62789,-5.95471c-11.36055,0 -20.60848,9.2065 -20.61625,20.52564c0,3.61684 0.94757,7.14565 2.75211,10.26282l-2.92557,10.63564l10.93337,-2.85309c3.0136,1.63108 6.4052,2.4958 9.85634,2.49839l0.01037,0c11.36574,0 20.61884,-9.2091 20.62403,-20.53082c0,-5.48093 -2.14111,-10.64081 -6.03239,-14.51915" }) }));
}
function D0(e, { title: t, separator: a }) {
  return K(e, "whatsapp.url"), "https://api.whatsapp.com/send" + E({
    text: t ? t + a + e : e
  });
}
const t1 = P(
  (e, t) => {
    var a = e, { separator: n, title: r } = a, i = M(a, ["separator", "title"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "whatsapp",
        networkLink: D0,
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
t1.displayName = "WhatsappShareButton";
function O0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#4526CE" }, e), { children: /* @__PURE__ */ o("path", { d: "M34.019,10.292c0.21,0.017,0.423,0.034,0.636,0.049 c3.657,0.262,6.976,1.464,9.929,3.635c3.331,2.448,5.635,5.65,6.914,9.584c0.699,2.152,0.983,4.365,0.885,6.623 c-0.136,3.171-1.008,6.13-2.619,8.867c-0.442,0.75-0.908,1.492-1.495,2.141c-0.588,0.651-1.29,1.141-2.146,1.383 c-1.496,0.426-3.247-0.283-3.961-1.642c-0.26-0.494-0.442-1.028-0.654-1.548c-1.156-2.838-2.311-5.679-3.465-8.519 c-0.017-0.042-0.037-0.082-0.065-0.145c-0.101,0.245-0.192,0.472-0.284,0.698c-1.237,3.051-2.475,6.103-3.711,9.155 c-0.466,1.153-1.351,1.815-2.538,2.045c-1.391,0.267-2.577-0.154-3.496-1.247c-0.174-0.209-0.31-0.464-0.415-0.717 c-2.128-5.22-4.248-10.442-6.37-15.665c-0.012-0.029-0.021-0.059-0.036-0.104c0.054-0.003,0.103-0.006,0.15-0.006 c1.498-0.001,2.997,0,4.495-0.004c0.12-0.001,0.176,0.03,0.222,0.146c1.557,3.846,3.117,7.691,4.679,11.536 c0.018,0.046,0.039,0.091,0.067,0.159c0.273-0.673,0.536-1.32,0.797-1.968c1.064-2.627,2.137-5.25,3.19-7.883 c0.482-1.208,1.376-1.917,2.621-2.135c1.454-0.255,2.644,0.257,3.522,1.449c0.133,0.18,0.229,0.393,0.313,0.603 c1.425,3.495,2.848,6.991,4.269,10.488c0.02,0.047,0.04,0.093,0.073,0.172c0.196-0.327,0.385-0.625,0.559-0.935 c0.783-1.397,1.323-2.886,1.614-4.461c0.242-1.312,0.304-2.634,0.187-3.962c-0.242-2.721-1.16-5.192-2.792-7.38 c-2.193-2.939-5.086-4.824-8.673-5.625c-1.553-0.346-3.124-0.405-4.705-0.257c-3.162,0.298-6.036,1.366-8.585,3.258 c-3.414,2.534-5.638,5.871-6.623,10.016c-0.417,1.76-0.546,3.547-0.384,5.348c0.417,4.601,2.359,8.444,5.804,11.517 c2.325,2.073,5.037,3.393,8.094,3.989c1.617,0.317,3.247,0.395,4.889,0.242c1-0.094,1.982-0.268,2.952-0.529 c0.04-0.01,0.081-0.018,0.128-0.028c0,1.526,0,3.047,0,4.586c-0.402,0.074-0.805,0.154-1.21,0.221 c-0.861,0.14-1.728,0.231-2.601,0.258c-0.035,0.002-0.071,0.013-0.108,0.021c-0.493,0-0.983,0-1.476,0 c-0.049-0.007-0.1-0.018-0.149-0.022c-0.315-0.019-0.629-0.033-0.945-0.058c-1.362-0.105-2.702-0.346-4.017-0.716 c-3.254-0.914-6.145-2.495-8.66-4.752c-2.195-1.971-3.926-4.29-5.176-6.963c-1.152-2.466-1.822-5.057-1.993-7.774 c-0.014-0.226-0.033-0.451-0.05-0.676c0-0.502,0-1.003,0-1.504c0.008-0.049,0.02-0.099,0.022-0.148 c0.036-1.025,0.152-2.043,0.338-3.052c0.481-2.616,1.409-5.066,2.8-7.331c2.226-3.625,5.25-6.386,9.074-8.254 c2.536-1.24,5.217-1.947,8.037-2.126c0.23-0.015,0.461-0.034,0.691-0.051C33.052,10.292,33.535,10.292,34.019,10.292z" }) }));
}
function W0(e, { quote: t, hashtag: a }) {
  return K(e, "workplace.url"), "https://work.facebook.com/sharer.php" + E({
    u: e,
    quote: t,
    hashtag: a
  });
}
const a1 = P(
  (e, t) => {
    var a = e, { hashtag: n, quote: r } = a, i = M(a, ["hashtag", "quote"]);
    return /* @__PURE__ */ o(
      N,
      C(g({}, i), {
        forwardedRef: t,
        networkName: "workplace",
        networkLink: W0,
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
a1.displayName = "WorkplaceShareButton";
function H0(e) {
  return /* @__PURE__ */ o(O, C(g({ color: "#000000" }, e), { children: /* @__PURE__ */ o("path", { d: "M 41.116 18.375 h 4.962 l -10.8405 12.39 l 12.753 16.86 H 38.005 l -7.821 -10.2255 L 21.235 47.625 H 16.27 l 11.595 -13.2525 L 15.631 18.375 H 25.87 l 7.0695 9.3465 z m -1.7415 26.28 h 2.7495 L 24.376 21.189 H 21.4255 z" }) }));
}
const Q0 = "Modern Flash", V0 = "Interactive vector graphics, physics, and retro audio built with Modern Flash.", G0 = "/modern-flash-og.png", Je = "https://modern-flash.pro", Z0 = (e) => typeof window > "u" ? () => {
} : (window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e)), U0 = () => typeof window < "u" ? window.location.href : Je, X0 = () => Je, n1 = [
  {
    name: "WhatsApp",
    Button: t1,
    Icon: N0,
    getProps: (e, t) => ({ url: e, title: t, separator: " - " })
  },
  {
    name: "Facebook",
    Button: Et,
    Icon: V1,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Twitter",
    Button: Yt,
    Icon: H0,
    getProps: (e, t, a) => ({ url: e, title: `${t} - ${a}` })
  },
  {
    name: "LinkedIn",
    Button: jt,
    Icon: i0,
    getProps: (e, t, a) => ({ url: e, title: t, summary: a })
  },
  {
    name: "Reddit",
    Button: Qt,
    Icon: b0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Telegram",
    Button: Gt,
    Icon: F0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Bluesky",
    Button: Mt,
    Icon: E1,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Threads",
    Button: Zt,
    Icon: S0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Pinterest",
    Button: Wt,
    Icon: f0,
    getProps: (e, t, a, n) => ({ url: e, media: n, description: t })
  },
  {
    name: "Pocket",
    Button: Ht,
    Icon: C0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Tumblr",
    Button: Ut,
    Icon: L0,
    getProps: (e, t, a) => ({ url: e, title: t, caption: a })
  },
  {
    name: "Line",
    Button: Kt,
    Icon: o0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Viber",
    Button: qt,
    Icon: I0,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "VK",
    Button: Jt,
    Icon: E0,
    getProps: (e, t, a, n) => ({ url: e, title: t, description: a, image: n })
  },
  {
    name: "Weibo",
    Button: e1,
    Icon: K0,
    getProps: (e, t, a, n) => ({ url: e, title: t, image: n })
  },
  {
    name: "Workplace",
    Button: a1,
    Icon: O0,
    getProps: (e, t) => ({ url: e, quote: t })
  },
  {
    name: "Hatena",
    Button: Pt,
    Icon: J1,
    getProps: (e, t) => ({ url: e, title: t })
  },
  {
    name: "Instapaper",
    Button: $t,
    Icon: a0,
    getProps: (e, t, a) => ({ url: e, title: t, description: a })
  },
  {
    name: "LiveJournal",
    Button: Nt,
    Icon: c0,
    getProps: (e, t, a) => ({ url: e, title: t, description: a })
  },
  {
    name: "Mail.ru",
    Button: Dt,
    Icon: l0,
    getProps: (e, t, a, n) => ({ url: e, title: t, description: a, imageUrl: n })
  },
  {
    name: "OK",
    Button: Ot,
    Icon: p0,
    getProps: (e, t, a, n) => ({ url: e, title: t, description: a, image: n })
  },
  {
    name: "Gab",
    Button: Vt,
    Icon: B0,
    getProps: (e, t) => ({ url: e, title: t })
  }
], Y0 = n1.slice(0, 4), q0 = n1.slice(4);
function J0(e, t) {
  if (/^https?:\/\//i.test(e)) return e;
  try {
    const a = new URL(t);
    return new URL(e, a.origin).toString();
  } catch {
    return e;
  }
}
function ea(e) {
  return typeof navigator < "u" && navigator.clipboard && navigator.clipboard.writeText ? navigator.clipboard.writeText(e) : new Promise((t, a) => {
    try {
      const n = document.createElement("textarea");
      n.value = e, n.style.position = "fixed", n.style.opacity = "0", document.body.appendChild(n), n.select(), document.execCommand("copy"), document.body.removeChild(n), t();
    } catch (n) {
      a(n);
    }
  });
}
function ta({
  isOpen: e,
  onClose: t,
  url: a,
  title: n = Q0,
  description: r = V0,
  image: i,
  theme: s = "default"
}) {
  var Q;
  const c = s === "trinitron" ? {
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
  } : s === "budbuddies" ? {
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
  } : s === "light" ? {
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
  } : s === "solvx" ? {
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
  }, [u, B] = Z(!1), [x, v] = Z(!1), w = le(null), j = y1(Z0, U0, X0), k = a || j || Je, S = typeof document < "u" && ((Q = document.querySelector('meta[property="og:image"]')) == null ? void 0 : Q.getAttribute("content")) || void 0, _ = i || S || G0, $ = J0(_, k), R = (() => {
    try {
      return new URL(k).hostname.replace(/^www\./, "");
    } catch {
      return "modern-flash.pro";
    }
  })();
  if (oe(() => {
    if (!e) return;
    const I = (U) => {
      U.key === "Escape" && (U.stopPropagation(), t());
    };
    return window.addEventListener("keydown", I, !0), () => {
      window.removeEventListener("keydown", I, !0);
    };
  }, [e, t]), oe(() => () => {
    w.current !== null && window.clearTimeout(w.current);
  }, []), !e || typeof document > "u")
    return null;
  const W = async () => {
    try {
      await ea(k), B(!0), w.current !== null && window.clearTimeout(w.current), w.current = window.setTimeout(() => {
        B(!1);
      }, 2e3);
    } catch {
    }
  }, D = ({ name: I, Button: U, Icon: Y, getProps: y }) => {
    const q = y(k, n, r, $);
    return /* @__PURE__ */ o(
      U,
      {
        ...q,
        className: "pd-share-network-btn",
        onClick: () => t(),
        children: /* @__PURE__ */ b(
          "div",
          {
            title: `Share to ${I}`,
            "aria-label": `Share to ${I}`,
            className: "pd-share-network-row",
            children: [
              /* @__PURE__ */ o(Y, { size: 20, round: !0, style: { flexShrink: 0 } }),
              /* @__PURE__ */ o("span", { style: { fontSize: "13px", fontWeight: 700 }, children: I })
            ]
          }
        )
      },
      I
    );
  };
  return B1(
    /* @__PURE__ */ b(
      "div",
      {
        role: "dialog",
        "aria-modal": "true",
        "aria-label": "Share options",
        className: "pd-share-backdrop",
        onClick: (I) => {
          I.target === I.currentTarget && t();
        },
        children: [
          /* @__PURE__ */ o("style", { children: `
        .pd-share-backdrop {
          position: fixed;
          inset: 0;
          z-index: 9999;
          background: ${c.backdrop};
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
          background: ${c.panelBg};
          color: ${c.headingText};
          border: ${c.panelBorder};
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
            border-left: 1px solid ${c.divider};
          }
        }
        .pd-share-close-btn {
          min-width: 44px;
          min-height: 44px;
          border-radius: 12px;
          border: 1px solid ${c.surfaceBorder};
          background: ${c.surfaceBg};
          color: ${c.bodyText};
          display: inline-flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.15s ease, color 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-close-btn:hover {
          background: ${c.surfaceHoverBg};
          border-color: ${c.accentBorder};
          color: ${c.headingText};
        }
        .pd-share-close-btn:focus-visible,
        .pd-share-copy-btn:focus-visible,
        .pd-share-more-btn:focus-visible,
        .pd-share-network-btn:focus-visible {
          outline: 2px solid ${c.accent};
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
          border: 1px solid ${c.surfaceBorder};
          background: ${c.surfaceBg};
          color: inherit;
          text-align: left;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-copy-btn:hover {
          background: ${c.surfaceHoverBg};
          border-color: ${c.accentBorder};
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
          background: ${c.surfaceBg};
          border: 1px solid ${c.surfaceBorder};
          color: ${c.headingText};
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-network-row:hover {
          background: ${c.surfaceHoverBg};
          border-color: ${c.accentBorder};
        }
        .pd-share-more-btn {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          min-height: 44px;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid ${c.surfaceBorder};
          background: ${c.surfaceBg};
          color: ${c.bodyText};
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          transition: background 0.15s ease, border-color 0.15s ease;
        }
        .pd-share-more-btn:hover {
          background: ${c.surfaceHoverBg};
          border-color: ${c.accentBorder};
          color: ${c.headingText};
        }
      ` }),
          /* @__PURE__ */ b("div", { className: "pd-share-panel", children: [
            /* @__PURE__ */ b(
              "header",
              {
                style: {
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "14px 20px",
                  borderBottom: `1px solid ${c.divider}`,
                  background: c.headerBg
                },
                children: [
                  /* @__PURE__ */ b("div", { style: { display: "flex", alignItems: "center", gap: "10px" }, children: [
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          color: c.headingText,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0
                        },
                        children: /* @__PURE__ */ b("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                          /* @__PURE__ */ o("circle", { cx: "18", cy: "5", r: "3" }),
                          /* @__PURE__ */ o("circle", { cx: "6", cy: "12", r: "3" }),
                          /* @__PURE__ */ o("circle", { cx: "18", cy: "19", r: "3" }),
                          /* @__PURE__ */ o("line", { x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49" }),
                          /* @__PURE__ */ o("line", { x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49" })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ o("h2", { style: { margin: 0, fontSize: "16px", fontWeight: 700, color: c.headingText }, children: "Share" })
                  ] }),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      onClick: t,
                      "aria-label": "Close share dialog",
                      className: "pd-share-close-btn",
                      children: /* @__PURE__ */ b("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                        /* @__PURE__ */ o("line", { x1: "18", y1: "6", x2: "6", y2: "18" }),
                        /* @__PURE__ */ o("line", { x1: "6", y1: "6", x2: "18", y2: "18" })
                      ] })
                    }
                  )
                ]
              }
            ),
            /* @__PURE__ */ b("div", { className: "pd-share-body", children: [
              /* @__PURE__ */ b("div", { style: { display: "flex", flexDirection: "column", gap: "14px", minWidth: 0 }, children: [
                /* @__PURE__ */ b(
                  "figure",
                  {
                    style: {
                      margin: 0,
                      borderRadius: "14px",
                      overflow: "hidden",
                      border: `1px solid ${c.surfaceBorder}`,
                      background: c.figureBg,
                      display: "flex",
                      flexDirection: "column"
                    },
                    children: [
                      /* @__PURE__ */ b(
                        "div",
                        {
                          style: {
                            position: "relative",
                            width: "100%",
                            aspectRatio: "1.91 / 1",
                            overflow: "hidden",
                            background: c.previewBg
                          },
                          children: [
                            /* @__PURE__ */ o(
                              "img",
                              {
                                src: _,
                                alt: n,
                                style: {
                                  width: "100%",
                                  height: "100%",
                                  objectFit: "cover",
                                  display: "block"
                                }
                              }
                            ),
                            /* @__PURE__ */ b(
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
                                  background: c.previewBadgeBg,
                                  color: c.previewBadgeText,
                                  fontSize: "10px",
                                  fontWeight: 700,
                                  letterSpacing: "0.06em",
                                  textTransform: "uppercase",
                                  border: `1px solid ${c.previewBadgeBorder}`
                                },
                                children: [
                                  /* @__PURE__ */ b("svg", { width: "12", height: "12", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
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
                      /* @__PURE__ */ b(
                        "figcaption",
                        {
                          style: {
                            padding: "12px 14px",
                            borderTop: `1px solid ${c.divider}`,
                            background: c.figcaptionBg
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
                                  color: c.mutedText,
                                  display: "block"
                                },
                                children: R
                              }
                            ),
                            /* @__PURE__ */ o("p", { style: { margin: "3px 0 0", fontSize: "13px", fontWeight: 700, color: c.headingText }, children: n }),
                            r && /* @__PURE__ */ o("p", { style: { margin: "4px 0 0", fontSize: "11px", color: c.bodyText, lineHeight: 1.4 }, children: r })
                          ]
                        }
                      )
                    ]
                  }
                ),
                /* @__PURE__ */ b(
                  "button",
                  {
                    type: "button",
                    onClick: W,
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
                            background: u ? c.copiedIconBg : c.copyIconBg,
                            color: "#ffffff"
                          },
                          children: u ? /* @__PURE__ */ o("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.5", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: /* @__PURE__ */ o("polyline", { points: "20 6 9 17 4 12" }) }) : /* @__PURE__ */ b("svg", { width: "16", height: "16", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: [
                            /* @__PURE__ */ o("rect", { x: "9", y: "9", width: "13", height: "13", rx: "2", ry: "2" }),
                            /* @__PURE__ */ o("path", { d: "M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" })
                          ] })
                        }
                      ),
                      /* @__PURE__ */ b("div", { style: { flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }, children: [
                        /* @__PURE__ */ b("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: "6px" }, children: [
                          /* @__PURE__ */ o("span", { style: { fontSize: "13px", fontWeight: 700, color: c.headingText }, children: u ? "Link Copied!" : "Copy Link" }),
                          u && /* @__PURE__ */ o(
                            "span",
                            {
                              style: {
                                fontSize: "10px",
                                fontWeight: 800,
                                color: c.copiedBadgeText,
                                background: c.copiedBadgeBg,
                                padding: "2px 6px",
                                borderRadius: "6px",
                                border: `1px solid ${c.copiedBadgeBorder}`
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
                              color: c.mutedText,
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              marginTop: "2px"
                            },
                            children: k
                          }
                        )
                      ] })
                    ]
                  }
                )
              ] }),
              /* @__PURE__ */ b("div", { className: "pd-share-col-right", style: { display: "flex", flexDirection: "column", gap: "8px" }, children: [
                Y0.map(D),
                /* @__PURE__ */ b(
                  "button",
                  {
                    type: "button",
                    onClick: () => v((I) => !I),
                    "aria-expanded": x,
                    className: "pd-share-more-btn",
                    children: [
                      /* @__PURE__ */ o("span", { children: x ? "Fewer platforms" : "More platforms" }),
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
                            transform: x ? "rotate(180deg)" : "rotate(0deg)",
                            transition: "transform 0.2s ease"
                          },
                          children: /* @__PURE__ */ o("polyline", { points: "6 9 12 15 18 9" })
                        }
                      )
                    ]
                  }
                ),
                x && /* @__PURE__ */ o("div", { style: { display: "flex", flexDirection: "column", gap: "8px" }, children: q0.map(D) })
              ] })
            ] })
          ] })
        ]
      }
    ),
    document.body
  );
}
function aa({ size: e = 20 }) {
  return /* @__PURE__ */ b(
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
const pt = {
  sm: { dimension: "36px", iconSize: 16 },
  md: { dimension: "44px", iconSize: 19 },
  lg: { dimension: "50px", iconSize: 22 },
  fat: { dimension: "56px", iconSize: 24 }
}, na = P(function({
  size: t = "md",
  onClick: a,
  ariaLabel: n = "Share",
  disabled: r = !1,
  className: i,
  style: s,
  soundEnabled: m = !0,
  url: d,
  title: l,
  description: p,
  image: c,
  tone: u = "light",
  dialogTheme: B = "default"
}, x) {
  const [v, w] = Z(!1), [j, k] = Z(!1), [S, _] = Z(!1), [$, R] = Z(!1), W = pt[t] ?? pt.md, D = v || j, Q = u === "dark" ? "#0F172A" : "#FFFFFF", I = u === "dark" ? "#0F172A" : "#FFFFFF", U = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    width: W.dimension,
    height: W.dimension,
    minWidth: W.dimension,
    minHeight: W.dimension,
    padding: 0,
    borderRadius: "9999px",
    border: D ? u === "dark" ? "1px solid rgba(15, 23, 42, 0.14)" : "1px solid rgba(255, 255, 255, 0.18)" : "1px solid transparent",
    backgroundColor: D ? u === "dark" ? "#FFFFFF" : "#000000" : "transparent",
    color: D ? u === "dark" ? "#0F172A" : "#FFFFFF" : Q,
    boxShadow: D ? u === "dark" ? "0 8px 20px rgba(15, 23, 42, 0.12)" : "0 4px 16px rgba(0, 0, 0, 0.45)" : "none",
    transform: j ? "scale(0.97)" : D ? "scale(1.02)" : "scale(1)",
    transition: "background-color 0.16s ease, color 0.16s ease, border-color 0.16s ease, box-shadow 0.16s ease, transform 0.12s ease",
    cursor: r ? "not-allowed" : "pointer",
    opacity: r ? 0.4 : 1,
    outline: S ? `2px solid ${I}` : "none",
    outlineOffset: "2px",
    userSelect: "none",
    WebkitTapHighlightColor: "transparent",
    boxSizing: "border-box",
    flexShrink: 0,
    ...s
  }, Y = () => {
    if (!r && (w(!0), m))
      try {
        rt("ui/hover-02", { volume: 0.16 });
      } catch {
      }
  }, y = (q) => {
    if (!r) {
      if (m)
        try {
          rt("ui/click-01", { volume: 0.35 });
        } catch {
        }
      a ? a(q) : R(!0);
    }
  };
  return /* @__PURE__ */ b(ke, { children: [
    /* @__PURE__ */ o(
      "button",
      {
        ref: x,
        type: "button",
        "aria-label": n,
        title: n,
        disabled: r,
        className: `flash-share-btn ${i ?? ""}`.trim(),
        style: U,
        onClick: r ? void 0 : y,
        onMouseEnter: Y,
        onMouseLeave: () => {
          w(!1), k(!1);
        },
        onMouseDown: () => !r && k(!0),
        onMouseUp: () => !r && k(!1),
        onFocus: () => _(!0),
        onBlur: () => {
          _(!1), k(!1);
        },
        children: /* @__PURE__ */ o(aa, { size: W.iconSize })
      }
    ),
    !a && /* @__PURE__ */ o(
      ta,
      {
        isOpen: $,
        onClose: () => R(!1),
        url: d,
        title: l,
        description: p,
        image: c,
        theme: B
      }
    )
  ] });
}), je = Math.PI / 180, o1 = [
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
], oa = {
  front: { rx: 0, ry: 0, rz: 0 },
  back: { rx: 0, ry: 180, rz: 0 },
  right: { rx: 0, ry: 90, rz: 0 },
  left: { rx: 0, ry: -90, rz: 0 },
  top: { rx: 90, ry: 0, rz: 0 },
  bottom: { rx: -90, ry: 0, rz: 0 }
}, ra = {
  focalLength: 520,
  distance: 420,
  cx: 160,
  cy: 160
}, ia = sa({
  x: -0.35,
  y: -0.55,
  z: -0.75
});
function pe(e, t) {
  return { x: e.x + t.x, y: e.y + t.y, z: e.z + t.z };
}
function Ce(e, t) {
  return { x: e.x - t.x, y: e.y - t.y, z: e.z - t.z };
}
function Ne(e, t) {
  return { x: e.x * t, y: e.y * t, z: e.z * t };
}
function ut(e, t) {
  return e.x * t.x + e.y * t.y + e.z * t.z;
}
function sa(e) {
  const t = Math.hypot(e.x, e.y, e.z);
  return t === 0 ? { x: 0, y: 0, z: -1 } : { x: e.x / t, y: e.y / t, z: e.z / t };
}
function we(e, t) {
  const a = t.rx * je, n = t.ry * je, r = t.rz * je, i = Math.cos(a), s = Math.sin(a), m = Math.cos(n), d = Math.sin(n), l = Math.cos(r), p = Math.sin(r), c = e.y * i - e.z * s, u = e.y * s + e.z * i, B = e.x, x = B * m + u * d, v = -B * d + u * m, w = c, j = x * l - w * p, k = x * p + w * l;
  return { x: j, y: k, z: v };
}
function ue(e, t) {
  const a = Math.max(1, t.distance + e.z), n = t.focalLength / a;
  return {
    x: t.cx + e.x * n,
    y: t.cy + e.y * n
  };
}
function Re(e, t, a) {
  return {
    x: e.x + (t.x - e.x) * a,
    y: e.y + (t.y - e.y) * a
  };
}
function ca(e, t = 0.14) {
  const a = Math.max(0, Math.min(0.35, t));
  if (a === 0) {
    const [i, s, m, d] = e;
    return `M${i.x.toFixed(2)},${i.y.toFixed(2)} L${s.x.toFixed(2)},${s.y.toFixed(2)} L${m.x.toFixed(2)},${m.y.toFixed(2)} L${d.x.toFixed(2)},${d.y.toFixed(2)} Z`;
  }
  const n = e.map((i, s) => {
    const m = e[(s + 3) % 4], d = e[(s + 1) % 4];
    return {
      curr: i,
      inPt: Re(i, m, a),
      outPt: Re(i, d, a)
    };
  }), r = [
    `M${n[0].outPt.x.toFixed(2)},${n[0].outPt.y.toFixed(2)}`
  ];
  for (let i = 1; i <= 4; i++) {
    const s = n[i % 4];
    r.push(`L${s.inPt.x.toFixed(2)},${s.inPt.y.toFixed(2)}`), r.push(
      `Q${s.curr.x.toFixed(2)},${s.curr.y.toFixed(2)} ${s.outPt.x.toFixed(2)},${s.outPt.y.toFixed(2)}`
    );
  }
  return r.push("Z"), r.join(" ");
}
function ht(e, t) {
  const a = e.x - t.x, n = e.y - t.y;
  return a * a + n * n;
}
function da(e, t = 0.14) {
  const a = Math.max(0, Math.min(0.35, t));
  if (a === 0 || e.length < 2)
    return [];
  const n = /* @__PURE__ */ new Map();
  for (const i of e)
    for (let s = 0; s < 4; s++) {
      const m = i.corners[s], d = i.corners[(s + 3) % 4], l = i.corners[(s + 1) % 4], p = `${Math.round(m.x * 10)},${Math.round(m.y * 10)}`, c = {
        face: i,
        curr: m,
        inPt: Re(m, d, a),
        outPt: Re(m, l, a)
      }, u = n.get(p);
      u ? u.push(c) : n.set(p, [c]);
    }
  const r = [];
  for (const [i, s] of n.entries())
    if (s.length === 2) {
      const [m, d] = s, l = [m.inPt, m.outPt], p = [d.inPt, d.outPt];
      let c = 0, u = 0, B = 1 / 0;
      for (let k = 0; k < 2; k++)
        for (let S = 0; S < 2; S++) {
          const _ = ht(l[k], p[S]);
          _ < B && (B = _, c = k, u = S);
        }
      const x = l[c], v = l[1 - c], w = p[1 - u], j = m.curr;
      r.push({
        key: `bevel-2-${i}`,
        path: `M${v.x.toFixed(2)},${v.y.toFixed(2)} Q${j.x.toFixed(2)},${j.y.toFixed(2)} ${w.x.toFixed(2)},${w.y.toFixed(2)} L${x.x.toFixed(2)},${x.y.toFixed(2)} Z`,
        lightIntensity: (m.face.lightIntensity + d.face.lightIntensity) / 2,
        primaryFaceId: d.face.id
      });
    } else if (s.length >= 3) {
      const m = [];
      for (const d of s)
        for (const l of [d.inPt, d.outPt])
          m.some((p) => ht(p, l) < 1) || m.push(l);
      if (m.length >= 3) {
        const [d, l, p] = m, c = s.reduce((u, B) => u + B.face.lightIntensity, 0) / s.length;
        r.push({
          key: `bevel-3-${i}`,
          path: `M${d.x.toFixed(2)},${d.y.toFixed(2)} L${l.x.toFixed(2)},${l.y.toFixed(2)} L${p.x.toFixed(2)},${p.y.toFixed(2)} Z`,
          lightIntensity: c,
          primaryFaceId: s[s.length - 1].face.id
        });
      }
    }
  return r;
}
function la({
  halfSize: e,
  rotation: t,
  camera: a = ra,
  lightDir: n = ia,
  offset: r = { x: 0, y: 0, z: 0 },
  cornerRatio: i = 0.14
}) {
  const s = { x: 0, y: 0, z: -a.distance }, m = [];
  for (const d of o1) {
    const l = we(d.normal, t), p = we(d.u, t), c = we(d.v, t), u = pe(
      Ne(we(d.center, t), e),
      r
    ), B = Ce(s, u);
    if (!(ut(l, B) > 0))
      continue;
    const v = Ne(p, e), w = Ne(c, e), j = Ce(Ce(u, v), w), k = Ce(pe(u, v), w), S = pe(pe(u, v), w), _ = pe(Ce(u, v), w), $ = ue(j, a), R = ue(k, a), W = ue(S, a), D = ue(_, a), Q = ue(u, a), I = ue(pe(u, v), a), U = ue(pe(u, w), a), Y = (I.x - Q.x) / 50, y = (I.y - Q.y) / 50, q = (U.x - Q.x) / 50, te = (U.y - Q.y) / 50, f = Q.x - 50 * Y - 50 * q, h = Q.y - 50 * y - 50 * te, z = `matrix(${Y.toFixed(4)}, ${y.toFixed(4)}, ${q.toFixed(4)}, ${te.toFixed(4)}, ${f.toFixed(2)}, ${h.toFixed(2)})`, V = `${$.x.toFixed(2)},${$.y.toFixed(2)} ${R.x.toFixed(2)},${R.y.toFixed(2)} ${W.x.toFixed(2)},${W.y.toFixed(2)} ${D.x.toFixed(2)},${D.y.toFixed(2)}`, T = [$, R, W, D], se = ca(T, i), X = ut(l, n), ce = Math.max(0.84, Math.min(1, 0.9 + X * 0.14));
    m.push({
      id: d.id,
      corners: T,
      pointsString: V,
      roundedPath: se,
      center: Q,
      depth: u.z,
      normal: l,
      lightIntensity: ce,
      svgMatrix: z,
      visible: !0
    });
  }
  return m.sort((d, l) => l.depth - d.depth), m;
}
function ft(e) {
  let t = "front", a = 1 / 0;
  for (const n of o1) {
    const r = we(n.normal, e);
    r.z < a && (a = r.z, t = n.id);
  }
  return t;
}
function gt(e, t) {
  const a = e.replace("#", "").trim(), n = a.length === 3 ? a.split("").map((d) => d + d).join("") : a;
  if (!/^[0-9a-fA-F]{6}$/.test(n))
    return e;
  const r = (d) => Math.max(0, Math.min(255, Math.round(d))), i = r(parseInt(n.slice(0, 2), 16) * t), s = r(parseInt(n.slice(2, 4), 16) * t), m = r(parseInt(n.slice(4, 6), 16) * t);
  return `rgb(${i}, ${s}, ${m})`;
}
const J = ({ card: e, ...t }, a) => /* @__PURE__ */ o("svg", { ...t, viewBox: "0 0 15 25", children: a });
function yt(e) {
  let t = "#000000", a = "A";
  const { card: n } = e;
  switch (n && (n.color && (t = n.color), n.rank && (a = n.rank)), a) {
    case "A":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M12.562,21.793 L8.495,0.026 L6.306,1.77635684e-15 L6.31,0.015 L5.765,0.012 L1.708,21.793 L0.003,21.794 L8.8817842e-16,24.096 L5.45,24.096 L5.453,21.793 L3.881,21.793 L4.505,18.459 L9.767,18.451 L10.391,21.793 L8.724,21.791 L8.72,24.094 L14.17,24.096 L14.173,21.793 L12.562,21.793 Z M4.974,15.959 L7.141,4.398 L9.3,15.953 L4.974,15.959 L4.974,15.959 Z" }) })
      );
    case "2":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M14.153,20.3230573 L11.877,20.3130573 L11.87,21.7620573 L2.309,21.7610573 C2.358,21.4290573 2.502,21.0070573 2.772,20.5230573 C3.26,19.6320573 4.121,18.5870573 5.158,17.5500573 C6.194,16.5120573 7.399,15.4740573 8.574,14.5280573 L8.578,14.5240573 L8.588,14.5170573 C10.008,13.3350573 11.219,12.4600573 12.205,11.4190573 C12.694,10.8970573 13.125,10.3250573 13.448,9.65905729 C13.77,8.99505729 13.977,8.24905729 14.053,7.42505729 C14.071,7.25105729 14.078,7.06505729 14.078,6.86305729 C14.078,6.30205729 14.012,5.62405729 13.824,4.89205729 C13.545,3.80005729 12.979,2.56905729 11.897,1.60105729 C10.817,0.628057292 9.245,-0.00694270766 7.221,0 C5.596,-0.00294270766 4.26,0.419057292 3.242,1.10705729 C2.479,1.62005729 1.901,2.26805729 1.473,2.93605729 C0.834,3.94205729 0.522,4.99105729 0.358,5.83105729 C0.196,6.67305729 0.182,7.31505729 0.182,7.52605729 C0.182,7.56405729 0.182,7.58905729 0.182,7.59905729 L2.157,7.54605729 L2.459,7.54205729 C2.459,7.54005729 2.459,7.53405729 2.459,7.52605729 C2.453,7.34905729 2.5,5.90505729 3.125,4.66705729 C3.434,4.04605729 3.865,3.47905729 4.492,3.05705729 C5.12,2.64005729 5.965,2.33705729 7.221,2.33305729 C8.28,2.33505729 9.053,2.54005729 9.639,2.83905729 C10.512,3.28805729 11.026,3.96005729 11.36,4.72005729 C11.692,5.47205729 11.803,6.30805729 11.801,6.86305729 C11.801,6.99505729 11.795,7.11005729 11.787,7.20005729 C11.731,7.77605729 11.602,8.21605729 11.408,8.62005729 C11.117,9.22205729 10.643,9.77505729 9.922,10.4230573 C9.207,11.0650573 8.268,11.7820573 7.16,12.6980573 C5.541,14.0030573 3.84,15.4910573 2.494,17.0240573 C1.819,17.7930573 1.233,18.5730573 0.789,19.3760573 C0.373,20.1340573 0.082,20.9220573 0.024,21.7610573 L0.016,21.7610573 L0.008,21.9050573 L0.008,21.9070573 L0.006,21.9130573 L1.42108547e-14,24.0950573 L14.157,24.0950573 L14.157,23.0950573 L14.153,20.3230573" }) })
      );
    case "3":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M8.144,7.788 L14.021,2.54 L14.041,2.54 L14.041,2.522 L14.046,2.517 L14.041,2.511 L14.041,-1.77635684e-15 L0.511,0.001 L0.518,1.813 L0.518,4.069 L2.596,4.069 L2.596,2.528 L10.509,2.536 L2.741,9.731 L3.861,11.39 C4.708,10.61 5.771,10.145 6.939,10.145 C8.309,10.145 9.682,10.786 10.582,11.825 C11.478,12.866 12.03,14.292 12.031,15.878 C12.03,17.466 11.478,18.89 10.582,19.932 C9.682,20.972 8.309,21.61 6.939,21.61 C5.569,21.61 4.338,20.972 3.439,19.932 C2.791,19.179 2.322,18.224 2.113,17.153 L-8.8817842e-16,17.589 C0.68,21.306 3.529,24.093 6.939,24.095 C10.856,24.093 14.173,20.417 14.174,15.878 C14.173,11.815 11.512,8.45 8.144,7.788" }) })
      );
    case "4":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M14.173,17.958 L14.173,15.566 L11.195,15.566 L11.188,0 L8.954,0 L8.954,0.001 L8.877,0 L8.8817842e-16,15.566 L8.8817842e-16,17.958 L8.961,17.958 L8.963,21.697 L7.466,21.703 L7.473,24.094 L12.71,24.075 L12.702,21.683 L11.198,21.689 L11.196,17.958 L14.173,17.958 Z M2.619,15.566 L8.956,4.432 L8.96,15.566 L2.619,15.566 L2.619,15.566 Z" }) })
      );
    case "5":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M12.065,8.96 C10.752,7.339 8.872,6.284 6.778,6.286 C5.468,6.284 4.242,6.702 3.186,7.407 L3.182,2.376 L12.548,2.376 L12.548,0 L0.943,0 L0.943,0.831 L0.931,0.831 L0.938,10.563 L3.188,10.563 C3.945,9.474 5.59,8.663 6.778,8.661 C8.145,8.663 9.399,9.335 10.356,10.507 C11.307,11.677 11.923,13.335 11.922,15.19 C11.923,17.046 11.307,18.703 10.356,19.873 C9.399,21.044 8.145,21.718 6.778,21.718 C5.765,21.718 4.827,21.353 4.011,20.69 C3.198,20.03 2.521,19.067 2.102,17.911 L8.8817842e-16,18.762 C0.559,20.298 1.469,21.622 2.636,22.573 C3.801,23.522 5.237,24.096 6.778,24.0950013 C6.779,24.0950013 6.781,24.0950013 6.782,24.0950013 C8.875,24.0950013 10.754,23.04 12.065,21.42 C13.382,19.796 14.172,17.597 14.173,15.19 C14.172,12.784 13.382,10.584 12.065,8.96" }) })
      );
    case "6":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M12.351,9.31801664 C11.746,8.52601664 10.991,7.87301664 10.115,7.42601664 C9.239,6.97801664 8.244,6.73601664 7.174,6.73701664 C7.146,6.73701664 7.12,6.73801664 7.099,6.73801664 C6.025,6.74901664 5.024,7.02101664 4.15,7.50601664 C3.568,7.82701664 3.049,8.24201664 2.588,8.72501664 C2.629,8.47601664 2.672,8.23601664 2.715,8.01601664 C2.847,7.33901664 2.978,6.80201664 3.074,6.43901664 C3.123,6.25901664 3.162,6.12101664 3.189,6.03001664 C3.202,5.98601664 3.212,5.95301664 3.218,5.93401664 C3.222,5.92301664 3.225,5.91601664 3.226,5.91201664 C3.226,5.91101664 3.227,5.91001664 3.227,5.91001664 L3.227,5.90801664 L3.237,5.87901664 L3.243,5.85301664 L3.245,5.84801664 L3.245,5.84701664 C3.268,5.76401664 3.541,4.91101664 4.157,4.11101664 C4.478,3.69501664 4.884,3.29201664 5.395,2.98301664 C5.906,2.67501664 6.524,2.45201664 7.319,2.40701664 C7.431,2.40101664 7.537,2.39901664 7.642,2.39901664 C9.054,2.40301664 9.981,2.90101664 10.594,3.38601664 C10.898,3.62901664 11.117,3.87001664 11.254,4.04101664 C11.321,4.12701664 11.369,4.19501664 11.397,4.23601664 C11.411,4.25701664 11.419,4.27001664 11.422,4.27501664 C11.425,4.27801664 11.425,4.27801664 11.425,4.27801664 L11.968,3.89101664 L13.271,2.99601664 C13.219,2.90601664 12.795,2.17801664 11.881,1.44601664 C10.972,0.714016636 9.549,-0.00398336442 7.642,7.10542736e-15 C7.502,7.10542736e-15 7.357,0.00301663558 7.21,0.0120166356 C6.055,0.0720166356 5.063,0.427016636 4.265,0.928016636 C3.062,1.68101664 2.294,2.73001664 1.824,3.57701664 C1.396,4.35101664 1.206,4.97001664 1.16,5.12701664 C1.047,5.48701664 0.002,8.87401664 -1.0658141e-14,13.5030166 C-1.0658141e-14,14.3530166 0.044,15.2510166 0.128,16.1750166 C0.224,18.2830166 0.886,20.1870166 2.027,21.6100166 C3.254,23.1490166 5.053,24.0940196 7.087,24.0940196 C7.094,24.0940196 7.102,24.0940196 7.108,24.0940196 C8.18,24.0950166 9.181,23.8390166 10.061,23.3720166 C11.384,22.6720166 12.423,21.5080166 13.116,20.1050166 C13.812,18.7000166 14.173,17.0530166 14.174,15.3190166 C14.173,13.0330166 13.559,10.9090166 12.351,9.31801664 Z M10.624,19.8930166 C10.198,20.4570166 9.692,20.9020166 9.11,21.2110166 C8.528,21.5190166 7.867,21.6940166 7.108,21.6950166 C5.666,21.6880166 4.519,21.0730166 3.668,20.0240166 C2.922,19.0950166 2.423,17.7990166 2.317,16.2620166 L2.328,16.2600166 C2.318,16.1670166 2.315,16.0780166 2.307,15.9860166 C2.303,15.8710166 2.29399408,15.7590166 2.29399408,15.6420166 C2.292,13.8130166 2.797,12.1560166 3.637,11.0030166 C4.058,10.4240166 4.558,9.96701664 5.133,9.64801664 C5.709,9.33101664 6.363,9.14601664 7.119,9.13801664 C7.141,9.13801664 7.159,9.13701664 7.174,9.13701664 C7.95,9.13801664 8.615,9.30801664 9.192,9.60101664 C10.056,10.0440166 10.737,10.7740166 11.225,11.7530166 C11.711,12.7300166 11.9870058,13.9570166 11.9870058,15.3190166 C11.989,17.1420166 11.475,18.7660166 10.624,19.8930166 L10.624,19.8930166 Z" }) })
      );
    case "7":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M0.002,-2.66453526e-14 L0.002,1.441 L8.8817842e-16,1.441 L8.8817842e-16,3.894 L2.227,3.893 L2.225,2.406 L11.57,2.406 C10.121,5.062 6.217,13.033 4.805,24.094 L7.043,24.093 C7.873,17.57 9.296,12.467 10.922,8.682 C11.735,6.791 12.494,5.31 13.047,4.309 C13.323,3.807 13.548,3.425 13.702,3.172 C13.864,2.906 14.134,2.467 14.173,2.406 L14.173,-2.66453526e-14 L0.002,-2.66453526e-14" }) })
      );
    case "8":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M12.0530009,11.937 C11.6840009,11.573 11.2730009,11.257 10.8340009,10.983 C11.0210009,10.838 11.2020009,10.685 11.3720009,10.518 C12.4870009,9.428 13.2080009,7.867 13.2070009,6.136 C13.2080009,4.404 12.4870009,2.844 11.3720009,1.753 C10.2570009,0.658 8.7420009,-2.66453526e-14 7.0870009,-2.66453526e-14 C5.4320009,-2.66453526e-14 3.9170009,0.658 2.8020009,1.753 C1.6880009,2.844 0.967000899,4.404 0.968000899,6.136 C0.967000899,7.867 1.6880009,9.428 2.8020009,10.518 C2.9720009,10.685 3.1540009,10.838 3.3400009,10.983 C2.9020009,11.257 2.4910009,11.573 2.1210009,11.937 C0.832000899,13.199 -0.000999100638,15.002 -5.32907052e-14,17 C-0.000999100638,18.998 0.832000899,20.8 2.1210009,22.063 C3.4110009,23.331 5.1670009,24.093 7.0870009,24.094 C9.0060009,24.093 10.7630009,23.331 12.0530009,22.063 C13.3430009,20.8 14.1760009,18.998 14.173009,17 C14.1760009,15.002 13.3430009,13.199 12.0530009,11.937 Z M4.2610009,3.53 C4.9660009,2.837 5.9640009,2.38899833 7.0850009,2.38899833 L7.0870009,2.38899833 C8.2100009,2.388 9.2070009,2.837 9.9140009,3.53 C10.6190009,4.228 11.0220009,5.138 11.0230009,6.136 C11.0220009,7.134 10.6190009,8.044 9.9140009,8.741 C9.2070009,9.434 8.2100009,9.884 7.0870009,9.88300166 C5.9650009,9.884 4.9660009,9.434 4.2610009,8.741 C3.5570009,8.044 3.1530009,7.134 3.1520009,6.136 C3.1530009,5.138 3.5570009,4.228 4.2610009,3.53 Z M10.5040009,20.177 C9.6500009,21.018 8.4410009,21.559 7.0870009,21.5580014 C5.7340009,21.559 4.5250009,21.018 3.6690009,20.177 C2.8140009,19.33 2.3200009,18.22 2.3180009,17 C2.3200009,15.779 2.8140009,14.668 3.6690009,13.822 C4.5250009,12.981 5.7310009,12.4399986 7.0850009,12.4399986 L7.0870009,12.4399986 C8.4410009,12.439 9.6500009,12.981 10.5040009,13.822 C11.3610009,14.668 11.8560009,15.779 11.8570009,17 C11.8560009,18.22 11.3610009,19.33 10.5040009,20.177 L10.5040009,20.177 Z" }) })
      );
    case "9":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M13.978,7.375 C13.85,5.439 13.204,3.694 12.12,2.378 C10.915,0.905 9.149,-1.77635684e-15 7.151,-1.77635684e-15 C7.145,-1.77635684e-15 7.138,-1.77635684e-15 7.131,-1.77635684e-15 C6.079,-1.77635684e-15 5.095,0.244 4.23,0.691 C2.931,1.362 1.912,2.477 1.23,3.82 C0.548,5.165 0.193,6.741 0.191,8.4 C0.193,10.589 0.796,12.622 1.982,14.144 C2.576,14.903 3.316,15.528 4.178,15.957 C5.038,16.386 6.015,16.616 7.066,16.616 C7.094,16.616 7.12,16.616 7.141,16.615 C8.196,16.605 9.178,16.345 10.036,15.88 C10.766,15.487 11.4,14.948 11.936,14.311 C11.868,15.916 11.612,17.836 10.878,19.243 C10.496,19.982 10.006,20.581 9.341,21.015 C8.673,21.445 7.805,21.73 6.588,21.733 C5.702,21.731 5.007,21.524 4.431,21.221 C3.571,20.767 2.967,20.068 2.582,19.47 C2.389,19.172 2.253,18.903 2.169,18.717 C2.126,18.625 2.097,18.552 2.079,18.506 C2.069,18.484 2.064,18.469 2.061,18.461 L2.036,18.472 L8.8817842e-16,19.265 C0.033,19.354 0.416,20.497 1.428,21.688 C1.933,22.281 2.604,22.885 3.465,23.341 C4.324,23.797 5.374,24.096 6.588,24.0950025 C6.592,24.0950025 6.597,24.0950025 6.601,24.0950025 C8.136,24.0950025 9.433,23.713 10.47,23.039 C11.252,22.533 11.875,21.871 12.357,21.141 C13.08,20.043 13.497,18.801 13.753,17.592 C14.008,16.381 14.1,15.195 14.138,14.183 C14.164,13.477 14.173,12.789 14.173,12.141 C14.173,9.758 14.007,7.71 13.978,7.375 Z M10.54,12.533 C10.126,13.087 9.636,13.524 9.07,13.829 C8.505,14.133 7.862,14.31 7.12,14.318 C7.098,14.318 7.081,14.319 7.066,14.319 C6.305,14.318 5.649,14.156 5.085,13.875 C4.236,13.451 3.567,12.752 3.088,11.814 C2.611,10.879 2.338,9.705 2.33998909,8.4 C2.338,6.656 2.842,5.102 3.678,4.023 C4.095,3.482 4.592,3.056 5.165,2.761 C5.737,2.466 6.384,2.299 7.131,2.298 C8.548,2.304 9.674,2.893 10.509,3.897 C11.34,4.903 11.857,6.36 11.858006,8.092 C11.86,9.842 11.364,11.429 10.54,12.533 L10.54,12.533 Z" }) })
      );
    case "10":
      return J(
        e,
        /* @__PURE__ */ b("g", { fill: t, children: [
          /* @__PURE__ */ o("polygon", { points: "2.22044605e-16 24.058 2.182 24.058 2.182 1.77635684e-15 2.22044605e-16 1.77635684e-15" }),
          /* @__PURE__ */ o("path", { d: "M6.74,22.777 C5.946,21.961 5.437,20.797 5.43799853,19.516 L5.43799853,4.579 C5.437,3.297 5.946,2.134 6.74,1.317 C7.534,0.497 8.621,2.84217094e-14 9.806,2.84217094e-14 C10.991,2.84217094e-14 12.078,0.497 12.872,1.317 C13.665,2.134 14.174,3.297 14.1730015,4.579 L14.1730015,19.516 C14.174,20.797 13.665,21.961 12.872,22.777 C12.078,23.598 10.991,24.095 9.806,24.095 C8.621,24.095 7.534,23.598 6.74,22.777 Z M8.237,3.054 C7.844,3.462 7.62,3.991 7.619,4.579 L7.619,19.516 C7.62,20.104 7.844,20.632 8.237,21.041 C8.629,21.446 9.18,21.707 9.806,21.707 C10.43,21.707 10.982,21.446 11.375,21.041 C11.767,20.632 11.991,20.104 11.993,19.516 L11.993,4.579 C11.991,3.991 11.767,3.462 11.375,3.054 C10.982,2.649 10.43,2.388 9.806,2.388 C9.18,2.388 8.629,2.649 8.237,3.054 L8.237,3.054 Z" })
        ] })
      );
    case "J":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("path", { d: "M14.172,1.42108547e-14 L5.911,1.42108547e-14 L5.911,2.341 L9.048,2.341 L9.058,17.749 L9.062,17.804 C9.063,17.821 9.068,17.896 9.068,18.013 C9.068,18.234 9.051,18.608 8.975,19.024 C8.863,19.653 8.618,20.343 8.166,20.84 C7.935,21.092 7.654,21.309 7.264,21.475 C6.875,21.64 6.373,21.753 5.712,21.753 C5.701,21.753 5.69,21.753 5.679,21.753 C4.728,21.746 4.095,21.515 3.633,21.21 C3.289,20.979 3.03,20.695 2.823,20.376 C2.515,19.9 2.333,19.332 2.234,18.839 C2.137,18.347 2.126,17.936 2.128,17.802 C2.128,17.782 2.128,17.769 2.128,17.762 C2.128,17.759 2.128,17.757 2.128,17.757 L2.128,17.752 L2.179,15.14 L0.051,15.088 L1.24344979e-14,17.679 C1.24344979e-14,17.703 1.24344979e-14,17.745 1.24344979e-14,17.802 C0.004,18.254 0.038,19.693 0.774,21.179 C1.142,21.918 1.709,22.665 2.531,23.212 C3.35,23.761 4.403,24.09 5.671,24.095 L5.675,24.095 C5.687,24.095 5.7,24.095 5.712,24.095 C5.714,24.095 5.717,24.095 5.721,24.095 C6.892,24.095 7.875,23.818 8.656,23.337 C9.245,22.977 9.711,22.505 10.062,22.001 C10.59,21.243 10.866,20.424 11.017,19.715 C11.167,19.004 11.194,18.394 11.195,18.013 C11.195,17.855 11.19,17.735 11.186,17.666 L11.176,2.341 L14.171,2.341 L14.172,1.42108547e-14" }) })
      );
    case "Q":
      return J(
        e,
        /* @__PURE__ */ b("g", { fill: t, children: [
          /* @__PURE__ */ o("path", { d: "M8.158,20.865 C8.008,20.618 7.871,20.371 7.737,20.124 L6.263,20.124 C5.526,20.124 4.871,19.817 4.393,19.321 C3.917,18.823 3.629,18.154 3.628,17.405 L3.628,16.245 C3.523,16.221 3.422,16.193 3.316,16.173 C2.672,16.049 2.014,15.993 1.466,15.972 L1.466,17.405 C1.466,18.789 2.009,20.051 2.878,20.949 C3.743,21.851 4.946,22.408 6.26,22.41 L6.26,22.343 C6.261,22.343 6.261,22.343 6.263,22.343 L6.263,22.41 L7.904,22.41 C8.372,22.409 8.824,22.335 9.254,22.204 C9.219,22.173 9.187,22.148 9.152,22.117 C8.733,21.736 8.424,21.3 8.158,20.865" }),
          /* @__PURE__ */ o("path", { d: "M2.89,13.863 C3.131,13.893 3.378,13.934 3.628,13.981 L3.628,5.004 C3.629,4.255 3.916,3.586 4.393,3.088 C4.871,2.593 5.526,2.285 6.263,2.285 L7.904,2.285 C8.64,2.285 9.295,2.593 9.773,3.088 C10.251,3.586 10.538,4.255 10.539,5.004 L10.539,17.405 C10.538,18.154 10.251,18.823 9.773,19.321 C9.764,19.331 9.753,19.34 9.743,19.35 C9.805,19.459 9.866,19.567 9.925,19.664 C10.131,20.001 10.323,20.254 10.525,20.436 C10.781,20.669 11.009,20.859 11.217,21.018 C11.24,20.995 11.266,20.974 11.29,20.949 C12.158,20.051 12.702,18.789 12.702,17.405 L12.702,5.004 C12.702,3.619 12.158,2.359 11.29,1.46 C10.424,0.559 9.222,0.001 7.906,1.42108547e-14 L6.263,1.42108547e-14 C4.946,0.001 3.743,0.559 2.878,1.46 C2.009,2.359 1.466,3.619 1.466,5.004 L1.466,13.752 C1.889,13.767 2.372,13.797 2.89,13.863" }),
          /* @__PURE__ */ o("path", { d: "M12.304,21.653 C12.065,21.565 11.823,21.443 11.535,21.25 C11.435,21.184 11.328,21.104 11.217,21.018 C11.009,20.859 10.781,20.669 10.525,20.436 C10.323,20.254 10.131,20.001 9.925,19.664 C9.866,19.567 9.805,19.459 9.743,19.35 C9.484,18.889 9.201,18.328 8.828,17.713 C8.364,16.953 7.754,16.122 6.863,15.355 C6.398,14.955 5.874,14.672 5.334,14.456 C4.773,14.233 4.192,14.086 3.628,13.981 C3.378,13.934 3.131,13.893 2.89,13.863 C2.372,13.797 1.889,13.767 1.466,13.752 C1.25,13.745 1.044,13.74 0.867,13.74 C0.349,13.74 0.018,13.764 8.8817842e-16,13.766 L0.143,15.979 C0.143,15.979 0.143,15.979 0.151,15.979 C0.198,15.975 0.468,15.959 0.867,15.959 C1.043,15.959 1.246,15.963 1.466,15.972 C2.014,15.993 2.672,16.049 3.316,16.173 C3.422,16.193 3.523,16.221 3.628,16.245 C3.967,16.323 4.298,16.414 4.592,16.531 C4.976,16.685 5.301,16.871 5.532,17.072 C6.44,17.859 6.954,18.691 7.429,19.557 C7.533,19.744 7.635,19.935 7.737,20.124 C7.871,20.371 8.008,20.618 8.158,20.865 C8.424,21.3 8.733,21.736 9.152,22.117 C9.187,22.148 9.219,22.173 9.254,22.204 C9.658,22.565 10.036,22.873 10.407,23.122 C11.008,23.528 11.615,23.794 12.238,23.932 C12.862,24.07 13.478,24.093 14.173,24.094 L14.173,21.875 C13.303,21.876 12.777,21.826 12.304,21.653" })
        ] })
      );
    case "K":
      return J(
        e,
        /* @__PURE__ */ o("g", { fill: t, children: /* @__PURE__ */ o("polyline", { points: "8.299 10.464 12.419 2.318 14.172 2.318 14.174 1.42108547e-14 8.182 0.004 8.18 2.318 10.179 2.318 4.193 14.152 4.177 2.318 5.993 2.318 5.994 1.42108547e-14 0.002 0.004 -8.8817842e-16 2.318 2.338 2.318 2.364 21.778 0.002 21.779 -8.8817842e-16 24.095 5.993 24.095 5.994 21.776 4.204 21.777 4.199 18.569 7.125 12.783 10.351 21.778 8.182 21.779 8.18 24.095 14.172 24.095 14.174 21.776 12.356 21.777 8.299 10.464" }) })
      );
    default:
      return null;
  }
}
const _e = ({ card: e, ...t }, a) => /* @__PURE__ */ o("svg", { ...t, viewBox: "0 0 512 512", children: a });
function ma(e) {
  let t = "#000000", a = "S";
  const { card: n } = e;
  switch (n && (n.color && (t = n.color), n.suit && (a = n.suit)), a) {
    case "S":
      return _e(
        e,
        /* @__PURE__ */ o(
          "path",
          {
            fill: t,
            d: "M256.264337,467 C255.276921,466.344309 254.579922,465.997178 253.427938,465.254704 C179.894534,418.488476 94.1346058,327.260583 85.3446729,213.536689 C81.1433174,159.442145 115.877105,121.990593 160.785143,121.170978 C189.44923,120.659925 212.498603,130.794214 224.976822,150.175682 C235.354364,166.288335 237.997152,191.127469 239.681567,179.652869 C245.731906,135.866181 227.338875,93.7765757 217.367916,57 C228.471498,61.0209313 242.42116,63.0458608 256.419225,63.0940734 L256.641878,63.0940734 C270.610901,63.0458608 284.531522,61.0209313 295.625424,57 C285.683506,93.7765757 267.309836,135.866181 273.340814,179.652869 C275.015548,191.127469 277.668017,166.288335 288.026198,150.175682 C300.485056,130.794214 323.55379,120.659925 352.198516,121.170978 C397.106554,121.990593 431.840341,159.442145 427.658347,213.536689 C418.868414,327.260583 333.079444,418.488476 259.633166,465.254704 C258.82,465.842897 258.11332,466.218956 256.961336,467 L256.264337,467 Z"
          }
        )
      );
    case "D":
      return _e(
        e,
        /* @__PURE__ */ o(
          "path",
          {
            fill: t,
            d: "M435,256.101698 C360.960997,310.306846 301.400418,379.980293 256.257641,465 C210.76124,379.980293 151.008692,310.306846 77,256.101698 C151.008692,202.130456 210.76124,132.375651 256.257641,47 C301.400418,132.375651 360.960997,202.130456 435,256.101698 Z"
          }
        )
      );
    case "C":
      return _e(
        e,
        /* @__PURE__ */ o(
          "path",
          {
            fill: t,
            d: "M255.995146,49 C210.763413,49 174.055711,90.3592512 174.055711,141.315247 C174.055711,170.445448 186.191291,196.292552 204.821833,213.349115 C211.112917,219.118817 208.423673,225.364472 202.016087,221.469437 C190.36593,214.378725 177.230378,209.881465 163.046313,209.881465 C119.406768,209.881465 84,249.774007 84,298.913615 C84,348.07265 119.406768,387.965192 163.046313,387.965192 C192.113454,387.965192 217.578754,370.267551 231.248271,343.857076 C232.588039,341.273337 233.665679,337.72798 235.558829,337.72798 C238.141281,337.72798 239.364547,341.972695 239.364547,349.927891 C239.364547,381.855523 227.102757,419.1449 208.996472,462 C216.821494,460.135046 240.519854,455.414379 255.995146,455.414379 C271.489854,455.414379 295.178506,460.135046 303.013236,462 C284.887534,419.1449 272.635453,381.855523 272.635453,349.927891 C272.635453,341.972695 273.858719,337.72798 276.441171,337.72798 C278.334321,337.72798 279.411961,341.273337 280.74202,343.857076 C294.411537,370.267551 319.86713,387.965192 348.953687,387.965192 C392.593232,387.965192 428,348.07265 428,298.913615 C428,249.774007 392.593232,209.881465 348.953687,209.881465 C334.769622,209.881465 321.624361,214.378725 309.983913,221.469437 C303.566619,225.364472 300.877374,219.118817 307.168459,213.349115 C325.789292,196.292552 337.934581,170.445448 337.934581,141.315247 C337.934581,90.3592512 301.236587,49 255.995146,49"
          }
        )
      );
    case "H":
      return _e(
        e,
        /* @__PURE__ */ o(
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
const pa = {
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
}, ua = {
  // Vector outlines extracted from Georgia Bold, normalised to the 100x100 face coordinate space
  K: "M77.05,73.00 L58.83,73.00 Q54.72,66.68 51.41,62.43 Q48.10,58.19 42.95,51.77 L41.26,51.77 L41.26,66.22 Q41.26,67.39 41.68,68.20 Q42.11,69.01 43.37,69.56 Q43.95,69.82 45.11,70.08 Q46.26,70.34 47.39,70.47 L47.39,73.00 L22.95,73.00 L22.95,70.47 Q23.82,70.41 25.43,70.28 Q27.03,70.15 27.68,69.89 Q28.85,69.43 29.30,68.62 Q29.76,67.81 29.76,66.58 L29.76,33.97 Q29.76,32.84 29.37,32.06 Q28.98,31.28 27.68,30.66 Q26.68,30.21 25.25,29.92 Q23.82,29.63 22.95,29.53 L22.95,27.00 L48.20,27.00 L48.20,29.53 Q47.20,29.63 45.79,29.80 Q44.38,29.98 43.37,30.31 Q42.11,30.73 41.68,31.64 Q41.26,32.54 41.26,33.65 L41.26,49.14 L42.63,49.14 Q45.15,46.84 48.53,43.60 Q51.90,40.36 53.74,38.28 Q56.34,35.40 57.55,33.71 Q58.77,32.02 58.77,30.79 Q58.77,30.24 57.60,29.95 Q56.43,29.66 54.04,29.53 L54.04,27.00 L74.04,27.00 L74.04,29.53 Q70.41,29.92 67.94,30.84 Q65.48,31.77 63.05,33.94 Q59.58,37.05 57.33,39.33 Q55.07,41.62 51.54,45.19 Q54.65,48.98 59.03,54.47 Q63.40,59.97 67.75,65.19 Q68.85,66.52 70.28,67.73 Q71.70,68.95 73.42,69.69 Q74.23,70.05 75.27,70.24 Q76.31,70.44 77.05,70.47 L77.05,73.00 Z",
  Q: "M67.52,32.12 Q70.93,35.23 72.92,39.64 Q74.91,44.05 74.91,49.69 Q74.91,57.70 70.91,63.76 Q66.91,69.82 59.58,72.48 Q59.68,76.34 61.91,79.16 Q64.15,81.98 67.20,81.98 Q69.08,81.98 70.49,81.75 Q71.90,81.53 73.03,81.23 L73.03,84.09 Q71.18,84.86 67.55,85.66 Q63.92,86.45 59.94,86.45 Q54.49,86.45 50.97,83.20 Q47.46,79.94 47.03,74.10 Q42.43,73.65 38.48,71.83 Q34.52,70.02 31.51,66.94 Q28.56,63.89 26.82,59.71 Q25.09,55.53 25.09,50.50 Q25.09,44.86 27.02,40.27 Q28.95,35.69 32.32,32.41 Q35.66,29.20 40.24,27.47 Q44.83,25.74 50.02,25.74 Q55.17,25.74 59.69,27.42 Q64.21,29.11 67.52,32.12 Z M59.19,65.03 Q60.65,62.08 61.30,58.35 Q61.95,54.62 61.95,49.92 Q61.95,45.93 61.38,42.16 Q60.81,38.38 59.45,35.43 Q58.06,32.48 55.75,30.70 Q53.45,28.91 50.02,28.91 Q44.15,28.91 41.10,34.47 Q38.05,40.03 38.05,50.18 Q38.05,54.49 38.72,58.32 Q39.38,62.14 40.81,64.99 Q42.27,67.88 44.51,69.48 Q46.74,71.09 50.02,71.09 Q53.23,71.09 55.53,69.47 Q57.83,67.85 59.19,65.03 Z",
  J: "M68.62,29.53 Q67.33,29.69 66.42,29.85 Q65.51,30.01 64.38,30.31 Q63.05,30.66 62.68,31.57 Q62.30,32.48 62.30,33.65 L62.30,59.00 Q62.30,62.50 60.89,65.41 Q59.48,68.33 57.02,70.31 Q54.52,72.25 51.44,73.24 Q48.36,74.23 44.86,74.23 Q38.80,74.23 35.09,71.31 Q31.38,68.40 31.38,63.31 Q31.38,60.29 33.08,58.32 Q34.78,56.34 37.76,56.34 Q40.58,56.34 42.25,57.99 Q43.92,59.64 43.92,62.08 Q43.92,64.15 42.48,65.92 Q41.04,67.68 39.19,69.17 L39.19,69.60 Q39.48,70.24 40.45,70.70 Q41.43,71.15 42.43,71.15 Q46.32,71.15 48.54,68.36 Q50.76,65.58 50.76,59.94 L50.76,33.97 Q50.76,32.80 50.41,32.02 Q50.05,31.25 48.69,30.66 Q47.71,30.24 46.34,29.95 Q44.96,29.66 44.05,29.53 L44.05,27.00 L68.62,27.00 L68.62,29.53 Z"
}, ha = {
  A: { accent: "#111827", suit: "S" },
  K: { accent: "#D9252A", suit: "H" },
  Q: { accent: "#1A2E6C", suit: "D" },
  J: { accent: "#111827", suit: "C" },
  10: { accent: "#111827", suit: "S" },
  9: { accent: "#D9252A", suit: "H" }
}, fa = {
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
function Le({
  suit: e,
  color: t,
  x: a,
  y: n,
  size: r,
  invert: i = !1
}) {
  const s = e === "S" !== i, m = a + r / 2, d = n + r / 2;
  return /* @__PURE__ */ o("g", { transform: s ? `rotate(180 ${m} ${d})` : void 0, children: /* @__PURE__ */ o(
    ma,
    {
      card: { rank: "A", suit: e, color: t },
      x: a,
      y: n,
      width: r,
      height: r
    }
  ) });
}
function ga({
  faceId: e,
  value: t,
  lightIntensity: a,
  pipColor: n
}) {
  if (typeof t == "object" && t !== null) {
    if (t.render)
      return /* @__PURE__ */ o(ke, { children: t.render({ faceId: e, lightIntensity: a, pipColor: t.pipColor ?? n }) });
    const m = t.color ?? n ?? "#0F172A";
    return /* @__PURE__ */ b("g", { children: [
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
      t.label && /* @__PURE__ */ o(
        "text",
        {
          x: "50",
          y: t.sublabel ? "54" : "61",
          textAnchor: "middle",
          fill: m,
          fontSize: t.label.length > 3 ? "24" : "38",
          fontWeight: "800",
          fontFamily: "system-ui, -apple-system, sans-serif",
          children: t.label
        }
      ),
      t.sublabel && /* @__PURE__ */ o(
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
          children: t.sublabel
        }
      )
    ] });
  }
  if (typeof t == "number") {
    const m = pa[t], d = t === 1, l = n ?? (d ? "#DC2626" : "#0F172A"), p = d ? 13.5 : 8.5;
    return /* @__PURE__ */ o("g", { children: m.map(([c, u], B) => /* @__PURE__ */ b("g", { children: [
      /* @__PURE__ */ o("circle", { cx: c, cy: u, r: p, fill: l }),
      /* @__PURE__ */ o(
        "circle",
        {
          cx: c - p * 0.25,
          cy: u - p * 0.25,
          r: p * 0.26,
          fill: "#FFFFFF",
          fillOpacity: "0.28"
        }
      )
    ] }, B)) });
  }
  const r = ha[t], i = n ?? r.accent, s = { rank: t, suit: r.suit, color: i };
  return /* @__PURE__ */ b("g", { children: [
    /* @__PURE__ */ o(yt, { card: s, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
    /* @__PURE__ */ o(Le, { suit: r.suit, color: i, x: 10.75, y: 28.5, size: 10 }),
    /* @__PURE__ */ b("g", { transform: "rotate(180 50 50)", children: [
      /* @__PURE__ */ o(yt, { card: s, x: 10.5, y: 10.5, width: 10.5, height: 16.5 }),
      /* @__PURE__ */ o(Le, { suit: r.suit, color: i, x: 10.75, y: 28.5, size: 10 })
    ] }),
    t === "A" && /* @__PURE__ */ o(Le, { suit: r.suit, color: i, x: 24, y: 24, size: 52 }),
    (t === "K" || t === "Q" || t === "J") && /* @__PURE__ */ o("g", { transform: "translate(50 50) scale(0.78) translate(-50 -50)", children: /* @__PURE__ */ o(
      "path",
      {
        d: ua[t],
        fill: i,
        fillRule: "nonzero"
      }
    ) }),
    (t === "9" || t === "10") && /* @__PURE__ */ o("g", { children: fa[t].map((m, d) => /* @__PURE__ */ o(
      Le,
      {
        suit: r.suit,
        color: i,
        x: m.x,
        y: m.y,
        size: 12,
        invert: m.invert
      },
      d
    )) })
  ] });
}
const ya = "InfoDice", Ca = [{ id: "face-1", face: 1, chipLabel: "ChipLabel1", title: "Title1", subtitle: "Subtitle1: Short summary for face 1.", body: "Body1: Replace this copy with the main details for face 1." }, { id: "face-2", face: 2, chipLabel: "ChipLabel2", title: "Title2", subtitle: "Subtitle2: Short summary for face 2.", body: "Body2: Replace this copy with the main details for face 2." }, { id: "face-3", face: 3, chipLabel: "ChipLabel3", title: "Title3", subtitle: "Subtitle3: Short summary for face 3.", body: "Body3: Replace this copy with the main details for face 3." }, { id: "face-4", face: 4, chipLabel: "ChipLabel4", title: "Title4", subtitle: "Subtitle4: Short summary for face 4.", body: "Body4: Replace this copy with the main details for face 4." }, { id: "face-5", face: 5, chipLabel: "ChipLabel5", title: "Title5", subtitle: "Subtitle5: Short summary for face 5.", body: "Body5: Replace this copy with the main details for face 5." }, { id: "face-6", face: 6, chipLabel: "ChipLabel6", title: "Title6", subtitle: "Subtitle6: Short summary for face 6.", body: "Body6: Replace this copy with the main details for face 6." }], Ct = {
  appName: ya,
  faces: Ca
}, xa = {
  appName: Ct.appName,
  faces: Ct.faces
};
function ba(e) {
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
const ge = ba(
  xa
), ze = 320, wa = 74, xt = 0.14, bt = [
  "front",
  "right",
  "back",
  "left",
  "top",
  "bottom"
], va = {
  front: ge[0],
  right: ge[1],
  top: ge[2],
  bottom: ge[3],
  left: ge[4],
  back: ge[5]
}, wt = {
  front: 1,
  right: 2,
  top: 3,
  bottom: 4,
  left: 5,
  back: 6
}, r1 = P(
  ({
    mode: e,
    autoSpin: t,
    isRolling: a,
    speed: n = 1,
    size: r = "min(340px, 72vw, 56dvh)",
    interactive: i = !0,
    draggable: s = !0,
    decorative: m = !1,
    cards: d,
    imagePadding: l = 8,
    onDieClick: p,
    onRollComplete: c
  }, u) => {
    const B = f1(), x = xe(
      () => d && d.length >= 6 ? {
        front: d[0],
        right: d[1],
        top: d[2],
        bottom: d[3],
        left: d[4],
        back: d[5]
      } : va,
      [d]
    ), v = le({
      rx: -22,
      ry: 32,
      rz: 0,
      scale: 0.96,
      liftY: 0
    }), [w, j] = Z({
      ...v.current
    }), k = le(null), S = le({
      active: !1,
      pointerId: null,
      startX: 0,
      startY: 0,
      lastX: 0,
      lastY: 0,
      moved: !1
    }), _ = le({
      vx: 0.28,
      vy: 0.42,
      vz: 0.14,
      phase: Math.random() * Math.PI * 2
    }), $ = ne(() => {
      j({ ...v.current });
    }, []);
    oe(() => {
      if (!t || a || Qe())
        return;
      const f = (h, z) => {
        if (S.current.active) return;
        const V = Math.min(z, 50) / 16.667, T = _.current;
        T.phase += 8e-3 * V * n;
        const se = T.vx + Math.sin(T.phase * 1.1) * 0.14, X = T.vy + Math.cos(T.phase * 0.7) * 0.18, ce = T.vz + Math.sin(T.phase * 0.5) * 0.08;
        v.current.rx += se * V * n, v.current.ry += X * V * n, v.current.rz += ce * V * n, $();
      };
      return Ee.ticker.add(f), () => {
        Ee.ticker.remove(f);
      };
    }, [t, a, n, $]);
    const R = ne(
      (f, h) => {
        var tt;
        (tt = k.current) == null || tt.kill();
        const z = oa[f], V = x[f];
        if (Qe()) {
          v.current.rx = z.rx, v.current.ry = z.ry, v.current.rz = z.rz, v.current.liftY = 0, v.current.scale = 1, $(), c == null || c(V, f);
          return;
        }
        const T = v.current, se = (h == null ? void 0 : h.dirX) ?? (Math.random() > 0.5 ? 1 : -1), X = (h == null ? void 0 : h.dirY) ?? (Math.random() > 0.5 ? 1 : -1), ce = (h == null ? void 0 : h.turnsX) ?? (Math.floor(Math.random() * 2) + 3) * 360, me = (h == null ? void 0 : h.turnsY) ?? (Math.floor(Math.random() * 2) + 3) * 360, re = (h == null ? void 0 : h.turnsZ) ?? 360, ae = (at, s1, c1, d1) => {
          const l1 = (at % 360 + 360) % 360, m1 = (s1 % 360 + 360) % 360 - l1;
          return at + m1 + c1 * d1;
        }, de = ae(T.rx, z.rx, ce, se), F = ae(T.ry, z.ry, me, X), L = ae(T.rz, z.rz, re, se), H = ((h == null ? void 0 : h.duration) ?? 1.85) / Math.max(0.25, n), ie = (h == null ? void 0 : h.liftY) ?? -28, Fe = (h == null ? void 0 : h.scale) ?? 1.08, et = Ee.timeline({
          onUpdate: $,
          onComplete: () => {
            T.rx = z.rx, T.ry = z.ry, T.rz = z.rz, T.liftY = 0, T.scale = 1, $(), c == null || c(V, f);
          }
        });
        et.to(
          T,
          {
            liftY: ie,
            scale: Fe,
            duration: H * 0.35,
            ease: "power2.out"
          },
          0
        ).to(
          T,
          {
            liftY: 0,
            scale: 1,
            duration: H * 0.65,
            ease: "bounce.out"
          },
          H * 0.35
        ).to(
          T,
          {
            rx: de,
            ry: F,
            rz: L,
            duration: H,
            ease: "power3.out"
          },
          0
        ), k.current = et;
      },
      [x, c, n, $]
    ), W = ne(() => {
      const f = bt[Math.floor(Math.random() * bt.length)];
      R(f);
    }, [R]), D = ne(
      (f, h = 1) => {
        R(f, {
          turnsX: 0,
          turnsY: 360,
          turnsZ: 0,
          dirX: h,
          dirY: h,
          duration: 0.72,
          liftY: -16,
          scale: 1.05
        });
      },
      [R]
    );
    g1(
      u,
      () => ({
        roll: W,
        rollToFace: D,
        getFrontCard: () => x[ft(v.current)]
      }),
      [W, D, x]
    ), oe(() => () => {
      var f;
      (f = k.current) == null || f.kill();
    }, []);
    const Q = (f) => {
      S.current = {
        active: !0,
        pointerId: f.pointerId,
        startX: f.clientX,
        startY: f.clientY,
        lastX: f.clientX,
        lastY: f.clientY,
        moved: !1
      }, s && f.currentTarget.setPointerCapture(f.pointerId);
    }, I = (f) => {
      if (!S.current.active || S.current.pointerId !== f.pointerId)
        return;
      const h = f.clientX - S.current.lastX, z = f.clientY - S.current.lastY;
      Math.hypot(
        f.clientX - S.current.startX,
        f.clientY - S.current.startY
      ) > 6 && (S.current.moved = !0), S.current.lastX = f.clientX, S.current.lastY = f.clientY, S.current.moved && (v.current.ry -= h * 0.65, v.current.rx += z * 0.65, $());
    }, U = (f) => {
      if (!S.current.active || S.current.pointerId !== f.pointerId)
        return;
      const h = !S.current.moved;
      S.current.active = !1, f.currentTarget.hasPointerCapture(f.pointerId) && f.currentTarget.releasePointerCapture(f.pointerId), h && (p == null || p());
    }, Y = xe(
      () => la({
        halfSize: wa * w.scale,
        rotation: w,
        camera: {
          focalLength: 540,
          distance: 420,
          cx: ze / 2,
          cy: ze / 2 - 10
        },
        offset: { x: 0, y: w.liftY, z: 0 },
        cornerRatio: xt
      }),
      [w]
    ), y = xe(
      () => da(Y, xt),
      [Y]
    ), q = xe(() => ft(w), [w]), te = x[q];
    return /* @__PURE__ */ b(
      "svg",
      {
        width: "100%",
        height: "100%",
        viewBox: `0 0 ${ze} ${ze}`,
        role: m ? void 0 : "img",
        "aria-hidden": m || void 0,
        "aria-label": m ? void 0 : `3D Die showing ${wt[q]} (${te.title}). Click to open info panel.`,
        onPointerDown: i ? Q : void 0,
        onPointerMove: i && s ? I : void 0,
        onPointerUp: i ? U : void 0,
        onPointerCancel: i ? U : void 0,
        style: {
          width: r,
          height: r,
          touchAction: i && s ? "none" : "auto",
          cursor: i ? p ? "pointer" : s ? "grab" : "default" : "inherit",
          pointerEvents: i ? "auto" : "none",
          overflow: "visible",
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTapHighlightColor: "transparent",
          WebkitTouchCallout: "none",
          outline: "none"
        },
        children: [
          y.length > 0 && /* @__PURE__ */ o("g", { children: y.map((f) => {
            const h = gt(
              "#FFFFFF",
              0.82 + f.lightIntensity * 0.18
            );
            return /* @__PURE__ */ o(
              "path",
              {
                d: f.path,
                fill: h,
                stroke: h,
                strokeWidth: 0.75,
                strokeLinejoin: "round"
              },
              f.key
            );
          }) }),
          /* @__PURE__ */ o("g", { children: Y.map((f) => {
            const h = x[f.id], z = gt(
              "#FFFFFF",
              0.85 + f.lightIntensity * 0.15
            ), V = `${B}-face-${f.id}`;
            return /* @__PURE__ */ o("g", { children: h.image ? /* @__PURE__ */ b(ke, { children: [
              /* @__PURE__ */ o("defs", { children: /* @__PURE__ */ o("clipPath", { id: V, children: /* @__PURE__ */ o("path", { d: f.roundedPath }) }) }),
              /* @__PURE__ */ o("path", { d: f.roundedPath, fill: "#FFFFFF" }),
              /* @__PURE__ */ o("g", { clipPath: `url(#${V})`, children: /* @__PURE__ */ o("g", { transform: f.svgMatrix, children: /* @__PURE__ */ o(
                "image",
                {
                  href: h.image,
                  x: l,
                  y: l,
                  width: 100 - l * 2,
                  height: 100 - l * 2,
                  preserveAspectRatio: l === 0 ? "xMidYMid slice" : "xMidYMid meet"
                }
              ) }) }),
              /* @__PURE__ */ o(
                "path",
                {
                  d: f.roundedPath,
                  fill: "none",
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              )
            ] }) : /* @__PURE__ */ b(ke, { children: [
              /* @__PURE__ */ o(
                "path",
                {
                  d: f.roundedPath,
                  fill: z,
                  stroke: "rgba(15, 23, 42, 0.14)",
                  strokeWidth: 1.25,
                  strokeLinejoin: "round"
                }
              ),
              /* @__PURE__ */ o("g", { transform: f.svgMatrix, children: /* @__PURE__ */ o(
                ga,
                {
                  faceId: f.id,
                  value: wt[f.id],
                  lightIntensity: f.lightIntensity
                }
              ) })
            ] }) }, f.id);
          }) })
        ]
      }
    );
  }
);
r1.displayName = "DieStage";
const i1 = "https://solvx.uk/api/ai-news.json", Me = "https://solvx.uk/ai-news.html", Ie = {
  hot: {
    bg: "#FFFFFF",
    bgEnd: "#FFE4E6",
    accent: "#E11D48",
    badgeBg: "#FFE4E6",
    badgeText: "#9F1239"
  },
  launch: {
    bg: "#FFFFFF",
    bgEnd: "#E0F2FE",
    accent: "#0284C7",
    badgeBg: "#E0F2FE",
    badgeText: "#075985"
  },
  neutral: {
    bg: "#FFFFFF",
    bgEnd: "#CCFBF1",
    accent: "#0D9488",
    badgeBg: "#CCFBF1",
    badgeText: "#115E59"
  },
  cover: {
    bg: "#FFFFFF",
    bgEnd: "#EDE9FE",
    accent: "#7C3AED",
    badgeBg: "#EDE9FE",
    badgeText: "#5B21B6"
  }
};
function Ge(e) {
  return Ie[e] ?? Ie.neutral;
}
function ve(e) {
  return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
function De(e, t) {
  const a = e.trim();
  return a.length <= t ? a : `${a.slice(0, Math.max(1, t - 1)).trimEnd()}…`;
}
function Ba(e, t, a, n, r) {
  const i = ve(`#${e}`), s = ve(De(t.toUpperCase(), 12)), m = ve(De(a, 15)), d = ve(De(n, 20)), l = m.length > 10 ? 22 : 27, p = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <circle cx="34" cy="34" r="16" fill="${r.accent}"/>
  <text x="34" y="39" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="14" font-weight="800" fill="#FFFFFF">${i}</text>
  <rect x="62" y="21" width="118" height="26" rx="13" fill="${r.badgeBg}"/>
  <text x="121" y="38" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="11" font-weight="700" letter-spacing="0.8" fill="${r.badgeText}">${s}</text>
  <text x="100" y="112" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="${l}" font-weight="800" fill="#0F172A">${m}</text>
  <line x1="36" y1="142" x2="164" y2="142" stroke="${r.accent}" stroke-opacity="0.28" stroke-width="1.5"/>
  <text x="100" y="168" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="600" fill="#475569">${d}</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(p)}`;
}
function ka(e) {
  const t = Ie.cover, a = ve(`TOP ${e} AI STORIES`), n = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200" width="200" height="200">
  <rect x="40" y="24" width="120" height="24" rx="12" fill="${t.badgeBg}"/>
  <text x="100" y="40" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="10.5" font-weight="700" letter-spacing="0.9" fill="${t.badgeText}">${a}</text>
  <text x="100" y="112" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="36" font-weight="900" letter-spacing="-0.5" fill="#0F172A">solv<tspan fill="${t.accent}">X</tspan></text>
  <text x="100" y="138" text-anchor="middle" font-family="system-ui,-apple-system,sans-serif" font-size="12" font-weight="700" letter-spacing="1.4" fill="#475569">AI BRIEFING</text>
</svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(n)}`;
}
function Fa(e, t) {
  var m;
  const a = Number.isFinite(e.rank) ? e.rank : t + 1, n = e.story_type || e.category || "BRIEFING", r = e.bg_tone || "neutral", i = e.bg_word || ((m = e.entities) == null ? void 0 : m[0]) || e.source || `#${a}`, s = Ge(r);
  return {
    id: `solvx-story-${a}`,
    title: e.headline || e.title,
    wLabel: n,
    question: e.headline || e.title,
    product: "solvX",
    subheader: e.source || "AI Briefing",
    body: e.so_what || e.takeaway || e.summary || "",
    image: Ba(a, n, i, e.source || "", s),
    bgHex: s.bg,
    rank: a,
    storyType: n,
    bgTone: r,
    bgWord: i,
    source: e.source || "Unknown source",
    url: e.url || Me,
    publishedAt: e.publishedAt || "",
    beats: Array.isArray(e.beats) ? e.beats : [],
    takeaway: e.takeaway || "",
    soWhat: e.so_what || e.explainer || e.summary || "",
    explainer: e.explainer || e.summary || "",
    tags: Array.isArray(e.tags) ? e.tags : [],
    isBriefingCover: !1
  };
}
function Aa(e) {
  const t = Ie.cover, a = e.stories.length || e.count || 5;
  return {
    id: "solvx-briefing-cover",
    title: e.service || "solvX AI Briefing",
    wLabel: e.date || "DAILY",
    question: e.service || "solvX AI Briefing",
    product: "solvX",
    subheader: `${a} curated AI stories for business`,
    body: e.description || "Daily top 5 AI stories for business, curated from 70+ sources.",
    image: ka(a),
    bgHex: t.bg,
    rank: 6,
    storyType: "BRIEFING",
    bgTone: "cover",
    bgWord: "solvX",
    source: e.attribution || "Curated by solvX (https://solvx.uk)",
    url: e.homepage || Me,
    publishedAt: e.date || "",
    beats: [
      `${a} top stories curated from 70+ sources`,
      "Roll the die or step through faces 1 to 5"
    ],
    takeaway: e.description || "Daily top 5 AI stories for business.",
    soWhat: e.attribution || "Curated by solvX. Summaries from source publications.",
    explainer: e.license || "",
    tags: ["solvx", "ai-news", "briefing"],
    isBriefingCover: !0
  };
}
function Sa(e) {
  const t = e.stories.slice(0, 5).map(Fa), a = Aa(e), n = [a, ...t];
  for (; n.length < 6; ) {
    const r = n.length;
    n.push({
      ...a,
      id: `solvx-briefing-slot-${r}`,
      rank: r
    });
  }
  return n;
}
async function _a(e = i1, t) {
  const a = await fetch(e, {
    method: "GET",
    headers: { Accept: "application/json" },
    signal: t
  });
  if (!a.ok)
    throw new Error(`solvX feed returned HTTP ${a.status}`);
  const n = await a.json();
  if (!n || !Array.isArray(n.stories))
    throw new Error("Invalid solvX feed payload: missing stories array");
  return {
    service: n.service ?? "solvX AI Briefing",
    description: n.description ?? "Daily top 5 AI stories for business, curated from 70+ sources.",
    homepage: n.homepage ?? Me,
    attribution: n.attribution,
    license: n.license,
    date: n.date ?? "",
    generatedAt: n.generatedAt,
    count: typeof n.count == "number" ? n.count : n.stories.length,
    stories: n.stories
  };
}
const La = ({
  width: e = 112,
  height: t = 44,
  decorative: a = !1,
  className: n = "",
  style: r
}) => /* @__PURE__ */ b(
  "svg",
  {
    width: e,
    height: t,
    viewBox: "0 0 120 52",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": a || void 0,
    className: n,
    style: r,
    children: [
      /* @__PURE__ */ b(
        "text",
        {
          x: "0",
          y: "31",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "28",
          fontWeight: "900",
          letterSpacing: "-0.8",
          fill: "currentColor",
          children: [
            "solv",
            /* @__PURE__ */ o("tspan", { fill: "#38BDF8", children: "X" })
          ]
        }
      ),
      /* @__PURE__ */ o(
        "text",
        {
          x: "1",
          y: "45",
          fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
          fontSize: "9.5",
          fontWeight: "700",
          letterSpacing: "2.2",
          fill: "#94A3B8",
          children: "AI BRIEFING"
        }
      )
    ]
  }
), Oe = [
  "front",
  "right",
  "top",
  "bottom",
  "left",
  "back"
];
function za(e) {
  if (e) return e === "dark";
  if (typeof document < "u") {
    const t = document.documentElement.getAttribute("data-theme");
    if (t === "light") return !1;
    if (t === "dark") return !0;
  }
  return !0;
}
const Ta = ({
  width: e = "100%",
  height: t = "100%",
  mode: a,
  theme: n,
  autoPlay: r = !0,
  speed: i = 1,
  feedUrl: s = i1,
  onComplete: m,
  className: d = "",
  style: l
}) => {
  const p = za(a ?? n), c = Qe(), u = le(null), B = le(!1), [x, v] = Z(null), [w, j] = Z(!0), [k, S] = Z(null), [_, $] = Z(!1), [R, W] = Z(0), [D, Q] = Z(
    () => r && !c
  ), I = ne(() => {
    Q(!1);
  }, []), [U, Y] = Z(0), [y, q] = Z(
    () => typeof window < "u" ? window.matchMedia("(max-width: 639px), (max-height: 700px)").matches : !1
  );
  oe(() => {
    if (typeof window > "u") return;
    const F = window.matchMedia("(max-width: 639px), (max-height: 700px)"), L = () => q(F.matches);
    return L(), F.addEventListener("change", L), () => F.removeEventListener("change", L);
  }, []);
  const te = ne(
    async (F) => {
      j(!0), S(null);
      try {
        const L = await _a(s, F);
        v(L), W(0);
      } catch (L) {
        if (F != null && F.aborted) return;
        const H = L instanceof Error ? L.message : "Unable to load solvX AI Briefing.";
        S(H);
      } finally {
        F != null && F.aborted || j(!1);
      }
    },
    [s]
  );
  oe(() => {
    const F = new AbortController();
    return te(F.signal), () => F.abort();
  }, [te, U]);
  const f = ne(() => {
    B.current = !1, $(!1), v(null), W(0), S(null), j(!0), Y((F) => F + 1);
  }, []), h = xe(
    () => x ? Sa(x) : [],
    [x]
  ), z = h[R] ?? null;
  oe(() => {
    if (w || k || h.length < 6 || B.current) return;
    if (B.current = !0, !r || c) {
      m == null || m();
      return;
    }
    const F = requestAnimationFrame(() => {
      var L;
      $(!0), (L = u.current) == null || L.rollToFace(Oe[0], 1);
    });
    return () => cancelAnimationFrame(F);
  }, [r, h.length, k, w, m, c]);
  const V = ne(() => {
    var F;
    I(), !(_ || h.length < 6) && ($(!0), (F = u.current) == null || F.roll());
  }, [I, h.length, _]), T = ne(
    (F, L) => {
      var Fe;
      if (I(), _ || h.length < 6) return;
      const H = (F + h.length) % h.length, ie = Oe[H];
      $(!0), (Fe = u.current) == null || Fe.rollToFace(ie, L);
    },
    [I, h.length, _]
  );
  oe(() => {
    if (!D || w || k || _ || h.length < 6)
      return;
    const F = window.setTimeout(() => {
      var ie;
      const L = (R + 1) % h.length, H = Oe[L];
      $(!0), (ie = u.current) == null || ie.rollToFace(H, 1);
    }, 5e3);
    return () => window.clearTimeout(F);
  }, [
    R,
    D,
    h.length,
    k,
    _,
    w
  ]);
  const se = ne(
    (F) => {
      $(!1);
      const L = h.findIndex((H) => H.id === F.id);
      L >= 0 && W(L), m == null || m();
    },
    [h, m]
  );
  oe(() => {
    const F = (L) => {
      var H;
      if (L.key === "ArrowRight")
        L.preventDefault(), T(R + 1, 1);
      else if (L.key === "ArrowLeft")
        L.preventDefault(), T(R - 1, -1);
      else if (L.key === " " || L.key === "Enter") {
        const ie = (H = L.target) == null ? void 0 : H.tagName;
        if (ie === "A" || ie === "BUTTON") return;
        L.preventDefault(), V();
      }
    };
    return window.addEventListener("keydown", F), () => window.removeEventListener("keydown", F);
  }, [R, T, V]);
  const X = Ge(z ? z.bgTone : "neutral"), ce = p ? "#060A14" : "#F1F5F9", me = p ? "rgba(15, 23, 42, 0.88)" : "rgba(255, 255, 255, 0.92)", re = p ? "#F8FAFC" : "#0F172A", ae = p ? "#94A3B8" : "#475569", de = p ? "rgba(148, 163, 184, 0.2)" : "rgba(15, 23, 42, 0.12)";
  return /* @__PURE__ */ b(
    "div",
    {
      className: d,
      onPointerDownCapture: I,
      onKeyDownCapture: I,
      style: {
        position: "relative",
        width: e,
        height: t,
        overflow: "hidden",
        overscrollBehavior: "none",
        background: p ? `radial-gradient(circle at 30% 25%, ${X.accent}22, ${ce} 68%)` : `radial-gradient(circle at 30% 25%, ${X.accent}1A, ${ce} 70%)`,
        color: re,
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: y ? "10px 12px" : "clamp(12px, 2.2vw, 24px)",
        boxSizing: "border-box",
        transition: "background 350ms ease",
        ...l
      },
      children: [
        /* @__PURE__ */ b(
          "header",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: y ? 6 : 12,
              flexShrink: 0
            },
            children: [
              /* @__PURE__ */ o("div", { style: { display: "flex", alignItems: "center", gap: y ? 6 : 12, minWidth: 0 }, children: /* @__PURE__ */ o(
                "button",
                {
                  type: "button",
                  onClick: f,
                  "aria-label": "Refresh solvX AI Briefing",
                  title: "Refresh solvX AI Briefing",
                  style: {
                    appearance: "none",
                    background: "transparent",
                    border: "none",
                    padding: 0,
                    margin: 0,
                    color: "inherit",
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    flexShrink: 0
                  },
                  children: /* @__PURE__ */ o(La, { width: y ? 68 : 94, height: y ? 29 : 40, decorative: !0 })
                }
              ) }),
              /* @__PURE__ */ b("div", { style: { display: "flex", alignItems: "center", gap: y ? 6 : 8, flexShrink: 0 }, children: [
                /* @__PURE__ */ o(
                  "button",
                  {
                    type: "button",
                    onClick: V,
                    disabled: w || !!k || _,
                    style: {
                      appearance: "none",
                      border: `1px solid ${X.accent}`,
                      background: `${X.accent}22`,
                      color: re,
                      borderRadius: 999,
                      padding: y ? "5px 10px" : "7px 14px",
                      fontSize: y ? 11 : 12,
                      fontWeight: 700,
                      whiteSpace: "nowrap",
                      cursor: w || _ ? "default" : "pointer",
                      opacity: w || _ ? 0.6 : 1
                    },
                    children: _ ? "Rolling…" : "Roll Die"
                  }
                ),
                /* @__PURE__ */ o(
                  "a",
                  {
                    href: (x == null ? void 0 : x.homepage) || Me,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    style: {
                      fontSize: y ? 11 : 12,
                      fontWeight: 600,
                      color: ae,
                      textDecoration: "none",
                      padding: y ? "5px 9px" : "7px 12px",
                      borderRadius: 999,
                      border: `1px solid ${de}`,
                      whiteSpace: "nowrap"
                    },
                    children: "solvx.uk ↗"
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ o(
          "div",
          {
            style: y ? {
              flex: 1,
              minHeight: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-start",
              gap: 14,
              padding: "10px 0"
            } : {
              flex: 1,
              minHeight: 0,
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 320px), 1fr))",
              alignItems: "center",
              gap: "clamp(14px, 2.5vw, 32px)",
              padding: "8px 0"
            },
            children: w ? /* @__PURE__ */ b(
              "div",
              {
                style: {
                  gridColumn: "1 / -1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 10,
                  color: ae
                },
                children: [
                  /* @__PURE__ */ o("div", { style: { fontSize: 15, fontWeight: 700, color: re }, children: "Loading solvX AI Briefing…" }),
                  /* @__PURE__ */ o("div", { style: { fontSize: 12 }, children: "Fetching live stories from solvx.uk" })
                ]
              }
            ) : k ? /* @__PURE__ */ b(
              "div",
              {
                style: {
                  gridColumn: "1 / -1",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  textAlign: "center"
                },
                children: [
                  /* @__PURE__ */ o("div", { style: { fontSize: 15, fontWeight: 700, color: "#F43F5E" }, children: "Could not load AI Briefing" }),
                  /* @__PURE__ */ o("div", { style: { fontSize: 13, color: ae, maxWidth: 420 }, children: k }),
                  /* @__PURE__ */ o(
                    "button",
                    {
                      type: "button",
                      onClick: () => void te(),
                      style: {
                        appearance: "none",
                        border: `1px solid ${de}`,
                        background: me,
                        color: re,
                        borderRadius: 999,
                        padding: "8px 16px",
                        fontSize: 13,
                        fontWeight: 700,
                        cursor: "pointer"
                      },
                      children: "Retry"
                    }
                  )
                ]
              }
            ) : /* @__PURE__ */ b(ke, { children: [
              /* @__PURE__ */ b(
                "div",
                {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: y ? 12 : 14,
                    padding: y ? "10px 0 6px" : "12px 0",
                    minHeight: 0,
                    flexShrink: 0
                  },
                  children: [
                    /* @__PURE__ */ o(
                      r1,
                      {
                        ref: u,
                        mode: p ? "dark" : "light",
                        autoSpin: !1,
                        isRolling: _,
                        speed: i,
                        size: y ? "min(220px, 54vw, 32dvh)" : "min(340px, 66vw, 48dvh)",
                        cards: h,
                        imagePadding: 0,
                        onDieClick: V,
                        onRollComplete: se
                      }
                    ),
                    /* @__PURE__ */ b(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          gap: y ? 4 : 6,
                          flexWrap: "wrap",
                          justifyContent: "center"
                        },
                        children: [
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              "aria-label": "Previous story",
                              onClick: () => T(R - 1, -1),
                              disabled: _,
                              style: {
                                appearance: "none",
                                border: `1px solid ${de}`,
                                background: me,
                                color: re,
                                borderRadius: 999,
                                width: y ? 26 : 30,
                                height: y ? 26 : 30,
                                fontSize: y ? 13 : 14,
                                fontWeight: 700,
                                cursor: _ ? "default" : "pointer"
                              },
                              children: "‹"
                            }
                          ),
                          h.map((F, L) => {
                            const H = L === R;
                            return /* @__PURE__ */ o(
                              "button",
                              {
                                type: "button",
                                onClick: () => T(L, L >= R ? 1 : -1),
                                disabled: _,
                                style: {
                                  appearance: "none",
                                  border: `1px solid ${H ? X.accent : de}`,
                                  background: H ? X.accent : me,
                                  color: H ? "#FFFFFF" : ae,
                                  borderRadius: 999,
                                  padding: y ? "3px 8px" : "4px 10px",
                                  fontSize: 11,
                                  fontWeight: 800,
                                  cursor: _ ? "default" : "pointer"
                                },
                                children: F.isBriefingCover ? "solvX" : `#${F.rank}`
                              },
                              F.id
                            );
                          }),
                          /* @__PURE__ */ o(
                            "button",
                            {
                              type: "button",
                              "aria-label": "Next story",
                              onClick: () => T(R + 1, 1),
                              disabled: _,
                              style: {
                                appearance: "none",
                                border: `1px solid ${de}`,
                                background: me,
                                color: re,
                                borderRadius: 999,
                                width: y ? 26 : 30,
                                height: y ? 26 : 30,
                                fontSize: y ? 13 : 14,
                                fontWeight: 700,
                                cursor: _ ? "default" : "pointer"
                              },
                              children: "›"
                            }
                          )
                        ]
                      }
                    )
                  ]
                }
              ),
              z && /* @__PURE__ */ b(
                "section",
                {
                  "aria-live": "polite",
                  style: {
                    background: me,
                    border: `1px solid ${de}`,
                    borderLeft: `4px solid ${X.accent}`,
                    borderRadius: y ? 14 : 16,
                    padding: y ? "12px 14px" : "clamp(16px, 2.2vw, 24px)",
                    backdropFilter: "blur(12px)",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-start",
                    gap: y ? 7 : 12,
                    minHeight: 0,
                    maxHeight: "100%",
                    overflowY: y ? "auto" : "hidden",
                    boxShadow: p ? "0 20px 45px rgba(0, 0, 0, 0.45)" : "0 14px 32px rgba(15, 23, 42, 0.08)"
                  },
                  children: [
                    /* @__PURE__ */ o(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 8,
                          flexWrap: "wrap"
                        },
                        children: /* @__PURE__ */ b("div", { style: { display: "flex", alignItems: "center", gap: 8 }, children: [
                          /* @__PURE__ */ o(
                            "span",
                            {
                              style: {
                                fontSize: y ? 10 : 11,
                                fontWeight: 800,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                                padding: y ? "2px 8px" : "3px 9px",
                                borderRadius: 999,
                                background: X.badgeBg,
                                color: X.badgeText
                              },
                              children: z.isBriefingCover ? "BRIEFING" : `#${z.rank} · ${z.storyType}`
                            }
                          ),
                          /* @__PURE__ */ o("span", { style: { fontSize: y ? 11 : 12, fontWeight: 600, color: ae }, children: z.source })
                        ] })
                      }
                    ),
                    /* @__PURE__ */ o(
                      "h2",
                      {
                        style: {
                          margin: 0,
                          fontSize: y ? 16 : "clamp(18px, 2.1vw, 24px)",
                          lineHeight: 1.2,
                          fontWeight: 800,
                          color: re
                        },
                        children: z.title
                      }
                    ),
                    z.beats.length > 0 && /* @__PURE__ */ o(
                      "ul",
                      {
                        style: {
                          margin: 0,
                          paddingLeft: 16,
                          display: "flex",
                          flexDirection: "column",
                          gap: y ? 3 : 5,
                          fontSize: y ? 12.5 : 13.5,
                          lineHeight: 1.35,
                          color: p ? "#E2E8F0" : "#334155"
                        },
                        children: z.beats.slice(0, y ? 2 : 3).map((F, L) => /* @__PURE__ */ o("li", { children: F }, L))
                      }
                    ),
                    z.soWhat && /* @__PURE__ */ b(
                      "p",
                      {
                        style: {
                          margin: 0,
                          padding: y ? "7px 10px" : "10px 12px",
                          borderRadius: 10,
                          background: p ? "rgba(255, 255, 255, 0.04)" : "rgba(15, 23, 42, 0.04)",
                          fontSize: y ? 12 : 13,
                          lineHeight: 1.38,
                          color: ae
                        },
                        children: [
                          /* @__PURE__ */ o("strong", { style: { color: re }, children: "So what? " }),
                          z.soWhat
                        ]
                      }
                    ),
                    /* @__PURE__ */ b(
                      "div",
                      {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          gap: 10,
                          marginTop: y ? 2 : 4,
                          flexShrink: 0
                        },
                        children: [
                          /* @__PURE__ */ o(
                            "a",
                            {
                              href: z.url,
                              target: "_blank",
                              rel: "noopener noreferrer",
                              style: {
                                display: "inline-flex",
                                alignItems: "center",
                                gap: 6,
                                padding: y ? "7px 12px" : "8px 14px",
                                borderRadius: 999,
                                background: X.accent,
                                color: "#FFFFFF",
                                fontSize: y ? 12 : 12.5,
                                fontWeight: 800,
                                textDecoration: "none",
                                whiteSpace: "nowrap"
                              },
                              children: z.isBriefingCover ? "Open solvX Briefing ↗" : "Read story ↗"
                            }
                          ),
                          !y && /* @__PURE__ */ o("span", { style: { fontSize: 11, color: ae }, children: "Click die or press Space to roll" })
                        ]
                      }
                    )
                  ]
                }
              )
            ] })
          }
        ),
        /* @__PURE__ */ o(
          "footer",
          {
            style: {
              display: "flex",
              alignItems: "center",
              justifyContent: "flex-end",
              gap: 12,
              flexShrink: 0
            },
            children: /* @__PURE__ */ o(
              na,
              {
                size: y ? "sm" : "md",
                tone: p ? "light" : "dark",
                dialogTheme: p ? "solvx" : "light",
                image: "/solvx-og.png",
                title: "solvX AI Briefing",
                description: "Interactive 3D InfoDice for daily AI news from solvx.uk on Modern Flash."
              }
            )
          }
        )
      ]
    }
  );
}, Ze = {
  id: "solvx",
  name: "solvX AI Briefing",
  version: "1.0.0",
  description: "Interactive 3D InfoDice stage powered by live AI news from https://solvx.uk/api/ai-news.json.",
  author: "Goldlabel°",
  stage: {
    width: 1200,
    height: 675,
    aspectRatio: "16/9",
    backgroundColor: "#060A14",
    fps: 60
  },
  defaultProps: {
    width: "100%",
    height: "100%",
    autoPlay: !0
  }
};
function Ra(e) {
  const t = e.container, a = C1(t);
  let n = {
    ...Ze.defaultProps,
    ...e.props,
    onComplete: () => {
      var i;
      (i = e.onComplete) == null || i.call(e), e.dispatchEvent("flash:complete", { id: Ze.id });
    }
  };
  const r = (i) => {
    a.render(A.createElement(Ta, i));
  };
  return r(n), {
    play() {
      n = { ...n, autoPlay: !0 }, r(n);
    },
    pause() {
      n = { ...n, autoPlay: !1 }, r(n);
    },
    stop() {
      n = { ...n, autoPlay: !1 }, r(n);
    },
    destroy() {
      try {
        a.unmount();
      } catch (i) {
        console.warn("[SolvxMovie] Error during root unmount:", i);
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
const Ea = {
  manifest: Ze,
  mount: Ra
};
export {
  Ea as default,
  Ea as definition,
  Ze as manifest,
  Ra as mount
};
