(()=>{const {MT,ET,isMaths,SP,sprintQ}=(()=>{// The chapters a student can pick: short key, name on screen, name in the maths engine.
const MT = [["percent", "percent", "Percent, Profit & Interest"], ["ratio", "ratio", "Ratio, Average & Mixtures"], ["speed", "speed and work", "Speed, Time, Distance & Work"], ["algebra", "algebra", "Algebra & Equations"], ["geometry", "geometry", "Geometry & Mensuration"], ["numbers", "numbers", "Number Properties & Operations"], ["sufficiency", "data sufficiency", ""], ["logic", "logic", "Logical Reasoning"], ["series", "series", "Series, Patterns & Puzzles"], ["chance", "probability", "Permutation, Combination & Probability"], ["data", "data", "Statistics & Data Interpretation"]];
const ET = [["completion", "sentence completion"], ["reading", "reading"], ["grammar", "grammar"], ["prepositions", "prepositions"], ["vocabulary", "vocabulary"], ["analogy", "analogy"], ["idioms", "idioms"]];
const KEYS = [...ET, ...MT].map((t) => t[0]);
const isMaths = (k        ) => MT.some((t) => t[0] === k);

/** src: past papers, or maths with new numbers. subj: e, m or b for both. topics: keys, or empty for all of them. */
                                                                                                                                                                            

// Mental maths. The same kind, seed and number always make the same question, so the phone can show it and the server can mark it again.
const SP = [["tables", "Tables"], ["percent", "Percentages"], ["fractions", "Fractions"], ["squares", "Squares"], ["mixed", "Mixed"]];
const SPRINT_MAX = 150;
function sprintQ(kind        , seed        , i        )                           {
  let s = (Math.imul(seed ^ 0x9e3779b9, 2654435761) + Math.imul(i + 1, 0x6d2b79f5)) >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = (a        , b        ) => a + Math.floor(rnd() * (b - a + 1)), of = (list       ) => list[int(0, list.length - 1)], gcd = (a        , b        )         => (b ? gcd(b, a % b) : a);
  // It starts easy and gets harder after the first few.
  const hard = i >= 6;
  if (kind === "mixed") { kind = of(["tables", "percent", "fractions", "squares", "sum", "sum"]); }
  if (kind === "tables") { const a = int(3, hard ? 19 : 9), b = int(3, hard ? 12 : 9); return rnd() < .7 ? { q: `${a} × ${b}`, a: a * b } : { q: `${a * b} ÷ ${b}`, a }; }
  if (kind === "percent") { const p = of(hard ? [5, 15, 20, 25, 30, 35, 40, 45, 60, 75, 80] : [10, 20, 25, 50]), step = 100 / gcd(p, 100), base = step * int(2, Math.max(3, Math.floor((hard ? 400 : 200) / step))); return { q: `${p}% of ${base}`, a: p * base / 100 }; }
  if (kind === "fractions") { const d = int(3, hard ? 9 : 5); let n = int(1, d - 1); while (gcd(n, d) > 1) n = int(1, d - 1); const k = int(2, hard ? 15 : 9); return { q: `${n}/${d} of ${d * k}`, a: n * k }; }
  if (kind === "squares") { const n = int(hard ? 11 : 4, hard ? 30 : 15), r = rnd(); if (r < .6) return { q: `${n}²`, a: n * n }; if (r < .85) return { q: `√${n * n}`, a: n }; const c = int(2, hard ? 10 : 6); return { q: `${c}³`, a: c ** 3 }; }
  const a = int(hard ? 45 : 12, hard ? 380 : 99), b = int(12, hard ? 190 : 60); return rnd() < .5 ? { q: `${a} + ${b}`, a: a + b } : { q: `${Math.max(a, b)} − ${Math.min(a, b)}`, a: Math.abs(a - b) };
}

return{MT,ET,isMaths,SP,sprintQ}})();const SUPPLY={"past":[["BBA|completion|easy",11],["BBA|completion|medium",22],["BBA|idioms|medium",2],["BBA|idioms|easy",2],["BBA|vocabulary|medium",20],["BBA|vocabulary|easy",10],["BBA|grammar|medium",30],["BBA|reading|medium",19],["BBA|reading|hard",2],["BBA|reading|easy",12],["BBA|ratio|easy",14],["BBA|algebra|easy",11],["BBA|geometry|medium",8],["BBA|algebra|medium",14],["BBA|speed|medium",13],["BBA|numbers|medium",16],["BBA|percent|easy",10],["BBA|series|easy",2],["BBA|percent|medium",10],["BBA|algebra|hard",8],["BBA|speed|easy",4],["BBA|grammar|hard",6],["BBA|prepositions|easy",5],["BBA|grammar|easy",8],["BBA|completion|hard",4],["BBA|chance|easy",3],["BBA|numbers|hard",3],["BBA|numbers|easy",8],["BBA|geometry|easy",4],["BBA|speed|hard",4],["BBA|ratio|medium",9],["BBA|chance|medium",2],["BBA|sufficiency|medium",5],["BBA|series|medium",2],["BBA|percent|hard",2],["BBA|sufficiency|hard",4],["BBA|analogy|easy",2],["BBA|analogy|medium",5],["BBA|vocabulary|hard",5],["BBA|prepositions|medium",1],["BBA|chance|hard",1],["BBA|analogy|hard",3],["BBA|data|hard",1],["BBA|data|medium",1],["BBA|series|hard",1],["BBA|logic|medium",1],["BBA|logic|hard",3],["MBA|grammar|easy",24],["MBA|prepositions|easy",15],["MBA|grammar|medium",36],["MBA|completion|medium",27],["MBA|completion|easy",15],["MBA|reading|medium",16],["MBA|reading|hard",2],["MBA|vocabulary|medium",30],["MBA|vocabulary|hard",2],["MBA|vocabulary|easy",14],["MBA|chance|easy",4],["MBA|ratio|easy",17],["MBA|algebra|medium",28],["MBA|geometry|easy",9],["MBA|numbers|medium",31],["MBA|speed|medium",22],["MBA|numbers|hard",5],["MBA|percent|medium",30],["MBA|ratio|medium",24],["MBA|percent|easy",16],["MBA|percent|hard",6],["MBA|geometry|medium",6],["MBA|algebra|easy",26],["MBA|sufficiency|medium",22],["MBA|sufficiency|easy",4],["MBA|sufficiency|hard",7],["MBA|idioms|easy",10],["MBA|reading|easy",14],["MBA|numbers|easy",14],["MBA|series|medium",4],["MBA|algebra|hard",3],["MBA|idioms|medium",4],["MBA|speed|easy",10],["MBA|data|easy",1],["MBA|prepositions|medium",3],["MBA|ratio|hard",4],["MBA|speed|hard",7],["MBA|chance|hard",1],["MBA|completion|hard",1],["MBA|grammar|hard",1],["MBA|series|hard",1],["MBA|logic|easy",1],["MBA|data|medium",2],["MBA|logic|hard",2],["MBA|chance|medium",3],["MBA|logic|medium",2]],"new":[["Permutation, Combination & Probability|easy",4],["Geometry & Mensuration|medium",19],["Speed, Time, Distance & Work|medium",32],["Algebra & Equations|easy",20],["Number Properties & Operations|medium",12],["Percent, Profit & Interest|easy",24],["Percent, Profit & Interest|medium",36],["Ratio, Average & Mixtures|easy",24],["Ratio, Average & Mixtures|hard",4],["Ratio, Average & Mixtures|medium",25],["Algebra & Equations|medium",17],["Algebra & Equations|hard",2],["Geometry & Mensuration|hard",2],["Geometry & Mensuration|easy",12],["Series, Patterns & Puzzles|easy",2],["Permutation, Combination & Probability|medium",4],["Series, Patterns & Puzzles|medium",5],["Statistics & Data Interpretation|medium",3],["Logical Reasoning|medium",3],["Statistics & Data Interpretation|easy",1],["Permutation, Combination & Probability|hard",1],["Series, Patterns & Puzzles|hard",1],["Logical Reasoning|easy",2],["Logical Reasoning|hard",1],["Number Properties & Operations|hard",3],["Number Properties & Operations|easy",11],["Percent, Profit & Interest|hard",4],["Speed, Time, Distance & Work|easy",9],["Speed, Time, Distance & Work|hard",5]]};
/* Building blocks, the morph between screens, sound and effects. Taken over from the approved demo. Rules: DESIGN.md */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],fmt=n=>n.toLocaleString("en-US"),calm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* money is kept in cents */
const usd=c=>"$"+(c/100).toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;"),rep=(n,f)=>Array.from({length:n},(_,i)=>f(i)).join(""),cap=t=>t[0].toUpperCase()+t.slice(1);
/* Question text may hold these four tags and nothing else. */
const rich=t=>esc(t).replace(/&lt;(\/?(?:u|b|sup|sub))>/g,"<$1>");
/* Titles. Each badge is one flat shape that gains points on the way up. [petals, depth, sharpness] */
const G="#2BDD66",U="#4A8CFF",R="#FF4B3E",W="#fff";
const L=[["Broke",0,W,1,0,1],["Pocket Change",1000,W,4,.2,.8],["Side Hustle",4000,U,5,.22,.8],["First Salary",10000,U,8,.17,.8],["In Business",25000,G,4,.46,1.8],["Big Shot",50000,G,8,.36,1.7],["Tycoon",100000,R,12,.26,1.3],["On the List",200000,R,16,.34,1.4]].map(([n,at,c,k,d,p])=>({n,at,c,k,d,p}));
const lv=p=>L.filter(l=>p>=l.at).length-1,NP=240;
const radii=l=>{const{k,d,p}=L[l];return Array.from({length:NP},(_,i)=>50*(1-d*(1-Math.abs(Math.cos(k*i/NP*Math.PI))**p)))};
const path=r=>"M"+r.map((x,i)=>{const t=i/NP*2*Math.PI-Math.PI/2;return(x*Math.cos(t)).toFixed(1)+" "+(x*Math.sin(t)).toFixed(1)}).join("L")+"Z";
const SHP=L.map((_,i)=>path(radii(i)));
const badge=(l,c)=>`<svg class="bd" viewBox="-51 -51 102 102" aria-hidden="true"><path d="${SHP[l]}" fill="${c??L[l].c}"/>${l==7&&!c?`<path d="${SHP[7]}" transform="scale(.68)" fill="#fff"/>`:""}<text y="12" font-size="34">${l+1}</text></svg>`;
const ICO={today:"M4 11 12 4l8 7v9h-5v-6H9v6H4z",classes:"M12 6c-2-1.6-5-2-8-1.6V18c3-.4 6 0 8 1.6 2-1.6 5-2 8-1.6V4.4C17 4 14 4.400 12 6zM12 6v13.600",practice:"M4 20l1-5L16 4l4 4L9 19z",mocks:"M12 7v5l3 2M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z",ranks:"M5 20v-7M12 20V5M19 20V10",me:"M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",x:"M6 6l12 12M18 6 6 18",b:"M15 5l-7 7 7 7",play:"M8 5v14l11-7z",plus:"M12 5v14M5 12h14",minus:"M5 12h14",clock:"M12 8v5l3 2M9 2h6M12 5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17z",redo:"M4 5v5h5M4.6 10a8 8 0 1 1 .8 7",save:"M6 4h12v16l-6-4-6 4z",weak:"M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z",build:"M4 7h9M19 7h1M4 17h1M11 17h9M16 4v6M8 14v6"};
const ic=k=>`<svg class="ic ${k=="play"?"f":""}" viewBox="0 0 24 24" aria-hidden="true"><path d="${ICO[k]}"/></svg>`;
/* a flat block. data-m is what lets it turn into a block on the next screen */
const bl=(m,c,h,a="",t="div")=>`<${t} class="b ${c}" data-m="${m}" ${a}>${h}</${t}>`,bt=(m,c,h,a)=>bl(m,c,h,a,"button");
const NAV=["today","practice","classes","mocks","me"],nav=(k,c="")=>`<nav class="nav ${c}"><b class="brand">Super Shiny<br>Mentorship</b>${NAV.map(n=>n==k?`<button class="on" data-n="${n}" data-go="${n}" aria-current="page"><i></i>${ic(n)}<span>${cap(n)}</span></button>`:`<button data-n="${n}" data-go="${n}" aria-label="${cap(n)}">${ic(n)}<span aria-hidden="true">${cap(n)}</span></button>`).join("")}</nav>`;
const pill=s=>`<div class="pts" data-t="pts" aria-label="Your balance"><svg viewBox="-51 -51 102 102" aria-hidden="true"><path d="${SHP[4]}" fill="currentColor"/></svg><span>${usd(s.pts)}</span></div>`;
const hud=s=>`<div class="hud"><button class="who" data-go="titles" data-t="who">${badge(lv(s.pts))}<span>${L[lv(s.pts)].n}</span></button>${pill(s)}</div>`,rnd=(to,k="b")=>`<button class="rnd" data-t="back" data-go="${to}" aria-label="${k=="x"?"Close":"Back"}">${ic(k)}</button>`;
const track=(v,c)=>`<div class="track" ${c?`style="--c:${c}"`:""}><b style="transform:scaleX(${Math.min(1,v)})"></b></div>`;
const seg=(name,items,cur,c="")=>{const i=items.findIndex(x=>x[0]==cur),n=items.length;return`<div class="seg ${c}" data-seg="${name}" role="group"><i data-f="${name}" style="left:calc(${i*100/n}% + 4px);width:calc(${100/n}% - 8px)"></i>${items.map(([k,t])=>`<button class="${k==cur?"on":""}" data-set="${name}:${k}" aria-pressed="${k==cur}">${t}</button>`).join("")}</div>`};
const LVC={easy:"var(--g)",medium:"var(--u)",hard:"var(--r)"},LVN=["easy","medium","hard"];
const bareText=t=>String(t).replace(/<\/?(?:u|b|sup|sub)>/g,"");
const short=q=>q.o.every(t=>bareText(t).length<=13),word=a=>Math.max(...a.map(t=>Math.max(...bareText(t).split(/\s+/).map(w=>w.length))));
/* makes a screen fit its phone: first smaller text and rows, then the whole screen a little smaller */
function fit(h){const v=$(".v",h);if(!v)return;const play=$(".qc",v),lng=play?.matches(".lng"),good=()=>{if(v.scrollHeight>v.clientHeight+1||v.scrollWidth>v.clientWidth+1)return false;if(!play)return $$(".hud,.tl,.b",v).every(e=>e.scrollWidth<=e.clientWidth+1);if(!$$(".opt",v).every(e=>e.scrollHeight<=e.clientHeight+1))return false;const x=$(".ex",v);if(lng)return $(".pas",v).clientHeight>=120&&play.scrollHeight<=play.clientHeight+1;return play.scrollHeight<=play.clientHeight+1&&(!x||x.scrollHeight<=x.clientHeight+1)};
for(const z of[1,.94,.88,.83]){v.style.zoom=z;v.style.setProperty("--z",z);for(let c=0;c<(play?4:1);c++){v.dataset.c=c;if(good())return}}if(play){v.style.zoom=.88;v.style.setProperty("--z",.88)}}
const EASE="cubic-bezier(.22,1,.36,1)",MOVE="cubic-bezier(.5,0,.1,1)",an=(el,k,d,x={})=>el&&!calm?el.animate(k,{duration:d,easing:EASE,...x}):null,buzz=p=>{try{on&&navigator.vibrate?.(p)}catch{}};
function thump(f,to=f*.6,d=.16,v=.16,at=0){if(!on)return;try{snd??=new AudioContext();if(snd.state=="suspended")snd.resume();const t=snd.currentTime+at,a=snd.createOscillator(),g=snd.createGain();a.type="triangle";a.frequency.setValueAtTime(f,t);a.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);a.connect(g).connect(snd.destination);a.start(t);a.stop(t+d)}catch{}}
/* ---- morph ----
   Every block on the old screen becomes a block on the new one. Same key: it travels.
   No partner: the closest block splits into it, or it merges into the closest block. */
const box=(el)=>{const z=live.getBoundingClientRect(),sc=z.width/live.offsetWidth,r=el.getBoundingClientRect();return{x:(r.left-z.left)/sc-live.clientLeft,y:(r.top-z.top)/sc-live.clientTop,w:r.width/sc,h:r.height/sc}};
const snap=root=>$$("[data-m]",root).map(e=>{const g=mo?.map.get(e)??e,c=getComputedStyle(g),b=box(g);return{e,k:e.dataset.m,...b,bg:c.backgroundColor,br:Math.min((parseFloat(c.borderTopLeftRadius)||0)*(g.currentCSSZoom??1),b.w/2,b.h/2)}}).filter(b=>b.w>1&&b.h>1);
const texts=root=>new Map($$("[data-t]",root).map(e=>[e.dataset.t,{e,...box(e),f:parseFloat(getComputedStyle(e).fontSize)*(e.currentCSSZoom??1)}]));
const far=(a,b)=>Math.hypot(a.x+a.w/2-b.x-b.w/2,a.y+a.h/2-b.y-b.h/2)+(a.bg==b.bg?0:140),near=(b,S)=>[...S].reduce((m,a)=>!m||far(a,b)<far(m,b)?a:m,null);
const css=b=>({left:b.x+"px",top:b.y+"px",width:b.w+"px",height:b.h+"px",borderRadius:b.br+"px",backgroundColor:b.bg});
function atoms(el,out=[]){for(const c of el.children){if(c._keep||c.dataset.t&&c._go)continue;if(c.querySelector("[data-m],[data-t]"))atoms(c,out);else out.push(c)}return out}
/* The bottom bar stays put between screens. Only its white pill, icons and words move, from wherever they are right now. */
const bar=root=>{const n=root&&$(".nav",root);return n&&n.offsetWidth&&{pill:box($(".on i",n)),on:$(".on",n).dataset.n,ic:new Map($$("button",n).map(b=>[b.dataset.n,{x:box($(".ic",b)).x,c:getComputedStyle(b).color}]))}};
function slide(h,a){const n=$(".nav",h);if(!a||!n||!n.offsetWidth)return;n._keep=1;const x={duration:440,easing:"cubic-bezier(.4,0,.1,1)"},p=$(".on i",n),b=box(p),now=$(".on",n).dataset.n;
an(p,[{left:a.pill.x-b.x+"px",right:b.x+b.w-a.pill.x-a.pill.w+"px",top:a.pill.y-b.y+"px",bottom:b.y+b.h-a.pill.y-a.pill.h+"px"},{left:"0px",right:"0px",top:"0px",bottom:"0px"}],440,x);
if(n.offsetHeight>n.offsetWidth)return $$("button",n).forEach(e=>an(e,[{color:a.ic.get(e.dataset.n).c},{color:getComputedStyle(e).color}],440,x));
$$("button",n).forEach(e=>{const k=e.dataset.n,o=a.ic.get(k),t=$("span",e),d=o.x-box($(".ic",e)).x,from=`${d}px 0`;an($(".ic",e),[{translate:from,color:o.c},{translate:"0 0",color:getComputedStyle(e).color}],440,x);
if(k==now&&k!=a.on)an(t,[{translate:from,opacity:0},{opacity:0,offset:.35},{translate:"0 0",opacity:1}],440,x);else if(k==now)an(t,[{translate:from},{translate:"0 0"}],440,x);else if(k==a.on)an(t,[{translate:from,opacity:1,color:"#000"},{translate:from,opacity:0,color:"#000"}],110)})}
function morph(o,h,A,T,ms){const B=snap(h),N=texts(h),lay=document.createElement("div"),map=new Map(),free=new Set(A),runs=[];lay.className="gh";
const P=B.map(b=>{const a=A.find(x=>x.k==b.k&&free.has(x));if(a)free.delete(a);return[a,b]});P.forEach(p=>{if(!p[0]){p[0]=near(p[1],free);if(p[0])free.delete(p[0]);else p[0]=near(p[1],A)}});
const put=(a,b)=>{const g=document.createElement("b");Object.assign(g.style,css(b));lay.append(g);runs.push(g.animate([css(a),css(b)],{duration:ms,easing:MOVE,fill:"backwards"}));return g};
free.forEach(a=>{const b=near(a,B);if(b)put(a,b)});P.forEach(([a,b])=>{if(a)map.set(b.e,put(a,b))});
o.style.pointerEvents="none";o.classList.add("mor");h.classList.add("mor");live.insertBefore(lay,h);
N.forEach((n,k)=>{const a=T.get(k);if(!a||a.f!=n.f&&n.h>n.f*1.8)return;n.e._go=1;a.e.style.visibility="hidden";runs.push(n.e.animate([{transform:`translate(${a.x-n.x}px,${a.y-n.y}px) scale(${a.f/n.f})`,transformOrigin:"0 0"},{transform:"none",transformOrigin:"0 0"}],{duration:ms,easing:MOVE}))});
o.animate([{opacity:1},{opacity:0}],{duration:130,fill:"forwards"});
const at=atoms(h),step=Math.min(26,220/at.length);at.forEach((x,i)=>runs.push(x.animate([{opacity:0,translate:"0 14px"},{opacity:1,translate:"0 0"}],{duration:360,delay:ms*.42+i*step,easing:EASE,fill:"backwards"})));
const me=mo={map,stop(){if(mo!=me)return;mo=null;runs.forEach(r=>r.cancel());h.classList.remove("mor");lay.remove();o.remove()}};Promise.all(runs.map(r=>r.finished)).then(()=>me.stop(),()=>{})}
/* text that must not sit in the page itself, by data-seal. Used by the mock room */
let sealed={};
function show(k,ms=520){const o=live.lastElementChild,A=o&&ms&&!calm?snap(o):null,T=A&&texts(o),N=A&&bar(o);mo?.stop();const again=scr==k&&k!="play";scr=k;const h=document.createElement("div");h.className="scr";h.innerHTML=V[k](st);$$("[data-seal]",h).forEach(e=>e.attachShadow({mode:"closed"}).append(String(sealed[e.dataset.seal]??"")));live.append(h);fit(h);if(A){slide(h,N);morph(o,h,A,T,ms)}else o?.remove();if(!again||A)after(k,h);trail();return h}
function count(el,from,to,d=700){if(!el)return;if(calm){el.textContent=usd(to);return}const t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/d)),e=1-(1-p)**3;el.textContent=usd(Math.round(from+(to-from)*e));if(p<1)requestAnimationFrame(f)})(t0)}
const grow=(b,d,ms=800)=>b&&an(b,[{transform:"scaleX(.02)"},{transform:b.style.transform}],ms,{delay:d,fill:"backwards"}),rise=(x,d,ms=700)=>an(x,[{transform:"scaleY(.03)"},{transform:"none"}],ms,{delay:d,fill:"backwards"});
/* one badge shape turns into the next */
function reshape(svg,a,b,d,ms=1100){const p=svg&&$("path",svg);if(!p||calm)return;const x=radii(a),y=radii(b),t0=performance.now()+d;p.setAttribute("d",path(x));(function f(t){const q=Math.min(1,Math.max(0,(t-t0)/ms)),e=q<1?1-Math.exp(-7*q)*Math.cos(9*q):1;p.setAttribute("d",path(x.map((v,i)=>v+(y[i]-v)*e)));p.setAttribute("transform",`rotate(${(1-e)*-90})`);if(q<1&&svg.isConnected)requestAnimationFrame(f)})(performance.now())}
function after(k,h){if(k=="hwdone"||k=="spdone"){const u=$("[data-up]",h);count(u,0,+u.dataset.up,1100);thump(150,50,.4,.22,1)}
if(k=="done"){const n=$$(".res b",h),gap=Math.min(60,800/n.length);n.forEach((x,i)=>{an(x,[{transform:"scaleY(.05)",opacity:0},{transform:"none",opacity:1}],320,{delay:480+i*gap,fill:"backwards"});if(i%Math.ceil(n.length/10)==0)thump(120+i/n.length*150,80,.1,.12,(480+i*gap)/1000)});const u=$("[data-up]",h);count(u,0,+u.dataset.up,1500);grow($(".track b",h),900,900);thump(150,50,.4,.22,1.4)}
if(k=="level"){const l=lv(st.pts);reshape($(".bd",h),Math.max(0,l-1),l,420);an($(".bd",h),[{scale:".7"},{scale:"1"}],700,{delay:300,fill:"backwards"});setTimeout(()=>{thump(170,38,.7,.34);buzz([30,60,90])},420)}
if(/^(today|me)$/.test(k))$$(".track b",h).forEach((b,i)=>grow(b,300+i*70));if(k=="me")$$(".wk b",h).forEach((x,i)=>rise(x,300+i*45))}
function fly(h,a,t,land){const e=document.createElement("div");e.className="fly";e.textContent=t;live.append(e);live.append(h);const b=box($(".pts",h)),x=a.x+a.w/2-30,y=a.y+a.h/2-20;e.style.left=x+"px";e.style.top=y+"px";h.style.zIndex=1;e.style.zIndex=2;const end=()=>{e.remove();land()},g=an(e,[{transform:"scale(.8)",opacity:0},{transform:"translateY(-26px) scale(1.2)",opacity:1,offset:.32},{transform:`translate(${b.x+b.w/2-x-30}px,${b.y-y}px) scale(.55)`,opacity:1}],760,{easing:MOVE,fill:"forwards"});g?g.finished.then(end,end):end()}
/* on a run bonus the whole background fills with green, then pulls into the run bar */
function flood(btn){if(calm)return;const a=box(btn),r=box($(".runs",live.lastElementChild)),e=document.createElement("i"),x=a.x+a.w/2-50,y=a.y+a.h/2-50;e.className="flood";e.style.cssText=`left:${x}px;top:${y}px`;live.prepend(e);e.animate([{transform:"scale(.4)",easing:"cubic-bezier(.3,0,.2,1)"},{transform:"scale(18)",offset:.45,easing:"cubic-bezier(.6,0,.2,1)"},{transform:`translate(${r.x+60-x-50}px,${r.y+18-y-50}px) scale(.2)`}],{duration:1050,fill:"forwards"}).finished.then(()=>e.remove(),()=>e.remove())}
/* switches, chips and the mix bar move in place */
function same(){const y=$(".tops",live)?.scrollTop??0,o=new Map($$("[data-f]",live.lastElementChild).map(e=>[e.dataset.f,{...box(e),bg:getComputedStyle(e).backgroundColor,g:getComputedStyle(e).flexGrow}])),h=show(scr,0),t=$(".tops",h);if(t)t.scrollTop=y;
$$("[data-f]",h).forEach(e=>{const a=o.get(e.dataset.f),c=getComputedStyle(e);if(!a)return an(e,[{opacity:0,scale:".9"},{opacity:1,scale:"1"}],240);if(e.closest(".seg")){const b=box(e);if(a.x!=b.x)an(e,[{translate:a.x-b.x+"px 0"},{translate:"0 0"}],380)}else if(e.closest(".mix")){if(a.g!=c.flexGrow)an(e,[{flexGrow:a.g},{flexGrow:c.flexGrow}],420)}else if(a.bg!=c.backgroundColor)an(e,[{backgroundColor:a.bg},{backgroundColor:c.backgroundColor}],200)})}

const API = "https://oncwkblxovrvxuiffsxo.supabase.co/functions/v1/mentorship";
const live = $("#live"), keep = { get(k) { try { return JSON.parse(localStorage.getItem("men-" + k)); } catch { return null; } }, set(k, v) { try { v == null ? localStorage.removeItem("men-" + k) : localStorage.setItem("men-" + k, JSON.stringify(v)); } catch {} } };
let token = keep.get("token"), me = null, st = { pts: 0 }, scr = "boot", snd = null, on = keep.get("sound") !== false, mo = null, busy = false;

/* ---- the server ---- */
const WORDS = { offline: "No internet right now. Try again in a moment.", wrong: "That number and code don't match. Check both.", locked: "Too many wrong codes. Wait 15 minutes, then try again.", closed: "This number is closed right now. Message Rajin.", bad_phone: "Type your 11-digit WhatsApp number.", taken: "Someone already has that name. Try another.", bad_nick: "Use 2 to 16 letters or numbers.", empty: "Nothing here right now.", slow_down: "That was a lot of sets in one hour. Take a short break.", not_open: "That section is not open for you.", signed_out: "You are signed out. Sign in again.", no_homework: "That homework is not here any more.", no_set: "This set is not open any more.", time_up: "The time for this set is over.", far: "Answer some of the questions you skipped first." };
async function call(a, b = {}, again = 0) {
  const stop = new AbortController(), timer = setTimeout(() => stop.abort(), 12000); let r;
  // Sent as plain text on purpose: the browser then skips its extra check request, which saves time on slow internet.
  try { r = await (await fetch(API, { method: "POST", body: JSON.stringify({ a, t: token, ...b }), signal: stop.signal })).json(); }
  catch { if (again) return call(a, b, again - 1); throw { code: "offline" }; } finally { clearTimeout(timer); }
  if (r.error) { if (r.error == "signed_out" && a != "in") leave(); throw { code: r.error }; }
  return r;
}
let hush; function say(t) { const e = $("#say"); e.textContent = t; e.classList.add("on"); clearTimeout(hush); hush = setTimeout(() => e.classList.remove("on"), 4200); }
const fail = (e) => { if (!e?.code) console.error(e); say(WORDS[e?.code] ?? "Something went wrong on our side. Try again."); };
/** Runs one thing at a time, and shows that the tapped button is working. */
async function wait(btn, f) { if (busy) return; busy = true; btn?.classList.add("wait"); try { await f(); } catch (e) { fail(e); } finally { busy = false; btn?.classList.remove("wait"); } }
function take(h) { me = h; st.pts = h.pts; keep.set("me", h); }
function leave() { hwForget(); token = null; me = null; keep.set("token", null); keep.set("me", null); st = { pts: 0 }; if (scr != "sign") show("sign"); }
/** Quietly gets the newest numbers, and redraws only if a main screen is still open. */
async function refresh() { try { const h = await call("home"); take(h); if (NAV.includes(scr) && !busy && !mo) same(); } catch {} }

/* ---- what the screens need ---- */
const QUICK = [10, 20, 50], NAME = Object.fromEntries([...ET, ...MT].map(([k, t]) => [k, t])), LONG = new Map(MT.map((t) => [t[2], t[0]]));
const tops = (s) => (s.src == "new" ? MT.filter((t) => t[2]) : s.subj == "m" ? MT : s.subj == "e" ? ET : [...ET, ...MT]), choice = (s) => ({ src: s.src, exam: s.exam, subj: s.src == "new" ? "m" : s.subj, topics: s.topics, level: s.level, n: s.n });
const few = (n, w) => `${fmt(n)} ${w}${n == 1 ? "" : "s"}`, list = (a) => (a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " and " + a.at(-1)), pct = (t) => Math.round(t.r / t.n * 100);
const today = () => new Date(Date.now() + 6 * 36e5).toISOString().slice(0, 10), cents = (c) => (c < 100 ? c + "c" : usd(c));
const SLIPS = [["unknown", "Didn't know it"], ["silly", "Silly mistake"], ["time", "Ran out of time"], ["guess", "Guessed"]];
/** How many questions fit a choice. New maths never runs out. */
function matches(s) {
  const has = (k, l) => (!s.topics.length || s.topics.includes(k)) && (s.level == "mixed" || l == s.level), sum = (T, f) => T.reduce((a, [k, n]) => a + (f(...k.split("|")) ? n : 0), 0);
  return s.src == "new" ? sum(SUPPLY.new, (t, l) => has(LONG.get(t), l)) : sum(SUPPLY.past, (e, k, l) => (s.exam == "both" || e == s.exam) && (s.subj == "b" || isMaths(k) == (s.subj == "m")) && has(k, l));
}
function matchText(s) { const m = matches(s); return !m ? "No questions like this. Try another level or chapter." : s.src == "new" ? "IBA-style maths, with new numbers every time." : s.n > m ? `Only ${few(m, "question")} fit this, so you get all of them.` : `${few(m, "past question")} fit this. New ones come first.`; }
/** What the next question of the day pays, the same rule as on the server. */
const rateNow = () => { const n = me.day.n + 1; return me.day.n && me.day.correct < me.day.n * .4 ? 1 : n <= 50 ? 1 : n <= 100 ? 1.1 : n <= 200 ? 1.25 : n <= 300 ? 1.5 : 1; };
/** The next mark in the day: the number, and what it gives. */
const nextGoal = () => { const n = me.day.n, g = [20, 100, 200, 300].find((x) => n < x); return !g ? [0, "questions today, every bonus done"] : [g, `of ${g} ${g == 20 ? (me.streak ? "to keep your streak" : "to start a streak") : "for a $1 bonus"}`]; };
const moreText = () => { const [g, t] = nextGoal(); return g ? `${few(g - me.day.n, "more question")} ${t.replace(/^of \d+ /, "")}` : "Every question bonus is done for today"; };
const streakPay = () => { const n = me.streak, d = n < 7 ? 7 : n < 10 ? 10 : (Math.floor(n / 10) + 1) * 10; return `Day ${d} pays $${d == 7 ? 1 : d == 10 ? 2 : 5}`; };
const GRID = 'd="M5 5h4v4H5zM15 5h4v4h-4zM5 15h4v4H5zM15 15h4v4h-4z"';
const why = (q) => (q.w && !/^Close to/.test(q.w) ? `<b>What happened:</b> ${rich(cap(q.w)).replace(/\.?$/, ". ")}` : "") + rich(cap(q.x));
/** How many questions of a set have an answer. A skipped one has none yet. */
const answered = (s) => s.log.filter((x) => x != null).length;
/** The next question without an answer, going round to the first one after the last. */
const nextOpen = (s) => { for (let d = 1; d < s.total; d++) { const j = (s.i + d) % s.total; if (s.log[j] == null) return j; } return null; };
/** Where the button on the right goes. After an answer it finds the next open question. While reading old ones it goes one by one. */
const onward = (s) => (s.picked == null || s.fresh ? nextOpen(s) : s.i + 1 < s.total ? s.i + 1 : nextOpen(s));
/** The one thing to do now. */
function todo() {
  // Homework comes first when it is late or due within a day.
  const w = hwOpen()[0]; if (w && Date.parse(w.due) - Date.now() < 864e5) return [w.title, `Homework, ${hwLate(w) ? "was due" : "due"} ${dueText(w.due)}`, "hw", w.id];
  if (me.open) return ["Carry on with your set", `${me.open.done} of ${me.open.n} done.`, "open"];
  if (me.redo) return [`${few(me.redo, "mistake")} to redo`, "They come back until they stick.", "redo"];
  if (me.focus.kind == "weak") return [`Work on ${list(me.focus.topics.slice(0, 2).map((k) => NAME[k]))}`, "15 questions on your weakest chapters.", "weak"];
  return ["Start with 5 questions", "Real IBA questions, to warm up.", "random"];
}
/** 754000 becomes 12:34, and 1:12:34 from one hour. */
const mmss = (ms) => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), p = (x) => String(x).padStart(2, "0"); return h ? `${h}:${p(Math.floor(s / 60) % 60)}:${p(s % 60)}` : `${Math.floor(s / 60)}:${p(s % 60)}`; };
/* The set's time limit. The clock runs only while a question is open. */
const PACE = 75, PACES = [["Relaxed", 150], ["Steady", 75], ["Fast", 45]];
const clock = {
  left: 0, all: 1, from: null, beat: null, set: null,
  now() { return Math.max(0, this.left - (this.from == null ? 0 : Date.now() - this.from)); },
  load(set, left, secs) { this.halt(); const old = keep.get("clock"); Object.assign(this, { set, all: secs * 1000, left: old?.set == set ? Math.min(left, old.left) : left }); },
  go() { if (this.from != null) return; this.from = Date.now(); this.beat = setInterval(() => this.tick(), 200); this.tick(); },
  halt() { if (this.from == null) return; this.left = this.now(); this.from = null; clearInterval(this.beat); this.save(); this.draw(); },
  save() { keep.set("clock", { set: this.set, left: this.now() }); },
  get low() { return this.now() <= Math.max(10000, Math.min(60000, this.all * .15)); },
  draw() { const e = $(".clk", live.lastElementChild); if (!e) return; const t = mmss(this.now()), b = $("b", e); if (b.textContent != t) b.textContent = t; e.classList.toggle("low", this.low); e.classList.toggle("off", this.from == null); },
  tick() {
    if (scr != "play") return this.halt();
    const s = Math.ceil(this.now() / 1000); if (s != this.last) { this.last = s; if (s <= 5 && s > 0) thump(210, 150, .07, .12); if (s % 5 == 0) this.save(); }
    this.draw(); if (!this.now()) timeUp();
  },
};
addEventListener("pagehide", () => clock.from != null && clock.save());
const clk = () => `<div class="clk ${clock.low ? "low" : ""} ${clock.from == null ? "off" : ""}" data-t="clk" role="timer" aria-label="Time left">${ic("clock")}<b>${mmss(clock.now())}</b></div>`;
const start = (t = "Start") => `<span class="go">${ic("play")}${t}</span>`;

const V = {
  boot: () => `<div class="boot"><div>${badge(4)}</div></div>`,
  sign: (s) => { const a = (l, c, x, y, w) => `<svg viewBox="-51 -51 102 102" style="left:${x}%;top:${y}%;width:${w}%" aria-hidden="true"><path d="${SHP[l]}" fill="${c}"/></svg>`; return `<form class="v s-sign" data-form="sign"><div class="art">${a(5, U, -13, -14, 68)}${a(4, R, 44, 20, 72)}${a(3, G, 4, 55, 40)}</div><h1 style="font-size:50px;letter-spacing:-.05em;line-height:.95;margin:6px 4px">Super Shiny<br>Mentorship</h1><input class="inp" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="WhatsApp number" aria-label="WhatsApp number" value="${esc(s.phone ?? "")}"><input class="inp" name="code" inputmode="numeric" autocomplete="one-time-code" maxlength="9" placeholder="6-digit code" aria-label="6-digit code"><button class="btn" data-m="card">Sign in</button><p class="less">Rajin sends your code on WhatsApp. <a href="privacy/" style="color:inherit">Privacy</a></p></form>`; },
  setup: (s) => `<form class="v s-setup" data-form="setup"><h2 style="font-size:34px;margin:0 4px">${me.nick ? "Your name here" : "What should we call you?"}</h2><input class="inp" name="nick" maxlength="16" autocomplete="off" placeholder="Name on the leaderboard" aria-label="Name on the leaderboard" value="${esc(s.f.nick)}"><p class="mu" style="font-size:16px;padding:0 4px">The other students see this name and what you earn.</p>${me.nick ? "" : bl("rule", "g", `<h3>You earn dollars here</h3><p style="margin-top:6px">Each right answer pays 5, 10 or 20 cents. It is play money, so it can't be cashed out.</p>`)}<div class="grow"></div><button class="btn" data-m="card" ${s.f.nick.trim().length > 1 ? "" : "disabled"}>${me.nick ? "Save" : "Start"}</button>${me.nick ? `<div class="two"><button type="button" class="btn q" data-go="me">Back</button><button type="button" class="btn q" data-act="out">Sign out</button></div>` : ""}</form>`,
  today: () => {
    const [h, p, act, id] = todo(), D = me.day, [goal, why_] = nextGoal(), B = me.board, i = B.findIndex((x) => x.me), up = B[i - 1], rate = rateNow(), H = hwOpen();
    return `<div class="v n s-today">${hud(st)}${bt("card", "u", `<h2>${esc(cap(h))}</h2><p style="margin-top:8px">${p}</p>${start(act == "open" || act == "hw" && hwOpen()[0].done ? "Carry on" : "Start")}`, `${act == "hw" ? `data-hw="${id}"` : `data-act="${act}"`} style="flex:1.1"`)}<div class="two" style="flex:.9">${bl("day", "g", `<span class="big" style="--f:60px">${fmt(D.n)}</span><span class="s" style="margin:6px 0 auto">${why_}</span>${track(goal ? D.n / goal : 1)}`)}${bl("cash", "w", `<span class="big" style="--f:${usd(D.points).length > 6 ? 36 : 44}px">${usd(D.points)}</span><span class="s" style="margin-top:6px">earned today</span><span style="margin-top:auto;font-weight:600;font-size:16px;line-height:1.25">${rate > 1 ? `Right answers pay ${Math.round(rate * 100 - 100)}% extra` : D.n < 50 ? "Pay goes up after 50 questions" : D.n > 300 ? "All day bonuses done" : "Get above 40% right for higher pay"}</span>`)}</div>${bt("hw", !H.length ? "d" : H.some(hwLate) ? "r" : "w", `<h3>Homework</h3><p>${H.length ? H.some(hwLate) ? `${H.length} to do, ${H.filter(hwLate).length} late` : `${H.length} to do, due ${dueText(H[0].due).split(",")[0]}` : "Nothing due"}</p>`, `data-go="hwlist"`)}<div class="two rs">${bt("rank", "d", `<h3>#${B[i].r} this week</h3><p>${up ? `${usd(up.p - B[i].p + 1)} to pass ${esc(up.n)}` : B[i].p ? "You are leading" : "Earn to join the race"}</p>`, `data-go="ranks"`)}${bl("days", "d", `<h3>${me.streak ? `${few(me.streak, "day")} in a row` : "No streak yet"}</h3><p>${streakPay()}</p><div class="dots">${me.week.map((x) => `<b class="${x.n >= 20 ? "" : "o"}"></b>`).join("")}</div>`)}</div></div>${nav("today")}`;
  },
  practice: (s) => {
    const row = `style="flex-direction:row;align-items:center;gap:12px;padding:14px 20px;border-radius:24px"`, l = me.last, w = me.focus.kind == "weak", P = me.papers, done = P.reduce((a, x) => a + x.done, 0), all = P.reduce((a, x) => a + x.n, 0), soon = (k, t) => bl(k, "d", `<h3>${t}</h3><p style="margin-top:auto">Coming soon</p>`, `style="padding:14px 18px;border-radius:24px;opacity:.62"`);
    return `<div class="v n s-practice">${hud(s)}<h1 class="title" style="margin:0 4px">Practice</h1>${bt("card", "u", `<h2 style="font-size:44px;letter-spacing:-.045em">IBA past papers</h2><p style="margin:8px 0 14px">${done ? `${fmt(done)} of ${fmt(all)} questions right so far` : `${fmt(all)} real questions, BBA and MBA`}</p><div style="margin-top:auto">${track(done / all)}</div>`, `data-go="papers" style="flex:1.1"`)}<div class="two" style="flex:1.25">${bt("build", "g", `${ic("build")}<h2 style="margin-top:auto">Build a set</h2><p>Any chapter, any number</p>`, `data-go="build"`)}<div class="col">${me.redo ? bt("redo", "r", `<h3>Mistakes to redo</h3><p style="margin-top:auto">${me.redo} ready</p>`, `data-act="redo"`) : bl("redo", "d", `<h3>Mistakes to redo</h3><p style="margin-top:auto">${me.later ? `${me.later} on the way` : "None right now"}</p>`)}${bt("weak", "d", `<h3>${w ? "Weak" : "New"} chapters</h3><p style="margin-top:auto">15 questions</p>`, `data-act="weak"`)}</div></div><div class="two" style="flex:.55">${bt("sprint", "w", `<h3>Mental maths</h3><p style="margin-top:auto">60-second sprints</p>`, `data-go="sprints" style="padding:14px 18px;border-radius:24px"`)}${soon("vocab", "Vocab deck")}</div>${me.open ? bt("saved", "w", `<h3 style="flex:1">Carry on</h3><span class="s">${me.open.done} of ${me.open.n}</span>`, `data-act="open" ${row}`) : l?.n ? bt("saved", "d", `<h3 style="flex:1">Last set again</h3><span class="s">${l.n} questions</span>`, `data-act="again" ${row}`) : ""}</div>${nav("practice")}`;
  },
  papers: (s) => `<div class="v k s-papers"><div class="hud">${rnd("practice")}${seg("pe", [["BBA", "BBA"], ["MBA", "MBA"]], s.pe, "sm")}</div><h1 class="title" style="margin:2px 4px">Past papers</h1><div class="tops"><div class="plist">${me.papers.filter((x) => x.e == s.pe).map((x, i) => bt("p" + i, x.done == x.n ? "g" : "d", `<h3>${s.pe} ${x.y}</h3><p>${x.done ? `${x.done} of ${x.n} right` : few(x.n, "question")}</p><div>${track(x.done / x.n, x.done == x.n ? "" : "var(--g)")}</div>`, `data-paper="${esc(x.y)}"`)).join("")}</div></div><p class="less">${s.pe == "MBA" ? "English and maths. Some of these papers are not complete." : "English and maths questions only."}</p></div>${nav("practice", "dk")}`,
  time: (s) => {
    const { n, name } = s.plan, t = mmss(s.secs * 1000), each = Math.round(s.secs / n * 10) / 10;
    return `<div class="v k s-time"><div class="hud">${rnd(BACK.time)}</div><h1 class="title">Set your time</h1>${bl("card", "u nb tmb", `<p>${name}</p><div class="nr"><button class="rnd" data-tick="-1" aria-label="Less time">${ic("minus")}</button><b class="big" role="status" style="--f:${Math.min(84, Math.floor(390 / t.length))}px">${t}</b><button class="rnd" data-tick="1" aria-label="More time">${ic("plus")}</button></div><div class="qk">${PACES.map(([k, p]) => `<button class="${s.secs == n * p ? "on" : ""}" data-f="p${p}" data-pace="${p}" aria-pressed="${s.secs == n * p}">${k}</button>`).join("")}</div>`)}${bl("pace", "d", `<h3>${each} seconds a question</h3><p>Answers under 1.5 seconds don't earn anything.</p>`)}${bl("rule", "d", `<h3>When the time ends, the set ends</h3><p>The clock stops while you read an explanation.</p>`)}<button class="btn" data-m="go" data-act="go">Start</button></div>${nav("practice", "dk")}`;
  },
  build: (s) => `<div class="v k s-build"><div class="hud">${rnd("practice")}${s.src == "past" ? seg("exam", [["both", "All"], ["BBA", "BBA"], ["MBA", "MBA"]], s.exam, "sm") : ""}</div>${bl("build", "g nb", `<div class="nr"><button class="rnd" data-step="-1" aria-label="Fewer">${ic("minus")}</button><input class="num" inputmode="numeric" maxlength="3" placeholder="0" aria-label="Number of questions" value="${s.n || ""}"><button class="rnd" data-step="1" aria-label="More">${ic("plus")}</button></div><div class="qk">${QUICK.map((k) => `<button class="${s.n == k ? "on" : ""}" data-f="q${k}" data-set="n:${k}">${k}</button>`).join("")}</div>`)}${seg("src", [["past", "Past questions"], ["new", "New maths"]], s.src)}${s.src == "past" ? seg("subj", [["e", "English"], ["m", "Maths"], ["b", "Both"]], s.subj) : ""}${seg("level", [["mixed", "Mixed"], ["easy", "Easy"], ["medium", "Medium"], ["hard", "Hard"]], s.level)}<div class="tops"><div class="chips"><button class="chip ${s.topics.length ? "" : "on"}" data-f="t-all" data-topic="all" aria-pressed="${!s.topics.length}">All chapters</button>${tops(s).map(([k, t]) => `<button class="chip ${s.topics.includes(k) ? "on" : ""}" data-f="t-${k}" data-topic="${k}" aria-pressed="${s.topics.includes(k)}">${cap(t)}</button>`).join("")}</div></div><p class="less" data-less>${matchText(s)}</p><button class="btn" data-m="card" data-act="build" ${s.n > 0 && matches(s) ? "" : "disabled"}>Next, set the time</button></div>${nav("practice", "dk")}`,
  play: (s) => {
    const q = s.qs[s.i], p = s.picked, n = s.total, bare = q.q.replace(/<\/?\w+>/g, ""), z = bare.length, f = q.pg ? 19 : z < 70 ? 30 : z < 130 ? 25 : z < 220 ? 21 : z < 340 ? 18 : 16, sm = short(q), to = onward(s), A = "ABCDE", note = s.won ?? "", ok = p == q.a;
    const ex = p == null ? "" : `<div class="ex">${why(q)}${q.pg ? `<details class="psgx"><summary>Read the passage again</summary><p>${rich(q.pg)}</p></details>` : ""}<button class="flag" data-act="flag" ${q.told ? "disabled" : ""}>${q.told ? "Thank you. Rajin will check it." : "Something is wrong here"}</button></div>`;
    const slip = p == null || ok ? "" : `<div class="slip" role="group" aria-label="What went wrong?">${SLIPS.map(([k, t]) => `<button class="${q.slip == k ? "on" : ""}" data-f="s-${k}" data-slip="${k}" aria-pressed="${q.slip == k}">${t}</button>`).join("")}</div>`;
    return `<div class="v s-play s-mock s-prac"><div class="hud"><span>${rnd("practice", "x")}<button class="rnum" data-act="map" data-t="who" aria-label="All questions">${s.i + 1} of ${n}${ic("today").replace(/d="[^"]+"/, GRID)}</button></span>${clk()}</div><div class="rw mu"><span class="runs">${q.l ?? "New numbers"}${s.run > 1 ? `<b>${s.run} in a row</b>` : ""}</span>${pill(s)}</div>${bl("card", `d qc ${p == null ? "" : "sh"} ${q.pg && p == null ? "lng" : ""}`, `${q.pg && p == null ? `<div class="pas" tabindex="0">${rich(q.pg)}</div>` : ""}${q.h && p == null ? `<p class="dir">${rich(q.h)}</p>` : ""}<p class="qt" data-t="q${s.i}" style="--f:${f}px">${rich(q.q)}</p>`)}${p == null ? `<div class="opts ${sm ? "og" : ""}" style="--o:${Math.max(16, Math.min(25, Math.floor(200 / word(q.o))))}px">${q.o.map((t, i) => bt("o" + i, "d opt", `<em>${A[i]}</em><span>${rich(t)}</span>`, `data-pick="${i}"`)).join("")}</div>` : ok ? bl("o" + q.a, "g ans", `<h2>Right${s.base ? `, plus ${cents(s.base)}` : ""}</h2><p class="av">${note || `${A[q.a]}, ${rich(q.o[q.a])}`}</p>${ex}`) : `<div class="two pr ${sm ? "" : "lg"}" style="--o:${word([q.o[p], q.o[q.a]]) > 9 ? 16 : 19}px">${bl("o" + p, "r", `<small>You chose ${A[p]}</small><span>${rich(q.o[p])}</span>`)}${bl("o" + q.a, "g", `<small>It is ${A[q.a]}</small><span>${rich(q.o[q.a])}</span>`)}</div>${bl("panel", "d ans", `<h2>${s.base ? `Plus ${cents(s.base)} for effort` : "What went wrong?"}</h2>${note ? `<p class="av">${note}</p>` : ""}${slip}${ex}`)}`}<div class="two ft"><button class="btn q" data-act="to" data-i="${s.i - 1}" ${s.i ? "" : "disabled"}>Back</button>${p == null ? `<button class="btn" data-act="skip" data-i="${to}" ${to == null ? "disabled" : ""}>Skip</button>` : `<button class="btn" data-act="next">${to == null ? "Your result" : "Next"}</button>`}</div></div>`;
  },
  pmap: (s) => `<div class="v s-map"><div class="hud"><h1 class="title">${answered(s)} of ${s.total}</h1>${clk()}</div><div class="tops"><div class="cells">${rep(s.total, (i) => { const g = s.log[i]; return `<button class="${g == null ? "" : g ? "k-r" : "k-w"} ${i == s.i ? "me" : ""}" data-act="to" data-i="${i}" aria-label="Question ${i + 1}, ${g == null ? "open" : g ? "right" : "wrong"}" ${g == null && !s.qs[i] ? "disabled" : ""}>${i + 1}</button>`; })}</div></div><p class="less">Green is right, red is wrong, grey is open.</p><div class="two"><button class="btn q" data-go="practice">Leave</button><button class="btn" data-act="to" data-i="${s.i}">Carry on</button></div></div>`,

  done: (s) => {
    const n = s.total, log = s.log.filter((x) => x != null), a0 = log.length, r = s.log.filter(Boolean).length, bad = a0 - r, l = lv(s.pts), nx = L[l + 1], a = L[l].at, B = me.board, k = B.findIndex((x) => x.me), rank = B[k].r, past = rank < s.rank && B[k + 1], big = `${r} of ${n}`;
    return `<div class="v s-done">${hud(s)}${bl("panel", r / n >= .5 ? "g" : "u", `<span class="big" data-big style="--f:${Math.min(100, Math.floor(590 / big.length))}px">${big}</span><p style="margin-top:12px">${a0 < n ? `The time ended with ${n - a0} left.` : `You took ${mmss(clock.all - clock.left)} of ${mmss(clock.all)}.`} ${moreText()}.</p><div class="res ${n > 40 ? "lo" : n > 12 ? "sm" : ""}">${n <= 40 ? rep(n, (i) => `<b class="${log[i] ? "" : i < a0 ? "x" : "x o"}"></b>`) : `<b style="flex:${r}"></b><b class="x" style="flex:${n - r}"></b>`}</div>`, `style="flex:1.5"`)}<div class="two" style="flex:.8">${bl("gain", "w", `<span class="big" style="--f:${Math.min(46, Math.floor(260 / (usd(s.got).length + 1)))}px">+<i data-up="${s.got}">${usd(s.got)}</i></span><span class="s" style="margin-top:auto">${s.bonus ? `${usd(s.bonus)} from bonuses` : "earned"}</span>`)}${bl("rank", "d", `<span class="big" style="--f:50px">#${rank}</span><span class="s" style="margin-top:auto">${past ? `up from ${s.rank}, past ${esc(past.n)}` : "this week"}</span>`)}</div>${bl("lvl", "d", `<div style="display:flex;align-items:center;gap:14px"><div style="width:44px">${badge(l)}</div><div style="flex:1"><span style="font-weight:600;display:block;margin-bottom:8px">${nx ? `${usd(nx.at - s.pts)} more to ${nx.n}` : "You are On the List"}</span>${track(nx ? (s.pts - a) / (nx.at - a) : 1, L[l].c)}</div></div>`, `style="padding:15px 18px"`)}<div class="two">${bl("best", "d", `<h3>${s.best} in a row</h3><p>best run</p>`, `style="padding:14px 18px;border-radius:24px"`)}${bl("redo", bad ? "r" : "d", bad ? `<h3>${bad} to redo</h3><p>back tomorrow</p>` : `<h3>${r ? "All right" : "No answers"}</h3><p>nothing to redo</p>`, `style="padding:14px 18px;border-radius:24px"`)}</div><div class="two"><button class="btn q" data-go="today">Done</button><button class="btn" data-m="card" data-act="repeat">${s.kind == "paper" ? "More papers" : "Go again"}</button></div></div>`;
  },
  level: (s) => { const l = lv(s.pts); return `<div class="v lvl">${bl("panel", "fl", `<div class="hud" style="align-self:flex-end;color:#000"><b style="font-size:20px">${usd(s.pts)}</b></div>${badge(l, "#000").replace("<text", "<text style='fill:#fff'")}<p style="font-size:19px;opacity:1;font-weight:600">You reached</p><h2 style="margin-top:6px">${L[l].n}</h2><p style="margin:16px 0 auto">Everyone on the leaderboard sees your new badge.</p><button class="go" data-go="done">Keep going</button><button data-go="titles" style="min-height:52px;font-weight:600;margin-top:6px">See every title</button>`, `style="background-color:${L[l].c}"`)}</div>`; },
  ranks: () => {
    const B = me.board, i = B.findIndex((x) => x.me), my = B[i], up = B[i - 1], top = [2, 1, 3].map((r) => [r, B.find((x) => x.r == r && x.p > 0)]), rest = B.filter((x) => x.r > 3 || !x.p), H = { 1: [172, "g", 72], 2: [140, "u", 46], 3: [116, "r", 46] };
    const who = (x) => (x.me ? "you" : esc(x.n)), line = !my.p ? "Answer one question to join" : !up ? "You are first this week" : `${usd(up.p - my.p + 1)} to pass ${esc(up.n)}`;
    return `<div class="v n s-ranks"><div class="hud">${rnd("today")}${pill(st)}</div><div class="hud"><h1 class="title">This week</h1><span class="mu" style="font-size:15px">Starts again Saturday</span></div><div class="pod">${top.map(([r, x]) => bl("pod" + r, x ? (x.me ? "w" : H[r][1]) : "d", `<span class="big" style="--f:${H[r][2]}px">${r}</span><small style="overflow-wrap:anywhere">${x ? `${who(x)}<br>${usd(x.p)}` : "Still open"}</small>`, `style="--h:${H[r][0]}px"`)).join("")}</div>${bl("up", me.up?.me ? "w" : "d", me.up ? `<span style="font-weight:600;flex:1">${me.up.me ? "You are" : esc(me.up.n) + " is"} most improved</span><b style="font-size:20px">+${me.up.by}%</b>` : `<span style="font-weight:600;flex:1">Most improved</span><span class="s" style="font-size:14px;text-align:right">20 questions in two weeks</span>`, `style="flex-direction:row;align-items:center;gap:12px;padding:13px 18px;border-radius:22px;flex:none"`)}<div class="tops"><div class="list">${rest.map((x, k) => { const l = lv(x.pts); return bl("rk" + k, `rk ${x.me ? "w" : "d"}`, `<span class="pl">${x.p ? x.r : ""}</span>${badge(l, x.me ? "#000" : undefined).replace("<text", x.me ? "<text style='fill:#fff'" : "<text")}<span>${who(x)}<small>${L[l].n}</small></span><span class="p">${usd(x.p)}</span>`); }).join("")}</div></div>${bt("card", "u", `<h3>${line}</h3>${start("Practise now")}`, `data-act="weak" style="flex:none;gap:14px"`)}</div>${nav("today")}`;
  },
  titles: (s) => { const now = lv(s.pts); return `<div class="v k s-titles"><div class="hud">${rnd("me")}${pill(s)}</div><h1 class="title" style="margin:2px 4px 4px">From Broke to On the List</h1>${[7, 6, 5, 4, 3, 2, 1, 0].map((l) => bl("t" + l, `tl ${l == now ? "now" : l > now ? "d lk" : "d"}`, `${badge(l, l == now ? "#000" : l > now ? "#3A3A3A" : undefined).replace("<text", l >= now ? `<text style='fill:${l == now ? "#fff" : "#A6A6A6"}'` : "<text")}<span>${L[l].n}</span><small>${l == now ? "You are here" : l < now ? "Done" : "$" + fmt(L[l].at / 100)}</small>`, l == now ? `style="background-color:${L[l].c}"` : "")).join("")}</div>${nav("me", "dk")}`; },
  me: (s) => {
    const l = lv(s.pts), nx = L[l + 1], days = me.week.filter((d) => d.n).length, top = Math.max(1, ...me.week.map((d) => d.n)), K = me.topics.filter((t) => t.n >= 8).sort((a, b) => pct(b) - pct(a)), low = K.at(-1), T = K.length > 6 ? [...K.slice(0, 3), ...K.slice(-3)] : K, wd = (d) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(d).getUTCDay()];
    return `<div class="v n s-me">${bt("t" + l, "", `<div style="display:flex;gap:16px;align-items:center"><div style="width:96px;flex:none">${badge(l, "#000").replace("<text", "<text style='fill:#fff'")}</div><div style="flex:1;min-width:0"><span class="big" style="--f:44px;display:block">${usd(s.pts)}</span><h3 style="margin:4px 0 10px">${L[l].n}</h3>${track(nx ? (s.pts - L[l].at) / (nx.at - L[l].at) : 1)}<p style="margin-top:8px;font-weight:600">${nx ? `${usd(nx.at - s.pts)} to ${nx.n}` : "The highest title"}</p></div></div>`, `data-go="titles" style="background-color:${L[l].c}"`)}${bl("day", "d", `<h3>${days ? `You practised ${few(days, "day")} out of 7` : "Your week starts here"}</h3><div class="wk" role="img" aria-label="Questions each day: ${me.week.map((x) => `${wd(x.d)} ${x.n}`).join(", ")}">${me.week.map((x) => `<div>${x.n}<b style="--h:${x.n ? Math.max(6, Math.round(x.n / top * 63)) : 4}px${x.n ? "" : ";background:var(--d2)"}"></b>${wd(x.d)}</div>`).join("")}</div>`)}${bl("weak", "d", K.length ? `<h3 style="margin-bottom:6px">${pct(low) < 80 ? `${cap(NAME[low.k])} needs you most` : "Every chapter so far is above 80%"}</h3>${T.map((t) => `<div class="tb"><span>${cap(NAME[t.k])}</span>${track(pct(t) / 100, pct(t) >= 70 ? G : pct(t) >= 46 ? U : R)}<span>${pct(t)}%</span></div>`).join("")}<p style="margin-top:auto;padding-top:8px;font-size:14px;color:var(--mu)">Right answers, from your last 20 in each chapter.</p>` : `<h3>Your chapters show up here</h3><p style="margin-top:8px">Answer 8 questions in a chapter to see how you do in it.</p>`, `style="flex:1"`)}<div class="two"><button class="btn q" style="min-height:50px;font-size:16px" data-act="sound">${on ? "Sound is on" : "Sound is off"}</button><button class="btn q" style="min-height:50px;font-size:16px" data-act="details">My details</button></div></div>${nav("me")}`;
  },
  classes: (s) => soonPage(s, "classes", "Classes", "g", "Your classes will open here", "Notes, slides and a 5-question check for every class."),
  mocks: (s) => soonPage(s, "mocks", "Mocks", "r", "Your mocks will open here", "Full IBA-style mocks in English and maths, with a report after each one."),
};
const soonPage = (s, k, t, c, h, p) => `<div class="v n s-soon">${hud(s)}<h1 class="title" style="margin:2px 4px">${t}</h1>${bl("card", c, `<h2 style="font-size:46px;letter-spacing:-.045em">${h}</h2><p style="margin-top:auto;font-size:18px">${p}</p>`, `style="flex:1"`)}${bt("weak", "d", `<h3>Practise while you wait</h3>${start("Start")}`, `data-act="weak" style="gap:16px"`)}</div>${nav(k)}`;

/* ---- a set ---- */
/** Every set starts here: the student sets the time first. */
function choose(kind) {
  const m = kind == "build" ? matches(st) : 0, n = kind == "build" ? (st.src == "new" ? st.n : Math.min(st.n, m)) : kind == "weak" ? 15 : kind == "redo" ? Math.min(20, me.redo) : kind == "paper" ? st.paper.n : 5;
  st.plan = { kind, n, name: kind == "weak" ? `15 questions on ${me.focus.kind == "new" ? "new" : "your weak"} chapters` : kind == "redo" ? `${few(n, "mistake")} to redo` : kind == "random" ? "5 real IBA questions" : kind == "paper" ? `IBA ${st.pe} ${st.paper.y}, ${few(n, "question")}` : few(n, "question") };
  st.secs = Math.round(n * (keep.get("pace") ?? PACE)); BACK.time = scr; show("time", 560);
}
/** A step the student can feel: half a minute on short sets, more on long ones. */
function nudge(way) { const s = st.secs, n = st.plan.n, step = n < 4 ? 5 : s + way < 300 ? 30 : s + way < 1800 ? 60 : s + way < 7200 ? 300 : 600; st.secs = Math.max(Math.ceil(n * 5), Math.min(n * 200, way > 0 ? (Math.floor(s / step) + 1) * step : (Math.ceil(s / step) - 1) * step)); }
async function begin(kind, btn) {
  await wait(btn, async () => {
    const ask = kind == "build" ? choice(st) : null, x = kind == "open" ? await call("open", { set: me.open.id }) : await call("start", { kind, pace: keep.get("pace") ?? PACE, ...(kind == "build" ? { ask } : kind == "paper" ? { exam: st.pe, year: st.paper.y } : {}) });
    const qs = []; x.qs.forEach((q, k) => (qs[x.done + k] = q));
    Object.assign(st, { set: x.id, total: x.n, qs, i: x.done, log: x.log ?? [], run: x.run ?? 0, best: x.best ?? 0, got: x.got ?? 0, bonus: x.bonus ?? 0, won: null, picked: null, fresh: false, known: x.done + x.qs.length, extra: 0, base: 0, from: st.pts, rank: me.board.find((b) => b.me).r, kind: kind == "open" ? "random" : kind, ask, end: null });
    clock.load(x.id, x.left, x.secs); st.mark = clock.left; show("play", 600); clock.go();
  });
}
let loading = null;
/** Keeps the next questions ready, so tapping next never waits on good internet. */
function ahead() {
  if (loading || st.known >= st.total || st.known > st.i + 8) return loading ?? Promise.resolve();
  const set = st.set; return (loading = call("more", { set, from: st.known }, 1).then((r) => { if (st.set != set) return; r.qs.forEach((q, j) => (st.qs[r.from + j] = q)); st.known = r.from + r.qs.length; }).finally(() => (loading = null)));
}
/** Opens any question of the set: the next one, one that was skipped, or an old one to read again. The clock runs only on open ones. */
async function open(j, btn) {
  if (busy) return; thump(110, 80, .08); const left_ = st.log[j] == null;
  if (left_ && !clock.now()) return timeUp();
  if (!st.qs[j]) { await wait(btn, async () => { if (!left_) st.qs[j] = await call("look", { set: st.set, i: j }, 1); else { await ahead(); if (!st.qs[j]) throw { code: "far" }; } }); if (!st.qs[j]) return; }
  if (!left_) clock.halt();
  Object.assign(st, { i: j, picked: left_ ? null : st.qs[j].p, fresh: false, won: null, extra: 0, base: 0 }); show("play", 380); if (left_) clock.go(); ahead().catch(() => {});
}
/** The time is over: the set ends here. What was not reached is not counted as wrong. */
async function timeUp() {
  if (busy) return; busy = true; clock.halt(); clock.left = 0; mo?.stop(); thump(160, 45, .6, .3); buzz([60, 60, 120]); live.lastElementChild.style.pointerEvents = "none";
  try { await call("finish", { set: st.set }, 2); take(await call("home", {}, 1)); } catch (e) { fail(e); } finally { busy = false; }
  if (scr == "play") show(lv(st.pts) > lv(st.from) ? "level" : "done", 620);
}
const nap = (ms) => new Promise((r) => setTimeout(r, ms));
async function pick(i, btn) {
  if (st.picked != null || busy) return; busy = true; const q = st.qs[st.i], h = live.lastElementChild, was = st.pts, t0 = performance.now(), B = $$(".opt", h);
  const had = clock.now(); if (!had) { busy = false; return timeUp(); } clock.halt(); const spent = Math.max(0, Math.round((st.mark ?? had) - had));
  mo?.stop(); btn.classList.add("pk", "wait"); thump(120, 90, .07); buzz(8); let r;
  // If the first try got through but its reply was lost, the server gives the same result again.
  try { r = await call("answer", { set: st.set, k: q.k, pick: i, ms: spent }, 1); } catch (e) { busy = false; btn.classList.remove("pk", "wait"); fail(e); if (["no_set", "wrong_place", "time_up"].includes(e.code)) { show("practice"); refresh(); } else if (scr == "play") clock.go(); return; }
  btn.classList.remove("wait"); if (r.pick != i) { btn.classList.remove("pk"); i = r.pick; btn = B[i]; }
  Object.assign(q, { a: r.a, w: r.w, x: r.x, p: r.pick, i: r.i }); st.mark = clock.left; st.fresh = true; st.log[st.i] = r.ok; st.run = r.run; st.best = Math.max(st.best, r.run); st.got += r.add; st.bonus += r.add - r.base; st.pts = r.total; st.extra = r.extra; st.base = r.base; me.pts = r.total; me.day = { ...me.day, ...r.day };
  st.won = [r.fast ? "Too fast to count. Read it first." : r.again && r.ok ? "You had this one right before, so it doesn't pay again." : "", ...r.bonus.map((g) => `${usd(g.v)} bonus: ${g.k == "n" ? `${g.at} questions today` : g.k == "streak" ? `${g.at} days in a row` : `$${g.at} earned today`}.`)].filter(Boolean).join(" ") || null;
  if (answered(st) >= st.total) st.end = call("home", {}, 1).then(take); else ahead().catch(() => {});
  await nap(Math.max(0, 110 - (performance.now() - t0))); if (live.lastElementChild != h) { busy = false; return; }
  /* the verdict lands on the block, then the block opens into the explanation */
  [...new Set([i, r.a])].forEach((k) => { const e = B[k], from = getComputedStyle(e).backgroundColor; e.classList.remove("pk"); e.classList.add(k == r.a ? "ok" : "no"); an(e, [{ backgroundColor: from }, { backgroundColor: getComputedStyle(e).backgroundColor }], 180); });
  if (r.ok) { an(btn, [{ scale: "1" }, { scale: "1.05", offset: .4 }, { scale: "1" }], 300); thump(170 * 2 ** (Math.min(st.run, 12) / 12), 75, .26, .24); buzz(r.extra ? [20, 40, 40] : 16); if (r.extra) { thump(90, 36, .6, .32, .12); flood(btn); } }
  else { an(btn, [{ translate: "0" }, { translate: "-7px", offset: .25 }, { translate: "5px", offset: .6 }, { translate: "0" }], 300); thump(92, 60, .18, .14); }
  const s = box(btn); await nap(r.extra ? 460 : 300); busy = false; if (live.lastElementChild != h) return;
  st.picked = i; const n = show("play", 480), num = $(".pts span", n); if (!r.add) return; num.textContent = usd(was);
  fly(n, s, "+" + cents(r.add), () => { count(num, was, st.pts, 350); an($(".pts", n), [{ scale: "1" }, { scale: "1.16", offset: .35 }, { scale: "1" }], 320); });
}
async function next(btn) {
  if (busy) return; const j = onward(st); if (j != null) return open(j, btn); thump(110, 80, .08);
  return wait(btn, async () => { try { await st.end; } catch { await call("home", {}, 1).then(take); } show(lv(st.pts) > lv(st.from) ? "level" : "done", 620); });
}
/** Closing a set keeps it. It waits on the practice screen. */
function close() { clock.halt(); const done = answered(st); if (done && done < st.total) me.open = { id: st.set, n: st.total, done }; else if (done) me.open = null; show("practice"); refresh(); }

/* ---- moving around ---- */
const BACK = { hwlist: "today", hw: "hwlist", hwmap: "hw", hwdone: "hwlist", sprints: "practice", sprint: "sprints", spdone: "sprints", play: "practice", pmap: "play", time: "practice", build: "practice", done: "today", level: "done", titles: "me", practice: "today", papers: "practice", classes: "today", mocks: "today", ranks: "today", me: "today", setup: "me" };
/** The phone's back button goes one screen back instead of leaving the site. */
function trail() { $("#say").classList.remove("on"); if (BACK[scr] && !(scr == "setup" && !me.nick) && !history.state?.in) history.pushState({ in: 1 }, ""); }
addEventListener("popstate", () => { if (scr == "hw") hwBack(); else if (scr == "hwmap") hwAt(st.hw.i); else if (scr == "play") close(); else if (scr == "pmap") open(st.i); else if (BACK[scr] && !(scr == "setup" && !me.nick)) show(BACK[scr]); else if (scr == "today") history.back(); });
function go(to) {
  if (to == scr) return; if (scr == "hw") return hwBack(); if (scr == "sprint") spr = null; if (scr == "play" || scr == "pmap") return close();
  if (to == "build" && scr == "practice") Object.assign(st, { src: "past", exam: "both", subj: "b", topics: [], level: "mixed", n: 10 });
  if (to == "papers") st.pe ??= "BBA";
  show(to); if (["today", "ranks", "hwlist"].includes(to)) refresh();
}
function details() { st.f = { nick: me.nick ?? "" }; show("setup"); }
const enter = () => (me.nick ? show("today", scr == "boot" ? 0 : 560) : (st.f = { nick: me.nick ?? "" }, show("setup")));

live.addEventListener("submit", (e) => {
  e.preventDefault(); const f = e.target, b = $(".btn", f), val = (n) => f.elements[n].value; document.activeElement?.blur();
  if (f.dataset.form == "sign") wait(b, async () => { st.phone = val("phone"); const r = await call("in", { phone: val("phone"), code: val("code") }); token = r.token; keep.set("token", token); take(r.me); thump(150, 60, .3, .2); enter(); });
  else wait(b, async () => { take(await call("setup", { nick: val("nick") })); thump(150, 60, .3, .2); show("today", 560); });
});
live.addEventListener("input", (e) => {
  if (e.target.name == "nick") { st.f.nick = e.target.value; $(".btn", live.lastElementChild).disabled = !(st.f.nick.trim().length > 1); return; }
  if (!e.target.matches(".num")) return; const v = e.target.value.replace(/[০-৯]/g, (d) => d.charCodeAt(0) - 0x9e6).replace(/\D/g, ""); e.target.value = v; st.n = v === "" ? 0 : Math.max(1, +v); const h = live.lastElementChild;
  $$(".qk button", h).forEach((b) => b.classList.toggle("on", b.dataset.set == "n:" + st.n)); $("[data-less]", h).textContent = matchText(st); $('[data-act="build"]', h).disabled = !st.n || !matches(st);
});
live.addEventListener("keydown", (e) => { if (e.key == "Enter" && e.target.matches(".num")) e.target.blur(); });
/* On a computer: A to D or 1 to 4 answers, Enter moves on. */
addEventListener("keydown", (e) => { if (scr != "play" || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; const h = live.lastElementChild, k = "abcde".indexOf(e.key.toLowerCase()), i = k >= 0 ? k : "12345".indexOf(e.key); if (st.picked == null && i >= 0 && e.key.length == 1) $(`[data-pick="${i}"]`, h)?.click(); else if (st.picked != null && e.key == "Enter" && document.activeElement?.tagName != "BUTTON") $('[data-act="next"]', h)?.click(); });
live.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b || b.disabled) return; const d = b.dataset;
  if (moreClick(d, b)) return;
  if (d.pick != null) return pick(+d.pick, b);
  if (d.slip) { const q = st.qs[st.i], v = d.slip; if (q.slip == v) return; q.slip = v; thump(125, 85, .07); $$("[data-slip]", b.parentElement).forEach((x) => { x.classList.toggle("on", x == b); x.setAttribute("aria-pressed", x == b); }); return void call("slip", { set: st.set, i: q.i ?? st.i, why: v }, 1).catch(fail); }
  if (d.paper) { if (busy) return; thump(110, 70, .1); st.paper = me.papers.find((x) => x.e == st.pe && x.y == d.paper); return choose("paper"); }
  if (d.pickf) { const [k, v] = d.pickf.split(":"); st.f[k] = v; thump(125, 85, .07); return same(); }
  if (d.step) { st.n = Math.max(1, Math.min(999, (st.n || 0) + +d.step * (st.n >= 50 && !(st.n == 50 && d.step < 0) ? 10 : st.n >= 10 && !(st.n == 10 && d.step < 0) ? 5 : 1))); thump(d.step > 0 ? 130 : 100, 80, .07); return same(); }
  if (d.tick) { nudge(+d.tick); thump(d.tick > 0 ? 130 : 100, 80, .07); return same(); }
  if (d.pace) { st.secs = st.plan.n * +d.pace; thump(125, 85, .07); return same(); }
  if (d.topic) { const T = tops(st).map((t) => t[0]); st.topics = d.topic == "all" ? [] : st.topics.includes(d.topic) ? st.topics.filter((x) => x != d.topic) : [...st.topics, d.topic]; if (st.topics.length == T.length) st.topics = []; thump(st.topics.includes(d.topic) ? 130 : 95, 80, .07); return same(); }
  if (d.set) { const [k, v] = d.set.split(":"); st[k] = k == "n" ? +v : v; if (k == "subj" || k == "src") st.topics = []; thump(125, 85, .07); return same(); }
  if (d.act) {
    if (d.act == "next") return next(b);
    if (d.act == "to") return open(+d.i, b);
    if (d.act == "skip") { if (!busy) call("pass", { set: st.set, k: st.qs[st.i].k }).catch(() => {}); return open(+d.i, b); }
    if (d.act == "map") { if (busy) return; thump(110, 80, .08); clock.halt(); return show("pmap", 420); }
    thump(110, 70, .1);
    if (d.act == "flag") { const q = st.qs[st.i]; return wait(b, async () => { await call("report", { set: st.set, i: q.i ?? st.i }, 1); q.told = 1; b.disabled = true; b.textContent = "Thank you. Rajin will check it."; }); }
    if (d.act == "sound") { on = !on; keep.set("sound", on); if (on) thump(150, 70, .2); return same(); }
    if (d.act == "details") return details();
    if (d.act == "out") return wait(b, async () => { await call("out"); leave(); });
    if (d.act == "go") { keep.set("pace", st.secs / st.plan.n); return begin(st.plan.kind, b); }
    if (d.act == "again") { Object.assign(st, me.last); return choose("build"); }
    if (d.act == "repeat" && st.kind == "paper") return go("papers");
    if (d.act == "repeat") return begin(st.kind == "redo" && !me.redo ? "random" : st.kind, b);
    return d.act == "open" ? begin("open", b) : choose(d.act);
  }
  if (d.go) { if (busy) return; thump(105, 80, .08); go(d.go); }
});
let wide = innerWidth; addEventListener("resize", () => { if (mo || document.activeElement?.matches("input") && innerWidth == wide) return; wide = innerWidth; fit(live.lastElementChild); });
document.addEventListener("visibilitychange", () => { if (!document.hidden && token && me && NAV.includes(scr)) refresh(); });

/* ---- homework ---- */
/** "today 9:00 pm", "tomorrow 9:00 pm" or "Fri 2 Jan, 9:00 pm", always in Dhaka time. */
function dueText(iso) {
  const z = { timeZone: "Asia/Dhaka" }, d = new Date(iso), day = (x) => x.toLocaleDateString("en-CA", z), gap = Math.round((Date.parse(day(d)) - Date.parse(day(new Date()))) / 864e5), at = d.toLocaleTimeString("en-US", { ...z, hour: "numeric", minute: "2-digit" }).replace(":00", "").toLowerCase();
  return gap == 0 ? `today ${at}` : gap == 1 ? `tomorrow ${at}` : gap == -1 ? `yesterday ${at}` : `${d.toLocaleDateString("en-GB", { ...z, weekday: "short", day: "numeric", month: "short" }).replace(",", "")}, ${at}`;
}
const hwOpen = () => me.homework.filter((x) => !x.finished), hwLate = (x) => Date.now() > Date.parse(x.due);
const hwDone = (H) => Object.keys(H.picks).length, hwSec = (H) => H.qs.map((q, i) => (H.finished ? H.picks[i] == q.a : H.picks[i] != null));
const slipRow = (cur) => `<div class="slip" role="group" aria-label="What went wrong?">${SLIPS.map(([k, t]) => `<button class="${cur == k ? "on" : ""}" data-f="s-${k}" data-slip="${k}" aria-pressed="${cur == k}">${t}</button>`).join("")}</div>`;
/** Time on the question in front of the student goes to that question, also when they come back to it. */
function hwStop() { const H = st.hw; if (!H || H.t0 == null) return; H.ms[H.i] = Math.round((H.ms[H.i] ?? 0) + Date.now() - H.t0); H.t0 = null; }
const hwGo = () => { if (st.hw && !st.hw.finished) st.hw.t0 = Date.now(); };
/** Answers are kept on this phone at once and on the server a moment later, so nothing is lost. */
let hwTimer; function hwKeep() { const H = st.hw; if (H.finished) return; keep.set("hw" + H.id, { picks: H.picks, ms: H.ms }); clearTimeout(hwTimer); hwTimer = setTimeout(() => hwSend(H).catch(() => {}), 900); }
/** Another student on this phone must not get these answers. */
function hwForget() { try { Object.keys(localStorage).filter((k) => /^men-hw\d+$/.test(k)).forEach((k) => localStorage.removeItem(k)); } catch {} }
const hwSend = (H) => (H.finished ? Promise.resolve() : call("hw_save", { id: H.id, picks: H.picks, ms: H.ms }, 1));
function hwLoad(h) { const mine = h.finished ? null : keep.get("hw" + h.id), picks = { ...h.picks }, ms = { ...h.ms }; if (mine && Object.keys(mine.picks).length >= Object.keys(picks).length) { Object.assign(picks, mine.picks); Object.assign(ms, mine.ms); } const first = h.qs.findIndex((_, i) => picks[i] == null); st.hw = { ...h, picks, ms, i: h.finished || first < 0 ? 0 : first, t0: null }; }
async function hwEnter(id, btn) { await wait(btn, async () => { hwLoad(await call("hw", { id }, 1)); show(st.hw.finished ? "hwdone" : "hw", 560); hwGo(); }); }
function hwAt(i) { if (busy) return; hwStop(); hwKeep(); st.hw.i = i; thump(110, 80, .08); show("hw", 380); hwGo(); }
function hwLeave() { hwStop(); hwKeep(); clearTimeout(hwTimer); hwSend(st.hw).then(refresh, () => {}); const x = me.homework.find((y) => y.id == st.hw.id); if (x && !x.finished) x.done = hwDone(st.hw); show("hwlist"); }
async function hwHand(btn) { await wait(btn, async () => { hwStop(); clearTimeout(hwTimer); const H = st.hw, from = st.pts, h = await call("hw_done", { id: H.id, picks: H.picks, ms: H.ms }, 1); keep.set("hw" + H.id, null); hwLoad(h); st.hw.from = from; thump(150, 50, .4, .24); buzz([20, 40, 40]); try { take(await call("home", {}, 1)); } catch {} st.from = from; show("hwdone", 620); }); }

/* ---- mental maths ---- */
let spr = null;
const SPN = Object.fromEntries(SP), digits = (n) => String(n).length;
async function sprintGo(kind, btn) { await wait(btn, async () => { const x = await call("sprint", { kind }); spr = { ...x, i: 0, typed: [], miss: [], right: 0, text: "", end: null, lock: true, count: 3 }; show("sprint", 520); }); if (scr == "sprint" && spr && !spr.end) sprintCount(spr); }
function sprintCount(s) {
  if (spr != s || scr != "sprint") return; const h = live.lastElementChild, q = $("[data-q]", h);
  if (s.count) { q.textContent = s.count--; thump(130, 100, .1, .16); return void setTimeout(() => sprintCount(s), 700); }
  s.lock = false; s.end = Date.now() + 6e4; thump(220, 110, .2, .2); sprintDraw(); s.beat = setInterval(() => { if (spr != s || scr != "sprint") return clearInterval(s.beat); const t = Math.max(0, s.end - Date.now()), e = $(".clk", live.lastElementChild); $("b", e).textContent = Math.ceil(t / 1000); e.classList.toggle("low", t < 1e4); if (!t) { clearInterval(s.beat); sprintOver(); } }, 100);
}
function sprintDraw(bad) { const h = live.lastElementChild, x = sprintQ(spr.kind, spr.seed, spr.i); $("[data-q]", h).textContent = bad ? `${x.q} = ${x.a}` : x.q; const a = $("[data-a]", h); a.textContent = spr.text || " "; $("[data-right]", h).textContent = spr.right; $(".spq", h).classList.toggle("bad", !!bad); }
/** An answer counts as soon as it has all its digits. A wrong one shows the right answer for a moment. */
function sprintKey(k) {
  const s = spr; if (!s || s.lock || scr != "sprint") return; const x = sprintQ(s.kind, s.seed, s.i);
  if (k == "del") { s.text = s.text.slice(0, -1); return sprintDraw(); }
  if (k == "skip") { s.typed.push(null); s.miss.push(x); } else { s.text += k; sprintDraw(); if (s.text.length < digits(x.a)) return; const v = +s.text; s.typed.push(v); if (v == x.a) { s.right++; thump(190 * 2 ** (Math.min(s.right, 24) / 24), 110, .1, .16); buzz(8); s.i++; s.text = ""; an($(".spq", live.lastElementChild), [{ scale: "1.03" }, { scale: "1" }], 160); return sprintDraw(); } s.miss.push(x); }
  s.lock = true; thump(92, 60, .16, .14); buzz(20); sprintDraw(true); setTimeout(() => { s.i++; s.text = ""; if (spr != s || scr != "sprint" || s.over) return; s.lock = false; sprintDraw(); }, 750);
}
async function sprintOver() { const s = spr; if (s.over) return; s.over = s.lock = true; thump(160, 45, .5, .28); buzz([40, 50, 90]); $("[data-q]", live.lastElementChild).textContent = "Time"; $("[data-a]", live.lastElementChild).textContent = " "; await sprintSend(s); }
async function sprintSend(s, btn) { try { s.result = await call("sprint_end", { id: s.id, typed: s.typed }, 3); } catch (e) { fail(e); if (e.code != "offline") { spr = null; return void (scr == "sprint" && show("sprints")); } if (spr == s && scr == "sprint") $(".pad", live.lastElementChild).innerHTML = `<button class="btn" data-sp="send" style="grid-column:1/-1;align-self:start">Save my score again</button>`; return; } const from = st.pts; st.pts = me.pts = s.result.total; me.day.points = s.result.points; me.sprints[s.kind] = Math.max(s.result.score, me.sprints[s.kind] ?? 0); st.from = from; if (spr == s && scr == "sprint") show("spdone", 600); refresh(); }

Object.assign(V, {
  hwlist: (s) => {
    const A = me.homework, open = A.filter((x) => !x.finished), done = A.filter((x) => x.finished);
    const row = (x) => bt("h" + x.id, x.finished ? "d" : hwLate(x) ? "r" : "w", `<h3>${esc(x.title)}</h3><p>${x.finished ? `${x.right} of ${x.n}` : `${x.done} of ${x.n}`}</p><div class="due">${x.finished ? `${x.on_time ? "On time" : "Late"}, earned ${usd(x.add)}` : `${hwLate(x) ? "Was due" : "Due"} ${dueText(x.due)}`}</div>`, `data-hw="${x.id}"`);
    return `<div class="v k s-papers s-hwl"><div class="hud">${rnd("today")}${pill(s)}</div><h1 class="title" style="margin:2px 4px">Homework</h1><div class="tops">${open.length ? `<div class="plist">${open.map(row).join("")}</div>` : bl("none", "g", `<h2>Nothing due</h2><p style="margin-top:6px">New homework from Rajin shows up here.</p>`)}${done.length ? `<h3 class="sub">Handed in</h3><div class="plist">${done.map(row).join("")}</div>` : ""}</div><p class="less">On time and complete pays 50c extra.</p></div>${nav("today", "dk")}`;
  },
  hw: (s) => {
    const H = s.hw, q = H.qs[H.i], p = H.picks[H.i], n = H.qs.length, fin = !!H.finished, z = q.q.replace(/<\/?\w+>/g, "").length, f = q.pg ? 19 : z < 70 ? 30 : z < 130 ? 25 : z < 220 ? 21 : z < 340 ? 18 : 16, sm = short(q), A = "ABCDE", ok = p == q.a, last = H.i == n - 1;
    const ex = fin ? `<div class="ex">${q.x ? why(q) : ""}${q.pg ? `<details class="psgx"><summary>Read the passage again</summary><p>${rich(q.pg)}</p></details>` : ""}</div>` : "";
    const opts = `<div class="opts ${sm ? "og" : ""}" style="--o:${Math.max(16, Math.min(25, Math.floor(200 / word(q.o))))}px">${q.o.map((t, i) => bt("o" + i, `d opt ${p == i ? "pk" : ""}`, `<em>${A[i]}</em><span>${rich(t)}</span>`, `data-hwp="${i}" aria-pressed="${p == i}"`)).join("")}</div>`;
    const seen = p == null ? bl("o" + q.a, "u ans", `<h2>You left this one</h2><p class="av">It is ${A[q.a]}, ${rich(q.o[q.a])}</p>${ex}`) : ok ? bl("o" + q.a, "g ans", `<h2>Right</h2><p class="av">${A[q.a]}, ${rich(q.o[q.a])}</p>${ex}`) : `<div class="two pr ${sm ? "" : "lg"}" style="--o:${word([q.o[p], q.o[q.a]]) > 9 ? 16 : 19}px">${bl("o" + p, "r", `<small>You chose ${A[p]}</small><span>${rich(q.o[p])}</span>`)}${bl("o" + q.a, "g", `<small>It is ${A[q.a]}</small><span>${rich(q.o[q.a])}</span>`)}</div>${bl("panel", "d ans", `<h2>What went wrong?</h2>${slipRow(H.slips[H.i])}${ex}`)}`;
    return `<div class="v s-play s-mock s-prac s-hw"><div class="hud"><span>${rnd(fin ? "hwdone" : "hwlist", "x")}<button class="rnum" data-act="hwmap" data-t="who" aria-label="All questions">${H.i + 1} of ${n}${ic("today").replace(/d="[^"]+"/, GRID)}</button></span></div><div class="rw mu"><span class="runs">${fin ? esc(H.title) : `${hwLate(H) ? "Was due" : "Due"} ${dueText(H.due)}`}</span><span data-hwn>${fin ? "" : `${hwDone(H)} answered`}</span></div>${bl("card", `d qc ${fin ? "sh" : ""} ${q.pg && !fin ? "lng" : ""}`, `${q.pg && !fin ? `<div class="pas" tabindex="0">${rich(q.pg)}</div>` : ""}${q.h && !fin ? `<p class="dir">${rich(q.h)}</p>` : ""}<p class="qt" data-t="q${H.i}" style="--f:${f}px">${rich(q.q)}</p>`)}${fin ? seen : opts}<div class="two ft"><button class="btn q" data-hwi="${H.i - 1}" ${H.i ? "" : "disabled"}>Back</button>${last ? `<button class="btn" data-act="${fin ? "hwres" : "hwmap"}">${fin ? "Result" : "Finish"}</button>` : `<button class="btn" data-hwi="${H.i + 1}">Next</button>`}</div></div>`;
  },
  hwmap: (s) => { const H = s.hw, n = H.qs.length, d = hwDone(H), fin = !!H.finished, left_ = n - d; return `<div class="v s-map"><div class="hud"><h1 class="title">${fin ? `${H.result.right} of ${n} right` : `${d} of ${n} answered`}</h1></div><div class="tops"><div class="cells">${H.qs.map((q, i) => `<button class="${fin ? (H.picks[i] == null ? "" : H.picks[i] == q.a ? "k-r" : "k-w") : H.picks[i] != null ? "on" : ""} ${i == H.i ? "me" : ""}" data-hwi="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("")}</div></div><p class="less">${fin ? "Green is right, red is wrong, grey was left." : left_ ? `${few(left_, "question")} still open. All of them must be answered for the 50c.` : `You can't change answers after handing in.`}</p><div class="two"><button class="btn q" data-hwi="${H.i}">${fin ? "Back" : "Keep going"}</button>${fin ? `<button class="btn" data-act="hwres">Result</button>` : `<button class="btn" data-act="hwhand" ${d ? "" : "disabled"}>Hand in</button>`}</div></div>`; },
  hwdone: (s) => {
    const H = s.hw, R = H.result, n = R.n, big = `${R.right} of ${n}`, bad = R.done - R.right, extra = R.bonus.map((g) => `${usd(g.v)} for ${g.k == "n" ? `${g.at} questions today` : g.k == "streak" ? `${g.at} days in a row` : `$${g.at} earned today`}`);
    return `<div class="v s-done s-hwd">${hud(s)}${bl("panel", R.right / n >= .5 ? "g" : "u", `<span class="big" data-big style="--f:${Math.min(100, Math.floor(590 / big.length))}px">${big}</span><p style="margin-top:12px">${esc(H.title)}. ${R.on_time ? "Handed in on time." : "Handed in late."}</p><div class="res ${n > 40 ? "lo" : n > 12 ? "sm" : ""}">${n <= 40 ? H.qs.map((q, i) => `<b class="${H.picks[i] == q.a ? "" : H.picks[i] == null ? "x o" : "x"}"></b>`).join("") : `<b style="flex:${R.right}"></b><b class="x" style="flex:${n - R.right}"></b>`}</div>`, `style="flex:1.5"`)}${bl("gain", "w", `<span class="big" style="--f:52px">+<i data-up="${R.add}">${usd(R.add)}</i></span><span class="s" style="margin-top:auto">${[R.gift ? "50c for on time and complete" : R.on_time ? "No on-time 50c, some were left open" : "No on-time 50c, it was late", ...extra].join(". ")}.</span>`, `style="flex:.8"`)}${bl("redo", bad ? "r" : "d", `<h3>${bad ? `Look at your ${few(bad, "mistake")}` : n - R.done ? `${few(n - R.done, "question")} left open` : "No mistakes"}</h3><p>${bad ? "Tap what went wrong on each one." : "Every answer and reason is open now."}</p>`, `style="padding:14px 18px;border-radius:24px"`)}<div class="two"><button class="btn q" data-go="hwlist">Done</button><button class="btn" data-m="card" data-act="hwsee">See answers</button></div></div>`;
  },
  sprints: (s) => `<div class="v k s-sps"><div class="hud">${rnd("practice")}${pill(s)}</div><h1 class="title" style="margin:2px 4px">Mental maths</h1>${SP.map(([k, t], i) => bt("sp" + i, ["u", "g", "w", "r", "d"][i], `<h2>${t}</h2><span class="s">${me.sprints[k] == null ? "No score yet" : `Best ${me.sprints[k]}`}</span>`, `data-sprint="${k}"`)).join("")}<p class="less">60 seconds. 1c for each right answer, 20c for beating your best.</p></div>${nav("practice", "dk")}`,
  sprint: () => `<div class="v s-spr"><div class="hud">${rnd("sprints", "x")}<span class="mu" style="font-weight:600">${SPN[spr.kind]}</span><span class="clk">${ic("clock")}<b>60</b></span></div>${bl("card", "u spq", `<span class="big" data-q role="status" style="--f:58px">3</span><span class="big" data-a style="--f:50px"> </span><span class="s">Right so far: <b data-right>0</b></span>`)}<div class="pad">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => `<button data-key="${k}">${k}</button>`).join("")}<button data-key="skip" class="sm">Skip</button><button data-key="0">0</button><button data-key="del" class="sm" aria-label="Delete">${ic("b")}</button></div></div>`,
  spdone: (s) => { const R = spr.result, m = spr.miss.slice(0, 6), b = R.bonus.map((g) => `${usd(g.v)} for $${g.at} earned today`); return `<div class="v s-done s-spd">${hud(s)}${bl("card", R.record ? "g" : "u", `<span class="big" style="--f:130px">${R.score}</span><p style="margin-top:8px">right in 60 seconds, ${R.wrong} wrong</p><h3 style="margin-top:auto">${R.old == null ? "Your first score. Beat it next time." : R.record ? `New best. It was ${R.old}.` : R.score == R.old ? `Same as your best, ${R.old}` : `Your best is ${R.old}`}</h3>`, `style="flex:1.3"`)}${bl("gain", "w", `<span class="big" style="--f:46px">+<i data-up="${R.add}">${usd(R.add)}</i></span><span class="s" style="margin-top:6px">${[R.pay ? "20c for the new best" : "1c for each right answer", ...b].join(". ")}</span>`)}${bl("miss", "d", m.length ? `<h3 style="margin-bottom:10px">The ones to learn</h3><div class="ms">${m.map((x) => `<span>${x.q} = <b>${x.a}</b></span>`).join("")}</div>` : `<h3>No mistakes</h3><p style="margin-top:4px">Try to go faster.</p>`, `style="flex:.8"`)}<div class="two"><button class="btn q" data-go="sprints">Done</button><button class="btn" data-m="go" data-sprint="${spr.kind}">Go again</button></div></div>`; },
});
/** Taps that belong to homework and mental maths. True when it was one of them. */
function moreClick(d, b) {
  if (d.hw) { thump(110, 70, .1); hwEnter(+d.hw, b); return true; }
  if (d.hwp != null) { const H = st.hw, i = +d.hwp, off = H.picks[H.i] === i; off ? delete H.picks[H.i] : (H.picks[H.i] = i); thump(off ? 95 : 130, 80, .08); buzz(8); $$("[data-hwp]", live.lastElementChild).forEach((x) => { const y = !off && x == b; x.classList.toggle("pk", y); x.setAttribute("aria-pressed", y); }); $("[data-hwn]", live.lastElementChild).textContent = `${hwDone(H)} answered`; hwKeep(); return true; }
  if (d.hwi != null) { hwAt(+d.hwi); return true; }
  if (d.slip && scr == "hw") { const H = st.hw, v = d.slip; if (H.slips[H.i] != v) { H.slips[H.i] = v; thump(125, 85, .07); $$("[data-slip]", b.parentElement).forEach((x) => { x.classList.toggle("on", x == b); x.setAttribute("aria-pressed", x == b); }); call("slip", { set: H.set, i: H.i, why: v }, 1).catch(fail); } return true; }
  if (d.act == "hwmap") { hwStop(); hwKeep(); thump(110, 80, .08); show("hwmap", 420); return true; }
  if (d.act == "hwhand") { hwHand(b); return true; }
  if (d.act == "hwres") { show("hwdone", 520); return true; }
  if (d.act == "hwsee") { const H = st.hw, i = H.qs.findIndex((q, j) => H.picks[j] != null && H.picks[j] != q.a); H.i = Math.max(0, i); show("hw", 520); return true; }
  if (d.sprint) { thump(110, 70, .1); sprintGo(d.sprint, b); return true; }
  if (d.key) { sprintKey(d.key); return true; }
  if (d.sp == "send") { sprintSend(spr, b); return true; }
  return false;
}
addEventListener("keydown", (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (scr == "sprint") { if (/^\d$/.test(e.key)) sprintKey(e.key); else if (e.key == "Backspace") sprintKey("del"); else if (e.key == "Enter") { e.preventDefault(); sprintKey("skip"); } } else if (scr == "hw" && !st.hw.finished) { const i = "abcde".indexOf(e.key.toLowerCase()); if (i >= 0 && e.key.length == 1) $(`[data-hwp="${i}"]`, live.lastElementChild)?.click(); } });
/* Leaving the page keeps the time and the answers of the homework. */
document.addEventListener("visibilitychange", () => { if (!st.hw || st.hw.finished || !["hw", "hwmap"].includes(scr)) return; if (document.hidden) { hwStop(); hwKeep(); } else if (scr == "hw") hwGo(); });

const hwBack = () => (st.hw.finished ? show("hwdone") : hwLeave());

/* ---- open ---- */
/* Rajin's own page opens this site as the demo student. The key comes after the #, which is never sent to a server, and is wiped from the address at once. */
{ const x = /^#demo=([0-9a-f]{64})$/.exec(location.hash); if (x) { hwForget(); token = x[1]; keep.set("token", token); keep.set("me", null); history.replaceState(null, "", location.pathname); } }
show("boot", 0);
(async () => {
  await Promise.race([document.fonts.load('600 20px "Host Grotesk"'), nap(1500)]).catch(() => {});
  if (!token) return show("sign", 0);
  const old = keep.get("me"); if (old?.nick && old.today == today()) { take(old); enter(); return refresh(); }
  for (;;) try { take(await call("home")); return enter(); } catch (e) { if (e.code == "signed_out") return; fail(e); await nap(5000); }
})();
})();