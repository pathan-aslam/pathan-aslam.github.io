import { useEffect, useState } from "react";
import { navHref } from "../navHref";
import { nav } from "../data/content";

function useTouchFeedback() {
  useEffect(() => {
    const ring = document.createElement('div');
    ring.className = 'touch-ring';
    ring.setAttribute('aria-hidden','true');
    document.body.appendChild(ring);
    let timer = 0;
    let word: SVGSVGElement | null = null;
    const hide = () => {
      ring.style.opacity = '0';
      word?.removeAttribute('data-lit');
      word = null;
    };
    const finish = () => {
      clearTimeout(timer);
      timer = window.setTimeout(hide, 260);
    };
    const track = (event: TouchEvent) => {
      clearTimeout(timer);
      if (event.touches.length !== 1) return hide();
      const {clientX:x,clientY:y} = event.touches[0];
      ring.style.transform = 'translate3d('+(x-21)+'px,'+(y-21)+'px,0)';
      ring.style.opacity = '1';
      const light = document.getElementById('aslam-light');
      const svg = light?.closest('svg');
      if (!light || !svg) return;
      const box = svg.getBoundingClientRect();
      if (x<box.left || x>box.right || y<box.top || y>box.bottom || !box.width) {
        word?.removeAttribute('data-lit');
        word = null;
        return;
      }
      word = svg;
      svg.setAttribute('data-lit','true');
      light.setAttribute('cx',String(1000*(x-box.left)/box.width));
      light.setAttribute('cy',String(142*(y-box.top)/box.height));
    };
    const opts = {passive:true,capture:true};
    document.addEventListener('touchstart',track,opts);
    document.addEventListener('touchmove',track,opts);
    document.addEventListener('touchend',finish,opts);
    document.addEventListener('touchcancel',hide,opts);
    window.addEventListener('blur',hide);
    return () => {
      document.removeEventListener('touchstart',track,true);
      document.removeEventListener('touchmove',track,true);
      document.removeEventListener('touchend',finish,true);
      document.removeEventListener('touchcancel',hide,true);
      window.removeEventListener('blur',hide);
      clearTimeout(timer);
      hide();
      ring.remove();
    };
  }, []);
}

export default function Navbar() {
  useTouchFeedback();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const outside = (event: Event) => {
      if (event.target instanceof Element && !event.target.closest('header nav')) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        document.querySelector<HTMLButtonElement>('.menuTrigger')?.focus();
      }
    };
    const desktop = matchMedia('(min-width:1024px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change',close);
    document.addEventListener('pointerdown',outside);
    document.addEventListener('focusin',outside);
    document.addEventListener('keydown',escape);
    return () => {
      desktop.removeEventListener('change',close);
      document.removeEventListener('pointerdown',outside);
      document.removeEventListener('focusin',outside);
      document.removeEventListener('keydown',escape);
    };
  }, [open]);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#home");

  useEffect(() => {
    const sections = nav.map(item=>document.querySelector(item.href))
      .filter((el): el is Element => Boolean(el));
    const sync = () => {
      setScrolled(window.scrollY > 12);
      const line = Math.min(window.innerHeight * .4, 280);
      const current = sections.filter(el=>el.getBoundingClientRect().top<=line).pop();
      if(current) setActive("#"+current.id);
    };
    sync();
    window.addEventListener("scroll",sync,{passive:true});
    window.addEventListener("resize",sync);
    return ()=>{
      window.removeEventListener("scroll",sync);
      window.removeEventListener("resize",sync);
    };
  }, []);



  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-ink-950/75 backdrop-blur-xl border-b border-mist-100/[0.07]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <style>{`
#root :is(header,.site-footer){background:linear-gradient(110deg,#10150ff5,#090c09f5 55%,#12180ef5);backdrop-filter:blur(18px);box-shadow:0 8px 32px #0003}
#root :is(header,.site-footer) a[data-link]{position:relative;isolation:isolate;overflow:hidden;white-space:nowrap;transition:color .2s,box-shadow .25s,background .25s,transform .2s;border-radius:6px}
#root :is(header,.site-footer) a[data-link=section]{display:block;padding:11px 15px;color:#c9d1c3}
#root :is(header,.site-footer) a[data-link=section]:before{content:"";position:absolute;inset:0;opacity:0;background:radial-gradient(72px at var(--spot,50%) 100%,#baff4538,transparent);transition:opacity .3s;z-index:-1}
#root :is(header,.site-footer) a[data-link=section]:after{content:"";position:absolute;bottom:0;left:14%;right:14%;height:2px;background:linear-gradient(90deg,transparent,#bfff42 30%,#f0ffc0 50%,#bfff42 70%,transparent);box-shadow:0 -2px 12px #baff4266;transform:scaleX(0);transition:transform .28s ease}
#root :is(header,.site-footer) a[data-link=section]:is(:hover,:focus-visible,[aria-current=true],:active){color:var(--lime);background:#baff420a}
#root :is(header,.site-footer) a[data-link=section]:is(:hover,:focus-visible,[aria-current=true],:active):before{opacity:1}
#root :is(header,.site-footer) a[data-link=section]:is(:hover,:focus-visible,[aria-current=true],:active):after{transform:scaleX(1)}
#root :is(header,.site-footer) a[data-link=section][aria-current=true]{box-shadow:inset 0 0 0 1px #c0ff4233}
#root :is(header,.site-footer) a[data-link=social]{color:#101708;background:var(--lime);font-weight:700;border:0;box-shadow:0 0 18px #c0ff421a}
#root :is(header,.site-footer) a[data-link=social]:after{content:"↗";transition:transform .25s}
#root :is(header,.site-footer) a[data-link=social]:before{content:"";position:absolute;inset:0;background:linear-gradient(105deg,transparent 25%,#ffffff99 50%,transparent 75%);transform:translateX(-110%);z-index:-1}
#root :is(header,.site-footer) a[data-link=social]:is(:hover,:focus-visible){box-shadow:0 0 22px #c0ff4240;transform:translateY(-2px)}
#root :is(header,.site-footer) a[data-link=social]:is(:hover,:focus-visible):before{transform:translateX(110%);transition:transform .65s}
#root :is(header,.site-footer) a[data-link=social]:is(:hover,:focus-visible):after{transform:translate(2px,-2px)}
#root :is(header,.site-footer) a[data-link]:active{transform:scale(.96)}
#root header nav>a svg{transition:transform .35s,filter .35s}
#root header nav>a:hover svg{transform:rotate(-14deg);filter:drop-shadow(0 0 5px #bcff44)}
@media(min-width:768px) and (max-width:1050px){#root header nav a[data-link=section]{padding:10px 7px;font-size:12px}#root header nav{padding-inline:14px}#root header nav a[data-link=social]{padding:9px;font-size:12px}}
@media(min-width:768px) and (max-width:880px){#root header nav>a span{font-size:11px}#root header nav a[data-link=section]{padding-inline:5px;font-size:11px}#root header nav a[data-link=social]:after{display:none}}
@media(prefers-reduced-motion:reduce){#root :is(header,.site-footer) *{animation:none!important;transition:none!important}}
.touch-ring{position:fixed;top:0;left:0;pointer-events:none;z-index:2147483646;width:42px;height:42px;border:2px solid #baff45;border-radius:50%;background:radial-gradient(circle,#baff45 3px,transparent 4px);box-shadow:0 0 12px #baff4566,inset 0 0 8px #baff4533;opacity:0;transition:opacity .15s}
#root .site-footer svg[data-lit] path{fill:url(#aslam-light)!important}
#root .site-footer svg:has(#aslam-light){touch-action:pan-y pinch-zoom}
@media(prefers-reduced-motion:reduce){.touch-ring{transition:none}}
#root header nav .menuTrigger{display:none}
@media(max-width:1023px){
 #root header nav{position:relative;justify-content:space-between;padding:8px 4vw}
 #root#root header nav .menuTrigger{display:inline-flex;flex:none;align-items:center;justify-content:center;gap:7px;width:46px;height:46px;padding:0;color:#101806;background:linear-gradient(160deg,#e3ff99,#baff45 55%,#9cdd31);border:1px solid #deff9c;border-radius:13px;clip-path:none;box-shadow:inset 0 2px #ffffff80,0 4px #537d19,0 6px 19px #baff4526;transition:transform .2s,box-shadow .2s;touch-action:manipulation}
 #root header nav .menuTrigger svg{display:block;width:24px;height:24px;flex:none;transition:transform .32s}
 #root#root header nav .menuTrigger[aria-expanded=true]{color:#caff67;background:linear-gradient(145deg,#283a18,#0d1609);border-color:#baff45;box-shadow:inset 0 2px 7px #0009,0 0 18px #baff4538}
 #root header nav .menuTrigger[aria-expanded=true] svg{transform:rotate(90deg)}
 #root#root header nav .menuTrigger:focus-visible{outline:2px solid white;outline-offset:4px}
 #root#root header nav .menuTrigger:active{box-shadow:inset 0 3px 6px #0005,0 1px #53801a}
 @media(hover:hover) and (prefers-reduced-motion:no-preference){#root#root header nav .menuTrigger:hover:not(:active){transform:perspective(260px) rotateX(10deg) translateY(-2px);box-shadow:0 5px #537d19,0 7px 24px #baff4555}}
 @media(prefers-reduced-motion:no-preference){
  #mobile-nav[data-open=true] li{animation:navReveal .28s backwards ease-out}
  #mobile-nav li:nth-child(2){animation-delay:45ms} #mobile-nav li:nth-child(3){animation-delay:90ms} #mobile-nav li:nth-child(4){animation-delay:135ms}
  @keyframes navReveal{from{opacity:0;transform:perspective(420px) rotateX(-24deg) translateY(-6px)}}
 }
 #root header nav #mobile-nav{display:none;position:absolute;right:4vw;top:calc(100% + 8px);width:min(92vw,380px);max-height:calc(100dvh - 108px);overflow:auto;gap:10px;padding:14px;border:1px solid #59733c;border-radius:20px;background:radial-gradient(ellipse at top right,#26361c,transparent 75%),#0b100b;box-shadow:inset 0 1px #d6ffac38,0 5px #1a2414,0 24px 44px #000b;transform-origin:top right}
 #root header nav #mobile-nav[data-open=true]{display:grid;animation:panelIn .32s ease-out both}
 #root#root header nav #mobile-nav a[data-link]{display:flex;justify-content:flex-start;gap:14px;padding:12px 16px;min-height:54px;font-size:15px;border-radius:12px;clip-path:none;background:linear-gradient(160deg,#20291e,#111710);border:1px solid #394a31;box-shadow:inset 0 1px #ffffff16,0 3px #060906}
 #root#root header nav #mobile-nav a[data-link]::before{content:attr(data-step);position:static;opacity:1;color:var(--lime);font:12px monospace;z-index:auto;background:none}
 #root#root header nav #mobile-nav a[data-link]::after{content:'›';position:static;margin-left:auto;color:var(--lime);font-size:22px;line-height:1;transform:none;background:none;height:auto;box-shadow:none}
 #root#root header nav #mobile-nav a:is(:hover,:focus-visible,[aria-current],:active){border-color:var(--lime);color:var(--lime);background:linear-gradient(140deg,#30441b,#11190f);box-shadow:0 3px #3d551d,0 0 16px #baff4222}
 @keyframes panelIn{from{opacity:0;transform:perspective(650px) rotateX(-16deg) translateY(-8px) scale(.96)}to{opacity:1;transform:none}}
}
@media(max-width:1023px) and (prefers-reduced-motion:no-preference){
 #root#root header nav #mobile-nav a:hover{transform:perspective(450px) rotateX(5deg) translateY(-2px)}
 #root#root header nav #mobile-nav a:active,#root#root header nav .menuTrigger:active{transform:translateY(2px) scale(.98)}
}
      `}</style>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2 sm:px-8">
        <a
          onClick={()=>setOpen(false)} aria-label="Pathan Aslam" href={navHref("#home")}
          className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-mist-100"
        >
          <span className="pa-brand"><img src="/assets/hunter.svg" alt="" width="64" height="64" /></span>
          <span>
            PATHAN<span className="text-signal">.</span>ASLAM
          </span>
        </a>

        <button type="button" className="menuTrigger" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu':'Open menu'} onClick={()=>setOpen(v=>!v)}>
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
            <path d={open ? 'M5 5L19 19M5 19L19 5' : 'M3 5H21M3 12H21M3 19H21'} />
          </svg>
        </button>
        <ul id="mobile-nav" data-open={open} className="hidden items-center gap-1 lg:flex">
          {nav.map((item,index) => (
            <li key={item.href}>
              <a
                href={navHref(item.href)}
                data-link="section" data-step={String(index+1).padStart(2,"0")} onClick={()=>setOpen(false)}
                onPointerMove={e=>{
                  const link=e.currentTarget;
                  link.style.setProperty("--spot",e.clientX-link.getBoundingClientRect().left+"px");
                }}
                className={`rounded-full px-4 py-2 font-mono text-[13px] transition-colors ${
                  active === item.href
                    ? "text-signal-bright"
                    : "text-mist-400 hover:text-mist-100"
                }`}
                aria-current={active === item.href ? "true" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
