(function(u){"use strict";var M,E;const g=globalThis.__MODERN_FLASH_RUNTIME__;if(!g)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const e=((M=g.React)==null?void 0:M.default)??g.React;e.Children,e.Component,e.Fragment,e.Profiler,e.PureComponent,e.StrictMode,e.Suspense,e.cloneElement,e.createContext,e.createElement,e.createRef,e.forwardRef,e.isValidElement,e.lazy,e.memo,e.startTransition,e.use,e.useActionState,e.useCallback,e.useContext,e.useDebugValue,e.useDeferredValue;const P=e.useEffect,j=e.useId;e.useImperativeHandle,e.useInsertionEffect,e.useLayoutEffect,e.useMemo,e.useOptimistic,e.useReducer;const l=e.useRef;e.useState,e.useSyncExternalStore,e.useTransition,e.version;const h=globalThis.__MODERN_FLASH_RUNTIME__;if(!h)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const F=((E=h.ReactDOMClient)==null?void 0:E.default)??h.ReactDOMClient,D=F.createRoot;F.hydrateRoot;const _=globalThis.__MODERN_FLASH_RUNTIME__;if(!_)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const m=_.ReactJSXRuntime;m.Fragment;const a=m.jsx,c=m.jsxs,x=globalThis.__MODERN_FLASH_RUNTIME__;if(!x)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const d=x.gsap,z={position:"relative",display:"block",width:"100%",height:"100%",overflow:"hidden",containerType:"inline-size",background:"linear-gradient(175deg, #FFFFFF 0%, #F8FAFC 65%, #EFF6FF 100%)",color:"#0F172A",borderRadius:"6px",border:"1px solid #E2E8F0",boxSizing:"border-box",userSelect:"none",textDecoration:"none",cursor:"pointer",fontFamily:'Georgia, "Charter", serif'},A=({autoPlay:s=!0,loop:y=!0,speed:p=1,headline:r="Modern WordPress",tagline:o="Themes, plugins, Zero Trust.",ctaLabel:n="Get started",href:I="/get-started/",target:L="_self",onComplete:i})=>{const t=j().replace(/:/g,""),w=l(null),b=l(null),k=l(null),C=l(null),S=l(null),T=l(null);return P(()=>{var $;if(!w.current)return;if(typeof window<"u"&&(($=window.matchMedia)==null?void 0:$.call(window,"(prefers-reduced-motion: reduce)").matches)||!s){if(!s)return;i==null||i();return}const O=d.context(()=>{const N=d.timeline({onComplete:()=>{i==null||i()}});N.fromTo(b.current,{y:18,opacity:0,scale:.9},{y:0,opacity:1,scale:1,duration:.7,ease:"power3.out"}).fromTo(C.current,{y:12,opacity:0},{y:0,opacity:1,duration:.6,ease:"power2.out"},"-=0.35").fromTo(S.current,{scale:.94,opacity:0},{scale:1,opacity:1,duration:.5,ease:"back.out(1.4)"},"-=0.3"),y&&(d.to(b.current,{y:-5,duration:2.8,repeat:-1,yoyo:!0,ease:"sine.inOut"}),k.current&&d.fromTo(k.current,{scale:.95,opacity:.45},{scale:1.32,opacity:0,duration:2.2,repeat:-1,repeatDelay:1.1,ease:"power2.out"}),d.fromTo(T.current,{yPercent:-140,opacity:0},{yPercent:280,opacity:.5,duration:1.3,ease:"power2.inOut",repeat:-1,repeatDelay:3.6})),N.timeScale(p)},w);return()=>{O.revert()}},[s,y,p,i]),c("a",{ref:w,className:`wpsky-stage wpsky-stage--${t}`,href:I,target:L,rel:L==="_blank"?"noopener noreferrer":void 0,"aria-label":`${r} — ${n}`,style:z,children:[a("style",{children:`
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
          width: 118px;
          height: 118px;
          border-radius: 28px;
          border: 2px solid rgba(56, 88, 233, 0.35);
          pointer-events: none;
        }
        .wpsky-stage--${t} .wpsky-icon {
          width: 116px;
          height: 116px;
          filter: drop-shadow(0 10px 20px rgba(56, 88, 233, 0.18));
        }
        .wpsky-stage--${t} .wpsky-copy {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.6rem;
        }
        .wpsky-stage--${t} .wpsky-headline {
          margin: 0;
          font-size: 1.55rem;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: -0.01em;
          color: #0F172A;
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
      `}),a("div",{className:"wpsky-bg","aria-hidden":"true"}),a("div",{ref:T,className:"wpsky-sheen","aria-hidden":"true"}),c("div",{className:"wpsky-inner",children:[c("div",{ref:b,className:"wpsky-emblem-wrap",children:[a("span",{ref:k,className:"wpsky-glow-ring","aria-hidden":"true"}),c("svg",{className:"wpsky-icon",viewBox:"0 0 512 512",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[a("path",{d:"M182.4,0 L329.6,0 C393.445986,0 425.368979,0 449.754917,12.4252562 C471.205396,23.354821 488.645179,40.7946044 499.574744,62.245083 C512,86.6310215 512,118.554014 512,182.4 L512,329.6 C512,393.445986 512,425.368979 499.574744,449.754917 C488.645179,471.205396 471.205396,488.645179 449.754917,499.574744 C425.368979,512 393.445986,512 329.6,512 L182.4,512 C118.554014,512 86.6310215,512 62.245083,499.574744 C40.7946044,488.645179 23.354821,471.205396 12.4252562,449.754917 C0,425.368979 0,393.445986 0,329.6 L0,182.4 C0,118.554014 0,86.6310215 12.4252562,62.245083 C23.354821,40.7946044 40.7946044,23.354821 62.245083,12.4252562 C86.6310215,0 118.554014,0 182.4,0 Z",fill:"#3858E9"}),a("path",{d:"M130,145.333333 L418,145.333333 L418,113.333333 L130,113.333333 C112.4,113.333333 98,127.733333 98,145.333333 L98,321.333333 L66,321.333333 L66,369.333333 L290,369.333333 L290,321.333333 L130,321.333333 L130,145.333333 Z M434,177.333333 L338,177.333333 C329.2,177.333333 322,184.533333 322,193.333333 L322,353.333333 C322,362.133333 329.2,369.333333 338,369.333333 L434,369.333333 C442.8,369.333333 450,362.133333 450,353.333333 L450,193.333333 C450,184.533333 442.8,177.333333 434,177.333333 Z M418,321.333333 L354,321.333333 L354,209.333333 L418,209.333333 L418,321.333333 Z",fill:"#FFFFFF"})]})]}),c("div",{ref:C,className:"wpsky-copy",children:[a("h2",{className:"wpsky-headline",children:r}),a("p",{className:"wpsky-tagline",children:o})]}),c("span",{ref:S,className:"wpsky-cta",children:[n," ",a("span",{"aria-hidden":"true",children:"→"})]})]})]})},f={id:"wordpress-skyscraper",name:"WordPress Skyscraper",version:"1.0.0",description:"Industry-standard 300x600 IAB Half Page / Large Skyscraper banner for Modern WordPress.",author:"Goldlabel°",stage:{width:300,height:600,aspectRatio:"300/600",backgroundColor:"transparent",fps:60},defaultProps:{autoPlay:!0,loop:!0,speed:1,ctaLabel:"Get started",href:"/get-started/",target:"_self"}};function v(s){const y=s.container,p=D(y);let r={...f.defaultProps,...s.props,onComplete:()=>{var n;(n=s.onComplete)==null||n.call(s),s.dispatchEvent("flash:complete",{id:f.id})}};const o=n=>{p.render(e.createElement(A,n))};return o(r),{play:()=>{r={...r,autoPlay:!0},o(r)},pause:()=>{r={...r,autoPlay:!1},o(r)},stop:()=>{r={...r,autoPlay:!1},o(r)},destroy:()=>{try{p.unmount()}catch(n){console.warn("[WordpressSkyscraperMovie] Error during root unmount:",n)}},setProps(n){r={...r,...n},o(r)}}}const R={manifest:f,mount:v};if(typeof window<"u"){const s=window;s.FlashPlayer&&typeof s.FlashPlayer.registerMovie=="function"&&s.FlashPlayer.registerMovie(R)}u.definition=R,u.manifest=f,u.mount=v,Object.defineProperty(u,Symbol.toStringTag,{value:"Module"})})(this["ModernFlashWordpress-skyscraperMovie"]=this["ModernFlashWordpress-skyscraperMovie"]||{});
