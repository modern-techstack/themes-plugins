(function(d){"use strict";var M,N;const h=globalThis.__MODERN_FLASH_RUNTIME__;if(!h)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const e=((M=h.React)==null?void 0:M.default)??h.React;e.Children,e.Component,e.Fragment,e.Profiler,e.PureComponent,e.StrictMode,e.Suspense,e.cloneElement,e.createContext,e.createElement,e.createRef,e.forwardRef,e.isValidElement,e.lazy,e.memo,e.startTransition,e.use,e.useActionState,e.useCallback,e.useContext,e.useDebugValue,e.useDeferredValue;const j=e.useEffect,D=e.useId;e.useImperativeHandle,e.useInsertionEffect,e.useLayoutEffect,e.useMemo,e.useOptimistic,e.useReducer;const o=e.useRef;e.useState,e.useSyncExternalStore,e.useTransition,e.version;const g=globalThis.__MODERN_FLASH_RUNTIME__;if(!g)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const v=((N=g.ReactDOMClient)==null?void 0:N.default)??g.ReactDOMClient,q=v.createRoot;v.hydrateRoot;const k=globalThis.__MODERN_FLASH_RUNTIME__;if(!k)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const m=k.ReactJSXRuntime;m.Fragment;const r=m.jsx,n=m.jsxs,E=globalThis.__MODERN_FLASH_RUNTIME__;if(!E)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const l=E.gsap,C={position:"relative",width:"100%",height:"100%",overflow:"hidden",containerType:"inline-size",background:"linear-gradient(100deg, #1E293B 0%, #0F172A 58%, #1E1B4B 100%)",color:"#F8FAFC",borderRadius:"4px",border:"1px solid #334155",boxSizing:"border-box",userSelect:"none",fontFamily:'Georgia, "Charter", serif'},L=({autoPlay:s=!0,loop:b=!0,speed:f=1,headline:a="Read without glare",tagline:p="Compare paper-like E Ink readers for DRM-free books.",ctaLabel:i="E-Ink readers",href:I="http://localhost:8083/e-reader/",target:A="_self",onComplete:c})=>{const t=D().replace(/:/g,""),y=o(null),x=o(null),w=o(null),F=o(null),P=o(null),T=o(null),B=o(null),_=o(null);return j(()=>{var S;if(!y.current)return;if(typeof window<"u"&&((S=window.matchMedia)==null?void 0:S.call(window,"(prefers-reduced-motion: reduce)").matches)||!s){if(!s)return;c==null||c();return}const O=l.context(()=>{const z=l.timeline({onComplete:()=>{c==null||c()}});z.fromTo(x.current,{x:-28,opacity:0,rotate:-6},{x:0,opacity:1,rotate:-2,duration:.75,ease:"power3.out"}).fromTo(w.current,{scale:.82,opacity:0,rotate:-18,y:-6},{scale:1,opacity:1,rotate:-6,y:0,duration:.75,ease:"elastic.out(1, 0.65)"},"-=0.45").fromTo(P.current,{y:12,opacity:0},{y:0,opacity:1,duration:.65,ease:"power2.out"},"-=0.55").fromTo(T.current,{scale:.9,opacity:0},{scale:1,opacity:1,duration:.55,ease:"back.out(1.5)"},"-=0.4"),b&&(l.to(w.current,{rotate:4,scale:1.07,duration:2,repeat:-1,yoyo:!0,ease:"sine.inOut"}),F.current&&l.fromTo(F.current,{scale:1,opacity:.8},{scale:1.35,opacity:0,duration:1.8,repeat:-1,repeatDelay:1.2,ease:"power2.out"}),l.to(x.current,{y:-2,rotate:1,duration:2.6,repeat:-1,yoyo:!0,ease:"sine.inOut"}),l.fromTo(B.current,{xPercent:-140,opacity:0},{xPercent:280,opacity:.45,duration:1.1,ease:"power2.inOut",repeat:-1,repeatDelay:3.2}),_.current&&l.fromTo(_.current,{opacity:.15},{opacity:.45,duration:1.6,repeat:-1,yoyo:!0,ease:"sine.inOut"})),z.timeScale(f)},y);return()=>{O.revert()}},[s,b,f,c]),n("div",{ref:y,className:`pfb-stage pfb-stage--${t}`,role:"region","aria-label":"Publishing Flash Banner: E-Reader and Membership Proposition",style:C,children:[r("style",{children:`
        .pfb-stage--${t} .pfb-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: clamp(0.5rem, 2cqw, 1.5rem);
          padding: 0 clamp(0.625rem, 2.5cqw, 1.75rem);
          box-sizing: border-box;
        }
        .pfb-stage--${t} .pfb-left {
          display: flex;
          align-items: center;
          gap: clamp(0.375rem, 1.2cqw, 0.875rem);
          flex-shrink: 0;
        }
        .pfb-stage--${t} .pfb-device {
          position: relative;
          width: clamp(54px, 7cqw, 78px);
          height: clamp(72px, 9.5cqw, 102px);
          flex-shrink: 0;
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.45));
        }
        .pfb-stage--${t} .pfb-burst {
          position: relative;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: clamp(64px, 7.6cqw, 82px);
          height: clamp(64px, 7.6cqw, 82px);
          border-radius: 999px;
          background: radial-gradient(circle at 35% 30%, #FDE047, #EAB308 70%, #CA8A04 100%);
          color: #0F172A;
          border: 2.5px solid #FEF08A;
          box-shadow: 0 6px 18px rgba(234, 179, 8, 0.5);
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          text-align: center;
          flex-shrink: 0;
        }
        .pfb-stage--${t} .pfb-burst__ring {
          position: absolute;
          inset: -3px;
          border-radius: 999px;
          border: 2px solid rgba(253, 224, 71, 0.85);
          pointer-events: none;
        }
        .pfb-stage--${t} .pfb-burst__only {
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .pfb-stage--${t} .pfb-burst__price {
          font-size: clamp(15px, 1.9cqw, 20px);
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-top: 2px;
        }
        .pfb-stage--${t} .pfb-copy {
          min-width: 0;
          flex: 1 1 auto;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .pfb-stage--${t} .pfb-badges {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .pfb-stage--${t} .pfb-tag {
          display: inline-block;
          background: #DC2626;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.09em;
          text-transform: uppercase;
          padding: 2px 7px;
          border-radius: 2px;
        }
        .pfb-stage--${t} .pfb-subtag {
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #FDE047;
        }
        .pfb-stage--${t} .pfb-headline {
          margin: clamp(0.25rem, 0.7cqw, 0.5rem) 0 0;
          font-size: clamp(0.95rem, 2.2cqw, 1.55rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: 0.01em;
          color: #FFFFFF;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pfb-stage--${t} .pfb-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.25cqw, 0.875rem);
          color: #CBD5E1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pfb-stage--${t} .pfb-right {
          display: flex;
          align-items: center;
          gap: clamp(0.5rem, 1.5cqw, 1.125rem);
          flex-shrink: 0;
        }
        .pfb-stage--${t} .pfb-price-box {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1.1;
        }
        .pfb-stage--${t} .pfb-rrp {
          font-size: 11px;
          color: #94A3B8;
          text-decoration: line-through;
        }
        .pfb-stage--${t} .pfb-now {
          font-size: clamp(1.05rem, 1.8cqw, 1.375rem);
          font-weight: 800;
          color: #FDE047;
        }
        .pfb-stage--${t} .pfb-cta {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.35rem;
          padding: clamp(0.5rem, 1.1cqw, 0.7rem) clamp(0.75rem, 1.8cqw, 1.25rem);
          background: linear-gradient(180deg, #FACC15 0%, #EAB308 100%);
          color: #0F172A;
          border: 1px solid #FEF08A;
          border-radius: 4px;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.2cqw, 0.9rem);
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          text-decoration: none;
          white-space: nowrap;
          box-shadow: 0 3px 10px rgba(234, 179, 8, 0.35);
          transition: transform 0.15s ease, filter 0.15s ease;
        }
        .pfb-stage--${t} {
          cursor: pointer;
        }
        .pfb-stage--${t} .pfb-stage-link {
          position: absolute;
          inset: 0;
          z-index: 4;
          display: block;
          text-decoration: none;
        }
        .pfb-stage--${t}:hover .pfb-cta {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .pfb-stage--${t} .pfb-cta:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .pfb-stage--${t} .pfb-cta:focus-visible {
          outline: 3px solid #FFFFFF;
          outline-offset: 2px;
        }
        .pfb-stage--${t} .pfb-sheen {
          position: absolute;
          inset: 0;
          width: 35%;
          background: linear-gradient(
            105deg,
            transparent 0%,
            rgba(255, 255, 255, 0.18) 50%,
            transparent 100%
          );
          pointer-events: none;
          z-index: 1;
        }
        .pfb-stage--${t} .pfb-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 88% 20%, rgba(250, 204, 21, 0.14), transparent 42%),
            radial-gradient(circle at 12% 85%, rgba(56, 88, 233, 0.22), transparent 48%);
          pointer-events: none;
          z-index: 0;
        }
        @container (max-width: 720px) {
          .pfb-stage--${t} .pfb-price-box,
          .pfb-stage--${t} .pfb-subtag {
            display: none;
          }
        }
        @container (max-width: 540px) {
          .pfb-stage--${t} .pfb-copy,
          .pfb-stage--${t} .pfb-burst,
          .pfb-stage--${t} .pfb-price-box {
            display: none;
          }
          .pfb-stage--${t} .pfb-inner {
            justify-content: space-between;
          }
        }
      `}),r("div",{className:"pfb-grid-bg","aria-hidden":"true"}),r("div",{ref:B,className:"pfb-sheen","aria-hidden":"true"}),r("a",{className:"pfb-stage-link",href:I,target:A,rel:A==="_blank"?"noopener noreferrer":void 0,"aria-label":i}),n("div",{className:"pfb-inner",children:[n("div",{className:"pfb-left",children:[r("div",{ref:x,className:"pfb-device","aria-hidden":"true",children:n("svg",{viewBox:"0 0 80 106",width:"100%",height:"100%",fill:"none",children:[r("rect",{x:"4",y:"3",width:"72",height:"100",rx:"8",fill:"#0F172A",stroke:"#64748B",strokeWidth:"2"}),r("rect",{x:"11",y:"10",width:"58",height:"76",rx:"2",fill:"#F4F1EA"}),r("rect",{ref:_,x:"11",y:"10",width:"58",height:"76",rx:"2",fill:"#FFFFFF",opacity:"0.2"}),r("line",{x1:"17",y1:"20",x2:"54",y2:"20",stroke:"#334155",strokeWidth:"2.4",strokeLinecap:"round"}),r("line",{x1:"17",y1:"28",x2:"62",y2:"28",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),r("line",{x1:"17",y1:"35",x2:"59",y2:"35",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),r("line",{x1:"17",y1:"42",x2:"62",y2:"42",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),r("line",{x1:"17",y1:"49",x2:"50",y2:"49",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),r("line",{x1:"17",y1:"59",x2:"61",y2:"59",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),r("line",{x1:"17",y1:"66",x2:"56",y2:"66",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),r("text",{x:"40",y:"79",textAnchor:"middle",fill:"#94A3B8",fontSize:"6.5",fontFamily:"Georgia, serif",children:"p. 142"}),r("rect",{x:"31",y:"91",width:"18",height:"4",rx:"2",fill:"#475569"}),r("circle",{cx:"62",cy:"93",r:"1.8",fill:"#22C55E"})]})}),n("div",{ref:w,className:"pfb-burst","aria-hidden":"true",children:[r("span",{ref:F,className:"pfb-burst__ring","aria-hidden":"true"}),r("span",{className:"pfb-burst__only",children:"From"}),r("span",{className:"pfb-burst__price",children:"$100"})]})]}),n("div",{ref:P,className:"pfb-copy",children:[n("div",{className:"pfb-badges",children:[r("span",{className:"pfb-tag",children:"E-Ink Guide"}),r("span",{className:"pfb-subtag",children:"6 Curated Readers"})]}),r("h2",{className:"pfb-headline",children:a}),r("p",{className:"pfb-tagline",children:p})]}),n("div",{className:"pfb-right",children:[n("div",{className:"pfb-price-box","aria-label":"From $100",children:[r("span",{className:"pfb-rrp",children:"from"}),r("span",{className:"pfb-now",children:"$100"})]}),n("span",{ref:T,className:"pfb-cta",children:[r("span",{children:i}),r("span",{"aria-hidden":"true",children:"→"})]})]})]})]})},u={id:"publishing-flash-banner",name:"Publishing Flash Banner",version:"1.0.0",description:"Modern Publishing e-reader and membership proposition banner that compresses cleanly across viewports.",author:"Goldlabel°",stage:{width:1200,height:140,aspectRatio:"1200/140",backgroundColor:"transparent",fps:60},defaultProps:{autoPlay:!0,loop:!0,speed:1,ctaLabel:"E-Ink readers",href:"http://localhost:8083/e-reader/",target:"_self"}};function R(s){const b=s.container,f=q(b);let a={...u.defaultProps,...s.props,onComplete:()=>{var i;(i=s.onComplete)==null||i.call(s),s.dispatchEvent("flash:complete",{id:u.id})}};const p=i=>{f.render(e.createElement(L,i))};return p(a),{play(){a={...a,autoPlay:!0},p(a)},pause(){a={...a,autoPlay:!1,loop:!1},p(a)},stop(){a={...a,autoPlay:!1,loop:!1},p(a)},destroy(){try{f.unmount()}catch(i){console.warn("[PublishingFlashBannerMovie] Error during root unmount:",i)}},setProps(i){a={...a,...i},p(a)}}}const $={manifest:u,mount:R};if(typeof window<"u"){const s=window;s.FlashPlayer&&typeof s.FlashPlayer.registerMovie=="function"&&s.FlashPlayer.registerMovie($)}d.definition=$,d.manifest=u,d.mount=R,Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})})(this["ModernFlashPublishing-flash-bannerMovie"]=this["ModernFlashPublishing-flash-bannerMovie"]||{});
