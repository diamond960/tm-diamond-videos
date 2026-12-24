// LANDSCAPE long video (1920x1080): How to get a remote job, step by step, without paying anyone.
const VPW = 1308, VPH = 816, VPFULL = { x: 800, y: 500, z: 0.8175 };
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
const FRAME = { tx: { x: 800, y: 500, z: 0.8175 }, gp: { x: 800, y: 500, z: 0.8175 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const E = c => `<span class="emo">${c}</span>`;
const Y = s => `<span class='y'>${s}</span>`;
const TK = [ // face, line, small, tag (one card per step)
 ["\u{1F4CD}", "Read the one line that decides everything", "Before you apply", "LOCATION"],
 ["\u{1F50E}", "Search where real companies post", "We Work Remotely", "SEARCH"],
 ["\u{1F30D}", "Filter jobs by your own country", "Himalayas", "FILTER"],
 ["\u{1F4E8}", "A third website, and a lesson about scammers", "Remotive", "WARNING"],
 ["\u{1F4C4}", "A CV that gets a reply", "One page", "YOUR CV"],
 ["\u270D\uFE0F", "The message that goes with it", "Three short lines", "MESSAGE"],
 ["\u{1F3A5}", "The interview", "Video call", "INTERVIEW"]];
const OFFERS = [ // letter, emoji, job, line1, line2
 ["A", "\u{1F3A7}", "Customer support", "Anywhere in the world", "Apply on the company's website"],
 ["B", "\u{1F4BB}", "Virtual assistant", "Hired after one chat interview", "\u201CWe'll send you a cheque for your laptop\u201D"],
 ["C", "\u{1F4F1}", "Social media assistant", "Good pay", "United States only"]];
const B2 = { // slides: kicker, title, items [emoji, line, small]
 b1: ["STEP 1 \u00B7 THE LOCATION LINE", `WHY NOBODY ${Y("REPLIES")}`, [["\u{1F4B5}", "People look at the salary first", "And apply straight away"], ["\u{1F4CD}", "Every job has a location line", "Remote, United States \u00B7 Remote, Europe"], ["\u{1F30D}", "Or: remote, anywhere", "That's the one you want"], ["\u{1F3E0}", "Remote = no office", "NOT \u201Cany country\u201D"]]],
 c1: ["STEP 1 \u00B7 READ IT FIRST", `CAN YOU ${Y("APPLY?")}`, [["\u{1F9FE}", "Tax, the law, how they pay", "That's why jobs are limited"], ["\u{1F6AB}", "\u201CUS only\u201D + you live in Lagos", "Finished before anyone reads it"], ["\u2705", "Anywhere \u00B7 Worldwide \u00B7 EMEA", "EMEA = Europe, Middle East, Africa"], ["\u{1F3E2}", "Hybrid = some days in the office", "Only if you live in that city"], ["\u{1F552}", "Nigeria: West Africa Time", "GMT+1. Put it on your CV"]]],
 k1: ["STEP 1 \u00B7 ONE MORE THING", `CONTRACTOR OR ${Y("EMPLOYEE?")}`, [["\u{1F4DD}", "Many hire you as a contractor", "Not as an employee"], ["\u{1F3D6}\uFE0F", "Maybe no pension, no paid leave", "And you handle your own tax"], ["\u2753", "Ask which one it is", "Before you sign"]]],
 m2: ["STEP 2 \u00B7 WE WORK REMOTELY", `FREE ${Y("FIRST")}`, [["\u{1F4B3}", "Paid plans from $14.95/month", "Basic account: free"], ["\u267E\uFE0F", "Pro adds unlimited applications", "Free account? Choose carefully"], ["\u2705", "Start free", "Pay later only if it really helps"]]],
 b2: ["STEP 2 \u00B7 WE WORK REMOTELY", `HOW YOU ${Y("APPLY")}`, [["\u{1F449}", "\u201CApply for this position\u201D", "The button on the job"], ["\u{1F3E2}", "The company's own website", "Or its hiring system, or an email"], ["\u{1F4C5}", "No reply? Wait 2 weeks", "Then one short, polite follow-up"]]],
 b3: ["STEP 3 \u00B7 HIMALAYAS", `HOW TO ${Y("START")}`, [["\u{1F4E7}", "Sign up: email or Google", "No credit card"], ["\u{1F4C4}", "Upload your CV", "It can fill in your profile"], ["\u{1F30D}", "Browse by country: Nigeria", "Or the worldwide page: no country limit"]]],
 c3: ["STEP 3 \u00B7 THE CATCH", `STILL READ ${Y("EACH JOB")}`, [["\u{1F50D}", "Open every job", "Read its own location line"], ["\u{1F6AB}", "Some still say Europe only", "Or the Americas"]]],
 b4: ["STEP 4 \u00B7 REMOTIVE", `HOW IT ${Y("WORKS")}`, [["\u{1F517}", "Click a job", "It opens the company's careers page"], ["\u{1F91D}", "Remotive isn't part of the hiring", "The company decides"], ["\u{1F4B3}", "Paid \u201CAccelerator\u201D", "Unlocks more jobs. Your choice"]]],
 t4: ["STEP 4 \u00B7 THE MESSAGE", `\u201CI'M FROM ${Y("REMOTIVE\u201D")}`, [["\u{1F4AC}", "A text from a \u201Crecruiter\u201D", "\u201CI have a job for you\u201D"], ["\u{1F3F7}\uFE0F", "\u201CI'm from a famous job website\u201D", "The website says: that wasn't us"], ["\u274C", "Close the chat", "Don't reply with your details"], ["\u{1F6D1}", "Asks you for money?", "That's your answer"]]],
 b5: ["STEP 5 \u00B7 YOUR CV", `ONE PAGE THAT ${Y("WORKS")}`, [["1\uFE0F\u20E3", "One page", "Name, email, city"], ["\u{1F552}", "Your time zone at the top", "Lagos, Nigeria \u00B7 West Africa Time"], ["\u{1F4C8}", "Results, not duties", "\u201C40 chats a day, most solved first time\u201D"], ["\u{1F511}", "Use the job's key words", "Only if they're true for you"]]],
 c5: ["STEP 5 \u00B7 NO EXPERIENCE?", `MAKE ${Y("PROOF")}`, [["\u{1F5C2}\uFE0F", "One small sample", "3 practice replies or a clean spreadsheet"], ["\u{1F517}", "Put the link on your CV", "Let them see it"], ["\u{1F464}", "Same name, photo, story", "On your LinkedIn profile"], ["\u{1F4CE}", "Save it as a PDF", "Your name in the file name"]]],
 b6: ["STEP 6 \u00B7 YOUR MESSAGE", `3 SHORT ${Y("LINES")}`, [["\u274C", "\u201CDear sir, I am hardworking\u2026\u201D", "Everybody writes that"], ["1\uFE0F\u20E3", "What they need", "In their own words"], ["2\uFE0F\u20E3", "Your proof", "A link to your sample"], ["3\uFE0F\u20E3", "When you can work", "In their time"]]],
 p6: ["COPY THIS SHAPE", `IT ${Y("SOUNDS LIKE")} THIS`, [["1\uFE0F\u20E3", "You need someone for customer emails in US mornings.", "Their need"], ["2\uFE0F\u20E3", "Here are 3 sample replies I wrote for your product.", "Your proof"], ["3\uFE0F\u20E3", "I'm in Lagos. I can work 9 to 5, New York time.", "Their time"], ["\u23F8\uFE0F", "Pause and copy it", "Change it for every job"]]],
 c6: ["STEP 6 \u00B7 KEEP TRACK", `A SIMPLE ${Y("LIST")}`, [["\u{1F4CB}", "Company \u00B7 date \u00B7 link", "For every application"], ["\u{1F4C5}", "After 2 weeks", "One polite follow-up"], ["\u27A1\uFE0F", "Then move on", "And keep going"]]],
 b7: ["STEP 7 \u00B7 THE INTERVIEW", `GET ${Y("READY")}`, [["\u{1F3A5}", "A video call", "Camera on, quiet room"], ["\u{1F3A7}", "Test internet + headphones", "The day before"], ["\u{1F4F6}", "Phone hotspot ready", "Your backup"]]],
 m7: ["\u201CTELL ME ABOUT YOURSELF\u201D", `ANSWER IN ${Y("3 PARTS")}`, [["1\uFE0F\u20E3", "What you do", "One sentence"], ["2\uFE0F\u20E3", "One result you're proud of", "With a number"], ["3\uFE0F\u20E3", "Why this job", "Their company, not any job"]]],
 c7: ["STEP 7 \u00B7 THE TEST TASK", `SMALL IS ${Y("NORMAL")}`, [["\u2705", "A small test task", "That's normal"], ["\u26A0\uFE0F", "A whole week of free work?", "Ask questions first"]]],
 a7: ["STEP 7 \u00B7 YOUR TURN", `YOU ASK ${Y("TOO")}`, [["\u{1F464}", "Who will I report to?", ""], ["\u{1F4B1}", "How will I be paid? In what currency?", ""], ["\u{1F4DD}", "Contract or employment?", ""], ["\u270D\uFE0F", "Get it in writing", "Before you start work"]]],
 show: ["STEP 8 \u00B7 OFFER B", `THE ${Y("CHEQUE")}`, [["\u{1F4AC}", "Hired after one chat interview", "No video call"], ["\u{1F9FE}", "\u201CWe'll send you a cheque\u201D", "Deposit it"], ["\u{1F4BB}", "\u201CBuy your laptop from our supplier\u201D", "And send back the rest"]]],
 h8: ["HOW THE CHEQUE SCAM GOES", `THEN IT ${Y("BOUNCES")}`, [["\u{1F440}", "The cheque looks fine", "In your account"], ["\u{1F4A5}", "Then it bounces", "The bank wants the money back from you"], ["\u{1F4B8}", "The money you sent their \u201Csupplier\u201D", "Gone"]]],
 rv: ["THE ANSWERS", `A, B ${Y("AND C")}`, [["\u{1F1FA}\u{1F1F8}", "Offer C: not a scam. Not for you.", "United States only. No fake address"], ["\u2705", "Offer A: the real one", "Anywhere in the world, company website"]]],
 h8b: ["IF YOU ALREADY PAID", `DO THIS ${Y("TODAY")}`, [["\u{1F3E6}", "Contact your bank", "Or the app you used to send it"], ["\u21A9\uFE0F", "Report it. Ask to reverse it", "If they can"], ["\u26A0\uFE0F", "\u201CI'll get your money back\u201D", "Never pay them"]]],
 spd: ["SPEED ROUND", `3 ${Y("QUESTIONS")}`, [["\u{1F4CD}", "Can you apply?", "The location line"], ["\u{1F50E}", "Where to search?", "We Work Remotely \u00B7 Himalayas \u00B7 Remotive"], ["\u{1F4B5}", "Who pays who?", "They pay you. Never the other way round"]]],
 plan: ["START TODAY", `YOUR ${Y("7 DAYS")}`, [["1", "Fix your CV", "1 page, time zone, results"], ["2", "Make one small sample", "Link it on your CV"], ["3", "Free accounts", "We Work Remotely + Himalayas, save Remotive"], ["4", "Days 4\u20136: ten careful applications", "Anywhere, worldwide or your region"], ["7", "Write them all down", "Follow up in 2 weeks"]]]
};
const RC = [["Offer A", "THE REAL ONE"], ["Offer B", "THE SCAM"], ["Offer C", "NOT FOR NIGERIA"]];
const NG = [["CHECK FIRST", "LOCATION"], ["FREE TO APPLY?", "YES"], ["FREE TO APPLY?", "YES"], ["FREE WEBSITE?", "YES"], ["LENGTH", "1 PAGE"], ["LINES", "3"], ["ASK FOR", "A CONTRACT"], ["PAY TO BE HIRED?", "NEVER"], ["START", "TODAY"]];
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic === "|" ? "<b class='pip'>|</b>" : E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const TITLE = "GET A REMOTE JOB";
const GH = { s2: "We Work Remotely", s3: "Himalayas", s4: "Remotive", s8: "FTC: job scams" };
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  TK.map(([f, q, sm, tag], i) => pg(`q${i + 1}`, `<div class="tkc"><div class="tkh"><b>STEP ${i + 1}</b><span class="tkt">${tag}</span><i>OF 8</i></div>` +
   `<div class="ofr"><div class="tka">${E(f)}</div><div><b>${q}</b><i>${sm}</i></div></div></div>`)).join("") +
  Object.entries(B2).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${/^(c\d|t4|h8|h8b|show)$/.test(k) ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis${items.length > 4 ? " l5" : ""}">${items.map(([e, a, b], j) => LI(`${k}_${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("wall", `<div class="ofw">${OFFERS.map(([l, e, j, a, b], i) => `<div class="ofc" id="of_${i + 1}"><div class="ofh"><b>OFFER ${l}</b><span>REMOTE</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div>`) +
  pg("score", `<div class="kick">HALFWAY</div><div class="big">WHICH ONE IS ${Y("THE SCAM?")}</div><div class="ofw o2">${OFFERS.map(([l, e, j, a, b]) => `<div class="ofc on"><div class="ofh"><b>OFFER ${l}</b><span>REMOTE</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div><div class="scn">Write A, B or C in the comments \u{1F447}</div>`) +
  pg("recap", `<div class="kick">THE ANSWERS</div><div class="big">1 REAL. ${Y("1 SCAM.")}</div><div class="rcg">${RC.map(([a, b], j) => `<div class="rci${j === 1 ? " rtr" : ""}" id="rc_${j + 1}"><b>${a}</b><i>${b}</i></div>`).join("")}</div>` +
   `<div class="nxt nvp" id="rc_bonus">Never pay to join</div><div class="nxt n2" id="rc_next"><span>NEXT</span> Upwork in Nigeria</div>`) + `</div>`;
}
const GPN = [...new Set(SCD.sents.flatMap(s => s.act.filter(a => a.k === "set" && a.el === "gpx").map(a => a.v)))];
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">SITE 1</div><div class="cmdl" id="gp_head"></div></div>` +
  `<div class="gpf" id="gp_frame">${GPN.map(n => `<img class="gi" id="gi_${n}" src="gp/${n}.jpg">`).join("")}</div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>STEPS DONE</i><div class="sdn"><b id="sd_n">0</b><span id="sd_of">/ 8</span></div><div class="sdt" id="sd_t">Spot the scam</div></div>` +
  `<div class="sdbox sdup"><i id="sd_k">ON THE TABLE</i><div class="sdu" id="sd_u">\u2014</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who sends CVs and never hears back", badge: "\u{1F4C4} READ THIS", bw: "before" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const add = (id, h) => { const d = document.createElement("div"); d.id = id; d.innerHTML = h; $("vp").appendChild(d); };
 add("shr", SHARE_HTML()); add("qz", `<div class="qzt" id="qz_t">REAL OR SCAM?</div><div class="qzn" id="qz_n">3</div>`); add("stp", `<div class="stin">REAL \u2713</div>`);
 add("trp", `<div class="trn">OFFER B</div><div class="trb">THE SCAM</div>`); add("disc", `<div class="dsc"><div class="dsl">QUICK NOTE</div><div class="dsr"><b>FOR EDUCATION ONLY</b><i>\u2022</i><b>NOT SPONSORED</b><i>\u2022</i><b class="y">EARNINGS NOT GUARANTEED</b></div></div>`);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = [...TK.map((_, i) => `q${i + 1}`), ...Object.keys(B2), "wall", "score", "recap"];
const REV = { rc: 3, of: 3 }; Object.entries(B2).forEach(([k, v]) => REV[k] = v[2].length);
const SET0 = { tx: "q1", rcn: "0", gpx: GPN[0], done: "0", quiz: "0", trap: "0" }; Object.keys(REV).forEach(k => SET0[k] = "0");
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => { $("rc_bonus").classList.toggle("on", +v >= 1); $("rc_next").classList.toggle("on", +v >= 2); },
 done: v => { $("sd_n").textContent = v; }, quiz: v => { if (v !== "0") $("qz_t").textContent = "REAL OR SCAM?"; }, trap: v => {},
 gpx: v => { const m = v.match(/^s(\d)_/); if (m) { $("gp_kick").textContent = m[1] === "8" ? "OFFICIAL WARNING" : "STEP " + m[1]; $("gp_head").textContent = GH["s" + m[1]]; } }
};
Object.entries(REV).forEach(([k, n]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(`${k}_${i}`).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = null;
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   $("gp_frame").style.transformOrigin = "50% 50%";
   const e = evAt("gpx", t), age = e ? t - e.t : 0, z = 1 + 0.035 * clamp(age / 7);
   $("gp_frame").style.transform = q > 0 ? `scale(${1 + 0.12 * q})` : (e && /_z$/.test(e.v) && age < 0.3 ? `scale(${lerp(0.97, 1, eo(age / 0.3))})` : "none");
   document.querySelector(".gpk").style.opacity = 1 - q;
   const nm = e ? e.v : GPN[0]; if (nm !== lastImg) { if (lastImg) $("gi_" + lastImg).style.visibility = "hidden"; $("gi_" + nm).style.visibility = "inherit"; lastImg = nm; }
   $("gi_" + nm).style.transform = `scale(${z})`; }
 if (t < 40) OFFERS.forEach((_, i) => { const a = clamp((t - 0.6 - i * 0.35) / 0.3), el = $("of_" + (i + 1)); el.style.opacity = clamp(a * 2); el.style.transform = `scale(${lerp(0.5, 1, eback(a))})`; });
 { const di = S.findIndex((s2, i) => s2.seg === "hook" && SAY[i][0] === "quick"), el = $("disc"); if (di >= 0) { const a = S[di].start - 0.1, b = S[di].end + 0.25, q = t >= a && t < b + 0.25 ? Math.min(clamp((t - a) / 0.2), 1 - clamp((t - b) / 0.25)) : 0; el.style.opacity = q; } }
 { const e = evAt("trap", t), on = e && e.v === "1", a = on ? t - e.t : 0; $("trp").style.opacity = on ? clamp(a / 0.08) : 0; if (on) $("trp").style.transform = `scale(${lerp(1.35, 1, eo(clamp(a / 0.25)))}) translateX(${Math.sin(a * 60) * 10 * Math.max(0, 1 - a / 0.5)}px)`; }
 { const e = evAt("done", t), a = e ? t - e.t : 99, q = a < 1.7 ? Math.min(clamp(a / 0.14), 1 - clamp((a - 1.45) / 0.25)) : 0; $("stp").style.opacity = q; $("stp").style.transform = `rotate(-7deg) scale(${lerp(1.7, 1, eo(clamp(a / 0.2)))})`;
   $("sd_n").style.transform = `scale(${1 + 0.35 * Math.max(0, 1 - a / 0.4)})`; }
 { const e = evAt("quiz", t), on = e && e.v !== "0", a = on ? t - e.t : 0; $("qz").style.opacity = on ? clamp(a / 0.15) : 0; if (on) { const nx = (EV.set.quiz || []).find(x => x.t > e.t), d = nx ? nx.t - e.t : 2.4, k = Math.min(2, Math.floor(3 * a / d)); $("qz_n").textContent = 3 - k; $("qz_n").style.transform = `scale(${1.25 - 0.25 * eo(((3 * a / d) % 1) / 0.4)})`; } }
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (si < 0 ? S[S.length - 1] : S[si]).seg; { const fc = S.findIndex(s2 => s2.seg === "cta"); if (t >= S[fc].start - 0.4 && t < S[fc + 2].start - 0.1) { $("vpdim").style.opacity = 0; } } const m = SC.segs[seg] || {}; const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nm = seg === "hook" ? "Spot the scam" : seg === "cta" ? "Scam found" : m.name; if ($("sd_t").textContent !== nm) $("sd_t").textContent = nm;
   const g = n >= 1 && n <= 9 ? NG[n - 1] : null; const u = g ? g[1] : seg === "hook" ? "3 OFFERS" : "NEVER PAY", kk = g ? g[0] : seg === "hook" ? "ON THE TABLE" : "REMEMBER";
   if ($("sd_u").textContent !== u) { $("sd_u").textContent = u; $("sd_k").textContent = kk; $("sd_u").style.color = u === "YES" ? "#22c55e" : /NEVER/.test(u) ? "#ff4d4d" : "#fff"; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F605}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
