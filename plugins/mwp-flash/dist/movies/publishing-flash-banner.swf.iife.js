(function(d){"use strict";var N,M;const b=globalThis.__MODERN_FLASH_RUNTIME__;if(!b)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const e=((N=b.React)==null?void 0:N.default)??b.React;e.Children,e.Component,e.Fragment,e.Profiler,e.PureComponent,e.StrictMode,e.Suspense,e.cloneElement,e.createContext,e.createElement,e.createRef,e.forwardRef,e.isValidElement,e.lazy,e.memo,e.startTransition,e.use,e.useActionState,e.useCallback,e.useContext,e.useDebugValue,e.useDeferredValue;const z=e.useEffect,j=e.useId;e.useImperativeHandle,e.useInsertionEffect,e.useLayoutEffect,e.useMemo,e.useOptimistic,e.useReducer;const o=e.useRef;e.useState,e.useSyncExternalStore,e.useTransition,e.version;const m=globalThis.__MODERN_FLASH_RUNTIME__;if(!m)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const _=((M=m.ReactDOMClient)==null?void 0:M.default)??m.ReactDOMClient,L=_.createRoot;_.hydrateRoot;const v=globalThis.__MODERN_FLASH_RUNTIME__;if(!v)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const g=v.ReactJSXRuntime;g.Fragment;const t=g.jsx,n=g.jsxs,k=globalThis.__MODERN_FLASH_RUNTIME__;if(!k)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const c=k.gsap,q={position:"relative",width:"100%",height:"100%",overflow:"hidden",containerType:"inline-size",background:"linear-gradient(100deg, #1E293B 0%, #0F172A 58%, #1E1B4B 100%)",color:"#F8FAFC",borderRadius:"4px",border:"1px solid #334155",boxSizing:"border-box",userSelect:"none",fontFamily:'Georgia, "Charter", serif'},D=({autoPlay:a=!0,loop:h=!0,speed:f=1,headline:i="JOIN THE PUBLISHING HOUSE",tagline:l="PocketBook Verse Lite + 12 months of books for £149. No lock-in.",ctaLabel:s="Get Started",href:O="/membership/",target:$="_self",onComplete:p})=>{const r=j().replace(/:/g,""),x=o(null),y=o(null),w=o(null),P=o(null),B=o(null),A=o(null),F=o(null);return z(()=>{var S;if(!x.current)return;if(typeof window<"u"&&((S=window.matchMedia)==null?void 0:S.call(window,"(prefers-reduced-motion: reduce)").matches)||!a){if(!a)return;p==null||p();return}const I=c.context(()=>{const T=c.timeline({onComplete:()=>{p==null||p()}});T.fromTo(y.current,{x:-24,opacity:0,rotate:-6},{x:0,opacity:1,rotate:-2,duration:.55,ease:"power3.out"}).fromTo(w.current,{scale:.3,opacity:0,rotate:-25},{scale:1,opacity:1,rotate:-8,duration:.45,ease:"back.out(1.8)"},"-=0.35").fromTo(P.current,{y:10,opacity:0},{y:0,opacity:1,duration:.45,ease:"power2.out"},"-=0.32").fromTo(B.current,{scale:.9,opacity:0},{scale:1,opacity:1,duration:.4,ease:"back.out(1.5)"},"-=0.28"),h&&(c.to(w.current,{rotate:4,scale:1.05,duration:1.3,repeat:-1,yoyo:!0,ease:"sine.inOut"}),c.to(y.current,{y:-2,rotate:1,duration:2.2,repeat:-1,yoyo:!0,ease:"sine.inOut"}),c.fromTo(A.current,{xPercent:-140,opacity:0},{xPercent:280,opacity:.45,duration:1.1,ease:"power2.inOut",repeat:-1,repeatDelay:3.2}),F.current&&c.fromTo(F.current,{opacity:.15},{opacity:.45,duration:1.6,repeat:-1,yoyo:!0,ease:"sine.inOut"})),T.timeScale(f)},x);return()=>{I.revert()}},[a,h,f,p]),n("div",{ref:x,className:`pfb-stage pfb-stage--${r}`,role:"region","aria-label":"Publishing Flash Banner: E-Reader and Membership Proposition",style:q,children:[t("style",{children:`
        .pfb-stage--${r} .pfb-inner {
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
        .pfb-stage--${r} .pfb-left {
          display: flex;
          align-items: center;
          gap: clamp(0.375rem, 1.2cqw, 0.875rem);
          flex-shrink: 0;
        }
        .pfb-stage--${r} .pfb-device {
          position: relative;
          width: clamp(54px, 7cqw, 78px);
          height: clamp(72px, 9.5cqw, 102px);
          flex-shrink: 0;
          filter: drop-shadow(0 6px 12px rgba(0, 0, 0, 0.45));
        }
        .pfb-stage--${r} .pfb-burst {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          width: clamp(52px, 6.2cqw, 68px);
          height: clamp(52px, 6.2cqw, 68px);
          border-radius: 999px;
          background: radial-gradient(circle at 35% 30%, #FDE047, #EAB308 70%, #CA8A04 100%);
          color: #0F172A;
          border: 2px solid #FEF08A;
          box-shadow: 0 4px 12px rgba(234, 179, 8, 0.45);
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          text-align: center;
          flex-shrink: 0;
        }
        .pfb-stage--${r} .pfb-burst__only {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }
        .pfb-stage--${r} .pfb-burst__price {
          font-size: clamp(13px, 1.6cqw, 16px);
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-top: 2px;
        }
        .pfb-stage--${r} .pfb-copy {
          min-width: 0;
          flex: 1 1 auto;
          display: flex;
          flex-direction: column;
          gap: 3px;
        }
        .pfb-stage--${r} .pfb-badges {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          flex-wrap: wrap;
        }
        .pfb-stage--${r} .pfb-tag {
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
        .pfb-stage--${r} .pfb-subtag {
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.06em;
          text-transform: uppercase;
          color: #FDE047;
        }
        .pfb-stage--${r} .pfb-headline {
          margin: 0;
          font-size: clamp(0.95rem, 2.2cqw, 1.55rem);
          font-weight: 700;
          line-height: 1.1;
          letter-spacing: 0.01em;
          color: #FFFFFF;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pfb-stage--${r} .pfb-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: clamp(0.75rem, 1.25cqw, 0.875rem);
          color: #CBD5E1;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .pfb-stage--${r} .pfb-right {
          display: flex;
          align-items: center;
          gap: clamp(0.5rem, 1.5cqw, 1.125rem);
          flex-shrink: 0;
        }
        .pfb-stage--${r} .pfb-price-box {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1.1;
        }
        .pfb-stage--${r} .pfb-rrp {
          font-size: 11px;
          color: #94A3B8;
          text-decoration: line-through;
        }
        .pfb-stage--${r} .pfb-now {
          font-size: clamp(1.05rem, 1.8cqw, 1.375rem);
          font-weight: 800;
          color: #FDE047;
        }
        .pfb-stage--${r} .pfb-cta {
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
        .pfb-stage--${r} .pfb-cta:hover {
          transform: translateY(-1px);
          filter: brightness(1.06);
        }
        .pfb-stage--${r} .pfb-cta:focus-visible {
          outline: 3px solid #FFFFFF;
          outline-offset: 2px;
        }
        .pfb-stage--${r} .pfb-sheen {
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
        .pfb-stage--${r} .pfb-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 88% 20%, rgba(250, 204, 21, 0.14), transparent 42%),
            radial-gradient(circle at 12% 85%, rgba(56, 88, 233, 0.22), transparent 48%);
          pointer-events: none;
          z-index: 0;
        }
        @container (max-width: 720px) {
          .pfb-stage--${r} .pfb-price-box,
          .pfb-stage--${r} .pfb-subtag {
            display: none;
          }
        }
        @container (max-width: 540px) {
          .pfb-stage--${r} .pfb-tagline,
          .pfb-stage--${r} .pfb-burst {
            display: none;
          }
          .pfb-stage--${r} .pfb-headline {
            white-space: normal;
            font-size: 0.925rem;
          }
        }
      `}),t("div",{className:"pfb-grid-bg","aria-hidden":"true"}),t("div",{ref:A,className:"pfb-sheen","aria-hidden":"true"}),n("div",{className:"pfb-inner",children:[n("div",{className:"pfb-left",children:[t("div",{ref:y,className:"pfb-device","aria-hidden":"true",children:n("svg",{viewBox:"0 0 80 106",width:"100%",height:"100%",fill:"none",children:[t("rect",{x:"4",y:"3",width:"72",height:"100",rx:"8",fill:"#0F172A",stroke:"#64748B",strokeWidth:"2"}),t("rect",{x:"11",y:"10",width:"58",height:"76",rx:"2",fill:"#F4F1EA"}),t("rect",{ref:F,x:"11",y:"10",width:"58",height:"76",rx:"2",fill:"#FFFFFF",opacity:"0.2"}),t("line",{x1:"17",y1:"20",x2:"54",y2:"20",stroke:"#334155",strokeWidth:"2.4",strokeLinecap:"round"}),t("line",{x1:"17",y1:"28",x2:"62",y2:"28",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),t("line",{x1:"17",y1:"35",x2:"59",y2:"35",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),t("line",{x1:"17",y1:"42",x2:"62",y2:"42",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),t("line",{x1:"17",y1:"49",x2:"50",y2:"49",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),t("line",{x1:"17",y1:"59",x2:"61",y2:"59",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),t("line",{x1:"17",y1:"66",x2:"56",y2:"66",stroke:"#64748B",strokeWidth:"1.8",strokeLinecap:"round"}),t("text",{x:"40",y:"79",textAnchor:"middle",fill:"#94A3B8",fontSize:"6.5",fontFamily:"Georgia, serif",children:"p. 142"}),t("rect",{x:"31",y:"91",width:"18",height:"4",rx:"2",fill:"#475569"}),t("circle",{cx:"62",cy:"93",r:"1.8",fill:"#22C55E"})]})}),n("div",{ref:w,className:"pfb-burst","aria-hidden":"true",children:[t("span",{className:"pfb-burst__only",children:"All In"}),t("span",{className:"pfb-burst__price",children:"£149"})]})]}),n("div",{ref:P,className:"pfb-copy",children:[n("div",{className:"pfb-badges",children:[t("span",{className:"pfb-tag",children:"Starter Bundle"}),t("span",{className:"pfb-subtag",children:"PocketBook Verse Lite Included"})]}),t("h2",{className:"pfb-headline",children:i}),t("p",{className:"pfb-tagline",children:l})]}),n("div",{className:"pfb-right",children:[n("div",{className:"pfb-price-box","aria-label":"Reader plus 12 months membership for £149",children:[t("span",{className:"pfb-rrp",children:"Reader + 12 Months"}),t("span",{className:"pfb-now",children:"£149"})]}),n("a",{ref:B,className:"pfb-cta",href:O,target:$,rel:$==="_blank"?"noopener noreferrer":void 0,children:[t("span",{children:s}),t("span",{"aria-hidden":"true",children:"→"})]})]})]})]})},u={id:"publishing-flash-banner",name:"Publishing Flash Banner",version:"1.0.0",description:"Modern Publishing e-reader and membership proposition banner that compresses cleanly across viewports.",author:"Goldlabel°",stage:{width:1200,height:140,aspectRatio:"1200/140",backgroundColor:"transparent",fps:60},defaultProps:{autoPlay:!0,loop:!0,speed:1,href:"/membership/",target:"_self"}};function E(a){const h=a.container,f=L(h);let i={...u.defaultProps,...a.props,onComplete:()=>{var s;(s=a.onComplete)==null||s.call(a),a.dispatchEvent("flash:complete",{id:u.id})}};const l=s=>{f.render(e.createElement(D,s))};return l(i),{play(){i={...i,autoPlay:!0},l(i)},pause(){i={...i,autoPlay:!1,loop:!1},l(i)},stop(){i={...i,autoPlay:!1,loop:!1},l(i)},destroy(){try{f.unmount()}catch(s){console.warn("[PublishingFlashBannerMovie] Error during root unmount:",s)}},setProps(s){i={...i,...s},l(i)}}}const R={manifest:u,mount:E};if(typeof window<"u"){const a=window;a.FlashPlayer&&typeof a.FlashPlayer.registerMovie=="function"&&a.FlashPlayer.registerMovie(R)}d.definition=R,d.manifest=u,d.mount=E,Object.defineProperty(d,Symbol.toStringTag,{value:"Module"})})(this["ModernFlashPublishing-flash-bannerMovie"]=this["ModernFlashPublishing-flash-bannerMovie"]||{});
