import { useEffect, useRef, useState } from "react";
import { Check, Send, Radar, Network, ListChecks, MousePointer2, ShieldCheck, BarChart3, ChevronLeft, ChevronRight } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { methodology } from "../data/content";

function tapTiming(person:number, far:boolean, finger:number) {
  const beat = (far ? [0.14,0.33,0.05,0.62] : [0,0.23,0.52,0.76])[finger]
  return {animationDuration:(2.05+person*.22+finger*.09)+'s', animationDelay:-(beat+person*.41)+'s'}
}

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
          <div className="room">
            <div className="deskScene">
            <img src="/research-room.webp" alt="" />
            <svg aria-hidden="true" className="toolViews" viewBox="0 0 724 287" fill="none">
              <defs>
                <clipPath id="proxyWindow"><rect x="3" y="27" width="119" height="51"/></clipPath>
                <linearGradient id="sweepTrail"><stop stopColor="#21e8cc" stopOpacity="0"/><stop offset="1" stopColor="#21e8cc" stopOpacity=".55"/></linearGradient>
              </defs>
              <defs>
                <radialGradient id="teamSkin" cx="65%" cy="40%" r="70%"><stop stopColor="#ffdbaf"/><stop offset="1" stopColor="#ea855c"/></radialGradient>
                <linearGradient id="teamHair" x2=".3" y2="1"><stop stopColor="#493340"/><stop offset="1" stopColor="#100e19"/></linearGradient>
                <linearGradient id="palmTone" x2="0" y2="1"><stop stopColor="#ffcea0"/><stop offset=".65" stopColor="#ffb388"/><stop offset="1" stopColor="#f08a62"/></linearGradient>
                <clipPath id="matchingJacket"><path d="M273 244Q276 208 299 192L315 184L378 189L407 234L423 252L350 267L314 267L310 245Z"/></clipPath>
                <clipPath id="deskKeys"><path d="M342 228H423L412 265H342Z"/></clipPath>
              </defs>
              <g strokeLinejoin="round" strokeLinecap="round">
                <path d="M45 259L32 148Q31 122 60 122L117 126L148 252Z" fill="#080d14" stroke="#718574" strokeWidth="2"/>
                <path d="M57 255L40 154Q36 130 61 128" stroke="#9bdc38" strokeWidth="3"/>
                <g transform="translate(-205 0)">
                  <image href="/research-room.webp" width="1017.3" y="-91.84" height="900" preserveAspectRatio="xMinYMin meet" clipPath="url(#matchingJacket)"/>
                  <path d="M278 243Q282 266 318 265L318 240Z" fill="#13141b"/>
                </g>
                <g transform="translate(-1 -5) scale(1.035)"><g className="partnerHead">
                  <path d="M143 206Q98 198 73 168Q60 153 79 119Q102 69 143 79Q179 86 191 125Q202 169 181 190L155 205Z" fill="#20212e" stroke="#a8e857" strokeWidth="2"/>
                  <path d="M78 161Q94 105 149 99Q181 96 193 132Q207 183 157 205L130 193Z" fill="#10111b"/>
                  <path d="M90 166Q109 109 157 107Q184 106 191 137L186 179Q176 194 153 201Q104 187 90 166" fill="#05070d"/>
                  <path d="M81 132Q108 74 151 83M122 110Q166 83 189 121" stroke="#c1ff67" strokeWidth="1.5"/>
                  <path d="M113 151Q105 145 103 157Q102 166 114 166Q125 188 153 190Q186 189 181 154L178 129L149 117L119 129Z" fill="url(#teamSkin)"/>
                  <path d="M111 157Q98 132 129 117Q145 103 164 109Q178 105 190 118Q192 126 177 128L181 143Q176 136 169 128Q157 131 149 121Q143 134 129 131Q136 128 135 123Q118 128 115 149Z" fill="url(#teamHair)"/>
                  <path d="M131 117Q142 108 151 112M157 113Q168 123 182 117" stroke="#714137" strokeWidth="3"/>
                  <path d="M129 143Q135 138 141 142M163 141Q168 138 173 141M146 174Q154 183 162 174" stroke="#261519" strokeWidth="2.7"/>
                  <g fill="#fa806d" opacity=".72"><circle cx="128" cy="169" r="7"/><ellipse cx="175" cy="168" rx="5" ry="6"/></g>
                  <g className="partnerEyes">{[138,169].map(x=><g key={x}><ellipse cx={x} cy="157" rx="5.2" ry="7.8" fill="#100b11"/><circle cx={x+1} cy="154" r="1.9" fill="white"/></g>)}</g>
                </g>
                </g>
                <path d="M111 259L244 250L302 262L163 272L111 266Z" fill="#0b1014" stroke="#263732"/>
                <path d="M209 264L238 191Q239 187 245 187L317 188Q322 188 320 194L298 261Z" fill="#10151c" stroke="#9aaa71" strokeWidth="1.5"/>
                <image href="/assets/hunter.svg" x="248" y="211" width="32" height="32" transform="skewX(-12) translate(48 0)"/>
                <path d="M130 267L166 271L298 263" stroke="#aaff54" strokeWidth="2" style={{filter:'drop-shadow(0 0 3px #95ff41)'}}/>
                <path className="toolBar" d="M227 257L285 254" stroke="#acff42" strokeWidth="2"/>
              </g>
              {[-205,0].map((offset,person)=>(
                <g key={offset} transform={'translate('+offset+' 0)'} clipPath="url(#deskKeys)" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M346 251L420 247L414 262L346 264Z" fill="#10151b" stroke="#455257"/>
                  <path d="M346 263L414 261L412 264H346Z" fill="#313c42"/>
                  {[0,1,2,3].map(row=>Array.from({length:11},(_,col)=>(
                    <rect key={row*11+col} x={363+col*5-row} y={251+row*3-col*.21} width="4.2" height="2.2" rx=".6" fill="#34403e" stroke="#798977" strokeWidth=".35"/>
                  )))}
                  {[true,false].map(far=>(
                    <g key={String(far)} transform={far?'translate(379 237) scale(.82)':'translate(358 241)'}>
                      {[39,35,30,24].map((x,finger)=>(
                        <rect key={x} x={x-2} y="16" width="4.3" height="2.2" rx=".6" fill="#bdff46" className="tapGlow" style={tapTiming(person,far,finger)}/>
                      ))}
                      <g className="typingPalm" style={{animationDelay:-(person*.49+(far ? .72:0))+'s'}}>
                        <path d="M0 3Q12 -3 22 -2Q33 -2 39 7Q43 14 37 16L28 14Q22 12 17 16Q11 20 0 17Z" fill="url(#palmTone)" stroke="#713727" strokeWidth="1.1"/>
                        <path d="M7 5Q18 -1 24 1" stroke="#ffe0b9" strokeWidth="1.4"/>
                        {[0,1,2,3].map((finger)=>(
                          <g key={finger} transform={'translate('+(29-finger*4.4)+' '+([1,.7,1.9,4.6][finger])+') scale(' + [1,1.02,.94,.76][finger]+')'}>
                            <g className="typingFinger" style={tapTiming(person,far,finger)}>
                              <path d="M0 0Q10 1 13 11Q14 16 10 15Q8 15 7 12Q5 8 0 7" fill="#ffb589" stroke="#b55a40" strokeWidth="1"/>
                              <path d="M0 1Q6 2 9 6" stroke="#ffdbac" strokeWidth="1.4"/>
                            </g>
                          </g>
                        ))}
                      </g>
                    </g>
                  ))}
                  <path d="M342 237Q351 235 362 240L359 261L342 263Z" fill="#14151c" stroke="#080911" strokeWidth="2"/>
                  <path d="M357 241L355 258" stroke="#31313b" strokeWidth="2"/>
                </g>
              ))}
              <g transform="matrix(.86 .07 0 .95 -107 31)">
                <rect width="118" height="84" rx="3" fill="#041416" stroke="#43897b"/>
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
              <g transform="matrix(.81 .04 0 1 -107 132)">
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
            <a className="partnerLink" href="https://pradyumntiwarenexus.github.io/" target="_blank" rel="noopener noreferrer" aria-label="Open pradyumntiwarenexus.github.io in a new tab">
              <span className="partnerBadge" aria-hidden="true">↗</span>
              <span className="partnerAddress"><span>https://</span>pradyumntiwarenexus.github.io/ <b>↗</b></span>
            </a>
            <div aria-hidden="true" className="monitor" key={step} style={{color:step===3?'#ff777c':'#baff42'}}><CurrentIcon/>{scenes[0]}</div>
            </div>
            <div className="bountyChat" aria-hidden="true">
              <div className="lineFound">I found <strong>XSS!</strong></div>
              <div className="lineReply">Nice! Let’s collab!</div>
            </div>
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
#root .mission .room a.partnerLink{position:absolute;z-index:3;display:block;left:7%;top:24%;width:22%;height:69%;padding:0;margin:0;background:none;border:0;overflow:visible;cursor:pointer;outline:none;border-radius:42% 42% 12% 12%;transition:box-shadow .25s}
.mission .partnerLink::after{content:'';position:absolute;left:95%;bottom:0;width:48%;height:40%;transform:skewX(-19deg);border-radius:5px}
.mission .partnerBadge{position:absolute;left:4%;top:3%;display:grid;place-items:center;width:clamp(16px,3.2cqw,26px);aspect-ratio:1;border-radius:50%;border:1px solid #baff45;background:#091410;color:#bcff49;font:bold clamp(12px,2.1cqw,17px) Arial;box-shadow:0 0 9px #afff4555;transition:transform .24s,background .24s}
.mission .partnerAddress{position:absolute;left:-17%;bottom:104%;display:flex;align-items:center;white-space:nowrap;border:1px solid #baff48;border-radius:8px;padding:.65cqw 1.3cqw;background:linear-gradient(110deg,#102619,#06161b);color:#ecfff7;box-shadow:0 0 16px #aaff4438;font:600 clamp(9px,1.72cqw,14px)/1.6 var(--mono);letter-spacing:0;text-transform:none;opacity:0;visibility:hidden;transform:translateY(5px);transition:opacity .2s,transform .2s,visibility .2s}
.mission .partnerAddress span{color:#6fffe2}.mission .partnerAddress b{color:#bdff48;margin-left:1cqw}
.mission .partnerAddress:after{content:'';position:absolute;top:100%;left:0;width:100%;height:3cqw}
#root .mission .room .partnerLink:is(:hover,:focus-visible,:active){box-shadow:0 0 15px #aaff482e,inset 0 0 18px #6fffd325;outline:1px solid #adff5b99}
.partnerLink:is(:hover,:focus-visible,:active) .partnerAddress{visibility:visible;opacity:1;transform:none}
.partnerLink:is(:hover,:focus-visible,:active) .partnerBadge{background:#baff48;color:#061610;transform:scale(1.12)}
@container(max-width:350px){.mission .partnerAddress{font-size:2.85cqw}}
.mission .deskScene{position:absolute;inset:0 0 0 15.5%;width:100%;height:100%}
.mission .room{background:linear-gradient(100deg,#0e1d20,#020706 16%)}
.mission .deskScene .toolViews{overflow:visible}
.mission .bountyChat{position:absolute;inset:0;z-index:2;pointer-events:none;transition:opacity .15s}
.mission .room:has(.partnerLink:is(:hover,:focus-visible,:active)) .bountyChat{opacity:0}
.mission .bountyChat>div{position:absolute;bottom:79%;white-space:nowrap;padding:1.05cqw 1.55cqw;border:1px solid var(--tone);border-radius:1.7cqw;background:#071313f7;box-shadow:0 4px 12px #0009,0 0 10px color-mix(in srgb,var(--tone) 25%,transparent);font:700 clamp(10px,2.2cqw,18px)/1.2 system-ui,sans-serif;color:#f7fff8;text-align:center;transform-origin:50% 100%}
.mission .bountyChat>div:after{content:'';position:absolute;top:100%;left:48%;width:1.45cqw;height:1.45cqw;transform:translateY(-50%) rotate(45deg);background:#071313;border:solid var(--tone);border-width:0 1px 1px 0}
.mission .lineFound{--tone:#bdff46;left:65%;transform:translateX(-50%);animation:foundTalk 7s ease-in-out infinite}
.mission .lineFound strong{color:var(--tone)}
.mission .lineReply{--tone:#bdff46;left:34%;transform:translateX(-50%);animation:replyTalk 7s ease-in-out infinite}
.mission .bountyChat .lineReply{color:var(--tone)}
@keyframes foundTalk{0%,94%,100%{opacity:0;transform:translate(-50%,5px) scale(.92)}6%,84%{opacity:1;transform:translateX(-50%)}}
@keyframes replyTalk{0%,34%,98%,100%{opacity:0;transform:translate(-50%,5px) scale(.92)}40%,90%{opacity:1;transform:translateX(-50%)}}
@container(max-width:440px){.mission .lineReply{left:30%}.mission .lineFound{left:67%}.mission .bountyChat>div{font-size:3cqw}}
.mission .room img{position:absolute;width:140.51%;max-width:none;top:-32%;left:0}
.mission .typingPalm,.mission .typingFinger{transform-box:fill-box;transform-origin:left center;animation:palmShift 2.8s ease-in-out infinite}
.mission .typingFinger{animation-name:softPress;transform-origin:8% 25%}
.mission .tapGlow{opacity:0;animation:keyFlash 2s ease-in-out infinite}
@keyframes palmShift{0%,100%{transform:none}32%{transform:translate(.7px,-.4px)}74%{transform:translate(-.6px,.2px)}}
@keyframes softPress{0%,22%,43%,67%,100%{transform:rotate(-8deg)}6%,49%{transform:rotate(-16deg)}12%,55%{transform:translateY(.7px) rotate(2deg)}}
.mission .partnerHead{transform-origin:136px 190px;animation:partnerNod 5.2s ease-in-out infinite}
.mission .partnerEyes{transform-origin:150px 158px;animation:partnerBlink 4.1s infinite}
@keyframes partnerNod{0%,60%,100%{transform:rotate(2deg)}72%,86%{transform:rotate(-4deg)}92%{transform:rotate(4deg)}}
@keyframes partnerBlink{0%,42%,46%,100%{transform:scaleY(1)}44%{transform:scaleY(.08)}}
.mission .toolViews{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;font:700 10px var(--mono)}
.mission .radarArm{animation:researchSweep 2.4s linear infinite}
.mission .pingDot{animation:researchPing 2.4s infinite}
.mission .proxyFeed{animation:researchFeed 3s linear infinite}
.mission .toolBar{transform-box:fill-box;transform-origin:left center;animation:researchSignal 1.25s ease-in-out infinite alternate}
@keyframes researchSweep{to{transform:rotate(360deg)}}
@keyframes researchPing{0%,100%{opacity:1}65%,90%{opacity:.2}}
@keyframes researchFeed{to{transform:translateY(-50px)}}
@keyframes researchSignal{from{opacity:.3;transform:scaleX(.4)}to{opacity:1;transform:scaleX(1)}}
@keyframes keyFlash{0%,8%,21%,51%,64%,100%{opacity:0;transform:none}12%,55%{opacity:.95;transform:translateY(.7px)}}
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
