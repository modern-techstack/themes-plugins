(function(y){"use strict";var P,D;const h=globalThis.__MODERN_FLASH_RUNTIME__;if(!h)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const e=((P=h.React)==null?void 0:P.default)??h.React;e.Children,e.Component,e.Fragment,e.Profiler,e.PureComponent,e.StrictMode,e.Suspense,e.cloneElement,e.createContext,e.createElement,e.createRef,e.forwardRef,e.isValidElement,e.lazy,e.memo,e.startTransition,e.use,e.useActionState,e.useCallback,e.useContext,e.useDebugValue,e.useDeferredValue;const I=e.useEffect,G=e.useId;e.useImperativeHandle,e.useInsertionEffect,e.useLayoutEffect,e.useMemo,e.useOptimistic,e.useReducer;const i=e.useRef;e.useState,e.useSyncExternalStore,e.useTransition,e.version;const k=globalThis.__MODERN_FLASH_RUNTIME__;if(!k)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const L=((D=k.ReactDOMClient)==null?void 0:D.default)??k.ReactDOMClient,H=L.createRoot;L.hydrateRoot;const S=globalThis.__MODERN_FLASH_RUNTIME__;if(!S)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const b=S.ReactJSXRuntime;b.Fragment;const a=b.jsx,p=b.jsxs,N=globalThis.__MODERN_FLASH_RUNTIME__;if(!N)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const c=N.gsap,W={position:"relative",display:"block",width:"100%",height:"100%",overflow:"hidden",containerType:"inline-size",background:"linear-gradient(175deg, #FFFFFF 0%, #F8FAFC 65%, #EFF6FF 100%)",color:"#0F172A",borderRadius:"6px",border:"1px solid #E2E8F0",boxSizing:"border-box",userSelect:"none",textDecoration:"none",cursor:"pointer",fontFamily:'Georgia, "Charter", serif'},U=({autoPlay:s=!0,loop:w=!0,speed:d=1,headline:r="Modernise your site",tagline:o="",ctaLabel:n="Get started",href:B="/get-started/",target:A="_self",onComplete:l})=>{const t=G().replace(/:/g,""),x=i(null),_=i(null),F=i(null),v=i(null),R=i(null),z=i(null),C=i(null),V=r.split(" ");return I(()=>{var m;if(!x.current)return;if(typeof window<"u"&&((m=window.matchMedia)==null?void 0:m.call(window,"(prefers-reduced-motion: reduce)").matches)||!s){if(!s)return;l==null||l();return}const $=c.context(()=>{const u=v.current?Array.from(v.current.querySelectorAll(".wpsky-char")):[],f=c.timeline({onComplete:()=>{l==null||l()}});if(f.fromTo(_.current,{y:18,opacity:0,scale:.9},{y:0,opacity:1,scale:1,duration:.65,ease:"power3.out"}),u.length>0&&f.fromTo(u,{y:14,opacity:0,scale:.88},{y:0,opacity:1,scale:1,duration:.48,ease:"back.out(1.5)",stagger:.032},"-=0.3"),R.current&&f.fromTo(R.current,{y:10,opacity:0},{y:0,opacity:1,duration:.5,ease:"power2.out"},"-=0.25"),f.fromTo(z.current,{scale:.94,opacity:0},{scale:1,opacity:1,duration:.5,ease:"back.out(1.4)"},"-=0.25"),w){if(c.to(_.current,{y:-5,duration:2.8,repeat:-1,yoyo:!0,ease:"sine.inOut"}),u.length>0){const O=c.timeline({repeat:-1,repeatDelay:3.2,delay:1.4});O.to(u,{y:-6,duration:.26,ease:"sine.out",stagger:.045}).to(u,{y:0,duration:.32,ease:"sine.inOut",stagger:.045},.26),O.timeScale(d)}F.current&&c.fromTo(F.current,{scale:.95,opacity:.45},{scale:1.32,opacity:0,duration:2.2,repeat:-1,repeatDelay:1.1,ease:"power2.out"}),c.fromTo(C.current,{yPercent:-140,opacity:0},{yPercent:280,opacity:.5,duration:1.3,ease:"power2.inOut",repeat:-1,repeatDelay:3.6})}f.timeScale(d)},x);return()=>{$.revert()}},[s,w,d,l]),p("a",{ref:x,className:`wpsky-stage wpsky-stage--${t}`,href:B,target:A,rel:A==="_blank"?"noopener noreferrer":void 0,"aria-label":`${r} — ${n}`,style:W,children:[a("style",{children:`
        .wpsky-stage--${t} {
          transition: border-color 180ms ease, box-shadow 180ms ease;
        }
        .wpsky-stage--${t}:hover {
          border-color: #CBD5E1;
          box-shadow: 0 8px 24px rgba(15, 23, 42, 0.06);
        }
        .wpsky-stage--${t}:focus-visible {
          outline: 2px solid #3858E9;
          outline-offset: 2px;
        }
        .wpsky-stage--${t} .wpsky-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 2rem 1.5rem;
          box-sizing: border-box;
          gap: 1.75rem;
        }
        .wpsky-stage--${t} .wpsky-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 50% 34%, rgba(56, 88, 233, 0.08), transparent 58%);
          pointer-events: none;
          z-index: 0;
        }
        .wpsky-stage--${t} .wpsky-sheen {
          position: absolute;
          left: -25%;
          right: -25%;
          height: 76px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.65), transparent);
          transform: rotate(-8deg);
          pointer-events: none;
          z-index: 1;
        }
        .wpsky-stage--${t} .wpsky-emblem-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 136px;
          height: 136px;
          flex-shrink: 0;
        }
        .wpsky-stage--${t} .wpsky-glow-ring {
          position: absolute;
          width: 124px;
          height: 124px;
          border-radius: 9999px;
          border: 1.5px solid rgba(15, 23, 42, 0.14);
          pointer-events: none;
        }
        .wpsky-stage--${t} .wpsky-icon {
          width: 108px;
          height: 72px;
          filter: drop-shadow(0 8px 16px rgba(15, 23, 42, 0.12));
        }
        .wpsky-stage--${t} .wpsky-copy {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }
        .wpsky-stage--${t} .wpsky-headline {
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          column-gap: 0.3em;
          row-gap: 0.1em;
          font-size: clamp(1.3rem, 8.2cqi, 1.55rem);
          font-weight: 700;
          line-height: 1.2;
          letter-spacing: -0.01em;
          color: #0F172A;
        }
        .wpsky-stage--${t} .wpsky-word {
          display: inline-flex;
          white-space: nowrap;
        }
        .wpsky-stage--${t} .wpsky-char {
          display: inline-block;
          will-change: transform, opacity;
        }
        .wpsky-stage--${t} .wpsky-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9rem;
          line-height: 1.45;
          color: #475569;
        }
        .wpsky-stage--${t} .wpsky-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.45rem;
          width: 100%;
          max-width: 210px;
          padding: 0.78rem 1.25rem;
          border-radius: 4px;
          background: #3858E9;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 0.01em;
          box-sizing: border-box;
          transition: background 150ms ease, transform 150ms ease;
        }
        .wpsky-stage--${t}:hover .wpsky-cta {
          background: #2544D2;
          transform: translateY(-1px);
        }
      `}),a("div",{className:"wpsky-bg","aria-hidden":"true"}),a("div",{ref:C,className:"wpsky-sheen","aria-hidden":"true"}),p("div",{className:"wpsky-inner",children:[p("div",{ref:_,className:"wpsky-emblem-wrap",children:[a("span",{ref:F,className:"wpsky-glow-ring","aria-hidden":"true"}),a("svg",{className:"wpsky-icon",viewBox:"66 113 384 257",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:a("path",{d:"M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",fill:"#0F172A"})})]}),p("div",{className:"wpsky-copy",children:[a("h2",{ref:v,className:"wpsky-headline","aria-label":r,children:V.map((M,E)=>a("span",{className:"wpsky-word","aria-hidden":"true",children:Array.from(M).map(($,m)=>a("span",{className:"wpsky-char",children:$},`${E}-${m}`))},`${M}-${E}`))}),o?a("p",{ref:R,className:"wpsky-tagline",children:o}):null]}),p("span",{ref:z,className:"wpsky-cta",children:[n," ",a("span",{"aria-hidden":"true",children:"→"})]})]})]})},g={id:"wordpress-skyscraper",name:"WordPress Skyscraper",version:"1.0.0",description:"Industry-standard 300x600 IAB Half Page / Large Skyscraper banner for Modern WordPress.",author:"Goldlabel°",stage:{width:300,height:600,aspectRatio:"300/600",backgroundColor:"transparent",fps:60},defaultProps:{autoPlay:!0,loop:!0,speed:1,ctaLabel:"Get started",href:"/get-started/",target:"_self"}};function T(s){const w=s.container,d=H(w);let r={...g.defaultProps,...s.props,onComplete:()=>{var n;(n=s.onComplete)==null||n.call(s),s.dispatchEvent("flash:complete",{id:g.id})}};const o=n=>{d.render(e.createElement(U,n))};return o(r),{play:()=>{r={...r,autoPlay:!0},o(r)},pause:()=>{r={...r,autoPlay:!1},o(r)},stop:()=>{r={...r,autoPlay:!1},o(r)},destroy:()=>{try{d.unmount()}catch(n){console.warn("[WordpressSkyscraperMovie] Error during root unmount:",n)}},setProps(n){r={...r,...n},o(r)}}}const j={manifest:g,mount:T};if(typeof window<"u"){const s=window;s.FlashPlayer&&typeof s.FlashPlayer.registerMovie=="function"&&s.FlashPlayer.registerMovie(j)}y.definition=j,y.manifest=g,y.mount=T,Object.defineProperty(y,Symbol.toStringTag,{value:"Module"})})(this["ModernFlashWordpress-skyscraperMovie"]=this["ModernFlashWordpress-skyscraperMovie"]||{});
