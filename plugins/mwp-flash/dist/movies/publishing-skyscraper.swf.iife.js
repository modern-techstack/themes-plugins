(function(u){"use strict";var M,N;const h=globalThis.__MODERN_FLASH_RUNTIME__;if(!h)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const e=((M=h.React)==null?void 0:M.default)??h.React;e.Children,e.Component,e.Fragment,e.Profiler,e.PureComponent,e.StrictMode,e.Suspense,e.cloneElement,e.createContext,e.createElement,e.createRef,e.forwardRef,e.isValidElement,e.lazy,e.memo,e.startTransition,e.use,e.useActionState,e.useCallback,e.useContext,e.useDebugValue,e.useDeferredValue;const D=e.useEffect,j=e.useId;e.useImperativeHandle,e.useInsertionEffect,e.useLayoutEffect,e.useMemo,e.useOptimistic,e.useReducer;const a=e.useRef;e.useState,e.useSyncExternalStore,e.useTransition,e.version;const g=globalThis.__MODERN_FLASH_RUNTIME__;if(!g)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const F=((N=g.ReactDOMClient)==null?void 0:N.default)??g.ReactDOMClient,L=F.createRoot;F.hydrateRoot;const _=globalThis.__MODERN_FLASH_RUNTIME__;if(!_)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const m=_.ReactJSXRuntime;m.Fragment;const t=m.jsx,n=m.jsxs,E=globalThis.__MODERN_FLASH_RUNTIME__;if(!E)throw new Error("Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.");const d=E.gsap,O={position:"relative",width:"100%",height:"100%",overflow:"hidden",containerType:"inline-size",background:"linear-gradient(165deg, #1E293B 0%, #0F172A 55%, #1E1B4B 100%)",color:"#F8FAFC",borderRadius:"4px",border:"1px solid #334155",boxSizing:"border-box",userSelect:"none",fontFamily:'Georgia, "Charter", serif'},C=({autoPlay:i=!0,loop:f=!0,speed:p=1,headline:s="READ WITHOUT THE PHONE",tagline:l="PocketBook Verse Lite + 12 months of books for £149. No lock-in.",ctaLabel:o="Get Started",href:I="/membership/",target:P="_self",onComplete:c})=>{const r=j().replace(/:/g,""),k=a(null),S=a(null),b=a(null),x=a(null),$=a(null),T=a(null),B=a(null),w=a(null);return D(()=>{var A;if(!k.current)return;if(typeof window<"u"&&((A=window.matchMedia)==null?void 0:A.call(window,"(prefers-reduced-motion: reduce)").matches)||!i){if(!i)return;c==null||c();return}const W=d.context(()=>{const z=d.timeline({onComplete:()=>{c==null||c()}});z.fromTo(S.current,{y:-12,opacity:0},{y:0,opacity:1,duration:.45,ease:"power2.out"}).fromTo(b.current,{y:18,opacity:0,rotate:-4},{y:0,opacity:1,rotate:-1.5,duration:.55,ease:"power3.out"},"-=0.25").fromTo(x.current,{scale:.3,opacity:0,rotate:-20},{scale:1,opacity:1,rotate:6,duration:.45,ease:"back.out(1.8)"},"-=0.3").fromTo($.current,{y:10,opacity:0},{y:0,opacity:1,duration:.4,ease:"power2.out"},"-=0.25").fromTo(T.current,{scale:.94,opacity:0},{scale:1,opacity:1,duration:.4,ease:"back.out(1.4)"},"-=0.2"),f&&(d.to(b.current,{y:-4,rotate:1.5,duration:2.4,repeat:-1,yoyo:!0,ease:"sine.inOut"}),d.to(x.current,{rotate:-4,scale:1.05,duration:1.4,repeat:-1,yoyo:!0,ease:"sine.inOut"}),d.fromTo(B.current,{yPercent:-140,opacity:0},{yPercent:280,opacity:.4,duration:1.2,ease:"power2.inOut",repeat:-1,repeatDelay:3.4}),w.current&&d.fromTo(w.current,{opacity:.14},{opacity:.42,duration:1.8,repeat:-1,yoyo:!0,ease:"sine.inOut"})),z.timeScale(p)},k);return()=>{W.revert()}},[i,f,p,c]),n("div",{ref:k,className:`psky-stage psky-stage--${r}`,role:"region","aria-label":"Publishing Skyscraper: PocketBook E-Reader and Membership",style:O,children:[t("style",{children:`
        .psky-stage--${r} .psky-inner {
          position: relative;
          z-index: 2;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: space-between;
          text-align: center;
          padding: 1.25rem 1.125rem;
          box-sizing: border-box;
          gap: 0.75rem;
        }
        .psky-stage--${r} .psky-grid-bg {
          position: absolute;
          inset: 0;
          background-image:
            radial-gradient(circle at 82% 14%, rgba(250, 204, 21, 0.16), transparent 46%),
            radial-gradient(circle at 18% 82%, rgba(56, 88, 233, 0.24), transparent 52%);
          pointer-events: none;
          z-index: 0;
        }
        .psky-stage--${r} .psky-sheen {
          position: absolute;
          left: -25%;
          right: -25%;
          height: 70px;
          background: linear-gradient(180deg, transparent, rgba(255, 255, 255, 0.22), transparent);
          transform: rotate(-8deg);
          pointer-events: none;
          z-index: 1;
        }
        .psky-stage--${r} .psky-top {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.45rem;
        }
        .psky-stage--${r} .psky-tag {
          display: inline-block;
          background: #DC2626;
          color: #FFFFFF;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 2px;
        }
        .psky-stage--${r} .psky-headline {
          margin: 0;
          font-size: 1.35rem;
          font-weight: 700;
          line-height: 1.15;
          letter-spacing: 0.01em;
          color: #FFFFFF;
        }
        .psky-stage--${r} .psky-tagline {
          margin: 0;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.8125rem;
          line-height: 1.4;
          color: #CBD5E1;
        }
        .psky-stage--${r} .psky-device-wrap {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 152px;
          height: 190px;
          flex-shrink: 0;
        }
        .psky-stage--${r} .psky-device {
          width: 136px;
          height: 180px;
          filter: drop-shadow(0 12px 20px rgba(0, 0, 0, 0.5));
        }
        .psky-stage--${r} .psky-burst {
          position: absolute;
          top: 6px;
          right: -6px;
          width: 68px;
          height: 68px;
          border-radius: 999px;
          background: radial-gradient(circle at 30% 30%, #FDE047, #EAB308);
          color: #0F172A;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          font-family: system-ui, -apple-system, sans-serif;
          line-height: 1;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4);
          border: 2px solid #FEF08A;
        }
        .psky-stage--${r} .psky-burst__label {
          font-size: 9px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .psky-stage--${r} .psky-burst__price {
          font-size: 14px;
          font-weight: 900;
          letter-spacing: -0.02em;
          margin-top: 2px;
        }
        .psky-stage--${r} .psky-bullets {
          margin: 0;
          padding: 0;
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.8125rem;
          color: #E2E8F0;
          width: 100%;
          text-align: left;
          background: rgba(15, 23, 42, 0.55);
          border: 1px solid rgba(148, 163, 184, 0.22);
          border-radius: 4px;
          padding: 0.65rem 0.8rem;
          box-sizing: border-box;
        }
        .psky-stage--${r} .psky-bullets li {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }
        .psky-stage--${r} .psky-bullets li::before {
          content: '✓';
          color: #FDE047;
          font-weight: 800;
          flex-shrink: 0;
        }
        .psky-stage--${r} .psky-footer {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.55rem;
        }
        .psky-stage--${r} .psky-price-row {
          display: flex;
          align-items: baseline;
          justify-content: center;
          gap: 0.5rem;
          font-family: system-ui, -apple-system, sans-serif;
        }
        .psky-stage--${r} .psky-price-sub {
          font-size: 0.75rem;
          color: #94A3B8;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .psky-stage--${r} .psky-price-now {
          font-size: 1.25rem;
          font-weight: 800;
          color: #FDE047;
        }
        .psky-stage--${r} .psky-cta {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 0.4rem;
          width: 100%;
          padding: 0.65rem 1rem;
          border-radius: 4px;
          background: #FACC15;
          color: #0F172A;
          font-family: system-ui, -apple-system, sans-serif;
          font-size: 0.9375rem;
          font-weight: 800;
          text-decoration: none;
          box-shadow: 0 4px 12px rgba(250, 204, 21, 0.28);
          box-sizing: border-box;
          transition: background-color 150ms ease, transform 150ms ease;
        }
        .psky-stage--${r} .psky-cta:hover {
          background: #FDE047;
          transform: translateY(-1px);
        }
      `}),t("div",{className:"psky-grid-bg","aria-hidden":"true"}),t("div",{ref:B,className:"psky-sheen","aria-hidden":"true"}),n("div",{className:"psky-inner",children:[n("div",{ref:S,className:"psky-top",children:[t("span",{className:"psky-tag",children:"PocketBook Verse Lite"}),t("h2",{className:"psky-headline",children:s}),t("p",{className:"psky-tagline",children:l})]}),n("div",{className:"psky-device-wrap","aria-hidden":"true",children:[t("div",{ref:b,className:"psky-device",children:n("svg",{viewBox:"0 0 136 180",width:"100%",height:"100%",fill:"none",children:[t("rect",{x:"6",y:"4",width:"124",height:"172",rx:"12",fill:"#0F172A",stroke:"#64748B",strokeWidth:"2.5"}),t("rect",{x:"17",y:"16",width:"102",height:"130",rx:"3",fill:"#F4F1EA"}),t("rect",{ref:w,x:"17",y:"16",width:"102",height:"130",rx:"3",fill:"#FFFFFF",opacity:"0.2"}),t("text",{x:"68",y:"34",textAnchor:"middle",fill:"#1E293B",fontSize:"8.5",fontWeight:"700",fontFamily:"Georgia, serif",children:"MODERN PUBLISHING"}),t("line",{x1:"28",y1:"42",x2:"108",y2:"42",stroke:"#CBD5E1",strokeWidth:"1"}),t("line",{x1:"28",y1:"53",x2:"104",y2:"53",stroke:"#334155",strokeWidth:"2.6",strokeLinecap:"round"}),t("line",{x1:"28",y1:"64",x2:"108",y2:"64",stroke:"#64748B",strokeWidth:"2",strokeLinecap:"round"}),t("line",{x1:"28",y1:"74",x2:"101",y2:"74",stroke:"#64748B",strokeWidth:"2",strokeLinecap:"round"}),t("line",{x1:"28",y1:"84",x2:"108",y2:"84",stroke:"#64748B",strokeWidth:"2",strokeLinecap:"round"}),t("line",{x1:"28",y1:"94",x2:"92",y2:"94",stroke:"#64748B",strokeWidth:"2",strokeLinecap:"round"}),t("line",{x1:"28",y1:"108",x2:"106",y2:"108",stroke:"#64748B",strokeWidth:"2",strokeLinecap:"round"}),t("line",{x1:"28",y1:"118",x2:"98",y2:"118",stroke:"#64748B",strokeWidth:"2",strokeLinecap:"round"}),t("text",{x:"68",y:"137",textAnchor:"middle",fill:"#94A3B8",fontSize:"8",fontFamily:"Georgia, serif",children:"Ch. I · DRM-Free EPUB"}),t("rect",{x:"54",y:"156",width:"28",height:"5",rx:"2.5",fill:"#475569"}),t("circle",{cx:"105",cy:"158.5",r:"2.5",fill:"#22C55E"})]})}),n("div",{ref:x,className:"psky-burst",children:[t("span",{className:"psky-burst__label",children:"All In"}),t("span",{className:"psky-burst__price",children:"£149"})]})]}),n("ul",{ref:$,className:"psky-bullets",children:[t("li",{children:"6″ E Ink Carta · Frontlight"}),t("li",{children:"12 months of books included"}),t("li",{children:"No lock-in · Cancel any time"})]}),n("div",{ref:T,className:"psky-footer",children:[n("div",{className:"psky-price-row",children:[t("span",{className:"psky-price-sub",children:"Reader + 12 Months"}),t("span",{className:"psky-price-now",children:"£149"})]}),n("a",{className:"psky-cta",href:I,target:P,rel:P==="_blank"?"noopener noreferrer":void 0,children:[t("span",{children:o}),t("span",{"aria-hidden":"true",children:"→"})]})]})]})]})},y={id:"publishing-skyscraper",name:"Publishing Skyscraper",version:"1.0.0",description:"Old-school 300x600 web skyscraper advertising banner for the Modern Publishing e-reader and membership proposition.",author:"Goldlabel°",stage:{width:300,height:600,aspectRatio:"300/600",backgroundColor:"transparent",fps:60},defaultProps:{autoPlay:!0,loop:!0,speed:1,href:"/membership/",target:"_self"}};function v(i){const f=i.container,p=L(f);let s={...y.defaultProps,...i.props,onComplete:()=>{var o;(o=i.onComplete)==null||o.call(i),i.dispatchEvent("flash:complete",{id:y.id})}};const l=o=>{p.render(e.createElement(C,o))};return l(s),{play:()=>{s={...s,autoPlay:!0},l(s)},pause:()=>{s={...s,autoPlay:!1},l(s)},stop:()=>{s={...s,autoPlay:!1},l(s)},destroy:()=>{try{p.unmount()}catch(o){console.warn("[PublishingSkyscraperMovie] Error during root unmount:",o)}},setProps(o){s={...s,...o},l(s)}}}const R={manifest:y,mount:v};if(typeof window<"u"){const i=window;i.FlashPlayer&&typeof i.FlashPlayer.registerMovie=="function"&&i.FlashPlayer.registerMovie(R)}u.definition=R,u.manifest=y,u.mount=v,Object.defineProperty(u,Symbol.toStringTag,{value:"Module"})})(this["ModernFlashPublishing-skyscraperMovie"]=this["ModernFlashPublishing-skyscraperMovie"]||{});
