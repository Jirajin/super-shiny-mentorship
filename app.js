(()=>{const {MT,ET,isMaths,OPS,ROUND_MINS,ROUND0,MINUS,readRound,roundKinds,worthOf,timesOf,pointsOf,parOf,roundQ}=(()=>{// The chapters a student can pick: short key, name on screen, name in the maths engine.
const MT = [["percent", "percent", "Percent, Profit & Interest"], ["ratio", "ratio", "Ratio, Average & Mixtures"], ["speed", "speed and work", "Speed, Time, Distance & Work"], ["algebra", "algebra", "Algebra & Equations"], ["geometry", "geometry", "Geometry & Mensuration"], ["numbers", "numbers", "Number Properties & Operations"], ["sufficiency", "data sufficiency", ""], ["logic", "logic", "Logical Reasoning"], ["series", "series", "Series, Patterns & Puzzles"], ["chance", "probability", "Permutation, Combination & Probability"], ["data", "data", "Statistics & Data Interpretation"]];
const ET = [["completion", "sentence completion"], ["reading", "reading"], ["grammar", "grammar"], ["prepositions", "prepositions"], ["vocabulary", "vocabulary"], ["analogy", "analogy"], ["idioms", "idioms"]];
const KEYS = [...ET, ...MT].map((t) => t[0]);
const isMaths = (k        ) => MT.some((t) => t[0] === k);

/** src: past papers, or maths with new numbers. subj: e, m or b for both. topics: keys, or empty for all of them. */
                                                                                                                                                                            

// Mental maths rounds. The same settings, seed and number always make the same sum with the same five answers,
// so the phone can show it at once and the server can mark the whole round again by itself.
                                                                                                                                                                   
                                                                   
/** Key, name of the switch, sign. */
const OPS = [["add", "Add", "+"], ["sub", "Subtract", "−"], ["mul", "Multiply", "×"], ["div", "Divide", "÷"], ["percent", "Percentages", "%"], ["fractions", "Fractions", "½"], ["squares", "Squares", "²"]];
const ROUND_MINS = [3, 5, 10, 30], ROUND_MOST = 3000;
const ROUND0        = { mins: 3, add: 2, sub: 2, mul: [2, 12, 2, 12], div: [2, 12, 2, 12], percent: false, fractions: false, squares: false };
const SPEEDY = 3000, MINUS = 50;
/** Checks the settings and gives them back clean, or nothing when they make no sense. */
function readRound(x     )               {
  const int = (v     , a        , b        ) => Number.isInteger(v) && v >= a && v <= b, size = (v     ) => (v ? v : 0), range = (v     , most          ) => (v ? v : null);
  if (!x || !int(x.mins, 1, 60) || !int(size(x.add), 0, 3) || !int(size(x.sub), 0, 3)) return null;
  for (const [k, top] of [["mul", [999, 99]], ["div", [99, 999]]]                        ) { const v = range(x[k], top); if (v && !(Array.isArray(v) && v.length === 4 && int(v[0], 2, top[0]) && int(v[1], v[0], top[0]) && int(v[2], 2, top[1]) && int(v[3], v[2], top[1]))) return null; }
  const r = { mins: x.mins, add: size(x.add), sub: size(x.sub), mul: x.mul ? [...x.mul] : null, div: x.div ? [...x.div] : null, percent: !!x.percent, fractions: !!x.fractions, squares: !!x.squares };
  return roundKinds(r).length ? r : null;
}
const roundKinds = (r       )           => OPS.map((o) => o[0]).filter((k) => (r       )[k]);
/** What one right answer gives before the run and the speed. Bigger numbers give more. */
function worthOf(r       , k        )         {
  const v = (r       )[k], size = (a        , b        ) => 40 + 22 * Math.log2(a) + 22 * Math.log2(b), ten = (n        ) => Math.round(n / 10) * 10;
  return k === "add" ? [0, 60, 150, 230][v] : k === "sub" ? [0, 70, 170, 260][v] : k === "mul" ? ten(size(v[1], v[3])) : k === "div" ? ten(size(v[1], v[3]) * 1.1) : k === "squares" ? 170 : 180;
}
/** 5 right in a row doubles the points, 10 makes it three times, 15 makes it five times. */
const timesOf = (run        ) => (run >= 15 ? 5 : run >= 10 ? 3 : run >= 5 ? 2 : 1);
const pointsOf = (worth        , run        , ms        ) => worth * timesOf(run) + Math.max(0, Math.floor((SPEEDY - ms) / 25));
/** The time a good student needs for a sum of this size, in milliseconds. It decides what counts as strong or slow. */
const parOf = (worth        ) => 1200 + worth * 14;

function rawSum(r       , seed        , i        , salt        )      {
  let s = (Math.imul(seed ^ 0x9e3779b9, 2654435761) + Math.imul(i + 1, 0x6d2b79f5) + Math.imul(salt, 0x2545f491)) >>> 0;
  const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const int = (a        , b        ) => a + Math.floor(rnd() * (b - a + 1)), of =     (l     ) => l[int(0, l.length - 1)], gcd = (a        , b        )         => (b ? gcd(b, a % b) : a), digits = (n        ) => (n === 1 ? [2, 9] : n === 2 ? [11, 99] : [101, 999]);
  const k = of(roundKinds(r)); let q = "", a = 0, near           = [];
  if (k === "add") { const [lo, hi] = digits(r.add), x = int(lo, hi), y = int(lo, hi); q = `${x} + ${y}`; a = x + y; near = r.add > 2 ? [a + 100, a - 100] : []; }
  else if (k === "sub") { const [lo, hi] = digits(r.sub); let x = int(lo, hi), y = int(lo, hi); if (x === y) x = x === hi ? x - 1 : x + 1; if (x < y) [x, y] = [y, x]; q = `${x} − ${y}`; a = x - y; near = r.sub > 2 ? [a + 100, a - 100] : []; }
  else if (k === "mul") { const [a1, a2, b1, b2] = r.mul , x = int(a1, a2), y = int(b1, b2); q = rnd() < .5 ? `${x} × ${y}` : `${y} × ${x}`; a = x * y; near = [a + x, a - x, a + y, a - y]; }
  else if (k === "div") { const [d1, d2, n1, n2] = r.div , d = int(d1, d2); a = int(n1, n2); q = `${a * d} ÷ ${d}`; }
  else if (k === "percent") { const p = of([5, 10, 15, 20, 25, 30, 35, 40, 45, 60, 75, 80]), step = 100 / gcd(p, 100), base = step * int(2, Math.max(4, Math.floor(400 / step))); q = `${p}% of ${base}`; a = p * base / 100; near = [a * 2, a + p, a - p]; }
  else if (k === "fractions") { const d = int(3, 9); let n = int(1, d - 1); while (gcd(n, d) > 1) n = int(1, d - 1); const m = int(3, 15); q = `${n}/${d} of ${d * m}`; a = n * m; near = [m, a + m, a - m, (d - n) * m]; }
  else { const t = rnd(), n = int(4, 30), c = int(2, 10); if (t < .6) { q = `${n}²`; a = n * n; near = [a + 2 * n, a - 2 * n, (n + 1) ** 2, (n - 1) ** 2]; } else if (t < .85) { q = `√${n * n}`; a = n; } else { q = `${c}³`; a = c ** 3; near = [(c + 1) ** 3, c * c, a + c * c, a - c * c]; } }
  // Four wrong answers close to the right one. One of them ends in the same digit, so the last digit alone never gives it away.
  const mix = (l          ) => { for (let j = l.length - 1; j > 0; j--) { const m = int(0, j); [l[j], l[m]] = [l[m], l[j]]; } return l; }, o = [a], put = (n        ) => { if (o.length < 5 && n > 0 && Number.isInteger(n) && !o.includes(n)) o.push(n); };
  mix([a + 10, ...(a > 10 ? [a - 10] : []), ...(a > 60 ? [a + 20, a - 20] : [])]).slice(0, a > 20 ? 1 + int(0, 1) : 1).forEach(put); mix(near).slice(0, 2).forEach(put); mix([a + 1, a - 1, a + 2, a - 2, a + 3, a - 3, a + 4, a + 5]).forEach(put);
  return { k, q, a, o: mix(o) };
}
/** Sum number i of a round. Every second one steps aside for its neighbours, so the same sum never comes twice in a row unless the settings leave only a few. */
function roundQ(r       , seed        , i        )      {
  let x = rawSum(r, seed, i, 0); if (i % 2) { const by = [rawSum(r, seed, i - 1, 0).q, rawSum(r, seed, i + 1, 0).q]; for (let t = 1; t < 9 && by.includes(x.q); t++) x = rawSum(r, seed, i, t); } return x;
}
/** Marks a round. picks[i] is the place of the tapped answer, ms[i] the time it took. */
function markRound(r       , seed        , picks          , ms          ) {
  const kinds                                                       = {}; let score = 0, right = 0, run = 0, best = 0, time = 0;
  picks.forEach((p, i) => {
    const x = roundQ(r, seed, i), t = ms[i], y = (kinds[x.k] ??= { n: 0, r: 0, ms: 0 }); y.n++; y.ms += t; time += t;
    if (x.o[p] === x.a) { run++; right++; y.r++; best = Math.max(best, run); score += pointsOf(worthOf(r, x.k), run, t); } else { run = 0; score = Math.max(0, score - MINUS); }
  });
  return { score, n: picks.length, right, best, ms: time, kinds };
}

return{MT,ET,isMaths,OPS,ROUND_MINS,ROUND0,MINUS,readRound,roundKinds,worthOf,timesOf,pointsOf,parOf,roundQ}})();const SUPPLY={"past":[["BBA|completion|easy",11],["BBA|completion|medium",22],["BBA|idioms|medium",2],["BBA|idioms|easy",2],["BBA|vocabulary|medium",20],["BBA|vocabulary|easy",10],["BBA|grammar|medium",30],["BBA|reading|medium",19],["BBA|reading|hard",2],["BBA|reading|easy",12],["BBA|ratio|easy",14],["BBA|algebra|easy",11],["BBA|geometry|medium",8],["BBA|algebra|medium",14],["BBA|speed|medium",13],["BBA|numbers|medium",16],["BBA|percent|easy",10],["BBA|series|easy",2],["BBA|percent|medium",10],["BBA|algebra|hard",8],["BBA|speed|easy",4],["BBA|grammar|hard",6],["BBA|prepositions|easy",5],["BBA|grammar|easy",8],["BBA|completion|hard",4],["BBA|chance|easy",3],["BBA|numbers|hard",3],["BBA|numbers|easy",8],["BBA|geometry|easy",4],["BBA|speed|hard",4],["BBA|ratio|medium",9],["BBA|chance|medium",2],["BBA|sufficiency|medium",5],["BBA|series|medium",2],["BBA|percent|hard",2],["BBA|sufficiency|hard",4],["BBA|analogy|easy",2],["BBA|analogy|medium",5],["BBA|vocabulary|hard",5],["BBA|prepositions|medium",1],["BBA|chance|hard",1],["BBA|analogy|hard",3],["BBA|data|hard",1],["BBA|data|medium",1],["BBA|series|hard",1],["BBA|logic|medium",1],["BBA|logic|hard",3],["MBA|grammar|easy",24],["MBA|prepositions|easy",15],["MBA|grammar|medium",36],["MBA|completion|medium",27],["MBA|completion|easy",15],["MBA|reading|medium",16],["MBA|reading|hard",2],["MBA|vocabulary|medium",30],["MBA|vocabulary|hard",2],["MBA|vocabulary|easy",14],["MBA|chance|easy",4],["MBA|ratio|easy",17],["MBA|algebra|medium",28],["MBA|geometry|easy",9],["MBA|numbers|medium",31],["MBA|speed|medium",22],["MBA|numbers|hard",5],["MBA|percent|medium",30],["MBA|ratio|medium",24],["MBA|percent|easy",16],["MBA|percent|hard",6],["MBA|geometry|medium",6],["MBA|algebra|easy",26],["MBA|sufficiency|medium",22],["MBA|sufficiency|easy",4],["MBA|sufficiency|hard",7],["MBA|idioms|easy",10],["MBA|reading|easy",14],["MBA|numbers|easy",14],["MBA|series|medium",4],["MBA|algebra|hard",3],["MBA|idioms|medium",4],["MBA|speed|easy",10],["MBA|data|easy",1],["MBA|prepositions|medium",3],["MBA|ratio|hard",4],["MBA|speed|hard",7],["MBA|chance|hard",1],["MBA|completion|hard",1],["MBA|grammar|hard",1],["MBA|series|hard",1],["MBA|logic|easy",1],["MBA|data|medium",2],["MBA|logic|hard",2],["MBA|chance|medium",3],["MBA|logic|medium",2]],"new":[["Permutation, Combination & Probability|easy",4],["Geometry & Mensuration|medium",19],["Speed, Time, Distance & Work|medium",32],["Algebra & Equations|easy",20],["Number Properties & Operations|medium",12],["Percent, Profit & Interest|easy",24],["Percent, Profit & Interest|medium",36],["Ratio, Average & Mixtures|easy",24],["Ratio, Average & Mixtures|hard",4],["Ratio, Average & Mixtures|medium",25],["Algebra & Equations|medium",17],["Algebra & Equations|hard",2],["Geometry & Mensuration|hard",2],["Geometry & Mensuration|easy",12],["Series, Patterns & Puzzles|easy",2],["Permutation, Combination & Probability|medium",4],["Series, Patterns & Puzzles|medium",5],["Statistics & Data Interpretation|medium",3],["Logical Reasoning|medium",3],["Statistics & Data Interpretation|easy",1],["Permutation, Combination & Probability|hard",1],["Series, Patterns & Puzzles|hard",1],["Logical Reasoning|easy",2],["Logical Reasoning|hard",1],["Number Properties & Operations|hard",3],["Number Properties & Operations|easy",11],["Percent, Profit & Interest|hard",4],["Speed, Time, Distance & Work|easy",9],["Speed, Time, Distance & Work|hard",5]]};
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
function fit(h){const v=$(".v",h);if(!v)return;if($(".stage",v))return pageDraw(h);const play=$(".qc",v),lng=play?.matches(".lng"),good=()=>{if(v.scrollHeight>v.clientHeight+1||v.scrollWidth>v.clientWidth+1)return false;if(!play)return $$(".hud,.tl,.b",v).every(e=>e.scrollWidth<=e.clientWidth+1);if(!$$(".opt",v).every(e=>e.scrollHeight<=e.clientHeight+1))return false;const x=$(".ex",v);if(lng)return $(".pas",v).clientHeight>=120&&play.scrollHeight<=play.clientHeight+1;return play.scrollHeight<=play.clientHeight+1&&(!x||x.scrollHeight<=x.clientHeight+1)};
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
function show(k,ms=520){const o=live.lastElementChild,A=o&&ms&&!calm?snap(o):null,T=A&&texts(o),N=A&&bar(o);mo?.stop();const again=scr==k&&k!="play";scr=k;const h=document.createElement("div");h.className="scr";h.innerHTML=V[k](st);$$("[data-seal]",h).forEach(e=>e.attachShadow({mode:"closed"}).innerHTML=rich(sealed[e.dataset.seal]??""));live.append(h);fit(h);if(A){slide(h,N);morph(o,h,A,T,ms)}else o?.remove();if(!again||A)after(k,h);trail();return h}
function count(el,from,to,d=700){if(!el)return;if(calm){el.textContent=usd(to);return}const t0=performance.now();(function f(t){const p=Math.min(1,Math.max(0,(t-t0)/d)),e=1-(1-p)**3;el.textContent=usd(Math.round(from+(to-from)*e));if(p<1)requestAnimationFrame(f)})(t0)}
const grow=(b,d,ms=800)=>b&&an(b,[{transform:"scaleX(.02)"},{transform:b.style.transform}],ms,{delay:d,fill:"backwards"}),rise=(x,d,ms=700)=>an(x,[{transform:"scaleY(.03)"},{transform:"none"}],ms,{delay:d,fill:"backwards"});
/* one badge shape turns into the next */
function reshape(svg,a,b,d,ms=1100){const p=svg&&$("path",svg);if(!p||calm)return;const x=radii(a),y=radii(b),t0=performance.now()+d;p.setAttribute("d",path(x));(function f(t){const q=Math.min(1,Math.max(0,(t-t0)/ms)),e=q<1?1-Math.exp(-7*q)*Math.cos(9*q):1;p.setAttribute("d",path(x.map((v,i)=>v+(y[i]-v)*e)));p.setAttribute("transform",`rotate(${(1-e)*-90})`);if(q<1&&svg.isConnected)requestAnimationFrame(f)})(performance.now())}
function after(k,h){if(k=="hwdone"||k=="rdone"){const u=$("[data-up]",h);count(u,0,+u.dataset.up,1100);thump(150,50,.4,.22,1)}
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
function take(h) { me = h; if (h.mocks) h.skew = Date.parse(h.mocks.now) - Date.now(); st.pts = h.pts; keep.set("me", h); }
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
  const M_ = mocks().find((m) => ["back", "open"].includes(stage(m))); if (M_) return [stage(M_) == "back" ? "Your mock is running" : `${esc(M_.title)} is open`, stage(M_) == "back" ? `It ends at ${at(M_.ends)}` : `Doors close at ${at(M_.late)}`, "mock", M_.id];
  const r = newReplies(); if (r.length) return [`Rajin replied to ${r.length > 1 ? `${r.length} questions` : "your question"}`, esc(r[0].about.from), "asks"];
  const wr = newWeek(); if (wr) return ["Your weekly report is here", weekName(wr.week), "week"];
  // Homework comes first when it is late or due within a day.
  const w = hwOpen()[0]; if (w && Date.parse(w.due) - Date.now() < 864e5) return [w.title, `Homework, ${hwLate(w) ? "was due" : "due"} ${dueText(w.due)}`, "hw", w.id];
  const c = classNew(); if (c) return [`Class ${c.num} is open`, esc(c.title), "class", c.id];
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
    return `<div class="v n s-today">${hud(st)}${bt("card", "u", `<h2>${esc(cap(h))}</h2><p style="margin-top:8px">${p}</p>${start(act == "open" || act == "hw" && hwOpen()[0].done ? "Carry on" : act == "asks" || act == "week" ? "Read it" : act == "class" ? "Open it" : act == "mock" ? "Go in" : "Start")}`, `${act == "hw" ? `data-hw="${id}"` : act == "class" ? `data-cls="${id}"` : act == "asks" ? `data-go="asks"` : act == "week" ? `data-week="1"` : act == "mock" ? `data-mk="rules" data-id="${id}"` : `data-act="${act}"`} style="flex:1.1"`)}<div class="two" style="flex:.9">${bl("day", "g", `<span class="big" style="--f:60px">${fmt(D.n)}</span><span class="s" style="margin:6px 0 auto">${why_}</span>${track(goal ? D.n / goal : 1)}`)}${bl("cash", "w", `<span class="big" style="--f:${usd(D.points).length > 6 ? 36 : 44}px">${usd(D.points)}</span><span class="s" style="margin-top:6px">earned today</span><span style="margin-top:auto;font-weight:600;font-size:16px;line-height:1.25">${rate > 1 ? `Right answers pay ${Math.round(rate * 100 - 100)}% extra` : D.n < 50 ? "Pay goes up after 50 questions" : D.n > 300 ? "All day bonuses done" : "Get above 40% right for higher pay"}</span>`)}</div>${bt("hw", !H.length ? "d" : H.some(hwLate) ? "r" : "w", `<h3>Homework</h3><p>${H.length ? H.some(hwLate) ? `${H.length} to do, ${H.filter(hwLate).length} late` : `${H.length} to do, due ${dueText(H[0].due).split(",")[0]}` : "Nothing due"}</p>`, `data-go="hwlist"`)}<div class="two rs">${bt("rank", "d", `<h3>#${B[i].r} this week</h3><p>${up ? `${usd(up.p - B[i].p + 1)} to pass ${esc(up.n)}` : B[i].p ? "You are leading" : "Earn to join the race"}</p>`, `data-go="ranks"`)}${bl("days", "d", `<h3>${me.streak ? `${few(me.streak, "day")} in a row` : "No streak yet"}</h3><p>${streakPay()}</p><div class="dots">${me.week.map((x) => `<b class="${x.n >= 20 ? "" : "o"}"></b>`).join("")}</div>`)}</div></div>${nav("today")}`;
  },
  practice: (s) => {
    const row = `style="flex-direction:row;align-items:center;gap:12px;padding:14px 20px;border-radius:24px"`, l = me.last, w = me.focus.kind == "weak", P = me.papers, done = P.reduce((a, x) => a + x.done, 0), all = P.reduce((a, x) => a + x.n, 0), soon = (k, t) => bl(k, "d", `<h3>${t}</h3><p style="margin-top:auto">Coming soon</p>`, `style="padding:14px 18px;border-radius:24px;opacity:.62"`);
    return `<div class="v n s-practice">${hud(s)}<h1 class="title" style="margin:0 4px">Practice</h1>${bt("card", "u", `<h2 style="font-size:44px;letter-spacing:-.045em">IBA past papers</h2><p style="margin:8px 0 14px">${done ? `${fmt(done)} of ${fmt(all)} questions right so far` : `${fmt(all)} real questions, BBA and MBA`}</p><div style="margin-top:auto">${track(done / all)}</div>`, `data-go="papers" style="flex:1.1"`)}<div class="two" style="flex:1.25">${bt("build", "g", `${ic("build")}<h2 style="margin-top:auto">Build a set</h2><p>Any chapter, any number</p>`, `data-go="build"`)}<div class="col">${me.redo ? bt("redo", "r", `<h3>Mistakes to redo</h3><p style="margin-top:auto">${me.redo} ready</p>`, `data-act="redo"`) : bl("redo", "d", `<h3>Mistakes to redo</h3><p style="margin-top:auto">${me.later ? `${me.later} on the way` : "None right now"}</p>`)}${bt("weak", "d", `<h3>${w ? "Weak" : "New"} chapters</h3><p style="margin-top:auto">15 questions</p>`, `data-act="weak"`)}</div></div><div class="two" style="flex:.55">${bt("round", "w", `<h3>Mental maths</h3><p style="margin-top:auto">Against the clock</p>`, `data-go="maths" style="padding:14px 18px;border-radius:24px"`)}${soon("vocab", "Vocab deck")}</div>${me.open ? bt("saved", "w", `<h3 style="flex:1">Carry on</h3><span class="s">${me.open.done} of ${me.open.n}</span>`, `data-act="open" ${row}`) : l?.n ? bt("saved", "d", `<h3 style="flex:1">Last set again</h3><span class="s">${l.n} questions</span>`, `data-act="again" ${row}`) : ""}</div>${nav("practice")}`;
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
    return `<div class="v s-play s-mock s-prac"><div class="hud"><span>${rnd("practice", "x")}<button class="rnum" data-act="map" data-t="who" aria-label="All questions">${s.i + 1} of ${n}${ic("today").replace(/d="[^"]+"/, GRID)}</button></span>${clk()}</div><div class="rw mu"><span class="runs">${q.l ?? "New numbers"}${s.run > 1 ? `<b>${s.run} in a row</b>` : ""}</span>${askBtn("q:" + q.k)}${pill(s)}</div>${bl("card", `d qc ${p == null ? "" : "sh"} ${q.pg && p == null ? "lng" : ""}`, `${q.pg && p == null ? `<div class="pas" tabindex="0">${rich(q.pg)}</div>` : ""}${q.h && p == null ? `<p class="dir">${rich(q.h)}</p>` : ""}<p class="qt" data-t="q${s.i}" style="--f:${f}px">${rich(q.q)}</p>`)}${p == null ? `<div class="opts ${sm ? "og" : ""}" style="--o:${Math.max(16, Math.min(25, Math.floor(200 / word(q.o))))}px">${q.o.map((t, i) => bt("o" + i, "d opt", `<em>${A[i]}</em><span>${rich(t)}</span>`, `data-pick="${i}"`)).join("")}</div>` : ok ? bl("o" + q.a, "g ans", `<h2>Right${s.base ? `, plus ${cents(s.base)}` : ""}</h2><p class="av">${note || `${A[q.a]}, ${rich(q.o[q.a])}`}</p>${ex}`) : `<div class="two pr ${sm ? "" : "lg"}" style="--o:${word([q.o[p], q.o[q.a]]) > 9 ? 16 : 19}px">${bl("o" + p, "r", `<small>You chose ${A[p]}</small><span>${rich(q.o[p])}</span>`)}${bl("o" + q.a, "g", `<small>It is ${A[q.a]}</small><span>${rich(q.o[q.a])}</span>`)}</div>${bl("panel", "d ans", `<h2>${s.base ? `Plus ${cents(s.base)} for effort` : "What went wrong?"}</h2>${note ? `<p class="av">${note}</p>` : ""}${slip}${ex}`)}`}<div class="two ft"><button class="btn q" data-act="to" data-i="${s.i - 1}" ${s.i ? "" : "disabled"}>Back</button>${p == null ? `<button class="btn" data-act="skip" data-i="${to}" ${to == null ? "disabled" : ""}>Skip</button>` : `<button class="btn" data-act="next">${to == null ? "Your result" : "Next"}</button>`}</div></div>`;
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
    const l = lv(s.pts), nx = L[l + 1], days = me.week.filter((d) => d.n).length, top = Math.max(1, ...me.week.map((d) => d.n)), K = me.topics.filter((t) => t.n >= 8).sort((a, b) => pct(a) - pct(b)), low = K[0], wd = (d) => ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][new Date(d).getUTCDay()], W_ = me.weekly, fresh = W_.find((w) => !w.seen), hot = newReplies().length;
    return `<div class="v n s-me">${bt("t" + l, "", `<div style="display:flex;gap:16px;align-items:center"><div style="width:96px;flex:none">${badge(l, "#000").replace("<text", "<text style='fill:#fff'")}</div><div style="flex:1;min-width:0"><span class="big" style="--f:44px;display:block">${usd(s.pts)}</span><h3 style="margin:4px 0 10px">${L[l].n}</h3>${track(nx ? (s.pts - L[l].at) / (nx.at - L[l].at) : 1)}<p style="margin-top:8px;font-weight:600">${nx ? `${usd(nx.at - s.pts)} to ${nx.n}` : "The highest title"}</p></div></div>`, `data-go="titles" style="background-color:${L[l].c}"`)}${bt("card", "w", `<h2>My progress</h2><p>${low ? pct(low) < 80 ? `${cap(NAME[low.k])} needs you most, ${pct(low)}% right` : "Every chapter so far is above 80%" : "Your chapters, your speed and your mistakes"}</p><div class="wk" role="img" aria-label="Questions each day: ${me.week.map((x) => `${wd(x.d)} ${x.n}`).join(", ")}">${me.week.map((x) => `<div>${x.n}<b style="--h:${x.n ? Math.max(6, Math.round(x.n / top * 63)) : 4}px"></b>${wd(x.d)}</div>`).join("")}</div>`, `data-prog="1" style="flex:1"`)}<div class="two two_">${W_.length ? bt("wkr", fresh ? "g" : "d", `<h3>Weekly report</h3><p>${fresh ? "New" : weekName(W_[0].week)}</p>`, `data-week="1"`) : bl("wkr", "d", `<h3>Weekly report</h3><p>Rajin sends the first one</p>`)}${bt("asks", hot ? "g" : "d", `<h3>Your questions</h3><p>${hot ? few(hot, "new reply").replace("replys", "replies") : me.asks.length ? `${me.asks.length} asked` : "Nothing asked yet"}</p>`, `data-go="asks"`)}</div><div class="two"><button class="btn q" style="min-height:50px;font-size:16px" data-act="sound">${on ? "Sound is on" : "Sound is off"}</button><button class="btn q" style="min-height:50px;font-size:16px" data-act="details">My details</button></div></div>${nav("me")}`;
  },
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
const BACK = { hwlist: "today", hw: "hwlist", hwmap: "hw", hwdone: "hwlist", play: "practice", pmap: "play", time: "practice", build: "practice", done: "today", level: "done", titles: "me", practice: "today", papers: "practice", classes: "today", mocks: "today", ranks: "today", me: "today", setup: "me" };
/** The phone's back button goes one screen back instead of leaving the site. */
function trail() { $("#say").classList.remove("on"); if (BACK[scr] && !(scr == "setup" && !me.nick) && !history.state?.in) history.pushState({ in: 1 }, ""); }
addEventListener("popstate", () => { if (scr == "round") { trail(); roundStop(); } else if (scr == "hw") hwBack(); else if (scr == "ask") askBack(); else if (scr == "hwmap") hwAt(st.hw.i); else if (scr == "play") close(); else if (scr == "pmap") open(st.i); else if (BACK[scr] && !(scr == "setup" && !me.nick)) show(BACK[scr]); else if (scr == "today") history.back(); });
function go(to) {
  if (to == scr) return; if (scr == "hw") return hwBack(); if (scr == "round") return roundStop(); if (scr == "play" || scr == "pmap") return close();
  if (to == "build" && scr == "practice") Object.assign(st, { src: "past", exam: "both", subj: "b", topics: [], level: "mixed", n: 10 });
  if (to == "papers") st.pe ??= "BBA";
  show(to); if (["today", "ranks", "hwlist", "classes", "asks", "me"].includes(to)) refresh();
}
function details() { st.f = { nick: me.nick ?? "" }; show("setup"); }
const enter = () => (me.nick ? show("today", scr == "boot" ? 0 : 560) : (st.f = { nick: me.nick ?? "" }, show("setup")));

/** The other parts of the site add their own taps here. Each one says true when a tap was its own. */
const HOOKS = [];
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
  if (HOOKS.some((f) => f(d, b))) return;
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
async function hwEnter(id, btn) { await wait(btn, async () => { st.hwfrom = scr == "class" ? "class" : "hwlist"; hwLoad(await call("hw", { id }, 1)); show(st.hw.finished ? "hwdone" : "hw", 560); hwGo(); }); }
function hwAt(i) { if (busy) return; hwStop(); hwKeep(); st.hw.i = i; thump(110, 80, .08); show("hw", 380); hwGo(); }
function hwLeave() { hwStop(); hwKeep(); clearTimeout(hwTimer); hwSend(st.hw).then(refresh, () => {}); const x = me.homework.find((y) => y.id == st.hw.id); if (x && !x.finished) x.done = hwDone(st.hw); show(hwHome()); }
/** A class check, and homework opened from its class, go back to the class. */
const hwHome = () => (st.hw.class || st.hwfrom == "class" ? "class" : "hwlist");
async function hwHand(btn) { await wait(btn, async () => { hwStop(); clearTimeout(hwTimer); const H = st.hw, from = st.pts, h = await call("hw_done", { id: H.id, picks: H.picks, ms: H.ms }, 1); keep.set("hw" + H.id, null); hwLoad(h); st.hw.from = from; thump(150, 50, .4, .24); buzz([20, 40, 40]); try { take(await call("home", {}, 1)); } catch {} st.from = from; show("hwdone", 620); }); }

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
    return `<div class="v s-play s-mock s-prac s-hw"><div class="hud"><span>${rnd(fin ? "hwdone" : hwHome(), "x")}<button class="rnum" data-act="hwmap" data-t="who" aria-label="All questions">${H.i + 1} of ${n}${ic("today").replace(/d="[^"]+"/, GRID)}</button></span></div><div class="rw mu"><span class="runs">${fin || H.class ? esc(H.title) : `${hwLate(H) ? "Was due" : "Due"} ${dueText(H.due)}`}</span>${askBtn(`hw:${H.id}:${H.i}`)}<span data-hwn>${fin ? "" : `${hwDone(H)} answered`}</span></div>${bl("card", `d qc ${fin ? "sh" : ""} ${q.pg && !fin ? "lng" : ""}`, `${q.pg && !fin ? `<div class="pas" tabindex="0">${rich(q.pg)}</div>` : ""}${q.h && !fin ? `<p class="dir">${rich(q.h)}</p>` : ""}<p class="qt" data-t="q${H.i}" style="--f:${f}px">${rich(q.q)}</p>`)}${fin ? seen : opts}<div class="two ft"><button class="btn q" data-hwi="${H.i - 1}" ${H.i ? "" : "disabled"}>Back</button>${last ? `<button class="btn" data-act="${fin ? "hwres" : "hwmap"}">${fin ? "Result" : "Finish"}</button>` : `<button class="btn" data-hwi="${H.i + 1}">Next</button>`}</div></div>`;
  },
  hwmap: (s) => { const H = s.hw, n = H.qs.length, d = hwDone(H), fin = !!H.finished, left_ = n - d; return `<div class="v s-map"><div class="hud"><h1 class="title">${fin ? `${H.result.right} of ${n} right` : `${d} of ${n} answered`}</h1></div><div class="tops"><div class="cells">${H.qs.map((q, i) => `<button class="${fin ? (H.picks[i] == null ? "" : H.picks[i] == q.a ? "k-r" : "k-w") : H.picks[i] != null ? "on" : ""} ${i == H.i ? "me" : ""}" data-hwi="${i}" aria-label="Question ${i + 1}">${i + 1}</button>`).join("")}</div></div><p class="less">${fin ? "Green is right, red is wrong, grey was left." : left_ ? `${few(left_, "question")} still open.${H.class ? " You have one try." : " All of them must be answered for the 50c."}` : `You can't change answers after handing in.`}</p><div class="two"><button class="btn q" data-hwi="${H.i}">${fin ? "Back" : "Keep going"}</button>${fin ? `<button class="btn" data-act="hwres">Result</button>` : `<button class="btn" data-act="hwhand" ${d ? "" : "disabled"}>Hand in</button>`}</div></div>`; },
  hwdone: (s) => {
    const H = s.hw, R = H.result, n = R.n, big = `${R.right} of ${n}`, bad = R.done - R.right, extra = R.bonus.map((g) => `${usd(g.v)} for ${g.k == "n" ? `${g.at} questions today` : g.k == "streak" ? `${g.at} days in a row` : `$${g.at} earned today`}`);
    return `<div class="v s-done s-hwd">${hud(s)}${bl("panel", R.right / n >= .5 ? "g" : "u", `<span class="big" data-big style="--f:${Math.min(100, Math.floor(590 / big.length))}px">${big}</span><p style="margin-top:12px">${esc(H.title)}${H.class ? "" : R.on_time ? ". Handed in on time." : ". Handed in late."}</p><div class="res ${n > 40 ? "lo" : n > 12 ? "sm" : ""}">${n <= 40 ? H.qs.map((q, i) => `<b class="${H.picks[i] == q.a ? "" : H.picks[i] == null ? "x o" : "x"}"></b>`).join("") : `<b style="flex:${R.right}"></b><b class="x" style="flex:${n - R.right}"></b>`}</div>`, `style="flex:1.5"`)}${bl("gain", "w", `<span class="big" style="--f:52px">+<i data-up="${R.add}">${usd(R.add)}</i></span><span class="s" style="margin-top:auto">${[H.class ? "5c for each right answer" : R.gift ? "50c for on time and complete" : R.on_time ? "No on-time 50c, some were left open" : "No on-time 50c, it was late", ...extra].join(". ")}.</span>`, `style="flex:.8"`)}${bl("redo", bad ? "r" : "d", `<h3>${bad ? `Look at your ${few(bad, "mistake")}` : n - R.done ? `${few(n - R.done, "question")} left open` : "No mistakes"}</h3><p>${bad ? "Tap what went wrong on each one." : "Every answer and reason is open now."}</p>`, `style="padding:14px 18px;border-radius:24px"`)}<div class="two"><button class="btn q" data-go="${hwHome()}">Done</button><button class="btn" data-m="card" data-act="hwsee">See answers</button></div></div>`;
  },
});
HOOKS.push((d, b) => {
  if (d.hw) { thump(110, 70, .1); hwEnter(+d.hw, b); return true; }
  if (d.hwp != null) { const H = st.hw, i = +d.hwp, off = H.picks[H.i] === i; off ? delete H.picks[H.i] : (H.picks[H.i] = i); thump(off ? 95 : 130, 80, .08); buzz(8); $$("[data-hwp]", live.lastElementChild).forEach((x) => { const y = !off && x == b; x.classList.toggle("pk", y); x.setAttribute("aria-pressed", y); }); $("[data-hwn]", live.lastElementChild).textContent = `${hwDone(H)} answered`; hwKeep(); return true; }
  if (d.hwi != null) { hwAt(+d.hwi); return true; }
  if (d.slip && scr == "mq") { const x = st.rep.qs[st.qi], v = d.slip; if (x.slip != v) { x.slip = v; thump(125, 85, .07); $$("[data-slip]", b.parentElement).forEach((y) => { y.classList.toggle("on", y == b); y.setAttribute("aria-pressed", y == b); }); call("slip", { set: st.rep.set, i: st.qi, why: v }, 1).catch(fail); } return true; }
  if (d.slip && scr == "hw") { const H = st.hw, v = d.slip; if (H.slips[H.i] != v) { H.slips[H.i] = v; thump(125, 85, .07); $$("[data-slip]", b.parentElement).forEach((x) => { x.classList.toggle("on", x == b); x.setAttribute("aria-pressed", x == b); }); call("slip", { set: H.set, i: H.i, why: v }, 1).catch(fail); } return true; }
  if (d.act == "hwmap") { hwStop(); hwKeep(); thump(110, 80, .08); show("hwmap", 420); return true; }
  if (d.act == "hwhand") { hwHand(b); return true; }
  if (d.act == "hwres") { show("hwdone", 520); return true; }
  if (d.act == "hwsee") { const H = st.hw, i = H.qs.findIndex((q, j) => H.picks[j] != null && H.picks[j] != q.a); H.i = Math.max(0, i); show("hw", 520); return true; }
  return false;
});
addEventListener("keydown", (e) => { if (e.metaKey || e.ctrlKey || e.altKey) return; if (scr == "hw" && !st.hw.finished) { const i = "abcde".indexOf(e.key.toLowerCase()); if (i >= 0 && e.key.length == 1) $(`[data-hwp="${i}"]`, live.lastElementChild)?.click(); } });
/* Leaving the page keeps the time and the answers of the homework. */
document.addEventListener("visibilitychange", () => { if (!st.hw || st.hw.finished || !["hw", "hwmap"].includes(scr)) return; if (document.hidden) { hwStop(); hwKeep(); } else if (scr == "hw") hwGo(); });

/* ---- mental maths ----
   A round: the student chooses the time and the kinds of sums, taps one of five answers, and the next sum comes at once. */
let rd = null;
const ON = Object.fromEntries(OPS.map(([k, t]) => [k, t])), SIGN = Object.fromEntries(OPS.map(([k, , s]) => [k, s])), DOING = { add: "adding", sub: "subtracting", mul: "multiplying", div: "dividing", percent: "percentages", fractions: "fractions", squares: "squares" };
const minText = (m) => few(m, "minute"), secText = (ms) => `${(ms / 1000).toFixed(1)} s`, myBoard = () => me.maths.board.find((x) => x.me), myBest = (secs) => myBoard()?.best[secs] ?? null;
const settings = () => (st.round ??= readRound(keep.get("round")) ?? readRound(me.maths.last) ?? structuredClone(ROUND0)), ownMins = () => st.own || !ROUND_MINS.includes(settings().mins);
const keepRound = () => { st.err = null; keep.set("round", st.round); };
/** Turning a kind on again brings back the size it had. */
const lastSize = (k) => st.sizes?.[k] ?? { add: 2, sub: 2, mul: [2, 12, 2, 12], div: [2, 12, 2, 12] }[k] ?? true;
Object.assign(WORDS, { no_round: "That round could not be saved. Start a new one." });
Object.assign(BACK, { maths: "practice", round: "maths", rdone: "maths", mboard: "maths" });

function roundFlip(k) { const r = settings(); if (r[k]) { if (roundKinds(r).length == 1) return say("Keep at least one kind of sum on."); (st.sizes ??= {})[k] = r[k]; r[k] = k == "mul" || k == "div" ? null : k == "add" || k == "sub" ? 0 : false; } else r[k] = lastSize(k); thump(r[k] ? 130 : 95, 80, .07); keepRound(); same(); }
/** A typed number is put right once the student leaves the box: inside the limits, and the smaller one first. */
function roundRange(e) {
  const [k, i] = e.dataset.rng.split(":"), r = settings(), v = r[k], top = (k == "mul" ? [999, 999, 99, 99] : [99, 99, 999, 999])[+i], n = Math.max(2, Math.min(top, +e.value.replace(/[০-৯]/g, (d) => d.charCodeAt(0) - 0x9e6).replace(/\D/g, "") || v[+i])), j = +i ^ 1;
  v[+i] = n; if (+i % 2 ? v[j] > n : v[j] < n) v[j] = n; keepRound(); same();
}
async function roundGo(btn) {
  await wait(btn, async () => { const x = await call("round", { round: settings() }); rd = { ...x, i: 0, picks: [], ms: [], miss: [], score: 0, right: 0, run: 0, best: 0, end: null, lock: true, count: 3 }; show("round", 520); });
  if (scr == "round" && rd && !rd.end) roundCount(rd);
}
function roundCount(s) {
  if (rd != s || scr != "round") return; const h = live.lastElementChild;
  if (s.count) { $("[data-q]", h).textContent = s.count--; thump(130, 100, .1, .16); return void setTimeout(() => roundCount(s), 650); }
  s.lock = false; s.all = s.round.mins * 6e4; s.end = Date.now() + s.all; thump(220, 110, .2, .2); $(".five", h).classList.remove("off"); roundDraw(); s.beat = setInterval(() => roundTick(s), 100);
}
function roundTick(s) {
  if (rd != s || scr != "round") return clearInterval(s.beat); const t = Math.max(0, s.end - Date.now()), h = live.lastElementChild, part = t / s.all, c = $(".clk", h), sec = Math.ceil(t / 1000);
  $("b", c).textContent = mmss(t); c.classList.toggle("low", t < 1e4); const b = $("[data-bar]", h); b.style.transform = `scaleX(${part})`; b.style.background = part > .5 ? G : part > .2 ? U : R;
  if (sec != s.sec) { s.sec = sec; if (sec <= 5 && sec > 0) thump(210, 150, .07, .12); } if (!t) roundOver();
}
/** Puts the next sum in place at once. Nothing slides, because the student is reading against the clock. */
function roundDraw() {
  const s = rd, h = live.lastElementChild, x = (s.now = roundQ(s.round, s.seed, s.i)), q = $("[data-q]", h); s.t0 = Date.now();
  q.textContent = x.q; q.style.setProperty("--f", Math.min(76, Math.floor(480 / x.q.length)) + "px"); $$("[data-n]", h).forEach((b, j) => ($("span", b).textContent = fmt(x.o[j]).replace(/,/g, "")));
  roundLine();
}
function roundLine() { const s = rd, h = live.lastElementChild, x = timesOf(s.run), next = [5, 10, 15].find((n) => s.run < n), m = $("[data-times]", h); $("[data-score]", h).textContent = fmt(s.score); $("[data-run]", h).textContent = s.run ? `${s.run} in a row` : "Start a run"; m.textContent = x > 1 ? `x${x}` : `${next - s.run} more for x2`; m.classList.toggle("hot", x > 1); }
function pop(btn, t, good) { if (calm) return; const a = box(btn), e = document.createElement("div"); e.className = "fly"; e.style.cssText = `left:${a.x + a.w / 2 - 40}px;top:${a.y + 4}px;min-width:80px;background:${good ? "#fff" : R}`; e.textContent = t; live.prepend(e); e.animate([{ transform: "scale(.7)", opacity: 0 }, { transform: "translateY(-30px) scale(1.1)", opacity: 1, offset: .3 }, { transform: "translateY(-46px)", opacity: 1, offset: .7 }, { transform: "translateY(-62px)", opacity: 0 }], { duration: 620, easing: EASE }).finished.then(() => e.remove(), () => e.remove()); }
function roundPick(j) {
  const s = rd; if (!s || s.lock || scr != "round") return; const ms = Date.now() - s.t0, x = s.now; if (ms < 120) return; const h = live.lastElementChild, btn = $(`[data-n="${j}"]`, h), ok = x.o[j] == x.a, was = $("[data-was]", h), card = $(".rq", h);
  s.picks.push(j); s.ms.push(ms); s.i++;
  if (ok) {
    s.run++; s.right++; s.best = Math.max(s.best, s.run); const p = pointsOf(worthOf(s.round, x.k), s.run, ms), tier = [5, 10, 15].includes(s.run); s.score += p; was.textContent = ms < 3000 ? "Fast" : " ";
    thump(190 * 2 ** (Math.min(s.run, 15) / 15), 110, .1, .16); buzz(tier ? [16, 30, 30] : 8); if (tier) { thump(90, 40, .5, .3, .06); an(card, [{ scale: "1" }, { scale: "1.05", offset: .35 }, { scale: "1" }], 380); }
    pop(btn, "+" + fmt(p), true); an(btn, [{ backgroundColor: G }, { backgroundColor: getComputedStyle(btn).backgroundColor }], 260);
  } else {
    s.run = 0; s.score = Math.max(0, s.score - MINUS); s.miss.push(x); was.textContent = `${x.q} is ${x.a}`; thump(92, 60, .16, .14); buzz(24);
    pop(btn, "−" + MINUS, false); an(card, [{ backgroundColor: R, translate: "0" }, { translate: "-9px", offset: .25 }, { translate: "7px", offset: .55 }, { backgroundColor: R, translate: "0", offset: .8 }, { translate: "0" }], 340);
  }
  roundDraw();
}
/** Closing a round needs a second tap, so a slip of the thumb never ends it. */
function roundStop() { const s = rd; if (!s || scr != "round" || s.over) return; if (!s.end || !s.picks.length && s.sure) { clearInterval(s.beat); rd = null; return show("maths"); } if (s.sure) return roundOver(); s.sure = true; const b = $("[data-rd=stop]", live.lastElementChild); b.className = "endit"; b.textContent = "End the round?"; setTimeout(() => { if (rd != s || s.over || scr != "round") return; s.sure = false; b.className = "rnd"; b.innerHTML = ic("x"); }, 3000); }
async function roundOver() { const s = rd; if (!s || s.over) return; s.over = s.lock = true; clearInterval(s.beat); thump(160, 45, .5, .28); buzz([40, 50, 90]); const h = live.lastElementChild; $("[data-q]", h).textContent = s.end - Date.now() > 200 ? "Done" : "Time"; $("[data-was]", h).textContent = " "; if (!s.picks.length) { rd = null; return void setTimeout(() => scr == "round" && show("maths"), 900); } $(".five", h).classList.add("off"); await roundSend(s); }
async function roundSend(s, btn) {
  btn?.classList.add("wait"); try { s.result = await call("round_end", { id: s.id, picks: s.picks, ms: s.ms }, 3); }
  catch (e) { fail(e); btn?.classList.remove("wait"); if (e.code != "offline") { rd = null; return void (scr == "round" && show("maths")); } if (rd == s && scr == "round") $(".five", live.lastElementChild).outerHTML = `<div class="five"><button class="btn" data-rd="send" style="grid-column:1/-1">Save my round again</button></div>`; return; }
  const from = st.pts; st.pts = me.pts = s.result.total; me.day.points = s.result.points; st.from = from; if (rd == s && scr == "round") show("rdone", 600); refresh();
}
/** What the kinds of sums say: strong is right and quick, to work on is often wrong or slow. */
function kindNotes(kinds, round) {
  return Object.entries(kinds).map(([k, x]) => { const p = x.r / x.n, t = x.ms / x.n, par = round ? parOf(worthOf(round, k)) : 4000; return { k, p, t, n: x.n, strong: x.n >= 3 && p >= .85 && t <= par, weak: x.n < 3 ? "" : p < .7 ? "mistakes" : t > par * 1.6 ? "slow" : "" }; }).sort((a, b) => b.p - a.p || a.t - b.t);
}
const digitSeg = (k, r) => `<small class="szl">Digits</small><div class="qk sz" role="group" aria-label="${ON[k]}, digits">${[1, 2, 3].map((n) => `<button class="${r[k] == n ? "on" : ""}" data-f="${k}${n}" data-dig="${k}:${n}" aria-pressed="${r[k] == n}">${n}</button>`).join("")}</div>`;
const rangeRow = (k, r) => `<div class="rng">${[[0, k == "mul" ? "First number" : "Divide by"], [2, k == "mul" ? "Second number" : "Answer"]].map(([i, t]) => `<div><small>${t}</small><span><input inputmode="numeric" maxlength="3" data-rng="${k}:${i}" aria-label="${t}, smallest" value="${r[k][i]}">to<input inputmode="numeric" maxlength="3" data-rng="${k}:${i + 1}" aria-label="${t}, biggest" value="${r[k][i + 1]}"></span></div>`).join("")}</div>`;
Object.assign(V, {
  maths: (s) => {
    const r = settings(), own = ownMins(), op = (k, inner) => `<div class="b d op ${r[k] ? "" : "no"}" data-m="op-${k}"><button class="oph" data-flip="${k}" role="switch" aria-checked="${!!r[k]}" aria-label="${ON[k]}"><b>${SIGN[k]}</b><span>${ON[k]}</span><i class="sw ${r[k] ? "on" : ""}"><i></i></i></button>${r[k] ? inner(k, r) : ""}</div>`, best = myBest(r.mins * 60);
    return `<div class="v k s-maths"><div class="hud">${rnd("practice")}<button class="chip" data-rd="board">${ic("ranks")}Boards</button></div><h1 class="title" style="margin:0 4px">Mental maths</h1>${seg("mins", [...ROUND_MINS.map((m) => [String(m), `${m} min`]), ["own", "Own"]], own ? "own" : String(r.mins), "five_")}${own ? `<div class="ownm"><button class="rnd" data-own="-1" aria-label="Less time">${ic("minus")}</button><b>${minText(r.mins)}</b><button class="rnd" data-own="1" aria-label="More time">${ic("plus")}</button></div>` : ""}<div class="tops ops"><div class="two">${op("add", digitSeg)}${op("sub", digitSeg)}</div>${op("mul", rangeRow)}${op("div", rangeRow)}<div class="chips" style="padding-top:2px">${["percent", "fractions", "squares"].map((k) => `<button class="chip ${r[k] ? "on" : ""}" data-f="${k}" data-flip="${k}" aria-pressed="${!!r[k]}">${ON[k]}</button>`).join("")}</div></div><p class="less">${best == null ? "Each right answer pays 1c. Bigger numbers give more points." : `Your best in ${minText(r.mins)}: ${fmt(best)} points`}</p><button class="btn" data-m="card" data-rd="go">Start</button></div>${nav("practice", "dk")}`;
  },
  round: () => `<div class="v s-round"><div class="hud"><button class="rnd" data-rd="stop" aria-label="End the round">${ic("x")}</button><span class="scn"><b data-score>0</b><small>points</small></span><span class="clk">${ic("clock")}<b>${mmss(rd.round.mins * 6e4)}</b></span></div><div class="track tbar"><b data-bar style="background:${G}"></b></div>${bl("card", "u rq", `<span class="s" data-was> </span><span class="big" data-q role="status" style="--f:76px">3</span><div class="runl"><span data-run>Get ready</span><b data-times>x2 after 5 in a row</b></div>`)}<div class="five off">${rep(5, (i) => `<button class="b d" data-m="n${i}" data-n="${i}"><em>${i + 1}</em><span> </span></button>`)}</div></div>`,
  rdone: (s) => {
    const R_ = rd.result, K = kindNotes(R_.kinds, rd.round), strong = K.filter((x) => x.strong).map((x) => DOING[x.k]), weak = K.filter((x) => x.weak).reverse(), b = R_.bonus.map((g) => `${usd(g.v)} for $${g.at} earned today`);
    const tip = R_.right / R_.n < .6 ? "Slow down. Get them right first, the speed comes after." : weak.length ? `Work on ${weak[0].weak == "slow" ? "your speed in " : ""}${DOING[weak[0].k]}${strong.length ? `. You are strong in ${list(strong.slice(0, 2))}` : ""}.` : strong.length ? `Strong in ${list(strong.slice(0, 3))}. Try bigger numbers.` : "Steady. Aim for under 3 seconds a sum.";
    return `<div class="v s-done s-rdone">${hud(s)}${bl("card", R_.record ? "g" : "u", `<span class="big" style="--f:${R_.score > 99999 ? 72 : 92}px">${fmt(R_.score)}</span><p style="margin-top:6px">points in ${minText(rd.round.mins)}</p><h3 style="margin-top:auto">${R_.old == null ? "Your first score. Beat it next time." : R_.record ? `New best. It was ${fmt(R_.old)}.` : R_.score == R_.old ? "The same as your best" : `Your best is ${fmt(R_.old)}`}</h3>`, `style="flex:.8"`)}${bl("nums", "d", [[`${R_.right}<small>/${R_.n}</small>`, "right"], [Math.round(R_.right / R_.n * 100) + "%", "accuracy"], [R_.run, "in a row"], [secText(R_.ms / R_.n), "a sum"]].map(([n, t]) => `<div><b>${n}</b>${t}</div>`).join(""))}${bl("kinds", "d", `<h3>${tip}</h3><div class="kl">${K.map((x) => `<div class="tb"><span>${ON[x.k]}</span>${track(x.p, x.p >= .85 ? G : x.p >= .7 ? U : R)}<span>${Math.round(x.p * 100)}%</span><span>${secText(x.t)}</span></div>`).join("")}</div>`, `style="flex:1.55"`)}${bl("gain", R_.fair ? "w" : "r", `<span class="big" style="--f:34px">+<i data-up="${R_.add}">${usd(R_.add)}</i></span><span class="s">${R_.fair ? [R_.pay ? "20c for the new best" : "1c for each right answer", ...b].join(". ") : "Under 40% right pays nothing. Slow down a little."}</span>`)}<div class="two"><button class="btn q" data-go="maths">Change</button><button class="btn" data-m="go" data-rd="go">Go again</button></div></div>`;
  },
  mboard: (s) => {
    const k = s.mb ??= "total", v = (x) => (k == "total" ? x.total : x.best[+k * 60]), B = me.maths.board.filter((x) => v(x) != null).sort((a, b) => v(b) - v(a));
    return `<div class="v k s-mboard"><div class="hud">${rnd("maths")}<span class="mu" style="font-size:15px">Points, not dollars</span></div><h1 class="title" style="margin:0 4px">${k == "total" ? "Total points" : `Best in ${minText(+k)}`}</h1>${seg("mb", [["total", "Total"], ...ROUND_MINS.map((m) => [String(m), `${m} min`])], k, "five_")}<div class="tops list">${B.map((x, i) => bl("rk" + i, `rk ${x.me ? "w" : i ? "d" : "g"}`, `<span class="pl">${i + 1}</span><span>${x.me ? "You" : esc(x.n)}</span><span class="p">${fmt(v(x))}</span>`)).join("") || bl("none", "d", `<h3>Nobody has a score here yet</h3><p style="margin-top:6px">Play one round and you are first.</p>`)}</div><button class="btn" data-m="card" data-go="maths">Play a round</button></div>${nav("practice", "dk")}`;
  },
});
HOOKS.push((d, b) => {
  if (d.flip) { roundFlip(d.flip); return true; }
  if (d.dig) { const [k, n] = d.dig.split(":"); settings()[k] = +n; thump(125, 85, .07); keepRound(); same(); return true; }
  if (d.own) { const r = settings(); r.mins = Math.max(1, Math.min(60, r.mins + +d.own)); st.own = true; thump(d.own > 0 ? 130 : 100, 80, .07); keepRound(); same(); return true; }
  if (d.set?.startsWith("mins:")) { const v = d.set.slice(5), r = settings(); st.own = v == "own"; if (!st.own) r.mins = +v; thump(125, 85, .07); keepRound(); same(); return true; }
  if (d.n != null && scr == "round") { if (rd?.down) rd.down = false; else roundPick(+d.n); return true; }
  if (d.rd == "go") { thump(110, 70, .1); roundGo(b); return true; }
  if (d.rd == "stop") { roundStop(); return true; }
  if (d.rd == "send") { roundSend(rd, b); return true; }
  if (d.rd == "board") { thump(110, 70, .1); show("mboard"); refresh(); return true; }
  return false;
});
live.addEventListener("change", (e) => { if (e.target.dataset?.rng) roundRange(e.target); });
live.addEventListener("focusin", (e) => { if (e.target.dataset?.rng) e.target.select(); });
addEventListener("keydown", (e) => { if (e.key == "Enter" && e.target.dataset?.rng) return e.target.blur(); if (scr != "round" || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return; if (/^[1-5]$/.test(e.key)) roundPick(+e.key - 1); else if (e.key == "Escape") roundStop(); });
/* Taps count the moment the finger lands. Waiting for it to lift would cost a tenth of a second each time. */
live.addEventListener("pointerdown", (e) => { if (scr != "round" || e.button) return; const b = e.target.closest("[data-n]"); if (b && rd) { rd.down = true; roundPick(+b.dataset.n); } });

/* ---- classes ---- */
Object.assign(BACK, { class: "classes", page: "class", ask: "today", asks: "me" });
Object.assign(WORDS, { no_class: "This class is not open any more.", no_words: "Write your question first.", no_ask: "That question is not here any more." });
const KIND = { notes: "Notes", slides: "Slides", resources: "Resource" }, classOf = (id) => me.classes.find((c) => c.id == id), checkDone = (c) => !!c.check?.finished;
const hwOfClass = (c) => c.hw && me.homework.find((h) => h.id == c.hw);
/** What is still to do in a class, in the order a student would do it. */
const classLeft = (c) => [...c.files.filter((f) => f.kind != "resources" && f.read < f.n).map((f) => KIND[f.kind].toLowerCase()), ...(hwOfClass(c) && !hwOfClass(c).finished ? ["homework"] : []), ...(c.check && !checkDone(c) ? ["class check"] : [])];
const classNew = () => me.classes.filter((c) => c.shown && c.files.length && !checkDone(c) && !c.files.some((f) => f.read)).at(0);
const classBare = (c) => !c.files.length && !c.check;
const classState = (c) => { const l = classLeft(c); return classBare(c) ? "Files come here soon" : !l.length ? "All done" : cap(`${list([...new Set(l)])} to go`); };
/* A page is drawn on a canvas from memory. It is never an image on the page, so there is nothing to save or drag out. */
const PAGES = new Map(), pageKey = (f, i) => f + ":" + i;
async function pageGet(f, i) {
  const k = pageKey(f, i); if (PAGES.has(k)) return PAGES.get(k); const r = await call("class_page", { file: f, i }, 2), bin = Uint8Array.from(atob(r.img), (c) => c.charCodeAt(0)), bmp = await createImageBitmap(new Blob([bin]));
  if (PAGES.size > 11) { const [old, b] = PAGES.entries().next().value; PAGES.delete(old); b.close(); } PAGES.set(k, bmp); return bmp;
}
async function pageOpen(id, i, btn) {
  await wait(btn, async () => {
    const c = classOf(st.cls), f = c.files.find((x) => x.id == id); await pageGet(id, i); (st.seenp ??= {})[id] ??= new Set(); if (!st.seenp[id].has(i)) { st.seenp[id].add(i); f.read = Math.max(f.read, st.seenp[id].size); }
    const turn = scr == "page" && st.file == id, fwd = i > (st.at ?? 0); Object.assign(st, { file: id, at: i, zoom: 1 }); keep.set("pg" + id, i); show("page", turn ? 0 : 480); if (turn) an($("canvas", live), [{ opacity: .2, translate: `${fwd ? 26 : -26}px 0` }, { opacity: 1, translate: "0 0" }], 260);
  });
}
const pageTurn = (d) => { const f = classOf(st.cls).files.find((x) => x.id == st.file), i = st.at + d; if (i < 0 || i >= f.n) return; thump(d > 0 ? 125 : 100, 80, .07); pageOpen(st.file, i, $(`[data-turn="${d}"]`, live.lastElementChild)); };
/** Draws the page as large as the screen allows, times the zoom. A wide slide fits whole. A tall page fits the width and scrolls. */
function pageDraw(h, keepAt) {
  const box_ = $(".stage", h), cv = $("canvas", h), b = PAGES.get(pageKey(st.file, st.at)); if (!box_ || !b) return; const W = box_.clientWidth, H = box_.clientHeight;
  if (cv.width != b.width || !cv._b) { cv.width = b.width; cv.height = b.height; } if (cv._b != b) { cv.getContext("2d").drawImage(b, 0, 0); cv._b = b; }
  const s = (b.width >= b.height ? Math.min(W / b.width, H / b.height) : Math.min(Math.min(W, 900) / b.width, Math.max(H, 700) / b.height * 1.6)) * st.zoom, old = cv.offsetWidth || 1, mx = keepAt?.x ?? W / 2, my = keepAt?.y ?? H / 2, px = (box_.scrollLeft + mx - cv.offsetLeft) / old, py = (box_.scrollTop + my - cv.offsetTop) / old;
  cv.style.width = b.width * s + "px"; cv.style.height = b.height * s + "px"; if (keepAt) { const n = cv.offsetWidth; box_.scrollLeft = px * n + cv.offsetLeft - mx; box_.scrollTop = py * n + cv.offsetTop - my; }
}
function pageZoom(z, at) { st.zoom = Math.max(1, Math.min(4, z)); const h = live.lastElementChild; pageDraw(h, at ?? {}); $("[data-zoom] b", h).textContent = Math.round(st.zoom * 100) + "%"; }
async function checkGo(btn) { const c = classOf(st.cls); await wait(btn, async () => { hwLoad(await call("class_check", { id: c.id }, 1)); show(st.hw.finished ? "hwdone" : "hw", 560); hwGo(); }); }

/* ---- Ask me ---- */
const asksAt = (p) => me.asks.filter((a) => a.place == p), newReplies = () => me.asks.filter((a) => a.replied_at && !a.seen_at);
/** The button that sits on every question, class and homework. */
const askBtn = (p) => { const A = p ? asksAt(p) : [], hot = A.some((a) => a.replied_at && !a.seen_at); return `<button class="askb ${hot ? "hot" : ""}" data-ask="${p}">${hot ? "Rajin replied" : A.length ? "Your question" : "Ask me"}</button>`; };
function askOpen(p) {
  const old = asksAt(p)[0]?.about; let where = { place: p }, from = old?.from ?? "", q = old?.q ?? "";
  if (scr == "play") { const x = st.qs[st.i]; clock.halt(); where = { set: st.set, k: x.k }; from = x.l ?? "New numbers"; q = x.q; }
  else if (scr == "hw") { const H = st.hw; hwStop(); hwKeep(); where = { hw: H.id, i: H.i }; from = H.title; q = H.qs[H.i].q; }
  else if (scr == "hwmap" || scr == "hwdone") { where = { hw: st.hw.id }; from = st.hw.title; }
  else if (scr == "mq") { where = { mock: st.rep.id, i: st.qi }; from = st.rep.title; q = st.rep.qs[st.qi].q; }
  else if (scr == "class") { const c = classOf(st.cls); where = { cls: c.id }; from = `Class ${c.num}, ${c.title}`; }
  if (st.ask?.p != p) st.asktext = ""; st.ask = { p, where, from, q, back: scr }; thump(110, 80, .08); show("ask", 480); askSeen(p);
}
function askSeen(p) { if (!asksAt(p).some((a) => a.replied_at && !a.seen_at)) return; call("ask_seen", { place: p }, 1).then(() => asksAt(p).forEach((a) => a.replied_at && (a.seen_at ??= new Date().toISOString())), () => {}); }
function askBack() { const b = st.ask.back; if (b == "play") return open(st.i); show(b, 460); if (b == "hw") hwGo(); }
async function askSend(btn) {
  const t = $("textarea", live.lastElementChild), body = t.value.trim(); if (!body) return say(WORDS.no_words); t.blur();
  await wait(btn, async () => { const r = await call("ask", { where: st.ask.where, body }, 1); me.asks = r.asks; st.ask.p = r.place; st.asktext = ""; thump(150, 60, .3, .2); buzz(12); show("ask", 0); const e = $(".msg:last-of-type", live); an(e, [{ opacity: 0, translate: "0 18px" }, { opacity: 1, translate: "0 0" }], 300); });
}
const ago = (iso) => dueText(iso).replace(/^\w/, (c) => c.toUpperCase());

Object.assign(V, {
  classes: (s) => {
    const C = me.classes; if (!C.length) return soonPage(s, "classes", "Classes", "g", "Your first class will open here", "Notes, slides and a 5-question check for every class.");
    return `<div class="v n s-classes">${hud(s)}<h1 class="title" style="margin:2px 4px">Classes</h1><div class="tops"><div class="clist">${C.map((c, i) => { const l = classLeft(c), all = c.files.reduce((a, f) => a + f.n, 0), read = c.files.reduce((a, f) => a + Math.min(f.read, f.n), 0); return bt("cls" + c.id, classBare(c) ? "d" : !l.length ? "g" : C.findIndex((x) => classLeft(x).length) == i ? "u" : "d", `<span class="s">Class ${c.num}${c.shown ? "" : ", hidden from students"}</span><h2>${esc(c.title)}</h2><p>${classState(c)}</p>${all ? track(read / all) : ""}`, `data-cls="${c.id}"`); }).join("")}</div></div></div>${nav("classes")}`;
  },
  class: (s) => {
    const c = classOf(s.cls), h = hwOfClass(c), k = c.check;
    return `<div class="v k s-class"><div class="hud">${rnd("classes")}${askBtn("class:" + c.id)}</div><div class="tops">${bl("cls" + c.id, "u", `<span class="s">Class ${c.num}</span><h2>${esc(c.title)}</h2>${c.note ? `<p class="pre">${esc(c.note)}</p>` : ""}`)}<div class="files">${c.files.map((f) => bt("f" + f.id, "d", `<h3>${esc(f.name)}</h3><span class="s">${KIND[f.kind]}, ${few(f.n, "page")}</span>${track(f.read / f.n, f.read >= f.n ? G : "#fff")}`, `data-file="${f.id}"`)).join("") || bl("nofile", "d", `<h3>Files come here soon</h3>`)}</div>${h || k ? `<div class="${h && k ? "two" : "col"} ck">${h ? bt("h" + h.id, h.finished ? "d" : hwLate(h) ? "r" : "w", `<h3>Homework</h3><p>${h.finished ? `${h.right} of ${h.n} right` : `${hwLate(h) ? "Was due" : "Due"} ${dueText(h.due).split(",")[0]}`}</p>`, `data-hw="${h.id}"`) : ""}${k ? bt("check", k.finished ? "d" : "g", `<h3>Class check</h3><p>${k.finished ? `${k.right} of ${k.n} right` : k.done ? `${k.done} of ${k.n} answered` : `${few(k.n, "question")}, one try`}</p>`, `data-check="1"`) : ""}</div>` : ""}</div></div>${nav("classes", "dk")}`;
  },
  page: (s) => { const f = classOf(s.cls).files.find((x) => x.id == s.file); return `<div class="v s-page"><div class="hud">${rnd("class", "x")}<b class="pn" role="status">${s.at + 1} of ${f.n}</b><button class="chip" data-zoom aria-label="Zoom"><b>${Math.round(s.zoom * 100)}%</b></button></div><div class="stage" data-m="f${f.id}"><canvas role="img" aria-label="${esc(f.name)}, page ${s.at + 1}"></canvas></div><div class="two"><button class="btn q" data-turn="-1" ${s.at ? "" : "disabled"}>Back</button>${s.at < f.n - 1 ? `<button class="btn" data-turn="1">Next</button>` : `<button class="btn" data-go="class">Done</button>`}</div></div>`; },
  ask: (s) => {
    const a = s.ask, A = [...asksAt(a.p)].reverse();
    return `<div class="v k s-ask"><div class="hud">${rnd("askback")}<span class="mu frm">${esc(a.from)}</span></div><h1 class="title" style="margin:0 4px">Ask me</h1><div class="tops">${a.q ? bl("card", "d", `<p class="aq">${rich(a.q)}</p>`) : ""}${A.map((x) => `<div class="msg"><p class="b w pre">${esc(x.body)}</p><small>${ago(x.at)}</small>${x.reply ? `<p class="b g pre">${esc(x.reply)}</p><small>Rajin, ${ago(x.replied_at)}</small>` : `<small>Rajin has not replied yet</small>`}</div>`).join("")}</div><textarea class="inp" name="ask" maxlength="1500" rows="3" placeholder="${A.length ? "Ask something more" : "What are you stuck on?"}" aria-label="Your question">${esc(s.asktext ?? "")}</textarea><button class="btn" data-asksend="1">Send to Rajin</button></div>${nav(NAV.includes(a.back) ? a.back : a.back == "class" ? "classes" : a.back == "asks" ? "me" : a.back == "mq" ? "mocks" : "practice", "dk")}`;
  },
  asks: (s) => {
    const by = new Map(); me.asks.forEach((a) => by.has(a.place) || by.set(a.place, a));
    return `<div class="v k s-asks"><div class="hud">${rnd("me")}${pill(s)}</div><h1 class="title" style="margin:2px 4px">Your questions</h1><div class="tops"><div class="plist">${[...by.values()].map((a) => { const hot = asksAt(a.place).some((x) => x.replied_at && !x.seen_at); return bt("a" + a.id, hot ? "g" : "d", `<h3 class="one">${esc(a.body)}</h3><p>${a.replied_at ? hot ? "New reply" : "Replied" : "Waiting"}</p><div class="due">${esc(a.about.from)}</div>`, `data-ask="${esc(a.place)}"`); }).join("") || bl("none", "d", `<h3>Nothing asked yet</h3><p style="grid-column:1/-1">Every question, class, homework and mock review has an Ask me button.</p>`)}</div></div></div>${nav("me", "dk")}`;
  },
});
HOOKS.push((d, b) => {
  if (d.cls) { thump(110, 70, .1); st.cls = +d.cls; show("class", 520); return true; }
  if (d.file) { thump(110, 70, .1); const f = classOf(st.cls).files.find((x) => x.id == d.file), i = keep.get("pg" + f.id) ?? 0; pageOpen(f.id, f.read < f.n && i < f.n ? i : 0, b); return true; }
  if (d.turn) { pageTurn(+d.turn); return true; }
  if (d.zoom != null) { pageZoom(st.zoom >= 2.9 ? 1 : st.zoom + (st.zoom < 1.4 ? .6 : .7)); return true; }
  if (d.check) { thump(110, 70, .1); checkGo(b); return true; }
  if (d.ask != null) { askOpen(d.ask); return true; }
  if (d.asksend) { askSend(b); return true; }
  if (d.go == "askback") { askBack(); return true; }
  if (d.go == "class" && scr == "page") { thump(100, 80, .08); show("class", 480); refresh(); return true; }
  return false;
});
live.addEventListener("input", (e) => { if (e.target.name == "ask") st.asktext = e.target.value; });
/* two fingers zoom, one finger sideways turns the page, a double tap zooms where it lands */
{ let P = new Map(), start_ = null, tapAt = 0; const at = (h, x, y) => { const r = $(".stage", h).getBoundingClientRect(), z = r.width / $(".stage", h).offsetWidth; return { x: (x - r.left) / z, y: (y - r.top) / z }; }, gap = () => { const [a, b] = [...P.values()]; return Math.hypot(a.x - b.x, a.y - b.y); };
  live.addEventListener("pointerdown", (e) => { if (scr != "page" || !e.target.closest(".stage")) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); start_ = P.size == 2 ? { gap: gap(), zoom: st.zoom } : { x: e.clientX, y: e.clientY, t: Date.now() }; });
  live.addEventListener("pointermove", (e) => { if (scr != "page" || !P.has(e.pointerId)) return; P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size == 2 && start_.gap) { const [a, b] = [...P.values()]; pageZoom(start_.zoom * gap() / start_.gap, at(live.lastElementChild, (a.x + b.x) / 2, (a.y + b.y) / 2)); } });
  const up = (e) => { if (!P.delete(e.pointerId) || scr != "page") return; if (e.type == "pointercancel" && !start_?.t) return; if (start_?.t && !P.size) { const dx = e.clientX - start_.x, dy = e.clientY - start_.y; if (st.zoom == 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.6) pageTurn(dx < 0 ? 1 : -1); else if (e.type == "pointerup" && Math.hypot(dx, dy) < 9) { if (Date.now() - tapAt < 320) { pageZoom(st.zoom > 1 ? 1 : 2.2, at(live.lastElementChild, e.clientX, e.clientY)); tapAt = 0; } else tapAt = Date.now(); } } start_ = null; };
  live.addEventListener("pointerup", up); live.addEventListener("pointercancel", up); }
live.addEventListener("contextmenu", (e) => { if (e.target.closest(".stage")) e.preventDefault(); });
addEventListener("resize", () => { if (scr == "page") pageDraw(live.lastElementChild); });
addEventListener("keydown", (e) => { if (scr != "page" || e.metaKey || e.ctrlKey || e.altKey) return; if (e.key == "ArrowRight") pageTurn(1); else if (e.key == "ArrowLeft") pageTurn(-1); else if (e.key == "Escape") show("class", 480); });

/* The mock room, for English and maths. Black, grey and white, no sound, no points. The rules are kept by the server: this file only shows them and reports what it sees. */
Object.assign(WORDS, { no_mock: "This mock is not here.", mock_early: "This mock is not open yet.", mock_demo: "Do the demo mock first.", mock_late: "The doors have closed for this mock.", mock_over: "This mock is over.", other_device: "This mock is open on your other phone. Go on there, or sign out there first.", no_results: "The results are not out yet." });
Object.assign(BACK, { mrules: "mocks", mdone: "mocks", mres: "mocks", mdemo: "mocks", mdemoend: "mocks", mrep: "mres", mall: "mres", mq: "mall" });
const ROOM = ["mock", "mmap", "mend"], SECS = { english: "English", maths: "Maths" };
let M = null, cover = null, away = null, fsAt = 0, link = Promise.resolve();
const inRoom = () => !!M && ROOM.includes(scr);
/* the server's clock, so a phone with the wrong time still opens the mock at the right moment */
const nowS = () => Date.now() + (me?.skew ?? 0), T_ = (t) => Date.parse(t);
const at = (t, long) => new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Dhaka", ...(long ? { weekday: "short", day: "numeric", month: "short" } : {}), hour: "numeric", minute: "2-digit", hour12: true }).replace(/\b(am|pm)\b/, (x) => (x == "am" ? "a.m." : "p.m.")).replace(/ (?=[ap]\.m\.)/, "\u00a0");
const mocks = () => me?.mocks?.list ?? [], mockOf = (id) => mocks().find((m) => m.id == id), num1 = (n) => String(Math.round(n * 100) / 100);
function stage(m) {
  const n = nowS(); if (m.results && n >= T_(m.results) && n > T_(m.ends)) return "results"; if (m.mine == "done") return "done"; if (n >= T_(m.ends)) return "done";
  if (m.mine == "open") return "back"; if (n >= T_(m.late)) return "missed"; return n >= T_(m.opens) ? "open" : "soon";
}
/* What a card says. One line: the times are on the mock's own page. */
const day_ = (t) => { const d = (x) => new Date(x).toLocaleDateString("en-GB", { timeZone: "Asia/Dhaka", weekday: "short", day: "numeric", month: "short" }).replace(",", ""); return d(T_(t)) == d(nowS()) ? `Today, ${at(t)}` : d(T_(t)); };
const STAGE = { results: (m) => (m.mark == null ? "See the ranking" : `<b class="mark">${num1(m.mark)}</b>`), done: () => "Results soon", missed: () => "Doors closed", back: () => "Go back in", open: () => "Open now", soon: (m) => day_(m.opens) };
const WHEN = { back: (m) => `Ends ${at(m.ends)}`, open: (m) => `Doors close ${at(m.late)}`, soon: (m) => `Opens ${at(m.opens, 1)}` };
const soonV = (s) => soonPage(s, "mocks", "Mocks", "r", "Your mocks will open here", "Full IBA-style mocks in English and maths, with a report after each one.");
const costOf = (m) => (!m ? "nothing" : m == .25 ? "a quarter of a mark" : m == .5 ? "half a mark" : m == 1 ? "1 mark" : `${num1(m)} marks`);
/* Four kinds of card: a result carries the mark, a wait is dimmed, the next mock is the only filled one, later ones are outlines. */
V.mocks = (s) => {
  if (!me.can.mocks) return soonV(s); const ready = me.mocks?.demo, demo = (c, t, p) => bt("demo", `mk ${c}`, `<span><h2>${t}</h2><p>${p}</p></span>${ic("play")}`, `data-mk="demo"`), again = `<button class="again" data-mk="demo">Do the demo mock again</button>`;
  if (!mocks().length) { return soonV(s).replace(/<button[^>]*data-m="weak"[\s\S]*?<\/button>/, () => (ready ? again : demo("u", "Do the demo mock", "4 minutes. You need it before your first mock."))); }
  const RANK = { back: 0, open: 0, soon: 1, done: 2, results: 3, missed: 4 }, L_ = [...mocks()].sort((a, b) => (RANK[stage(a)] ?? 5) - (RANK[stage(b)] ?? 5) || (stage(a) == "soon" ? 1 : -1) * (Date.parse(a.opens) - Date.parse(b.opens))), hot = ["back", "open", "soon"].includes(stage(L_[0])) ? L_[0] : null;
  return `<div class="v n s-hub">${hud(s)}<h1 class="title" style="margin:2px 4px">Mocks</h1>${ready ? "" : demo("w hi", "Demo mock first", "4 minutes. Do it once.")}${L_.map((m) => {
    const k = stage(m), next = m == hot, big = next && ready, off = ["done", "missed"].includes(k), look = next ? `${k == "soon" ? "u" : "r"} ${big ? "hi" : ""}` : k == "results" ? "d" : off ? "d wt" : "d lt";
    return bl("mk" + m.id, `mk ln ${look}`, `<span><${big ? "h2" : "h3"}>${esc(m.title)}</${big ? "h2" : "h3"}><p>${STAGE[k](m)}</p></span>${off ? ic("clock") : ic("play")}`, off ? "" : `data-mk="${k == "results" ? "res" : "rules"}" data-id="${m.id}"`, off ? "div" : "button");
  }).join("")}${ready ? again : ""}</div>${nav("mocks")}`;
};
V.mrules = (s) => {
  const m = mockOf(s.mock), k = stage(m), n = Object.keys(SECS).filter((k) => m.n[k]).map((k) => [k, m.n[k]]), R = [[`${m.mins == 60 ? "One hour" : `${m.mins} minutes`}, same for everyone`, `${n.map(([k, x]) => `${x} ${SECS[k]}`).join(", ")}. It ends at ${at(m.ends)}, even if you start late.`], ["Leave the page and that question locks", "A call or a message counts too, so turn on Do Not Disturb. Leave a 4th time and you get no rank."], ["One phone, one try", "You can't go on from another phone. We also check your timing and compare it with your practice."], [`Wrong costs ${costOf(m.minus)}`, "Right is 1, blank is 0. You can go back and change answers."], ["5c for each right answer", "And 50c when you answer at least half. It comes with the results."]];
  return `<div class="v k s-rules"><div class="hud">${rnd("mocks")}<b style="font-size:16px">${WHEN[k]?.(m) ?? ""}</b></div><h1 class="title">${esc(m.title)}</h1>${R.map(([h, p], i) => bl("ru" + i, "d", `<h3>${h}</h3><p>${p}</p>`)).join("")}${bt("vow", `${s.vow ? "w" : "d"} vow`, `<i class="tick">${s.vow ? `<svg class="ic" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7"/></svg>` : ""}</i><span>I will do this alone. No AI, no notes, no help.</span>`, `data-mk="vow" role="checkbox" aria-checked="${!!s.vow}"`)}${me.mocks.demo || k == "back" ? "" : `<button class="btn" data-m="card" data-mk="demo">Do the demo first</button>`}<button class="btn" ${me.mocks.demo || k == "back" ? "" : "hidden"} data-m="card" data-mk="go" ${s.vow && k != "soon" ? "" : "disabled"}>${k == "soon" ? `Opens in <span data-till style="margin-left:.3em">${mmss(T_(m.opens) - nowS())}</span>` : k == "back" ? "Go back in" : "Start the mock"}</button></div>`;
};
const tl = () => Math.max(0, M.end - Date.now()), mclk = () => `<div class="clk ${tl() < 3e5 ? "low" : ""}" data-t="clk" role="timer" aria-label="Time left">${ic("clock")}<b>${mmss(tl())}</b></div>`;
const saved = () => (M.wait.size ? (M.off ? "No internet. Still trying" : "Saving") : "Saved");
/* Questions are drawn inside a sealed box: copy tools and page readers that grab the page's text find nothing. */
V.mock = () => {
  const q = M.qs[M.i], x = M.map[M.i], n = M.map.length, lng = !!q.p, z = q.q.length, f = lng ? (z < 90 ? 20 : 17) : z < 70 ? 30 : z < 130 ? 25 : z < 220 ? 21 : z < 340 ? 18 : 16, sm = short(q);
  sealed = { p: q.p ?? "", h: q.h ?? "", q: q.q, ...Object.fromEntries(q.o.map((t, i) => ["o" + i, t])) };
  return `<div class="v s-play s-mock"><div class="hud"><button class="rnum" data-mk="map" data-t="who" aria-label="All questions">${M.i + 1} of ${n}${ic("today").replace(/d="[^"]+"/, GRID)}</button>${mclk()}</div><div class="rw mu"><span>${SECS[x.s]}</span><span data-saved>${saved()}</span></div>${bl("card", `d qc ${lng ? "lng" : ""}`, `${q.h ? `<p class="dir" data-seal="h"></p>` : ""}${q.p ? `<div class="pas" data-seal="p" tabindex="0" aria-label="Passage"></div>` : ""}<p class="qt" data-seal="q" style="--f:${f}px"></p>`)}<div class="opts ${sm ? "og" : ""}" style="--o:${Math.max(16, Math.min(25, Math.floor(200 / word(q.o))))}px">${q.o.map((_, i) => bt("o" + i, `opt ${x.a == i ? "w" : "d"}`, `<em>${"ABCDE"[i]}</em><span data-seal="o${i}"></span>`, `data-mk="pick" data-i="${i}" data-f="o${i}" aria-pressed="${x.a == i}" ${x.l ? "disabled" : ""}`)).join("")}</div>${x.l ? `<p class="less">Locked, because you left the page here.</p>` : ""}<div class="two ft"><button class="btn q" data-mk="to" data-i="${M.i - 1}" ${M.i ? "" : "disabled"}>Back</button><button class="btn" data-mk="${M.i + 1 < n ? "to" : "map"}" data-i="${M.i + 1}">${M.i + 1 < n ? (x.a == null && !x.l ? "Skip" : "Next") : "All questions"}</button></div></div>`;
};
V.mmap = () => {
  const by = [...new Set(M.map.map((x) => x.s))], done = M.map.filter((x) => x.a != null).length;
  return `<div class="v s-map"><div class="hud"><h1 class="title">${done} of ${M.map.length}</h1>${mclk()}</div><div class="tops">${by.map((k) => `<h3>${SECS[k]}</h3><div class="cells">${M.map.map((x, i) => (x.s == k ? `<button class="${x.a != null ? "on" : ""} ${x.l ? "lk" : ""} ${i == M.i ? "me" : ""}" data-mk="to" data-i="${i}" aria-label="Question ${i + 1}, ${x.a != null ? "answered" : "blank"}${x.l ? ", locked" : ""}">${i + 1}</button>` : "")).join("")}</div>`).join("")}</div><p class="less">White is answered. Crossed out is locked.</p><div class="two"><button class="btn q" data-mk="end">Finish</button><button class="btn" data-mk="to" data-i="${M.i}">Carry on</button></div></div>`;
};
V.mend = () => { const b = M.map.filter((x) => x.a == null).length; return `<div class="v s-end"><div class="hud"><span></span>${mclk()}</div>${bl("card", "d", `<h2>Finish the mock?</h2><p style="margin-top:12px;font-size:19px">${b ? `${few(b, "question")} still blank.` : "Every question is answered."} You can't come back in after this.</p>`, `style="flex:1;justify-content:center"`)}<div class="two"><button class="btn q" data-mk="finish">Finish</button><button class="btn" data-mk="to" data-i="${M.i}">Carry on</button></div></div>`; };
V.mdone = (s) => { const m = mockOf(s.mock); return `<div class="v s-end">${bl("card", "u", `<h2 style="font-size:52px;letter-spacing:-.045em">Handed in</h2><p style="margin-top:12px;font-size:19px">${m?.results ? `Your result, your money and the ranking open ${at(m.results, 1)}.` : "Your result, your money and the ranking open here soon."}</p>`, `style="flex:1;justify-content:center"`)}<button class="btn" data-go="mocks">Done</button></div>`; };
const nth = (n) => n + (n % 100 > 10 && n % 100 < 14 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th");
V.mres = (s) => {
  const r = s.res, me_ = r.mine, B = r.board, S = me_ ? Object.keys(SECS).filter((k) => me_.sections?.[k]).map((k) => [k, me_.sections[k]]) : [], of = S.reduce((a, [, x]) => a + x.of, 0);
  const line = (x) => `<div class="b rk ${x.me ? "w" : "d"}" ${x.me ? "data-mine" : ""}><span class="pl">${x.r ?? ""}</span><span>${x.me ? "You" : esc(x.n)}${x.r ? "" : "<small>No rank, you left more than 3 times</small>"}</span><span class="p">${num1(x.t)}</span></div>`;
  const rows = [...B]; if (me_ && !me_.r) { const i = rows.findIndex((x) => x.t <= me_.total); rows.splice(i < 0 ? rows.length : i, 0, { me: true, t: me_.total }); }
  return `<div class="v k s-res"><div class="hud">${rnd("mocks")}<b style="font-size:18px">${esc(r.title)}</b></div>${me_ ? bl("card", "u", `<div style="display:flex;align-items:baseline;gap:10px"><span class="big" style="--f:76px">${num1(me_.total)}</span>${of ? `<span style="font-weight:600;font-size:20px">of ${of}</span>` : ""}</div><p style="margin-top:6px;font-weight:600;opacity:1">${[me_.r ? `${nth(me_.r)} of ${B.length}` : "", me_.paid ? `${usd(me_.paid)} earned` : ""].filter(Boolean).join(", ")}</p><div class="secs">${S.map(([k, x]) => `<div><b>${num1(x.m)}</b>${SECS[k]}, of ${x.of}</div>`).join("")}</div>`) : bl("card", "d", `<h2>You did not sit this one</h2><p style="margin-top:8px">Here is how the others did.</p>`)}${me_ ? `<div class="two rb"><button class="btn" data-mk="rep">Your report</button><button class="btn q" data-mk="all">Every answer</button></div>` : ""}<h3 style="margin:6px 4px 0">Ranking</h3><div class="tops list">${rows.map(line).join("") || `<p class="mu" style="padding:8px 4px">Nobody is on the ranking yet.</p>`}</div></div>${nav("mocks", "dk")}`;
};

/* ---- the report ----
   One screen, one finding, one picture. Every headline is written from this student's own numbers. */
const nameOf = (k) => NAME[k] ?? k, secName = SECS, marks = (n) => `${num1(n)} mark${n == 1 ? "" : "s"}`, inMin = (ms) => { const s = Math.round(ms / 1000), m = Math.floor(s / 60); return m ? `${m} min${s % 60 ? ` ${s % 60} s` : ""}` : `${s} s`; };
const many_ = (n, w) => `${n} ${w}${n == 1 ? "" : "s"}`;
const row_ = (name, v, right, c, note = "") => `<div class="hb"><span>${name}${note ? `<small>${note}</small>` : ""}</span><b>${right}</b><div class="track"><b style="transform:scaleX(${Math.max(.015, Math.min(1, v))});background:${c}"></b></div></div>`;
function pages(R) {
  const P = [], q = R.qs, half = R.minus, had = R.all.filter((m) => m.total != null), at_ = had.findIndex((m) => m.id == R.id), old = had[at_ - 1], up = old && R.mine.total - old.total, same_ = old && old.of == had[at_].of;
  if (old) { const share = (m) => Math.max(0, m.total) / m.of * 100; P.push(["up", up > 0 && same_ ? "g" : "d", up > 0 ? (same_ ? `You went up ${marks(up)}` : `${num1(R.mine.total)} of ${had[at_].of} this time`) : up < 0 ? (same_ ? `You went down ${marks(-up)}` : `${num1(R.mine.total)} of ${had[at_].of} this time`) : "The same mark as last time", `<div class="bars">${R.all.map((m) => `<div><strong style="--f:${m.id == R.id ? 44 : 26}px">${m.total == null ? "" : num1(m.total)}</strong><b class="${m.id == R.id ? "me" : ""} ${m.total == null ? "no" : ""}" style="--h:${m.total == null ? 3 : Math.max(5, share(m))}%"></b><small>${esc(m.title.replace(/^Mock /, ""))}</small></div>`).join("")}</div>`, `${esc(old.title)} was ${num1(old.total)} of ${old.of}. This one is ${num1(R.mine.total)} of ${had[at_].of}.`]); }
  if (q.length) {
    const r = q.filter((x) => x.me === x.a).length, b = q.filter((x) => x.me == null).length, w = q.length - r - b, n = q.length;
    P.push(["w", w ? "r" : "g", w && half ? `Wrong answers took ${marks(w * half)} from you` : w ? `${few(w, "wrong answer")}, ${few(b, "blank")}` : "No marks lost to wrong answers", `<div class="stack"><i class="k" style="flex:${r}"></i><i class="h" style="flex:${w}"></i><i class="o" style="flex:${b}"></i></div><div class="tri"><div><strong>${r}</strong>right</div><div><strong>${w}</strong>wrong</div><div><strong>${b}</strong>blank</div></div>`, w && half ? `${r} minus ${num1(w * half)} is ${num1(r - w * half)}. If you can't rule out any option, leave it blank.` : w ? "A wrong answer costs nothing in this mock, so never leave a blank." : b ? `${few(b, "blank")} left marks on the table. Guess when you can rule out two options.` : "Every question answered, every one right."]);
    const T = [...R.topics].sort((x, y) => y.r / y.n - x.r / x.n || y.n - x.n), best = T.filter((x) => x.n > 1 && x.r / x.n >= .5).slice(0, 2);
    P.push(["t", "d", best.length ? `Strongest in ${list(best.map((x) => nameOf(x.k)))}` : "No strong chapter yet", `<div class="hbs tight">${T.map((x) => row_(cap(nameOf(x.k)), x.r / x.n, `${x.r} of ${x.n}`, x.r / x.n >= .7 ? "var(--g)" : x.r / x.n >= .4 ? "#fff" : "var(--r)")).join("")}</div>`, ""]);
    const secs = Object.keys(SECS).filter((s) => q.some((x) => x.s == s)).map((s) => { const z = q.filter((x) => x.s == s); return { s, n: z.length, ms: z.reduce((a, x) => a + x.ms, 0) }; }), all = secs.reduce((a, x) => a + x.ms, 0);
    if (all > 0) { const big = secs.reduce((a, x) => (x.ms > a.ms ? x : a)), slow = q.map((x, i) => [x, i]).filter(([x]) => x.me !== x.a).sort((x, y) => y[0].ms - x[0].ms)[0], pace = R.mins * 6e4 / n; P.push(["time", "w", `${secName[big.s]} took ${Math.round(big.ms / 6e4) || 1} of your ${Math.round(all / 6e4) || 1} minutes`, `<div class="hbs">${secs.map((x) => row_(secName[x.s], x.ms / all, inMin(Math.round(x.ms / 6e4) * 6e4 || x.ms), "#000", `${Math.round(x.ms / x.n / 1000)} s each`)).join("")}</div>`, `The paper gives you ${Math.round(pace / 1000)} seconds a question.${slow && slow[0].ms > pace * 1.5 ? ` Question ${slow[1] + 1} took ${inMin(slow[0].ms)} for no mark.` : ""}`, slow && slow[0].ms > pace * 1.5 ? `<button class="go" data-mk="q" data-i="${slow[1]}" data-show="all">See question ${slow[1] + 1}</button>` : ""]); }
    if (all > 0) {
      const S_ = secs.filter((x) => x.ms > 5000).map((x) => { const z = q.filter((y) => y.s == x.s), r_ = z.filter((y) => y.me === y.a).length, w_ = z.filter((y) => y.me != null && y.me !== y.a).length; return { ...x, p: r_ + w_ ? r_ / (r_ + w_) : 0, e: (r_ - w_ * half) / (x.ms / 6e4) }; }).sort((x, y) => y.e - x.e), top = S_[0], low = S_.at(-1);
      if (S_.length > 1 && top.e > 0) P.push(["eff", "u", `${secName[top.s]} gave you the most for your time`, `<div class="hbs">${S_.map((x) => row_(secName[x.s], x.e / top.e, num1(Math.round(x.e * 10) / 10), "#000", `${Math.round(x.p * 100)}% right, ${Math.round(x.ms / x.n / 1000)} s each`)).join("")}</div>`, `Marks earned per minute. ${low.e <= 0 ? `${secName[low.s]} earned nothing for its time.` : top.e / low.e >= 1.5 ? `A minute on ${secName[top.s]} paid about ${num1(Math.round(top.e / low.e * 2) / 2)} times as much as one on ${secName[low.s]}.` : "All your sections paid about the same."}`]);
      // Only answered questions: how often each length of thinking ended in the right answer.
      const B_ = [["Under 30 s", 0, 3e4], ["30 s to 1 min", 3e4, 6e4], ["1 to 2 min", 6e4, 12e4], ["Over 2 min", 12e4, 1e12]].map(([t, a, z]) => { const y = q.filter((x) => x.me != null && x.ms >= a && x.ms < z); return { t, n: y.length, p: y.length ? y.filter((x) => x.me === x.a).length / y.length : 0 }; }).filter((x) => x.n), fair = B_.filter((x) => x.n >= 4), hi = fair.length > 1 && fair.reduce((a, x) => (x.p > a.p ? x : a)), lo = hi && fair.reduce((a, x) => (x.p < a.p ? x : a)), av = (f) => { const y = q.filter((x) => x.me != null && f(x)); return y.length ? Math.round(y.reduce((a, x) => a + x.ms, 0) / y.length / 1000) : null; }, ra = av((x) => x.me === x.a), wa = av((x) => x.me !== x.a);
      if (hi) P.push(["fast", "d", hi.p - lo.p < .1 ? "Speed did not change your accuracy" : lo == fair.at(-1) ? "Your slowest answers were your weakest" : lo == fair[0] ? "Your quickest answers were your weakest" : `Answers of ${lo.t} were your weakest`, `<div class="hbs">${B_.map((x) => row_(x.t, x.p, `${Math.round(x.p * 100)}% right`, hi.p - lo.p < .1 ? "#fff" : x == hi ? "var(--g)" : x == lo ? "var(--r)" : "#fff", many_(x.n, "answer"))).join("")}</div>`, ra != null && wa != null ? `A right answer took you ${ra} s, a wrong one ${wa} s.` : ""]);
      // The exam in four equal parts, by when each answer was given.
      const T_ = R.used ?? 0, F = T_ > 24e4 ? [0, 1, 2, 3].map((k) => { const y = q.filter((x) => x.me != null && x.at != null && Math.min(3, Math.max(0, Math.floor(x.at / T_ * 4))) == k); return { n: y.length, r: y.filter((x) => x.me === x.a).length, m: y.filter((x) => x.s == "maths").length }; }) : [], end = F[3], bef = F.slice(0, 3).reduce((a, x) => ({ n: a.n + x.n, r: a.r + x.r }), { n: 0, r: 0 }), most_ = Math.max(1, ...F.map((x) => x.n)), unseen = q.filter((x) => x.me == null && !x.ms).length;
      if (end?.n >= 3 && bef.n >= 6) { const d = end.r / end.n - bef.r / bef.n, last = Math.round(T_ / 24e4); P.push(["late", "w", d < -.12 ? `The last ${last} minutes were your weakest` : d > .12 ? `You finished strong` : "You held steady to the end", `<div class="qrt">${F.map((x, i) => `<div><strong>${x.r}<small> of ${x.n}</small></strong><b style="--h:${x.n / most_ * 100}%"><i style="height:${x.n ? x.r / x.n * 100 : 0}%"></i></b><span>${i ? `${Math.round(T_ / 24e4 * i)} to ${Math.round(T_ / 24e4 * (i + 1))} min` : `First ${last} min`}</span></div>`).join("")}</div>`, `Black is right. ${Math.round(end.r / end.n * 100)}% right at the end, ${Math.round(bef.r / bef.n * 100)}% before.${unseen ? ` You never opened ${many_(unseen, "question")}.` : end.m / end.n > .6 ? " Most of the last ones were maths." : ""}`]); }
      const C = q.filter((x) => x.f != null && x.me !== x.f), v_ = (p, x) => (p == null ? 0 : p === x.a ? 1 : -half), net = C.reduce((a, x) => a + v_(x.me, x) - v_(x.f, x), 0), up_ = C.filter((x) => x.me === x.a).length, dn = C.filter((x) => x.f === x.a).length;
      if (C.length) P.push(["chg", net > 0 ? "g" : net < 0 ? "r" : "d", net > 0 ? `Changing answers won you ${marks(net)}` : net < 0 ? `Changing answers cost you ${marks(-net)}` : "Changing answers made no difference", `<div class="tri vast"><div><strong>${up_}</strong>became right</div><div><strong>${dn}</strong>were right at first</div><div><strong>${C.length - up_ - dn}</strong>never right</div></div>`, net < 0 ? "Your first choice was often better. Change it only when you find a real mistake." : net > 0 ? "Checking again worked for you. Keep some minutes for it." : `You changed ${many_(C.length, "answer")}.`]);
    }
    const L3 = R.topics.filter((x) => x.lost).slice(0, 3), W = ["", "One chapter", "Two chapters", "Three chapters"]; if (L3.length) P.push(["weak", "d", `${W[L3.length]} cost you the most`, `<div class="hbs">${L3.map((x, i) => row_(cap(nameOf(x.k)), x.lost / L3[0].lost, marks(x.lost), ["var(--r)", "var(--u)", "#fff"][i], [x.w && `${x.w} wrong`, x.b && `${x.b} blank`].filter(Boolean).join(", "))).join("")}</div>`, R.fix.length ? `Your fix-it set has 15 questions on ${list(R.fix.map(nameOf))}.` : "", R.fix.length ? `<button class="go" data-mk="fix">${ic("play")}Start the fix-it set</button>` : ""]);
  }
  return P;
}
V.mrep = (s) => { const P = pages(s.rep), i = Math.min(s.pg, P.length - 1), [k, c, h, pic, foot, extra = ""] = P[i] ?? ["none", "d", "Nothing to report yet", "", ""], last = i >= P.length - 1; return `<div class="v s-rep"><div class="hud">${rnd("mres", "x")}<div class="stp">${P.map((_, j) => `<b class="${j <= i ? "on" : ""}"></b>`).join("")}</div></div>${bl("card", `${c} story p-${k}`, `<h2>${h}</h2><div class="pic">${pic}</div>${foot ? `<p class="ft_">${foot}</p>` : ""}${extra}`)}<div class="two ft"><button class="btn q" data-mk="pg" data-i="${i - 1}" ${i ? "" : "disabled"}>Back</button>${last ? (s.rep.qs.length ? `<button class="btn" data-mk="all">Every answer</button>` : `<button class="btn" data-go="mres">Done</button>`) : `<button class="btn" data-mk="pg" data-i="${i + 1}">Next</button>`}</div></div>`; };
const kindOf = (x) => (x.me == null ? "b" : x.me === x.a ? "r" : "w"), picked_ = () => st.rep.qs.map((x, i) => [x, i]).filter(([x]) => st.show == "all" || kindOf(x) == st.show);
V.mall = (s) => { const q = s.rep.qs, n = (k) => q.filter((x) => kindOf(x) == k).length, by = [...new Set(q.map((x) => x.s))], L_ = picked_(); return `<div class="v s-all"><div class="hud">${rnd("mres")}<b style="font-size:18px">${esc(s.rep.title)}</b></div><h1 class="title">Every answer</h1>${seg("show", [["w", `${n("w")} wrong`], ["b", `${n("b")} blank`], ["r", `${n("r")} right`], ["all", "All"]], s.show, "four")}<div class="tops">${by.map((k) => { const z = L_.filter(([x]) => x.s == k); return z.length ? `<h3>${SECS[k]}</h3><div class="cells">${z.map(([x, i]) => `<button class="k-${kindOf(x)}" data-mk="q" data-i="${i}" aria-label="Question ${i + 1}, ${{ r: "right", w: "wrong", b: "blank" }[kindOf(x)]}">${i + 1}</button>`).join("")}</div>` : ""; }).join("") || `<p class="mu" style="padding:12px 4px">Nothing here.</p>`}</div><p class="less">Tap a number to see the question, the right answer and why.</p></div>`; };
V.mq = (s) => {
  const i = s.qi, x = s.rep.qs[i], k = kindOf(x), L_ = picked_().map((y) => y[1]), j = L_.indexOf(i), z = x.q.length, f = z < 70 ? 28 : z < 130 ? 24 : z < 220 ? 20 : z < 340 ? 17 : 16, A = "ABCDE", sm = short(x), go = (n, t, q) => `<button class="btn ${q}" data-mk="q" data-i="${n}" ${n == null ? "disabled" : ""}>${t}</button>`, right = bl("o" + x.a, "g", `<small>${k == "r" ? "You chose" : "It is"} ${A[x.a]}</small><span>${rich(x.o[x.a])}</span>`);
  return `<div class="v s-play s-mq"><div class="hud">${rnd(BACK.mq)}<b style="font-size:18px;flex:1;margin-left:12px">Question ${i + 1}</b>${askBtn(`mock:${s.rep.id}:${i}`)}</div><div class="rw mu"><span>${cap(nameOf(x.k))}</span><span>${x.ms ? inMin(x.ms) : ""}</span></div>${bl("card", "u qc sh", `${x.h ? `<p class="dir">${rich(x.h)}</p>` : ""}<p class="qt" style="--f:${f}px">${rich(x.q)}</p>`)}<div class="two pr ${sm ? "" : "lg"}" style="--o:${word([x.o[x.me ?? x.a], x.o[x.a]]) > 9 ? 16 : 19}px">${k == "w" ? bl("o" + x.me, "r", `<small>You chose ${A[x.me]}</small><span>${rich(x.o[x.me])}</span>`) : k == "b" ? bl("ob", "d", `<small>${x.l ? "Locked" : "You left it"}</small><span>Blank</span>`) : ""}${right}</div>${bl("panel", "d ans", `${k == "w" ? `<h2>What went wrong?</h2>${slipRow(x.slip)}` : `<h2>${k == "r" ? "Right, plus 1" : "Blank, 0"}</h2>`}<div class="ex">${rich(x.x || "No explanation for this one yet.").replace(/\n/g, "<br>")}${x.p ? `<details class="psgx"><summary>Read the passage again</summary><p>${rich(x.p)}</p></details>` : ""}</div>`)}<div class="two ft">${go(L_[j - 1], "Back", "q")}${go(L_[j + 1], "Next", "")}</div></div>`;
};

/* ---- talking to the server ---- */
const line_ = (f) => (link = link.catch(() => {}).then(f)), nap_ = (ms) => new Promise((r) => setTimeout(r, ms));
function note(off) { if (!M) return; M.off = off; const e = $("[data-saved]", live.lastElementChild); if (e) e.textContent = saved(); }
const tune = (left) => { if (M && left != null) M.end = Date.now() + left; };
/** Sends waiting answers one after another, and opens a question with the last one. Answers are tried again until they arrive. */
const save = (open) => M?.demo ? Promise.resolve({}) : line_(async () => {
  const m = M; for (;;) {
    if (!m || M != m) return; const [i, p] = m.wait.entries().next().value ?? [], last = m.wait.size <= 1;
    try {
      const r = await call("mock_save", { mock: m.id, ...(i != null ? { i, pick: p } : {}), ...(last && open != null ? { open } : {}) }); tune(r.left);
      if (i != null) { if (m.wait.get(i) === p) m.wait.delete(i); if (!r.ok) m.map[i].l = true; } note(false); if (last) return r;
    } catch (e) { if (e.code != "offline") throw e; note(true); if (open != null) throw e; await nap_(2500); }
  }
});
function trouble(e) { if (e?.code == "mock_over") return closeRoom(); if (["other_device", "no_mock", "signed_out"].includes(e?.code)) { quit(); if (token) show("mocks"); } fail(e); }
async function enterMock(btn) {
  const id = st.mock; full();
  await wait(btn, async () => {
    const r = await call("mock_go", { mock: id }); M = { id, i: r.i, map: r.map, qs: { [r.i]: r.q }, end: Date.now() + r.left, wait: new Map(), leaves: r.leaves, max: r.max, off: false };
    guard(true); show("mock", 560); if (navigator.webdriver) saw("robot"); if (screen.isExtended) saw("screens");
  });
  if (!M && document.fullscreenElement) document.exitFullscreen().catch(() => {});
}
async function openQ(i, btn) {
  if (!M || busy) return; if (M.qs[i]) { M.i = i; show("mock", 340); return save(i).catch(trouble); }
  busy = true; btn?.classList.add("wait"); try { const r = await save(i); if (!M) return; M.qs[i] = r.q; M.i = i; busy = false; if (inRoom()) show("mock", 340); } catch (e) { trouble(e); } finally { busy = false; btn?.classList.remove("wait"); }
}
function choosePick(i) { const x = M.map[M.i]; if (x.l) return; x.a = x.a == i ? null : i; if (M.demo) { M.picks++; return same(); } M.wait.set(M.i, x.a); same(); save().catch(trouble); }
/** Time over, or the student pressed finish. */
async function closeRoom() {
  if (!M || M.closing) return; if (M.demo) return endDemo(); M.closing = true; const id = M.id; st.mock = id; live.lastElementChild.style.pointerEvents = "none";
  for (let k = 0; k < 40; k++) try { await Promise.race([save().catch(() => {}), nap_(3000)]); take(await call("mock_end", { mock: id })); break; } catch (e) { if (e.code != "offline") { try { take(await call("home", {}, 2)); } catch {} break; } note(true); await nap_(3000); }
  quit(); if (token) show("mdone", 560);
}
function quit() { M = null; coachOff(); guard(false); uncover(); if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); }

/* ---- the watch ---- */
const saw = (kind, ref = Date.now(), ms = 0) => M?.demo ? Promise.resolve(demoSaw(kind)) : call("mock_saw", { mock: M.id, kind, ref, ms }, 2).then((r) => { if (M && ["hidden", "blur"].includes(kind)) { M.leaves = r.leaves; if (M.map[r.i]) M.map[r.i].l = true; } return r; }).catch((e) => { if (e.code == "mock_over") closeRoom(); });
function cover_(h, p, b, f) { uncover(); cover = document.createElement("div"); cover.id = "cov"; cover.innerHTML = h ? `<div><h2>${h}</h2><p>${p}</p>${b ? `<button class="btn">${b}</button>` : ""}</div>` : ""; document.body.append(cover); if (f) $("button", cover)?.addEventListener("click", f); }
function uncover() { cover?.remove(); cover = null; }
function full() { const d = document.documentElement; if (!document.fullscreenEnabled || document.fullscreenElement) return Promise.resolve(); fsAt = Date.now(); return d.requestFullscreen({ navigationUI: "hide" }).catch(() => { fsAt = -1; }); }
function gone(kind) {
  if (!inRoom() || M.closing) return; if (away) { if (kind == "hidden" && away.kind == "blur" && !away.sent) { away.kind = kind; tell(); } return; }
  if (kind == "blur" && Date.now() - fsAt < 2500) return; away = { at: Date.now(), kind, sent: false }; cover_();
  if (kind == "hidden") tell(); else away.timer = setTimeout(tell, 1200);
}
/** Sent at once, in a way that still arrives while the page is closing. */
function tell() { if (!away || away.sent || !M) return; away.sent = true; clearTimeout(away.timer); if (M.demo) return; try { navigator.sendBeacon(API, JSON.stringify({ a: "mock_saw", t: token, mock: M.id, kind: away.kind, ref: away.at, ms: 0 })); } catch {} }
async function back() {
  if (!away) return; const a = away; clearTimeout(a.timer); away = null; if (!inRoom()) return uncover(); if (!a.sent) return uncover(), check();
  cover_("Welcome back", "One moment.", "", null); const r = await saw(a.kind, a.at, Date.now() - a.at); if (!M || M.closing) return uncover(); if (r) M.leaves = r.leaves; const n = r?.i ?? M.i, over = M.leaves > M.max;
  cover_("You left the mock", `Question ${n + 1} is locked now. ${over ? "You left more than 3 times, so this mock gives you no rank. Your marks still count for you." : `You have left ${few(M.leaves, "time")}. Leave a 4th time and you get no rank.`} The clock kept running.`, "Carry on", () => { uncover(); full(); if (inRoom()) same(); check(); });
}
/** Split screen and leaving full screen: the question hides until it is put right. */
function check() {
  if (!inRoom() || away || M.closing) return; const touch = navigator.maxTouchPoints > 0 && Math.min(screen.width, screen.height) < 900, tall = innerHeight >= innerWidth, a = Math.min(screen.width, screen.height), b = Math.max(screen.width, screen.height), sw = tall ? a : b, sh = tall ? b : a;
  if (touch && (innerWidth < sw * .8 || innerHeight < sh * .55)) { if (M.bad != "split") saw("split"); M.bad = "split"; return cover_("Use the whole screen", "Close the other app or the split screen. The clock is running."); }
  if (document.fullscreenEnabled && !document.fullscreenElement && fsAt > 0 && Date.now() - fsAt > 1500) { if (M.bad != "full") saw("full"); M.bad = "full"; return cover_("Back to full screen", "The mock stays in full screen. The clock is running.", "Full screen", () => full().then(() => { M && (M.bad = null); uncover(); if (fsAt < 0) return; })); }
  if (M.bad) { M.bad = null; uncover(); }
}
const no = (e) => { if (!inRoom()) return; e.preventDefault(); if (["copy", "cut"].includes(e.type)) saw("copy"); }, NOTE = (e) => { if (!inRoom()) return; const k = e.key.toLowerCase(), c = e.ctrlKey || e.metaKey; if (k == "printscreen" || (c && k == "p") || (e.metaKey && e.shiftKey && "345".includes(k))) saw("print"); if (k == "f12" || (c && "cxpsaufg".includes(k)) || k == "printscreen") { if (c && "cx".includes(k)) saw("copy"); e.preventDefault(); e.stopPropagation(); } };
let beat = null, wake = null;
const awake = () => navigator.wakeLock?.request("screen").then((w) => (wake = w)).catch(() => {});
function guard(on_) { document.body.classList.toggle("room", on_); clearInterval(beat); wake?.release?.().catch(() => {}); wake = null; away = null; if (!on_) return; awake(); let n = 0; beat = setInterval(() => { if (!M) return; n++; const e = $(".clk", live.lastElementChild), t = mmss(tl()); if (e) { const b = $("b", e); if (b.textContent != t) b.textContent = t; e.classList.toggle("low", tl() < 3e5); } if (!tl()) return closeRoom(); if (n % 80 == 0 && !M.demo && !M.wait.size) line_(() => call("mock_save", { mock: M.id })).then((r) => { tune(r?.left); note(false); }).catch((x) => (x?.code == "offline" ? note(true) : trouble(x))); }, 250); }
for (const t of ["copy", "cut", "contextmenu", "selectstart", "dragstart", "beforeprint"]) document.addEventListener(t, no, true);
addEventListener("keydown", NOTE, true); addEventListener("blur", () => gone("blur")); addEventListener("focus", () => { if (!document.hidden) back(); });
document.addEventListener("visibilitychange", () => (document.hidden ? gone("hidden") : (back(), M && awake()))); addEventListener("pagehide", () => gone("hidden")); addEventListener("resize", () => setTimeout(check, 300)); document.addEventListener("fullscreenchange", () => setTimeout(check, 1600));
addEventListener("beforeunload", (e) => { if (inRoom() && !M.demo && !M.closing) e.preventDefault(); });
/* waiting for the doors to open */
setInterval(() => { if (scr != "mrules" || busy || mo) return; const m = mockOf(st.mock), e = $("[data-till]", live.lastElementChild); if (!m || !e) return; if (stage(m) == "soon") e.textContent = mmss(T_(m.opens) - nowS()); else same(); }, 500);

live.addEventListener("click", (e) => {
  const b = e.target.closest("[data-mk]"); if (!b || b.disabled) return; const k = b.dataset.mk;
  if (k == "rules") { st.mock = +b.dataset.id; st.vow = false; return show("mrules", 560); }
  if (k == "res") return wait(b, async () => { st.res = await call("mock_result", { mock: +b.dataset.id }); st.res.id = +b.dataset.id; const h = show("mres", 560); $("[data-mine]", h)?.scrollIntoView({ block: "center" }); });
  if (k == "demo") return show("mdemo", 560); if (k == "demogo") return enterDemo(); if (k == "demodone") return leaveDemo(b);
  if (k == "rep" || k == "all") return wait(b, async () => { if (st.rep?.id != st.res.id) st.rep = await call("mock_report", { mock: st.res.id }); st.pg = 0; st.show ??= "w"; show(k == "rep" ? "mrep" : "mall", 560); });
  if (k == "pg") { st.pg = +b.dataset.i; return show("mrep", 460); }
  if (k == "q") { st.qi = +b.dataset.i; if (b.dataset.show) st.show = b.dataset.show; BACK.mq = scr == "mq" ? BACK.mq : scr; return show("mq", scr == "mq" ? 340 : 480); }
  if (k == "fix") { Object.assign(st, { src: "past", exam: "both", subj: "b", topics: [...st.rep.fix], level: "mixed", n: 15 }); choose("build"); BACK.time = "mrep"; return; }
  if (k == "vow") { st.vow = !st.vow; return same(); }
  if (k == "go") return enterMock(b);
  if (!M || M.closing) return;
  if (k == "pick") return choosePick(+b.dataset.i); if (k == "to") return openQ(+b.dataset.i, b); if (k == "map") return show("mmap", 420); if (k == "end") return show("mend", 420); if (k == "finish") return closeRoom();
});

/* ---- the demo mock ----
   The real room with 12 easy questions that live here, not on the server, and a coach that shows one thing at a time. Nothing in it is saved, only that it was finished. */
const DEMO = {
  english: [["What is the opposite of \"early\"?", ["soon", "late", "first", "quick"], 1], ["She has lived here ___ 2019.", ["for", "by", "since", "from"], 2], ["Which sentence is correct?", ["He does not like tea.", "He do not like tea.", "He does not likes tea.", "He not like tea."], 0], ["What does \"once in a blue moon\" mean?", ["every month", "at night", "very often", "very rarely"], 3], ["Which word is spelled correctly?", ["recieve", "receive", "receeve", "receve"], 1]],
  maths: [["What is 25% of 80?", ["15", "25", "40", "20"], 3], ["If x + 7 = 15, what is x?", ["8", "7", "22", "9"], 0], ["What comes next?\n3, 6, 12, 24, ...", ["36", "30", "48", "27"], 2], ["One pen costs 15 taka. How much do 6 pens cost?", ["75 taka", "90 taka", "80 taka", "96 taka"], 1], ["What is the average of 4, 8 and 12?", ["6", "12", "24", "8"], 3], ["What is 3/4 of 40?", ["30", "10", "28", "32"], 0], ["What is 15 x 6?", ["80", "96", "90", "75"], 2]],
};
const inQ = (i) => scr == "mock" && M.i == i, last_ = ".ft .btn:last-child";
/* t: what the ring is around. on: when the step may show. act: what the student may tap. ok: when it is done. Without act there is a button. */
const LESSON = [
  { on: () => inQ(0), t: ".clk", h: "Your time", p: "A real mock is longer. It ends at the same moment for everyone, and it never pauses." },
  { on: () => inQ(0), t: ".qc", h: "One question at a time", p: "It can't be copied, and copying is noted. Read it, answer it, move on." },
  { on: () => inQ(0), t: ".opts", h: "Tap an answer", p: "Any one you like.", act: "[data-mk=pick]", ok: () => M.map[0].a != null },
  { on: () => inQ(0), t: ".opts", h: "Right is 1, blank is 0", p: "A wrong answer can cost marks. Each mock says how much before you start. Tap your answer again to clear it." },
  { on: () => inQ(0), t: "[data-saved]", h: "Saved", p: "We have your answer. If the internet drops, stay on the page and keep answering. It sends them when you are back." },
  { on: () => inQ(0), t: last_, h: "Go to question 2", p: "Tap Next.", act: last_, ok: () => M.i == 1 },
  { on: () => inQ(1), t: last_, h: "Not sure? Skip it", p: "You can come back later. Tap Skip.", act: last_, ok: () => M.i == 2 },
  { on: () => inQ(2), t: ".rnum", h: "See every question", p: "Tap the number.", act: ".rnum", ok: () => scr == "mmap" },
  { on: () => scr == "mmap", t: ".tops", h: "The sections", p: "English and maths. White means answered. Do them in any order." },
  { on: () => scr == "mmap", t: "[data-mk=to][data-i='5']", h: "Jump to another section", p: "Tap 6.", act: "[data-mk=to][data-i='5']", ok: () => inQ(5) },
  { on: () => inQ(5), t: ".opts", h: "Change your mind", p: "Tap one answer, then a different one.", act: "[data-mk=pick]", ok: () => { M.from ??= M.picks; return M.picks - M.from > 1; } },
  { on: () => inQ(5), t: ".ft .btn:first-child", h: "Go back one", p: "Tap Back.", act: ".ft .btn:first-child", ok: () => inQ(4) },
  { on: () => inQ(4), t: ".opts", h: "Now the rules that keep it fair", p: "If you leave the page, the question you are on locks. Try it: go to another app and come back.", b: "Show me", f: () => { away = { at: Date.now() - 3000, kind: "hidden", sent: true }; back(); }, ok: () => M.map.some((x) => x.l) },
  { on: () => scr == "mock" && M.map[M.i].l, t: ".opts", h: "This one is locked", p: "Its answer can't change now. All the other questions still work." },
  { on: () => scr == "mock", h: "Leave a 4th time and you get no rank", p: "You still get your marks. A call or a message can count as leaving, so turn on Do Not Disturb before you start." },
  { on: () => scr == "mock", t: last_, h: "Carry on", p: "Answer the next ones yourself. We stop you when there is something to know.", act: last_, ok: () => M.i > 4 },
  { on: () => inQ(6), t: ".qc", h: "Your paper is your own", p: "Everyone gets the questions and options in a different order. A friend's letters won't help you." },
  { on: () => inQ(7), t: ".qc", h: "Maths needs paper", p: "Keep a pen and paper next to you. No calculator." },
  { on: () => inQ(8), h: "Use the whole screen", p: "Split screen hides the question until you close it. Copy, print and right click are off, and we note each try." },
  { on: () => inQ(9), h: "One phone, one try", p: "A second phone can't get in. If your page closes, open the mock again on the same phone. Your answers are there, but the clock kept running." },
  { on: () => inQ(10), h: "What Rajin sees", p: "Time on each question, very fast right answers, and how your mock compares with your practice. These are clues, not proof." },
  { on: () => inQ(11), t: last_, h: "The last question", p: "Answer it if you like, then tap All questions.", act: last_ + ",[data-mk=pick]", ok: () => scr == "mmap" },
  { on: () => scr == "mmap", t: ".tops", h: "Check before you finish", p: "Dark ones are blank. Tap one to go back to it. Crossed out ones are locked." },
  { on: () => scr == "mmap", t: "[data-mk=end]", h: "Finish", p: "Done early? Tap Finish. If time runs out, we hand it in for you.", act: "[data-mk=end]", ok: () => scr == "mend" },
  { on: () => scr == "mend", t: "[data-mk=finish]", h: "The last step", p: "After this you can't go back in. Tap Finish.", act: "[data-mk=finish]", ok: () => false },
];
V.mdemo = () => `<div class="v k s-end s-demo"><div class="hud">${rnd("mocks")}</div>${bl("demo", "w", `<h2 style="font-size:52px;letter-spacing:-.045em">Demo mock</h2><p style="margin-top:12px;font-size:19px">12 easy questions in the real mock room. We show you every button and every rule while you use them.</p>`, `style="flex:1;justify-content:center"`)}${bl("ru0", "d", `<h3>About 4 minutes</h3><p>Do it once before your first mock. Nothing here counts.</p>`)}<button class="btn" data-m="card" data-mk="demogo">Start the demo</button></div>`;
V.mdemoend = (s) => { const d = s.demo; return `<div class="v s-end s-demo">${bl("card", "w", `<h2 style="font-size:52px;letter-spacing:-.045em">You are ready</h2><p style="margin-top:12px;font-size:19px">${d.r} right, ${d.w} wrong, ${d.b} blank. In a real mock each wrong answer can cost you marks, so read its rules first.</p>`, `style="flex:1;justify-content:center"`)}${bl("ru0", "d", `<h3>Results come later</h3><p>They open for everyone at once, so nobody can pass answers on.</p>`)}${bl("ru1", "d", `<h3>Then you see where you stand</h3><p>Your mark, your sections, and your place on the ranking.</p>`)}<button class="btn" data-mk="demodone">Done</button></div>`; };
function enterDemo() {
  const secs = ["english", "maths"], all = secs.flatMap((s) => DEMO[s].map((q) => [s, q])); full();
  M = { demo: true, i: 0, map: all.map(([s]) => ({ s, a: null, l: false })), qs: Object.fromEntries(all.map(([, [q, o]], i) => [i, { q, p: null, o }])), key: all.map(([, q]) => q[2]), end: Date.now() + 9e5, wait: new Map(), leaves: 0, max: 3, off: false, picks: 0, step: 0 };
  guard(true); show("mock", 560); coachOn();
}
const demoSaw = (kind) => { if (["hidden", "blur"].includes(kind)) { M.leaves++; M.map[M.i].l = true; } return { leaves: M.leaves, i: M.i }; };
function endDemo() { const r = M.map.filter((x, i) => x.a === M.key[i]).length, b = M.map.filter((x) => x.a == null).length; st.demo = { r, b, w: M.map.length - r - b }; quit(); show("mdemoend", 560); call("mock_demo").then(take).catch(() => {}); }
/** The demo counts once the server knows. If that failed at the end of the demo, Done tries again. */
const leaveDemo = (b) => wait(b, async () => { if (!me.mocks?.demo) take(await call("mock_demo")); show("mocks", 560); });

/* the coach: one ring that travels to the thing it talks about, and one card at the top or the bottom, away from it */
let co = null;
function coachOn() {
  coachOff(); co = document.createElement("div"); co.id = "coach"; co.innerHTML = `<i></i><div role="status"><button class="cx" aria-label="Leave the demo">${ic("x")}</button><h3></h3><p></p><button class="btn"></button></div>`; document.body.append(co);
  $(".btn", co).addEventListener("click", () => { const s = LESSON[M.step]; if (s.f) s.f(); else { M.step++; coach(); } }); $(".cx", co).addEventListener("click", () => { quit(); show("mocks", 560); }); co.timer = setInterval(coach, 90); coach();
}
function coachOff() { if (!co) return; clearInterval(co.timer); co.remove(); co = null; }
const teach = () => { const s = M && LESSON[M.step]; return s && s.on() ? s : null; };
function coach() {
  if (!M?.demo || !co || mo || busy) return; let s = LESSON[M.step]; if (!s) return; if (s.ok?.() && (co.now == s)) { M.step++; s = LESSON[M.step]; }
  const c = $("div", co), ring = $("i", co), on_ = !!s?.on() && !cover; co.classList.toggle("on", on_); if (!on_) return;
  const v = (x) => (typeof x == "function" ? x() : x);
  if (co.now != s) { co.now = s; $("h3", c).textContent = v(s.h); $("p", c).textContent = v(s.p); const b = $(".btn", c); b.hidden = !!s.act; b.textContent = s.b ?? "Got it"; an($("h3", c), [{ opacity: 0 }, { opacity: 1 }], 260); an($("p", c), [{ opacity: 0 }, { opacity: 1 }], 320); if (!s.act) b.focus({ preventScroll: true }); }
  const e = s.t && $(s.t, live.lastElementChild), r = e?.getBoundingClientRect(), H = innerHeight, h = c.offsetHeight, x = live.getBoundingClientRect(), pad = 5;
  ring.classList.toggle("no", !r); const g = r ?? { left: x.left + x.width / 2, top: H / 2, width: 0, height: 0, bottom: H / 2 };
  Object.assign(ring.style, { left: g.left - pad + "px", top: g.top - pad + "px", width: g.width + pad * 2 + "px", height: g.height + pad * 2 + "px", borderRadius: r ? Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 16, (g.height + 10) / 2) + pad + "px" : "0" });
  /* the side where the card hides less of what it talks about, and next to it if there is room */
  const over = (y) => Math.max(0, Math.min(y + h, g.bottom + 14) - Math.max(y, g.top - 14)), spots = r ? [g.bottom + 16, g.top - h - 16].filter((y) => y >= 10 && y + h <= H - 10).concat(10, H - h - 10) : [(H - h) / 2], y = spots.reduce((a, b) => (over(b) < over(a) ? b : a));
  c.style.transform = `translate(-50%, ${Math.round(y)}px)`; const w = c.offsetWidth / 2 + 14, mid = r && innerWidth >= 900 ? r.left + r.width / 2 : x.left + x.width / 2; c.style.left = Math.max(w, Math.min(innerWidth - w, mid)) + "px";
}
/* while a step is on, only what it asks for works. In between, answers and Next work, so no lesson is missed */
document.addEventListener("click", (e) => {
  if (!M?.demo || M.closing || e.target.closest?.("#cov, #coach > div")) return; const s = teach(), b = e.target.closest?.("button"); if (b && b.matches(s ? s.act ?? "#none" : "[data-mk=pick], .ft .btn")) return;
  if (!live.contains(e.target)) return; e.preventDefault(); e.stopPropagation(); if (s) an($("div", co), [{ scale: "1" }, { scale: "1.03" }, { scale: "1" }], 260);
}, true);

/* ---- my progress and the weekly report ---- */
const PLACE = [["all", "All"], ["practice", "Practice"], ["homework", "Homework"], ["mocks", "Mocks"]], Cap = (k) => cap(NAME[k]), secs = (ms) => (ms >= 99500 ? `${mmss(ms)} min` : `${Math.round(ms / 1000)} s`), heat = (p) => (p >= 70 ? G : p >= 60 ? U : R), here = () => st.prog.places[st.place];
/** One line for each part of the dashboard: what the numbers say, never only the numbers. */
const SAYS = {
  ch: (v) => (v.weak.length ? `${Cap(v.weak[0])} needs you most` : v.best.length ? `${Cap(v.best[0])} is your strongest` : "Not enough answers yet"),
  time: (v) => (v.losing.length ? `${Cap(v.losing[0].k)} eats your time` : v.time.fr + v.time.sr + v.time.fw + v.time.sw < 8 ? "Not enough answers yet" : v.time.fw > v.time.sw ? "Most mistakes are fast ones" : "No chapter wastes your time"),
  why: (v) => { const [k, n] = Object.entries(v.why).sort((a, b) => b[1] - a[1])[0]; return n ? { unknown: "Mostly things you didn't know", silly: "Mostly silly mistakes", time: "Mostly running out of time", guess: "Mostly guesses" }[k] : "Tell me why after a wrong answer"; },
  skip: (v) => (v.cold.length ? `${Cap(v.cold[0].k)}, untouched for ${v.cold[0].ago} days` : v.skipped.length ? `${few(v.skipped.reduce((a, x) => a + x.n, 0), "question")} skipped` : v.never.length ? `${few(v.never.length, "chapter")} not started` : "Nothing left behind"),
  sums: (x) => (x.length ? x[0].p < 85 ? `Work on ${DOING[x[0].k]}` : "Every kind is going well" : "Play a round to see it here"),
};
const bar_ = (name, note, p, right, c) => `<div class="hb"><span>${name}${note ? `<small>${note}</small>` : ""}</span><b>${right}</b><div class="track"><b style="transform:scaleX(${Math.max(.015, Math.min(1, p))});background:${c}"></b></div></div>`;
const PD = {
  ch: (v) => {
    const J = v.chapters.filter((c) => c.last >= 8).sort((a, b) => a.p - b.p), F = v.chapters.filter((c) => c.n && c.last < 8);
    return `${J.length ? bl("panel", "d", `<div class="hbs">${J.map((c) => bar_(Cap(c.k), `${c.r} of the last ${c.last}, ${secs(c.ms)} each${c.state == "learned" ? ". Learned" : ""}`, c.p / 100, c.p + "%", heat(c.p))).join("")}</div>`) : ""}${F.length ? bl("few", "d", `<h3>${J.length ? "Not enough practice yet" : "Each chapter opens at 8 answers"}</h3><div class="hbs">${F.map((c) => bar_(Cap(c.k), "", c.last / 8, `${c.last} of 8`, "#fff")).join("")}</div>`) : ""}${J.length ? `<p class="less">Learned means 20 answers, 80% right, on 2 different days.</p>` : ""}${J.length || F.length ? "" : bl("panel", "d", `<h3>Your chapters show up here</h3><p>Answer 8 questions in a chapter and you will see how much of it you get right.</p>`)}`;
  },
  time: (v) => {
    const T = v.time, box = (c, n, t) => `<div class="b ${c}"><strong>${n}</strong><p>${t}</p></div>`, lv = (name, L) => (L.some((x) => x.n) ? `<h3>${name}</h3><div class="hbs">${L.filter((x) => x.n).map((x) => bar_(cap(x.l), `${x.p}% right`, x.ms / 1000 / (name == "Maths" ? st.prog.slow.m : st.prog.slow.e) / 2, secs(x.ms), "#fff")).join("")}</div>` : "");
    return `<div class="quad">${box("g", T.fr, "Fast and right")}${box("d", T.sr, "Slow but right")}${box("r", T.fw, "Fast and wrong")}${box("w", T.sw, "Slow and wrong")}</div>${v.losing.length ? bl("lose", "d", `<h3>Slow and still wrong</h3><div class="hbs">${v.losing.slice(0, 5).map((c) => bar_(Cap(c.k), `${secs(c.ms)} each`, c.n / c.of, `${c.n} of ${c.of}`, R)).join("")}</div>`) : ""}${v.levels.e.some((x) => x.n) || v.levels.m.some((x) => x.n) ? bl("lv", "d", lv("English", v.levels.e) + lv("Maths", v.levels.m)) : ""}<p class="less">Slow is above ${st.prog.slow.e} seconds in English and ${st.prog.slow.m} in maths.</p>`;
  },
  why: (v) => { const all = Object.values(v.why).reduce((a, b) => a + b, 0), W_ = SLIPS.map(([k, t]) => [t, v.why[k]]).sort((a, b) => b[1] - a[1]); return all ? bl("panel", "d", `<div class="hbs">${W_.map(([t, n], i) => bar_(t, "", n / all, n, i ? "#fff" : R)).join("")}</div>`) + `<p class="less">What you told me after wrong answers, in the last 30 days.</p>` : bl("panel", "d", `<h3>Nothing here yet</h3><p>After a wrong answer, tap what went wrong. The totals show up here.</p>`); },
  skip: (v) => { const top = v.skipped[0]?.n ?? 1; return `${v.cold.length ? bl("cold", "d", `<h3>Untouched for 14 days</h3><div class="hbs">${v.cold.map((c) => bar_(Cap(c.k), "", Math.min(1, c.ago / 60), few(c.ago, "day"), R)).join("")}</div>`) : ""}${v.skipped.length ? bl("panel", "d", `<h3>Skipped in the last 30 days</h3><div class="hbs">${v.skipped.map((c) => bar_(Cap(c.k), "", c.n / top, c.n, "#fff")).join("")}</div>`) : ""}${v.never.length ? bl("never", "d", `<h3>Not started</h3><p>${cap(list(v.never.map((k) => NAME[k])))}</p>`) : ""}${v.cold.length + v.skipped.length + v.never.length ? "" : bl("panel", "g", `<h3>Nothing left behind</h3><p>You have been to every chapter.</p>`)}`; },
  sums: () => { const S = st.prog.sums; return S.length ? bl("panel", "d", `<div class="hbs">${S.map((x) => bar_(cap(DOING[x.k]), `${secsOf(x.ms)} each, ${few(x.n, "sum")}`, x.p / 100, x.p + "%", x.p >= 85 ? G : x.p >= 70 ? U : R)).join("")}</div>`) + `<p class="less">From your last 20 rounds.</p>` : bl("panel", "d", `<h3>No rounds yet</h3><p>Play one round of mental maths first.</p>`); },
};
const secsOf = (ms) => `${(ms / 1000).toFixed(1)} s`, topicsNow = (k) => { const v = here(); return (k == "time" ? v.losing.map((c) => c.k) : k == "skip" ? [...v.cold.map((c) => c.k), ...v.skipped.map((c) => c.k), ...v.never] : v.weak).slice(0, 3); };
const dayOf = (d) => { const x = new Date(d); return `${x.getUTCDate()} ${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][x.getUTCMonth()]}`; }, weekName = (w) => `${dayOf(w)} to ${dayOf(Date.parse(w) + 6 * 864e5)}`;
Object.assign(BACK, { prog: "me", pdet: "prog", week: "me" });
Object.assign(V, {
  prog: (s) => {
    const v = here(), b = (k, c, t, say_) => bt(k, c, `<h3>${t}</h3><p>${say_}</p>`, `data-pd="${k}"`);
    return `<div class="v k s-prog"><div class="hud">${rnd("me")}${pill(s)}</div><h1 class="title">My progress</h1>${seg("place", PLACE, s.place, "four")}${v.n ? bl("card", "u", `<span class="big">${v.p}%</span><p><b>right in the last 30 days</b></p><p>${few(v.n, "question")}, ${secs(v.ms)} each${v.learned.length ? `. ${few(v.learned.length, "chapter")} learned` : ""}</p>`) : bl("card", "u", `<h2>Nothing here yet</h2><p>${{ all: "Answer a few questions first.", practice: "Do a practice set first.", homework: "Hand in a homework first.", mocks: "It fills up when mock results open." }[s.place]}</p>`)}<div class="two">${b("ch", v.best.length && !v.weak.length ? "g" : "w", "Chapters", SAYS.ch(v))}${b("time", "d", "Time", SAYS.time(v))}</div><div class="two">${b("why", "r", "Mistakes", SAYS.why(v))}${b("skip", "d", "Left behind", SAYS.skip(v))}</div>${b("sums", "d", "Mental maths", SAYS.sums(s.prog.sums))}</div>${nav("me", "dk")}`;
  },
  pdet: (s) => { const v = here(), k = s.pd, T = topicsNow(k), go_ = ["ch", "time", "skip"].includes(k) && T.length; return `<div class="v k s-pdet"><div class="hud">${rnd("prog")}<span class="mu frm">${k == "sums" ? "Mental maths" : { all: "Everything", practice: "Practice", homework: "Homework", mocks: "Mocks" }[s.place]}</span></div><h1 class="title">${k == "sums" ? SAYS.sums(s.prog.sums) : SAYS[k](v)}</h1><div class="tops">${PD[k](v)}</div>${go_ ? `<button class="btn" data-pfix="1">${`15 questions on ${T.length > 1 ? "these" : NAME[T[0]]}`}</button>` : ""}</div>${nav("me", "dk")}`; },
  week: (s) => {
    const W_ = me.weekly, w = W_[s.wk], f = w.facts, p = f.n ? Math.round(f.r / f.n * 100) : 0, p0 = f.n0 >= 20 && f.n >= 20 ? p - Math.round(f.r0 / f.n0 * 100) : null, H = f.hw, box = (n, t, c = "d") => `<div class="b ${c}"><strong>${n}</strong><p>${t}</p></div>`;
    return `<div class="v k s-week"><div class="hud">${rnd("me")}<span class="mu frm">${weekName(w.week)}</span></div><h1 class="title">Your week</h1><div class="tops">${w.note ? bl("card", "w", `<p class="pre">${esc(w.note)}</p><small>Rajin</small>`) : ""}<div class="quad">${box(fmt(f.n), `questions on ${few(f.days, "day")}`)}${box(p + "%", `right${p0 == null || !p0 ? "" : p0 > 0 ? `, up ${p0} points` : `, down ${-p0} points`}`, p0 > 0 ? "g" : "d")}${box(usd(f.cents), "earned")}${box(H.all ? `${H.on_time} of ${H.all}` : "0", H.all ? "homework on time" : "homework due", H.missed ? "r" : "d")}</div>${w.tips.length ? bl("tips", "u", `<h3>What to do next</h3><ul>${w.tips.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`) : ""}${f.mocks.length ? bl("mk", "d", `<h3>Mocks</h3>${f.mocks.map((m) => `<p class="ln_"><span>${esc(m.title)}</span><b>${num1(m.total)} of ${m.of}</b></p>`).join("")}`) : ""}${f.sums.rounds ? bl("sm", "d", `<h3>Mental maths</h3><p class="ln_"><span>${few(+f.sums.rounds, "round")}</span><b>${f.sums.r} of ${f.sums.n} right</b></p>`) : ""}</div>${W_.length > 1 ? `<div class="two"><button class="btn q" data-wk="1" ${W_[s.wk + 1] ? "" : "disabled"}>Older</button><button class="btn q" data-wk="-1" ${s.wk ? "" : "disabled"}>Newer</button></div>` : ""}</div>${nav("me", "dk")}`;
  },
});
const newWeek = () => (me.weekly ?? []).find((w) => !w.seen);
function weekOpen(i) { st.wk = i; show("week", 480); const w = me.weekly[i]; if (!w.seen) { w.seen = true; call("weekly_seen", { week: w.week }, 1).catch(() => {}); } }
HOOKS.push((d, b) => {
  if (d.prog) { wait(b, async () => { st.prog = await call("progress", {}, 1); st.place ??= "all"; show("prog", 520); }); return true; }
  if (d.pd) { st.pd = d.pd; show("pdet", 520); return true; }
  if (d.pfix) { Object.assign(st, { src: "past", exam: "both", subj: "b", topics: topicsNow(st.pd), level: "mixed", n: 15 }); choose("build"); BACK.time = "pdet"; return true; }
  if (d.week) { weekOpen(Math.max(0, me.weekly.findIndex((w) => !w.seen))); return true; }
  if (d.wk) { weekOpen(st.wk + +d.wk); return true; }
});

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