import { useEffect, useRef } from "react";
import SocialLinks from "./SocialLinks";

import { navHref } from "../navHref";
import { profile } from "../data/content";

export default function Footer() {
  const signature = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const frame = signature.current;
    if (!frame || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && entry.intersectionRatio >= 0.12) {
        frame.classList.add('in-view');
      } else if (!entry.isIntersecting) {
        frame.classList.remove('in-view');
      }
    }, { threshold: [0, 0.12] });
    frame.classList.add('observed');
    observer.observe(frame);
    return () => observer.disconnect();
  }, []);
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="site-footer border-t border-mist-100/[0.06] bg-ink-950">
      <style>{`
        #root>div>footer.site-footer{background:linear-gradient(110deg,#10150f,#090c09 55%,#12180e);border-top:1px solid #c0ff4233}
        #root .site-footer a{width:fit-content}
        #root .site-footer a[data-link]{font:500 13px var(--mono)}
        #root .site-footer a[data-link=section]{padding:10px clamp(6px, .8vw, 13px);margin:0!important;flex:none}
        #root .site-footer a[data-link=social]{padding:12px 17px;min-width:145px;justify-content:space-between;font-weight:700}
        #root .site-footer h3{color:var(--lime)}
        .site-footer .font-display svg{transition:transform .35s,filter .35s}
        .site-footer .font-display:is(:hover,:focus-visible) svg{transform:rotate(-14deg);filter:drop-shadow(0 0 5px #bcff44)}
        .signature-frame{overflow:hidden;padding:10px 0;margin:30px 0 -10px}
        .signature-frame svg{transition:filter .35s ease}
        .signature-frame svg[data-lit]{filter:drop-shadow(0 3px 5px #baff4533)}
        @media(prefers-reduced-motion:no-preference){
          .signature-frame.observed>div{transform:translateY(115%);opacity:0}
          .signature-frame.observed.in-view>div{transform:translateY(0);opacity:1;transition:transform 1.05s cubic-bezier(.19,1,.22,1),opacity .65s ease-out}
          .signature-frame svg{transition:transform .4s cubic-bezier(.2,.8,.2,1),filter .35s ease}
          .signature-frame svg[data-lit]{transform:translateY(-3px)}
        }
        @media(hover:hover) and (pointer:fine){
          .signature-frame:hover svg{filter:drop-shadow(0 4px 6px #baff4538)}
        }
        @media(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
          .signature-frame:hover svg{transform:translateY(-5px)}
        }
      `}</style>
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_1.65fr] lg:items-center">
          <div className="min-w-0">
            <a href={navHref("#home")} className="flex items-center gap-2 font-display text-base font-semibold text-mist-100">
              <span className="pa-brand"><img src="/assets/hunter.svg" alt="" width="64" height="64" /></span>
              {profile.name}
            </a>
            <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-mist-500">
              {profile.primaryTitle}
            </p>
            <p className="mt-4 max-w-sm text-sm text-mist-400">
              Research responsibly. Learn continuously. Secure everything.
            </p>
          </div>

          <div className="min-w-0">
            <SocialLinks />
          </div>


        </div>

        <div ref={signature} className="signature-frame" aria-hidden="true">
          <div>
        <svg viewBox="0 0 1000 142" aria-hidden="true" className="block w-full"
          onPointerMove={e=>{
            const box=e.currentTarget.getBoundingClientRect();
            const light=e.currentTarget.querySelector('radialGradient');
            light?.setAttribute('cx',String(1000*(e.clientX-box.left)/box.width));
            light?.setAttribute('cy',String(142*(e.clientY-box.top)/box.height));
          }}
          onPointerLeave={e=>{
            const light=e.currentTarget.querySelector('radialGradient');
            light?.setAttribute('cx','500');
            light?.setAttribute('cy','88');
          }}>
          <title>ASLAM</title>
          <defs>
            <radialGradient id="aslam-light" gradientUnits="userSpaceOnUse" cx="500" cy="88" r="330" gradientTransform="matrix(1 0 0 .62 0 30)">
              <stop stopColor="var(--lime)"/><stop offset=".46" stopColor="#749d40"/><stop offset="1" stopColor="#293128"/>
            </radialGradient>
          </defs>
          <path fill="url(#aslam-light)" fillRule="evenodd" d="
            M2 138 72 4H123L193 138H147L135 113H59L47 138Z M75 81H119L97 36Z
            M387 4V37H259Q246 37 246 47Q246 56 259 56H349Q393 56 393 96Q393 138 349 138H208V105H338Q351 105 351 95Q351 86 338 86H248Q204 86 204 46Q204 4 248 4Z
            M411 4H454V102H573V138H425L411 124Z
            M584 138 654 4H705L775 138H729L717 113H641L629 138Z M657 81H701L679 36Z
            M788 138V4H838L893 75L948 4H998V138H957V61L904 127H882L829 61V138Z"/>
        </svg>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-mist-100/[0.06] pt-6 text-xs text-mist-500 sm:flex-row sm:items-center sm:justify-between">
          <p style={{color:"var(--lime)"}}>© {year} {profile.name}. Built for security research &amp; responsible disclosure.</p>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-mist-600">
            status: <span className="text-signal-bright">online</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
