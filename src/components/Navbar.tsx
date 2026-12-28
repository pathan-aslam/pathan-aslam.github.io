import { useEffect, useState } from "react";
import { navHref } from "../navHref";
import { nav } from "../data/content";

export default function Navbar() {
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
@media(max-width:1023px){
 #root header nav{display:flex;gap:1.4vw;padding:10px 2vw;justify-content:center}
 #root header nav>ul{display:grid;grid-template-columns:1fr 1.85fr 1.8fr 1.1fr;gap:clamp(3px,1vw,9px);flex:1;max-width:600px}
 #root header nav>ul li{min-width:0}
 #root#root header nav a[data-link=section]{display:flex;align-items:center;justify-content:center;min-height:44px;padding:0;font-size:clamp(10px,2.95vw,14px);letter-spacing:-.025em;border:1px solid #435038;border-radius:9px;clip-path:none;background:linear-gradient(#222a20,#10150f);box-shadow:inset 0 1px #ffffff17,0 3px #060904,0 6px 10px #0006;touch-action:manipulation}
 #root#root header nav a[data-link=section]:is([aria-current],:focus-visible,:active){color:var(--lime);border-color:var(--lime);background:linear-gradient(#334821,#121d0b);box-shadow:inset 0 1px #edffbb66,0 3px #44691c,0 0 15px #baff4226}
}
@media(max-width:639px){
 #root header nav>a>span:last-child{display:none}
 #root#root header nav>a .pa-brand,#root#root header nav>a img{width:9vw;height:9vw;max-width:44px;max-height:44px;min-width:0}
}
@media(max-width:1023px) and (hover:hover){
 #root#root header nav a[data-link=section]:hover{color:var(--lime);border-color:var(--lime);background:radial-gradient(65px at var(--spot,50%) 100%,#baff4244,transparent),#172111}
}
@media(max-width:1023px) and (hover:hover) and (prefers-reduced-motion:no-preference){
 #root#root header nav a[data-link=section]:hover{transform:perspective(300px) rotateX(9deg) translateY(-2px)}
}
@media(max-width:1023px) and (prefers-reduced-motion:no-preference){
 #root#root header nav a[data-link=section]:active{transform:translateY(2px) scale(.97);box-shadow:inset 0 3px 7px #0008;transition-duration:80ms}
}
      `}</style>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-2 sm:px-8">
        <a
          aria-label="Pathan Aslam" href={navHref("#home")}
          className="flex items-center gap-2 font-display text-sm font-semibold tracking-wide text-mist-100"
        >
          <span className="pa-brand"><img src="/assets/hunter.svg" alt="" width="64" height="64" /></span>
          <span>
            PATHAN<span className="text-signal">.</span>ASLAM
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={navHref(item.href)}
                data-link="section"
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
