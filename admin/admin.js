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

return{MT,ET,isMaths,SP,sprintQ}})();
/** Reads pasted questions. One question looks like this: a number and the question, options A) to E), "Answer: B", and if wanted "Why:", "Chapter:" and "Level:".
    "Passage:" goes above the questions that share it. Whatever is missing comes back as a problem, never as a guess. */
function readPaste(raw, base, topicOf) {
  const lines = String(raw).replace(/\r/g, "").replace(/[\u2013\u2014]/g, "-").replace(/\u00a0/g, " ").split("\n"), START = /^\s*(?:q(?:uestion)?\s*\.?\s*)?(\d{1,3})\s*[.):](?:\s+|(?=[^\s\d]))(?=\S)/i, OPT = /^\s*\(?([a-e])\s*[).:]\s*(?=\S)/i;
  const numbered = lines.some((l) => START.test(l)), out = []; let cur = null, last = 0, into = "", gap = false, passage = "";
  const letter = (i) => "abcde"[i], open = (text) => { cur = { question: text, options: [], answer: null, why: "", topic: base.topic, difficulty: base.difficulty, passage: passage.trim(), bad: [] }; out.push(cur); into = "question"; };
  /** "A) 5  B) 6  C) 7" on one line becomes three lines. */
  const parts = (l) => { if (!OPT.test(l)) return [l]; const cut = [0]; let next = "abcde".indexOf(OPT.exec(l)[1].toLowerCase()) + 1; for (const m of l.matchAll(/\s\(?([a-e])[).:]\s*(?=\S)/gi)) if (m[1].toLowerCase() === letter(next)) { cut.push(m.index); next++; } return cut.map((x, i) => l.slice(x, cut[i + 1])); };
  for (const line of lines) {
    if (!line.trim()) { gap = true; continue; }
    for (const l of parts(line)) {
      const word = /^\s*(correct answer|answer|ans|why|explanation|solution|chapter|topic|level|difficulty|passage)\s*(?:is\b)?\s*[:.=-]\s*(.*)$/i.exec(l), k = word?.[1].toLowerCase(), v = word?.[2].trim(), start = START.exec(l), opt = OPT.exec(l);
      if (k === "passage") { passage = /^(none|end)\.?$/i.test(v) ? "" : v; cur = null; into = "passage"; }
      else if (start && (!cur || cur.options.length > 1 && +start[1] === last + 1)) { last = +start[1]; open(l.slice(start[0].length).trim()); }
      else if (cur && /^(correct answer|answer|ans)$/.test(k ?? "")) { const a = /^\(?([a-e])(?![a-z])/i.exec(v), same = cur.options.findIndex((o) => o.toLowerCase() === v.toLowerCase()); cur.answer = a ? "abcde".indexOf(a[1].toLowerCase()) : same < 0 ? null : same; into = ""; }
      else if (cur && /^(why|explanation|solution)$/.test(k ?? "")) { cur.why = v; into = "why"; }
      else if (cur && /^(chapter|topic)$/.test(k ?? "")) { const t = topicOf(v); if (t) cur.topic = t; else cur.bad.push(`no chapter called "${v}"`); into = ""; }
      else if (cur && /^(level|difficulty)$/.test(k ?? "")) { if (/^(easy|medium|hard)\b/i.test(v)) cur.difficulty = v.toLowerCase().match(/^\w+/)[0]; else cur.bad.push("the level must be easy, medium or hard"); into = ""; }
      else if (cur && opt && into !== "why" && opt[1].toLowerCase() === letter(cur.options.length)) { cur.options.push(l.slice(opt[0].length).trim()); into = "option"; }
      else if (into === "passage" && (numbered || !gap)) passage += (gap ? "\n\n" : passage ? "\n" : "") + l.trim();
      else if (!numbered && (!cur || gap && cur.options.length > 1)) open(l.trim());
      else if (cur && into === "option") cur.options[cur.options.length - 1] += " " + l.trim();
      else if (cur && into) cur[into] += (cur[into] ? "\n" : "") + l.trim();
      gap = false;
    }
  }
  for (const q of out) { if (!q.question) q.bad.push("the question is empty"); if (q.options.length < 2) q.bad.push("it needs options, each starting with A), B), C)"); if (q.answer == null) q.bad.push(`no answer. Add a line like "Answer: B"`); else if (q.answer >= q.options.length) q.bad.push("the answer is not one of the options"); }
  return out;
}

/* Rajin's side: add students, send codes, give homework, see how it goes, decide on reported questions. */
(() => {
  const API = "https://oncwkblxovrvxuiffsxo.supabase.co/functions/v1/mentorship", SITE = "https://jirajin.github.io/super-shiny-mentorship", KEY = "men-team", $ = (s, r = document) => r.querySelector(s), box = $("#team"), esc = (t) => String(t ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"), rich = (t) => esc(t).replace(/&lt;(\/?(?:u|b|sup|sub))>/g, "<$1>"), fmt = (n) => Number(n).toLocaleString("en-US");
  const usd = (c) => "$" + (c / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }), when = (t) => (t ? new Date(t).toLocaleString("en-GB", { timeZone: "Asia/Dhaka", day: "numeric", month: "short", hour: "numeric", minute: "2-digit", hour12: true }) : "never");
  const WORDS = { signed_out: "That key does not work.", bad_phone: "That is not a Bangladeshi mobile number.", bad_request: "Fill in the name and the number.", no_student: "That student is not here any more. Refresh the page.", not_open: "Open the platform for this student first.", no_homework: "That homework is not here any more. Refresh the page.", no_title: "Give the homework a title.", no_questions: "Add at least one question.", no_students: "Choose at least one student.", bad_due: "Choose the deadline.", bad_question: "One of the questions is not complete.", offline: "No internet right now. Try again." };
  const DEMO = "01300000000", DRAFT = "men-draft"; let hws = [], seen = {}, sure = null, mode = "bank", making = false;
  let key = null, data = null, tab = "who", find = "", codes = {}, hush; try { key = sessionStorage.getItem(KEY) ?? localStorage.getItem(KEY); } catch {}
  const say = (t) => { const e = $("#say"); e.textContent = t; e.classList.add("on"); clearTimeout(hush); hush = setTimeout(() => e.classList.remove("on"), 4000); };
  async function call(a, b = {}) { let r; try { r = await (await fetch(API, { method: "POST", body: JSON.stringify({ a, t: key, ...b }) })).json(); } catch { throw new Error("offline"); } if (r.error) throw new Error(r.error); return r; }
  const forget = () => { try { sessionStorage.removeItem(KEY); localStorage.removeItem(KEY); } catch {} key = data = null; codes = {}; draw(); };
  const message = (c) => `Hi ${c.name.split(" ")[0]}, Super Shiny Mentorship is open for you.\n\n${SITE}\n\nSign in with this WhatsApp number and the code ${c.code}. It works on two devices, so please keep it to yourself.`;
  const codeBlock = (phone) => { const c = codes[phone]; return c ? `<div class="big">${c.code.slice(0, 3)} ${c.code.slice(3)}</div><p class="mu">Shown only now. Making a new code stops this one.</p><a class="go g" target="_blank" rel="noopener noreferrer" href="https://wa.me/88${phone}?text=${encodeURIComponent(message(c))}">Open WhatsApp with the message</a>` : ""; };
  function person(s) {
    return `<article class="c"><div class="row" style="align-items:center"><h2 style="flex:1">${esc(s.name)}</h2>${s.open ? "" : `<span class="tag r" style="flex:none">Closed</span>`}</div><p class="mu" style="margin-top:-8px">${s.nick ? `${esc(s.nick)} on the leaderboard${s.off_board ? ", kept off it" : ""}` : s.code_at ? "Has not signed in yet" : "No code yet"}</p>
      <div class="nums"><div><b>${fmt(s.today)}</b>today</div><div><b>${s.n ? Math.round(s.correct / s.n * 100) + "%" : "0"}</b>right</div><div><b>${s.streak}</b>day streak</div></div>
      <dl><dt>Answered</dt><dd>${fmt(s.n)}</dd><dt>Earned</dt><dd>${usd(s.pts)}, ${usd(s.week)} this week</dd><dt>Last seen</dt><dd>${when(s.seen_at)}</dd><dt>WhatsApp</dt><dd>${esc(s.phone)}</dd></dl>${codeBlock(s.phone)}
      <div class="row">${s.open ? `<button class="${s.code_at ? "" : "u"}" data-do="code" data-phone="${s.phone}">${s.code_at ? "New code" : "Make the code"}</button>` : ""}<button class="${s.open ? "" : "g"}" data-do="access" data-phone="${s.phone}" data-open="${s.open ? "" : 1}">${s.open ? "Close access" : "Open access"}</button>${s.nick ? `<button data-do="nick" data-phone="${s.phone}">Clear nickname</button>` : ""}</div></article>`;
  }
  const question = (item, f, n, removed) => `<article class="c">${f ? `<p class="mu">${removed ? "Removed" : `Reported by ${n}${n > 2 ? ", so students don't get it now" : ""}`}</p><h2 style="font-size:19px;letter-spacing:-.01em">${rich(f.q)}</h2><ol type="A">${f.o.map((o, i) => `<li class="${i === f.a ? "a" : ""}">${rich(o)}</li>`).join("")}</ol><p class="mu">${rich(f.x)}</p>` : `<p>This question is no longer in the bank.</p>`}<p class="mu" style="font-size:14px">${esc(item)}</p><div class="row">${removed ? "" : `<button class="r" data-do="verdict" data-item="${esc(item)}" data-verdict="removed">Remove it</button>`}<button class="${removed ? "" : "g"}" data-do="verdict" data-item="${esc(item)}" data-verdict="fine">${removed ? "Bring it back" : "It is fine"}</button></div></article>`;

  /* ---- homework ---- */
  const CH = [...ET, ...MT.filter((t) => t[0] !== "sufficiency"), MT.find((t) => t[0] === "sufficiency")], CN = Object.fromEntries([...ET, ...MT].map(([k, t]) => [k, t[0].toUpperCase() + t.slice(1)])), LV = ["easy", "medium", "hard"];
  const chapter = (t) => { const x = t.toLowerCase().trim().replace(/s$/, ""); return x ? [...ET, ...MT].find(([k, n, l]) => [k, n, l ?? ""].some((y) => y && (y.toLowerCase().replace(/s$/, "") === x || x.length > 3 && y.toLowerCase().includes(x))))?.[0] : null; };
  /** Two days from now at 9 pm in Dhaka, in the form a date box wants. */
  const local = (iso) => new Date(Date.parse(iso) + 6 * 36e5).toISOString().slice(0, 16), blank = () => ({ title: "", due: local(new Date(Date.now() + 2 * 864e5).toISOString()).slice(0, 10) + "T21:00", to: null, exam: "both", topic: "", level: "mixed", n: "5", paste: "", ptopic: "algebra", plevel: "medium", questions: [] });
  let D; try { D = { ...blank(), ...JSON.parse(localStorage.getItem(DRAFT)) }; } catch { D = blank(); }
  const saveDraft = () => { try { localStorage.setItem(DRAFT, JSON.stringify(D)); } catch {} };
  const real = () => data.students.filter((s) => s.phone !== DEMO && s.open), chosen = () => real().filter((s) => !D.to || D.to.includes(s.phone)), mins = (s) => (s < 60 ? `${s} sec` : `${Math.round(s / 60)} min`);
  const sel = (name, label, cur, list) => `<label class="f"><span>${label}</span><select class="in" name="${name}">${list.map(([v, t]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${t}</option>`).join("")}</select></label>`;
  const asked = (q, i, extra = "") => `<div class="q"><p class="mu" style="font-size:14px">${i + 1}. ${CN[q.topic]}, ${q.difficulty}${q.label ? `, ${esc(q.label)}` : ""}</p>${q.passage ? `<details><summary>Passage</summary><p class="pre">${rich(q.passage)}</p></details>` : ""}${q.direction ? `<p class="mu">${rich(q.direction)}</p>` : ""}<h3 class="pre">${rich(q.question)}</h3><ol type="A">${q.options.map((o, j) => `<li class="${j === q.answer ? "a" : ""}">${rich(o)}</li>`).join("")}</ol>${q.why ? `<p class="mu pre">${rich(q.why)}</p>` : ""}${extra}</div>`;
  function given(h) {
    const S = h.students.filter((s) => s.phone !== DEMO), done = S.filter((s) => s.finished), one = seen[h.id];
    const state = (s) => (s.finished ? [`${s.right} of ${h.n}`, `${s.on_time ? "On time" : "Late"}, ${mins(s.secs ?? 0)}`, s.on_time ? "g" : "r"] : [h.late ? "Late" : s.done ? "Started" : "Not started", s.done ? `${s.done} of ${h.n} answered` : s.started ? "Opened it" : "Not opened yet", h.late ? "r" : ""]);
    const rest = real().filter((s) => !S.some((x) => x.phone === s.phone));
    return `<article class="c"><h2>${esc(h.title)}</h2><p class="mu" style="margin-top:-8px">${h.late ? "Was due" : "Due"} ${when(h.due)}. ${h.n} question${h.n === 1 ? "" : "s"}. ${done.length} of ${S.length} handed in.</p><ul>${S.map((s) => { const [a, b, c] = state(s); return `<li><div style="min-width:0"><strong>${esc(s.name)}</strong><span class="mu">${b}</span></div><span class="tag ${c}" style="flex:none;${c ? "" : "background:var(--d2)"}">${a}</span></li>`; }).join("")}</ul>
      ${one ? `<div style="display:grid;gap:22px">${one.map((q, i) => asked(q, i, q.chose.length ? `<p style="font-size:15px;margin-top:6px">${q.options.map((_, j) => [j, q.chose.filter((x) => x.pick === j && x.name !== "Demo (you)").map((x) => esc(x.name.split(" ")[0]))]).filter((x) => x[1].length).map(([j, n]) => `<b>${"ABCDE"[j]}</b> ${n.join(", ")}`).join(" &nbsp; ")}</p>` : "")).join("")}</div>` : ""}
      ${sure === "due" + h.id ? `<form data-due="${h.id}" class="row"><input class="in" type="datetime-local" name="due" aria-label="New deadline" value="${local(h.due)}"><button class="g">Save</button></form>` : ""}${sure === "add" + h.id ? `<div class="row">${rest.map((s) => `<button data-do="hwto" data-id="${h.id}" data-phone="${s.phone}">Add ${esc(s.name)}</button>`).join("")}</div>` : ""}
      <div class="row"><button data-do="hwsee" data-id="${h.id}">${one ? "Hide questions" : "See questions"}</button><button data-do="sure" data-key="due${h.id}">New deadline</button>${rest.length ? `<button data-do="sure" data-key="add${h.id}">Add a student</button>` : ""}<button class="${sure === "del" + h.id ? "r" : ""}" data-do="${sure === "del" + h.id ? "hwdel" : "sure"}" data-id="${h.id}" data-key="del${h.id}">${sure === "del" + h.id ? "Yes, delete it" : "Delete"}</button></div></article>`;
  }
  function maker() {
    const read = D.paste.trim() ? readPaste(D.paste, { topic: D.ptopic, difficulty: D.plevel }, chapter) : [], bad = read.filter((q) => q.bad.length), T = [["", "Any chapter"], ...CH.map((t) => [t[0], CN[t[0]]])], n = D.questions.length, to = chosen();
    return `<section class="c" style="max-width:720px"><div class="row" style="align-items:center"><h2 style="flex:1">New homework</h2><button data-do="make" style="flex:none">Close</button></div><label class="f"><span>Title</span><input class="in" name="d_title" maxlength="80" autocomplete="off" value="${esc(D.title)}"></label><label class="f"><span>Deadline, Dhaka time</span><input class="in" type="datetime-local" name="d_due" value="${esc(D.due)}"></label>
      <div class="f"><span>For</span><div class="row" style="gap:6px 18px">${real().map((s) => `<label class="k" style="flex:none"><input type="checkbox" name="d_to" value="${s.phone}" ${to.includes(s) ? "checked" : ""}> ${esc(s.name)}</label>`).join("") || `<p class="mu">Add a student first.</p>`}</div></div>
      <div class="tabs" style="background:var(--d2);margin:6px 0 0">${[["bank", "Past papers"], ["own", "Paste your own"]].map(([k, t]) => `<button class="${mode === k ? "on" : ""}" data-mode="${k}" aria-pressed="${mode === k}">${t}</button>`).join("")}</div>
      ${mode === "bank" ? `<div class="two">${sel("d_exam", "Exam", D.exam, [["both", "BBA and MBA"], ["BBA", "IBA BBA"], ["MBA", "IBA MBA"]])}${sel("d_topic", "Chapter", D.topic, T)}${sel("d_level", "Level", D.level, [["mixed", "Mixed"], ...LV.map((x) => [x, x[0].toUpperCase() + x.slice(1)])])}${sel("d_n", "How many", D.n, ["1", "3", "5", "10", "15", "20", "30"].map((x) => [x, x]))}</div><button class="u" data-do="hwpick">Add these questions</button>`
      : `<label class="f"><span>Questions</span><textarea class="in" name="d_paste" placeholder="1. What is 20% of 150?\nA) 20\nB) 25\nC) 30\nD) 35\nAnswer: C\nWhy: 150 x 0.20 = 30\nChapter: percent\nLevel: easy">${esc(D.paste)}</textarea></label><p class="mu" style="font-size:15px">Why, Chapter and Level are optional. Write "Passage:" above the questions that share one. Without a chapter or level, these are used:</p><div class="two">${sel("d_ptopic", "Chapter", D.ptopic, T.slice(1))}${sel("d_plevel", "Level", D.plevel, LV.map((x) => [x, x[0].toUpperCase() + x.slice(1)]))}</div><div id="read">${found(read, bad)}</div>`}
      ${n ? `<h2 style="margin-top:10px">${n} question${n === 1 ? "" : "s"} ready</h2><div style="display:grid;gap:22px">${D.questions.map((q, i) => asked(q, i, `<button data-do="hwdrop" data-i="${i}" style="margin-top:8px;min-height:44px">Remove</button>`)).join("")}</div>` : ""}
      <button class="g" data-do="hwgive" ${n && to.length ? "" : "disabled"}>${n && to.length ? `Give ${n} question${n === 1 ? "" : "s"} to ${to.length} student${to.length === 1 ? "" : "s"}` : n ? "Choose a student" : "Add questions first"}</button></section>`;
  }
  const found = (read, bad) => (!read.length ? "" : `${bad.length ? `<div class="warn">${read.map((q, i) => (q.bad.length ? `<p>Question ${i + 1}: ${esc(q.bad.join(", "))}.</p>` : "")).join("")}</div>` : ""}<button class="u" data-do="hwown" style="margin-top:10px;width:100%" ${bad.length ? "disabled" : ""}>${bad.length ? `Fix ${bad.length} of ${read.length} first` : `Add ${read.length} question${read.length === 1 ? "" : "s"}`}</button>`);
  function draw() {
    if (!key || !data) { box.innerHTML = `<form style="max-width:420px;margin:12vh auto 0;display:grid;gap:12px"><h1>Super Shiny admin</h1><input class="in" name="key" type="password" autocomplete="current-password" placeholder="Your key" aria-label="Your key"><label class="k"><input type="checkbox" name="stay"> Remember it on this phone</label><button class="g">Open</button></form>`; return; }
    const hit = (x) => !find || `${x.name} ${x.phone} ${x.nick ?? ""}`.toLowerCase().includes(find.toLowerCase()), none = (t) => `<p class="mu" style="padding:20px 6px">${t}</p>`, L = data.students.filter((s) => s.phone !== DEMO), T = [["who", `Students ${L.length}`], ["hw", `Homework ${hws.length}`], ["bad", `Reports ${data.reports.length}`]];
    const body = tab === "hw" ? `<div style="margin-bottom:10px">${making ? maker() : `<button class="u" data-do="make" style="width:100%;max-width:420px;min-height:56px">${D.questions.length ? `Carry on with your homework, ${D.questions.length} ready` : "New homework"}</button>`}</div><div class="grid">${hws.map(given).join("") || none("No homework yet.")}</div>` : tab === "who" ? `<section class="c u" style="margin-bottom:10px"><h2>See what students see</h2><p>Opens the student site with your own demo student. It gets all homework and stays off the leaderboard.</p><div class="row"><button data-do="demo" style="background:#000;color:#fff">Open as demo student</button><button data-do="fresh" style="background:#000;color:#fff">Start the demo over</button></div></section>${L.length > 5 ? `<input class="in" name="find" placeholder="Search a name or number" aria-label="Search" value="${esc(find)}" style="background:var(--d);margin-bottom:10px">` : ""}<div class="grid">${L.filter(hit).map(person).join("") || none(find ? "Nobody matches that." : "Add your first student below.")}</div><form class="c" data-add style="margin-top:10px;max-width:560px"><h2>Add a student</h2><input class="in" name="name" autocomplete="off" placeholder="Name" aria-label="Name"><input class="in" name="phone" inputmode="tel" autocomplete="off" placeholder="WhatsApp number" aria-label="WhatsApp number"><label class="k"><input type="checkbox" name="off"> Keep off the leaderboard</label><button class="u">Add and make the code</button></form>`
      : `<div class="grid">${data.reports.map((r) => question(r.item, r.full, r.n)).join("") + data.removed.map((r) => question(r.item, r.full, 0, true)).join("") || none("Nobody has reported a question.")}</div>`;
    box.innerHTML = `<div class="top"><h1>Admin</h1><div style="display:flex;gap:8px"><button data-do="load">Refresh</button><button data-do="out">Lock</button></div></div><div class="tabs">${T.map(([k, t]) => `<button class="${k === tab ? "on" : ""}" data-tab="${k}" aria-pressed="${k === tab}">${t}</button>`).join("")}</div>${body}`;
  }
  async function work(btn, f) { if (btn) btn.disabled = true; try { await f(); } catch (e) { if (e.message === "signed_out") forget(); say(WORDS[e.message] ?? "That did not work. Try again."); if (btn) btn.disabled = false; } }
  const load = async () => { [data, { list: hws }] = await Promise.all([call("team"), call("team_hw")]); $("#say").classList.remove("on"); draw(); };
  const stay = () => { const y = scrollY; draw(); scrollTo(0, y); }, put = (list) => { D.questions = [...D.questions, ...list].slice(0, 100); saveDraft(); };
  const make = async (phone) => { codes[phone] = await call("team_code", { phone }); await load(); };
  /** The tab opens on the tap itself, or the phone would block it. */
  const demo = (b, fresh) => { const w = window.open("about:blank", "_blank"); return work(b, async () => { try { const { token } = await call("team_demo", { fresh }), to = `${SITE}/#demo=${token}`; if (w) { w.opener = null; w.location.replace(to); } else location.href = to; } catch (e) { w?.close(); throw e; } await load(); }); };
  box.addEventListener("submit", (e) => {
    e.preventDefault(); const f = e.target, b = e.submitter ?? $("button", f);
    if (f.dataset.due) return work(b, async () => { if (!f.elements.due.value) throw new Error("bad_due"); await call("team_hw_edit", { id: +f.dataset.due, due: f.elements.due.value + "+06:00" }); sure = null; await load(); say("The new deadline is saved."); });
    if (f.dataset.add != null) return work(b, async () => { const r = await call("team_add", { name: f.elements.name.value, phone: f.elements.phone.value, off_board: f.elements.off.checked }); find = data.students.length > 4 ? r.phone : ""; await make(r.phone); scrollTo({ top: 0 }); say("Added. Now send the code."); });
    key = f.elements.key.value.trim(); const stay = f.elements.stay.checked;
    work(b, async () => { await load(); try { (stay ? localStorage : sessionStorage).setItem(KEY, key); } catch {} });
  });
  box.addEventListener("input", (e) => { const n = e.target.name; if (n?.startsWith("d_")) { if (n === "d_to") { D.to = [...box.querySelectorAll("[name=d_to]:checked")].map((x) => x.value); saveDraft(); const y = scrollY; draw(); scrollTo(0, y); return; } D[n.slice(2)] = e.target.value; saveDraft(); if (/^d_p/.test(n)) { const r = readPaste(D.paste, { topic: D.ptopic, difficulty: D.plevel }, chapter); $("#read").innerHTML = found(r, r.filter((q) => q.bad.length)); } return; } if (n !== "find") return; find = e.target.value; const at = e.target.selectionStart; draw(); const i = $('[name="find"]', box); i.focus(); i.setSelectionRange(at, at); });
  box.addEventListener("click", (e) => {
    const b = e.target.closest("button"), d = b?.dataset; if (!d) return;
    if (d.do === "make") { making = !making; return stay(); }
    if (d.mode) { mode = d.mode; return stay(); }
    if (d.do === "demo") return demo(b, false);
    if (d.do === "fresh") { if (b.dataset.yes) return demo(b, true); b.dataset.yes = 1; b.textContent = "Yes, clear all demo work"; return; }
    if (d.do === "sure") { sure = sure === d.key ? null : d.key; return stay(); }
    if (d.do === "hwsee") return work(b, async () => { if (seen[d.id]) delete seen[d.id]; else seen[d.id] = (await call("team_hw_one", { id: +d.id })).questions; stay(); });
    if (d.do === "hwto") return work(b, async () => { await call("team_hw_edit", { id: +d.id, phones: [d.phone] }); sure = null; await load(); say("Added."); });
    if (d.do === "hwdel") return work(b, async () => { await call("team_hw_delete", { id: +d.id }); sure = null; await load(); say("Deleted. What students earned from it stays."); });
    if (d.do === "hwpick") return work(b, async () => { const { questions } = await call("team_hw_pick", { ask: { src: "past", exam: D.exam, subj: "b", topics: D.topic ? [D.topic] : [], level: D.level, n: +D.n }, not: D.questions.map((q) => q.item).filter(Boolean) }); put(questions); stay(); say(questions.length < +D.n ? `Only ${questions.length} new one${questions.length === 1 ? "" : "s"} fit this.` : "Added below."); });
    if (d.do === "hwown") { const r = readPaste(D.paste, { topic: D.ptopic, difficulty: D.plevel }, chapter); if (r.some((q) => q.bad.length)) return; put(r.map(({ bad, ...q }) => q)); D.paste = ""; saveDraft(); stay(); return say("Added below."); }
    if (d.do === "hwdrop") { D.questions.splice(+d.i, 1); saveDraft(); return stay(); }
    if (d.do === "hwgive") return work(b, async () => { if (!D.due) throw new Error("bad_due"); await call("team_hw_add", { title: D.title, due: D.due + "+06:00", phones: chosen().map((s) => s.phone), questions: D.questions.map((q) => (q.item ? { item: q.item } : q)) }); D = blank(); making = false; saveDraft(); await load(); scrollTo({ top: 0 }); say("Given. Students see it now."); });
    if (d.tab) { tab = d.tab; find = ""; sure = null; return draw(); }
    if (d.do === "load") return work(b, load);
    if (d.do === "out") return forget();
    if (d.do === "code") return work(b, () => make(d.phone));
    if (d.do === "access") return work(b, async () => { await call("team_access", { phone: d.phone, open: !!d.open }); delete codes[d.phone]; await load(); say(d.open ? "Open again. Their work is all there." : "Closed. Their work is kept."); });
    if (d.do === "nick") return work(b, async () => { await call("team_nick", { phone: d.phone }); await load(); });
    if (d.do === "verdict") return work(b, async () => { await call("team_verdict", { item: d.item, verdict: d.verdict }); await load(); });
  });
  draw(); if (key) work(null, load);
})();
})();