import { useEffect, useRef, useState } from "react";
import { Check, Send, Radar, Network, ListChecks, MousePointer2, ShieldCheck, BarChart3, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { methodology } from "../data/content";

export default function Methodology() {
  const panel = useRef<HTMLDivElement>(null);
  const [visible,setVisible] = useState(false);
  const [paused] = useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [step,setStep] = useState(0);
  const last = methodology.length - 1;
  const symbols=[Radar,Network,ListChecks,MousePointer2,ShieldCheck,BarChart3,Send];
  const CurrentIcon=symbols[step] ?? Radar;
  useEffect(()=>{
    const node=panel.current;
    if(!node) return;
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{threshold:.25});
    observer.observe(node);
    return ()=>observer.disconnect();
  },[]);
  useEffect(()=>{
    if(!visible || paused) return;
    const timer=window.setTimeout(()=>setStep(step===last?0:step+1),step===last?4500:3800);
    return ()=>window.clearTimeout(timer);
  },[step,last,visible,paused]);
  const scenes=[
    ['Scope review','I start with the program rules and identify what I have permission to test.','Scope reviewed','Boundaries recorded'],
    ['Flow map','I trace how the website and API work together during a typical user journey.','User journey mapped','API connections noted'],
    ['Inventory','I list the roles and actions involved in each part of that journey.','Roles listed','Actions grouped'],
    ['Potential issue','I compare what happens in my test accounts with what the app promises.','Expected behavior noted','Unexpected result flagged'],
    ['Validation','I repeat the check with my own data to rule out a one-off error.','Result reproduced','Evidence saved'],
    ['Impact','I describe who could be affected and separate what I observed from what I inferred.','Impact documented','Limits noted'],
    ['Disclosure','I send a private report to the security team and offer to check the fix.','Report prepared','Ready for review']
  ][step];
  return <section id="methodology" className="border-b border-mist-100/[0.06] py-[clamp(3.5rem,6vw,5.5rem)]">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <SectionHeading eyebrow="Methodology" title="My Research Approach"
        subtitle="Follow a finding from initial research to responsible disclosure." />
      <div ref={panel} className={'mission '+(paused||!visible?'halt':'')}>
        <div className="lab">
          <div className="room" aria-hidden="true">
            <img src="/research-room.webp" alt="" />
            <svg className="toolViews" viewBox="0 0 724 287" fill="none">
              <defs>
                <clipPath id="proxyWindow"><rect x="3" y="27" width="119" height="51"/></clipPath>
                <linearGradient id="sweepTrail"><stop stopColor="#21e8cc" stopOpacity="0"/><stop offset="1" stopColor="#21e8cc" stopOpacity=".55"/></linearGradient>
              </defs>
              <g strokeLinejoin="round" strokeLinecap="round">
                <defs>
                  <linearGradient id="teamJacket" x2="1" y2="1"><stop stopColor="#304456"/><stop offset=".7" stopColor="#101922"/><stop offset="1" stopColor="#050910"/></linearGradient>
                  <radialGradient id="teamSkin" cx="70%" cy="44%" r="65%"><stop stopColor="#ffdbaf"/><stop offset="1" stopColor="#db7c55"/></radialGradient>
                  <linearGradient id="teamHair" x2=".3" y2="1"><stop stopColor="#493340"/><stop offset="1" stopColor="#100e19"/></linearGradient>
                </defs>
                <ellipse cx="163" cy="270" rx="110" ry="8" fill="#010404" opacity=".85"/>
                <path d="M63 255L49 155Q46 127 75 126L114 130Q135 132 142 164L150 250Z" fill="#080d14" stroke="#607373" strokeWidth="2"/>
                <path d="M76 250L58 159Q54 133 78 132" stroke="#9bdc38" strokeWidth="3"/>
                <path d="M81 253Q76 199 105 185L149 184Q177 188 190 228L215 239V255Z" fill="url(#teamJacket)" stroke="#080c12" strokeWidth="3"/>
                <path d="M88 236Q84 202 108 193L148 210L145 243M151 209L155 227" stroke="#65e8cf" strokeWidth="2"/>
                <path d="M91 179Q72 208 132 212L152 201L163 190Z" fill="#1b2939" stroke="#08111b" strokeWidth="3"/>
                <g className="partnerHead">
                  <circle cx="93" cy="103" r="23" fill="url(#teamHair)" stroke="#100d18" strokeWidth="3"/>
                  <path d="M74 99Q77 77 102 83M86 91Q94 85 103 91" stroke="#99735b" strokeWidth="2"/>
                  <path d="M81 155Q61 103 116 90Q166 78 184 115Q192 135 173 171L126 194Q85 187 81 155" fill="url(#teamHair)" stroke="#090d16" strokeWidth="3"/>
                  <path d="M102 149Q124 147 153 111Q155 128 177 133L181 154Q187 192 151 194Q115 197 102 167Z" fill="url(#teamSkin)" stroke="#281823" strokeWidth="2"/>
                  <path d="M112 143Q143 133 148 114Q146 134 132 141Q146 141 155 122Q164 137 181 135" fill="#251925"/>
                  <path d="M120 110Q142 93 166 108M135 110L143 105" stroke="#704349" strokeWidth="3"/>
                  <path d="M130 143Q136 139 142 142M163 141Q168 138 173 141M148 178Q155 184 161 177" stroke="#372023" strokeWidth="2.6"/>
                  <g fill="#f57a65" opacity=".7"><ellipse cx="128" cy="171" rx="8" ry="5"/><ellipse cx="174" cy="169" rx="6" ry="4"/></g>
                  <g className="partnerEyes">{[139,170].map(x=><g key={x}><ellipse cx={x} cy="158" rx="4.7" ry="7.5" fill="#140d16"/><circle cx={x+1} cy="155" r="1.8" fill="white"/></g>)}</g>
                  <g stroke="#101b27" strokeWidth="3"><rect x="120" y="147" width="31" height="21" rx="8"/><rect x="157" y="146" width="26" height="21" rx="8"/><path d="M151 154Q154 152 157 154M120 152L101 148"/></g>
                  <path d="M124 154L128 150M161 153L165 149" stroke="#eaffff" strokeWidth="2"/>
                  <path d="M91 147C74 103 124 72 159 98" stroke="#0a111c" strokeWidth="10"/>
                  <path d="M87 139C81 103 122 76 154 94" stroke="#91ee80" strokeWidth="2"/>
                  <rect x="80" y="135" width="30" height="41" rx="13" fill="#111e2b" stroke="#050813" strokeWidth="3"/>
                  <ellipse cx="93" cy="155" rx="9" ry="14" stroke="#5af5d2" strokeWidth="2"/>
                  <path d="M91 151L96 155L91 159" stroke="#abff53" strokeWidth="2"/>
                </g>
                <path d="M117 256L221 253L269 263L161 269Z" fill="#101a21" stroke="#59bd91"/>
                {[0,1].map(i=><g key={i} transform={i?'translate(-28 5)':''}>
                  <g className="partnerType" style={{animationDelay:i?'.24s':'0s'}}>
                    <path d="M170 239Q184 228 195 245L198 251Q196 256 191 252L185 247L190 254Q188 258 183 254L178 249L181 255Q177 258 170 252L159 251Z" fill="url(#teamSkin)" stroke="#512327" strokeWidth="1.5"/>
                  </g>
                </g>)}
                <path d="M102 214Q112 200 125 218L134 232L149 235L145 255Q100 263 102 214" fill="url(#teamJacket)" stroke="#080e15" strokeWidth="3"/>
                <path d="M109 213Q121 206 131 230M144 235L140 251" stroke="#62ebbe" strokeWidth="2"/>
                <path d="M128 261L268 258L263 264L139 267Z" fill="#182633" stroke="#030a12" strokeWidth="2"/>
                <path d="M177 260L197 199Q198 195 203 195L281 196Q286 196 284 201L264 258Z" fill="url(#teamJacket)" stroke="#90b96b" strokeWidth="1.5"/>
                <path d="M216 231L210 226L219 220M239 221L245 226L236 232M232 217L222 235" stroke="#75ffda" strokeWidth="3"/>
                <path className="toolBar" d="M191 255L255 254" stroke="#acff42" strokeWidth="2"/>
              </g>
              <g transform="matrix(1 -.108 0 1 585 31)">
                <rect width="118" height="84" rx="3" fill="#041416"/>
                <path d="M4 18H114" stroke="#20605b"/>
                <text x="5" y="13" fontSize="13" fill="#70ffe4">Nmap</text>
                <text x="81" y="12" fill="#99cfc9" fontSize="8">DEMO</text>
                <g transform="translate(33 50)" stroke="#21615c" strokeWidth=".8">
                  {[9,18,26].map(n=><circle key={n} r={n}/>)}
                  <path d="M-26 0H26M0 -26V26"/>
                  <g className="radarArm"><path d="M0 0V-26A26 26 0 0 1 26 0Z" fill="url(#sweepTrail)" stroke="none"/><path d="M0 0H26" stroke="#9bfff1"/></g>
                  {[[15,6],[-9,13],[-6,-11],[12,-16]].map(([x,y],i)=><circle className="pingDot" style={{animationDelay:i*.6+'s'}} key={i} cx={x} cy={y} r="2" fill="#bdff57"/>)}
                </g>
                <text x="66" y="38" fontSize="9" fill="#dbfffb">LAB 0{step+1}</text>
                {[28,40,19,33].map((n,i)=><rect key={i} className="toolBar" style={{animationDelay:-i*.32+'s'}} x="66" y={46+i*7} width={n} height="3" rx="1" fill="#42e8cd"/>)}
              </g>
              <g transform="matrix(1 -.034 0 1 533 137)">
                <rect width="125" height="80" rx="3" fill="#10151c"/>
                <rect width="125" height="16" rx="2" fill="#fa813e"/>
                <text x="5" y="12" fontSize="11" fill="#171312">Burp Suite</text>
                <text x="93" y="11" fontSize="7" fill="#171312">DEMO</text>
                <text x="5" y="25" fontSize="7.5" fill="#ffac77">Proxy   /   HTTP history</text>
                <g clipPath="url(#proxyWindow)"><g className="proxyFeed">
                  {Array.from({length:10},(_,i)=><g key={i} transform={'translate(0 '+(28+i*10)+')'}>
                    <rect width="124" height="9" fill={i%5===1?'#583821':'#18222b'}/>
                    <text x="4" y="7" fontSize="7.5" fill="#e0edf7">{['GET','POST','GET','GET','POST'][i%5]}</text>
                    <text x="33" y="7" fontSize="7.5" fill="#b6c9d6">{['/home','/demo','/profile','/assets','/notes'][i%5]}</text>
                    <text x="99" y="7" fontSize="7.5" fill="#88f8ae">{i%5===1?'201':'200'}</text>
                  </g>)}
                </g></g>
              </g>
              <g transform="matrix(1 -.05 -.28 1 434 251)">
                <text x="1" y="7" fontSize="8" fill="#c1ff63">{['SCOPE','MAP','LIST','TEST','CHECK','IMPACT','REPORT'][step]}</text>
                {Array.from({length:9},(_,i)=><rect key={i} className="toolBar" style={{animationDelay:-i*.16+'s'}} x={43+i*4} y="2" width="3" height="6" fill="#acff3c"/>)}
              </g>
            </svg>
            <svg className="keyHands" viewBox="570 516 140 88" fill="none">
              <path d="M576 573H695L687 593H575Z" fill="#0b1116"/>
              {[618,636,654,672].map((x,i)=><rect key={x} x={x} y="588" width="13" height="3" rx="1" fill="#9fff45" style={{animationDelay:i*.135+'s'}}/>)}
              <g className="farHand"><path d="M642 566Q666 535 697 541L686 576Q676 567 670 580Q660 586 656 574L641 578Z" fill="#ffb180" stroke="#2c1718" strokeWidth="3"/></g>
              <g className="nearHand" strokeLinecap="round" strokeLinejoin="round">
                <path d="M592 558Q625 534 652 552Q665 560 674 578Q673 593 660 586L646 577Q637 591 607 589L593 585Z" fill="#ff996b" stroke="#27161a" strokeWidth="3"/>
                <path d="M597 559Q624 540 649 553L661 564L641 571L604 582Z" fill="#ffbd91"/>
                {[0,1,2].map(i=><g className="digit" key={i} style={{animationDelay:i*.11+'s'}}><path d={"M"+(646-i*11)+" "+(555+i*4)+"q16 6 21 23"} stroke="#a84832" strokeWidth="15"/><path d={"M"+(646-i*11)+" "+(554+i*4)+"q16 6 21 23"} stroke="#ffb789" strokeWidth="12"/></g>)}
              </g>
              <path d="M570 555 Q596 546 596 556L592 590H570" fill="#14151f" stroke="#080910" strokeWidth="3"/>
            </svg>
            <div className="monitor" key={step} style={{color:step===3?'#ff777c':'#baff42'}}><CurrentIcon/>{scenes[0]}</div>
          </div>
          <div className="console">
            <small><b>PHASE 0{step+1} / 07</b> ● {paused?'MANUAL':'LIVE'}</small>
            <h3>{methodology[step]}</h3><p>{scenes[1]}</p>
            <div key={step} className="logs"><strong>research@aslam ~ $</strong>
              <div>[+] {scenes[2]}</div><div>[+] {scenes[3]}</div><span>▮</span>
            </div>
          </div>
        </div>
        <div className="nodes">{methodology.map((name,i)=>{
          const Icon=symbols[i];
          return <button key={name} aria-pressed={step===i} onClick={()=>setStep(i)}>
            <span>{i<step?<Check/>:<Icon/>}</span><b>0{i+1}</b>{name}
          </button>
        })}</div>
        <div className="transport">
          <button aria-label="Previous phase" onClick={()=>setStep(step===0?last:step-1)}><ChevronLeft/></button>
          <button aria-label="Next phase" onClick={()=>setStep(step===last?0:step+1)}><ChevronRight/></button>
        </div>
      </div>
      <style>{`.mission{--glow:#baff42;background:#030b09;border:1px solid #344632;border-radius:22px;overflow:hidden;color:white;margin-top:30px}
.mission .lab{display:grid;grid-template-columns:2fr 1fr;align-items:center}
.mission .room{position:relative;overflow:hidden;aspect-ratio:1190/472;container-type:inline-size;mask-image:linear-gradient(to right,black 92%,transparent)}
.mission .room img{position:absolute;width:140.51%;max-width:none;top:-32%;left:0}
.mission .partnerHead{transform-origin:136px 190px;animation:partnerNod 5.2s ease-in-out infinite}
.mission .partnerEyes{transform-origin:150px 158px;animation:partnerBlink 4.1s infinite}
.mission .partnerType{transform-origin:163px 243px;animation:partnerTap .48s ease-in-out infinite}
@keyframes partnerNod{0%,60%,100%{transform:rotate(2deg)}72%,86%{transform:rotate(-4deg)}92%{transform:rotate(4deg)}}
@keyframes partnerBlink{0%,42%,46%,100%{transform:scaleY(1)}44%{transform:scaleY(.08)}}
@keyframes partnerTap{0%,100%{transform:rotate(-8deg)}45%{transform:rotate(5deg)}70%{transform:rotate(-2deg)}}
.mission .toolViews{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;font:700 10px var(--mono)}
.mission .radarArm{animation:researchSweep 2.4s linear infinite}
.mission .pingDot{animation:researchPing 2.4s infinite}
.mission .proxyFeed{animation:researchFeed 3s linear infinite}
.mission .toolBar{transform-box:fill-box;transform-origin:left center;animation:researchSignal 1.25s ease-in-out infinite alternate}
@keyframes researchSweep{to{transform:rotate(360deg)}}
@keyframes researchPing{0%,100%{opacity:1}65%,90%{opacity:.2}}
@keyframes researchFeed{to{transform:translateY(-50px)}}
@keyframes researchSignal{from{opacity:.3;transform:scaleX(.4)}to{opacity:1;transform:scaleX(1)}}
.mission .keyHands{position:absolute;left:47.9%;top:77.33%;width:11.765%;height:auto;clip-path:polygon(0 0,95% 0,78% 100%,0 100%)}
.mission .nearHand,.mission .farHand,.mission .digit{transform-box:fill-box;transform-origin:left center;animation:keyTap .48s ease-in-out infinite}
.mission .farHand{animation-delay:-.24s;animation-duration:.57s}
.mission .digit{animation-duration:.36s}
.mission .keyHands rect{animation:keyFlash .54s infinite}
@keyframes keyTap{0%,55%,100%{transform:rotate(-6deg)}25%,76%{transform:rotate(1deg)}85%{transform:rotate(-2deg)}}
@keyframes keyFlash{0%,70%,100%{opacity:.18}80%{opacity:1;filter:drop-shadow(0 0 3px #adff38)}}
.mission .monitor{position:absolute;left:55%;top:13%;width:22%;height:28%;background:radial-gradient(#10241b,#020606);display:grid;justify-items:center;align-content:center;font:700 1.65cqw var(--mono);text-transform:uppercase;gap:1cqw;overflow:hidden;transform:rotate(.6deg)}
.mission .monitor svg{width:4cqw;height:4cqw;filter:drop-shadow(0 0 6px currentColor);animation:labPulse 1.5s infinite alternate}
.mission .monitor:after{content:'';position:absolute;inset:0;background:linear-gradient(transparent 94%,#aaff5533);border-bottom:1px solid #baff4299;animation:labScan 2.6s linear infinite}
.mission .console{margin:14px;padding:18px;border:1px solid #85bc3d;border-radius:16px;background:linear-gradient(120deg,#101b12,#030907);box-shadow:0 0 24px #97ff3312}
.mission small,.mission .transport{display:flex;align-items:center;justify-content:space-between;color:var(--glow);font:600 12px var(--mono)}
.mission small b{background:var(--glow);color:#091100;border-radius:8px;padding:4px 9px}
.mission h3{font-size:clamp(19px,2vw,24px);font-weight:700;color:var(--glow);margin:10px 0 5px;line-height:1.15}
.mission .console p{font-size:14px;line-height:1.4;min-height:4.2em;color:#dde6de}
.mission .logs{font:12px/1.6 var(--mono);border-top:1px solid #38502d;margin-top:10px;padding-top:8px}
.mission .logs strong,.mission .logs span,.mission .nodes b{color:var(--glow)}
.mission .logs div{animation:labType 1s steps(28) both}
.mission .logs div+div{animation-delay:1.1s}
.mission .logs span{animation:labPulse .55s alternate infinite}
.mission button{cursor:pointer;transition:.25s;border-radius:12px;border:1px solid transparent;display:flex;align-items:center;gap:5px;padding:8px}
.mission .nodes{display:grid;grid-template-columns:repeat(7,1fr);padding:15px;gap:5px;background:linear-gradient(#62932f,#62932f) center 49px/85% 1px no-repeat}
.mission .nodes button{flex-direction:column;font-size:clamp(12px,1.1vw,15px);line-height:1.25;text-align:center;min-width:0;overflow-wrap:anywhere}
.mission .nodes span{display:grid;place-items:center;width:50px;height:50px;border:1px solid #729b35;border-radius:15px;background:#07100b;color:var(--glow)}
.mission button:is(:hover,:focus-visible,[aria-pressed=true]){border-color:var(--glow);background:#13230e;box-shadow:0 0 18px #9aff333d;transform:translateY(-3px)}
.mission [aria-pressed=true] span{background:var(--glow);color:black;box-shadow:0 0 16px #adff4166}
.mission .transport{margin:8px 15px 16px;gap:10px;justify-content:center}
.mission .transport button{border-color:#557832;min-height:40px;justify-content:center}
.mission .transport svg{width:20px;height:20px}
@keyframes labType{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0)}}
@keyframes labPulse{to{opacity:.4}}
@keyframes labScan{from{transform:translateY(-100%)}}
.mission.halt *,.mission.halt .monitor:after{animation-play-state:paused!important}
.mission.halt .logs div{animation:none}
@media(max-width:940px){.mission .lab{grid-template-columns:1fr}.mission .room{mask-image:none}.mission .console p{min-height:0}.mission .nodes{grid-template-columns:repeat(4,1fr);background:none}.mission .nodes button{padding:5px 1px}.mission .transport{flex-wrap:wrap}}
@media(max-width:520px){.mission .nodes{grid-template-columns:repeat(7,1fr);padding:6px;gap:1px}.mission .nodes button{font-size:0;gap:3px}.mission .nodes b{font-size:11px}.mission .nodes span{width:100%;height:34px;border-radius:9px}.mission .nodes svg{width:18px}.mission .console{margin:8px;padding:12px}.mission .transport{gap:5px;margin:8px;padding:6px}}
@media(prefers-reduced-motion:reduce){.mission *,.mission .monitor:after{animation:none!important;transition:none!important}}`}</style>
    </div>
  </section>
}
