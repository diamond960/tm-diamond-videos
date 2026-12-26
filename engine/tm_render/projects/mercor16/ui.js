// LANDSCAPE long video (1920x1080): Is Mercor legit? Full guide for Nigerians.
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
const TK = [ // face, line, small, tag
 ["\u{1F50D}", "Is Mercor a real company?", "And what went wrong this year", "LEGIT?"],
 ["\u{1F1F3}\u{1F1EC}", "Can you join from Nigeria?", "Mercor's own country list", "NIGERIA"],
 ["\u{1F9ED}", "Which jobs are really open to you?", "The trap in 217 jobs", "JOBS"],
 ["\u{1F464}", "Make your account the right way", "Phone, resume, one account", "ACCOUNT"],
 ["\u{1F916}", "A computer interviews you", "About 20 minutes", "INTERVIEW"],
 ["\u{1FAAA}", "They check who you are", "ID, selfie video, tracker", "ID"],
 ["\u{1F4B5}", "The contract says dollars", "So what does your bank get?", "MONEY"],
 ["\u{1F3AD}", "The fake Mercor, then my verdict", "Real, fake, or worth it?", "VERDICT"]];
const OFFERS = [
 ["1", "\u{1F1F3}\u{1F1EC}", "Names Nigeria", "Just one", ""],
 ["148", "\u{1F30D}", "Name other countries", "USA, UK, Canada...", ""],
 ["217", "\u2753", "Name no country", "And there's a trap", ""]];
const B2 = {
 co: ["MERCOR IN NUMBERS", `A ${Y("BIG")} COMPANY`, [["\u{1F4B8}", "$4M+ in payouts a day", "Claimed on Mercor's website"], ["\u{1F3E2}", "Valued at $20 billion", "Reported, November 2026"]]],
 bad: ["THIS YEAR \u00B7 2026", `WHAT WENT ${Y("WRONG")}`, [["\u{1F6A8}", "March: hackers got in", "Mercor's own blog"], ["\u{1F6A8}", "Late November: a second attack", "TechCrunch: customers paused projects"], ["\u26A0\uFE0F", "December 18: missing pay on a project", "Reported by Business Insider"], ["\u{1F4AC}", "Mercor apologized", "And said payments had started"]]],
 two: ["TWO DIFFERENT THINGS", `PAID ${Y("IS NOT")} ACCEPTED`, [["\u{1F3E6}", "The country list", "Where Mercor can pay you"], ["\u{1F4C4}", "The job page", "Who can apply for that job"]]],
 trapp: ["THE TRAP", `NO COUNTRY = ${Y("OPEN?")}`, [["\u{1F5E3}\uFE0F", "About 70 want another language", "Korean, Hindi, Arabic..."], ["\u{1F4BB}", "18 say \u201CMust own MacBook\u201D", "In the title"], ["\u{1F1FA}\u{1F1F8}", "At least 5 say US-based", "Hidden inside the text"], ["\u{1F440}", "Read the whole page first", "It takes 2 minutes"]]],
 rate: ["CHECKED DECEMBER 26, 2026", `POSTED ${Y("RATES")}`, [["\u{1F4CC}", "Posted rates, not promises", "Each project sets its own pay"], ["\u{1F5E3}\uFE0F", "Yoruba, Hausa, Igbo: 0 jobs today", "It can change, so look again"]]],
 cv: ["YOUR RESUME", `MATCH ${Y("THE JOB")}`, [["\u2B06\uFE0F", "Their skill, at the top", "The one the job asks for"], ["\u270D\uFE0F", "One real example", "\u201CI graded 200 student essays a term\u201D"], ["\u2705", "Only what's true", "You can be checked"]]],
 iv: ["THE AI INTERVIEW", `NO HUMAN ${Y("ON THE CALL")}`, [["\u{1F916}", "The AI asks, you answer", "In English, out loud"], ["\u23F1\uFE0F", "About 20 minutes", "Most interviews, says Mercor"], ["\u{1F4BB}", "Quiet room, a computer", "Test your mic first"]]],
 ans: ["EVERY ANSWER", `USE ${Y("THIS SHAPE")}`, [["1\uFE0F\u20E3", "The problem", "One sentence"], ["2\uFE0F\u20E3", "What you did", "You, not \u201Cwe\u201D"], ["3\uFE0F\u20E3", "What changed", "A result you can explain"]]],
 priv: ["BEFORE YOU PRESS START", `CLOSE ${Y("THESE")}`, [["\u{1F3E6}", "Your bank", "App and website"], ["\u{1F4AC}", "Your messages", "WhatsApp Web, email"], ["\u{1F5BC}\uFE0F", "Your private photos", "Everything on screen counts"]]],
 m7: ["AN EXAMPLE, NOT A PROMISE", `DO ${Y("THE MATH")}`, [["\u23F1\uFE0F", "10 hours x $40", "On the contract"], ["\u{1F4B5}", "$400", "Before tax"], ["\u{1F1F3}\u{1F1EC}", "Lands as naira", "At that day's rate"], ["\u{1F3E0}", "Don't plan this month's rent on it", "The first one is slow"]]],
 fake: ["FAKE RECRUITERS", `THE ${Y("FAKE")} MERCOR`, [["\u{1F3AD}", "\u201C$90 an hour\u201D, in Mercor's name", "Reported in April 2026"], ["\u{1F6A8}", "Mercor's support: it's fake", "CPA Practice Advisor"], ["\u{1F50D}", "Not on Mercor's site? Not real", "Check it yourself"], ["\u{1F6AB}", "Never pay to join", "No fee, no crypto, no password"]]]
};
const RC = [["Is it legit?", "YES, REAL COMPANY"], ["Easy money?", "NO"], ["Worth applying?", "IF YOU HAVE A SKILL"]];
const NG = [["REAL COMPANY?", "YES"], ["NIGERIA", "SUPPORTED"], ["NO COUNTRY", "217 JOBS"], ["ACCOUNTS", "ONLY ONE"], ["INTERVIEW", "20 MIN"], ["TRACKER", "RECORDS"], ["PAYDAY", "WEDNESDAY"], ["TO JOIN", "NEVER PAY"]];
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic === "|" ? "<b class='pip'>|</b>" : E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const TITLE = "IS MERCOR LEGIT?";
const GH = { s1: "Mercor.com", s2: "Mercor docs: countries and rules", s3: "work.mercor.com/explore", s4: "Mercor docs: your account", s5: "Mercor docs: interview and tests", s6: "Mercor docs: ID and time tracking", s7: "Mercor docs: payments" };
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  TK.map(([f, q, sm, tag], i) => pg(`q${i + 1}`, `<div class="tkc"><div class="tkh"><b>PART ${i + 1}</b><span class="tkt">${tag}</span><i>OF 8</i></div>` +
   `<div class="ofr"><div class="tka">${E(f)}</div><div><b>${q}</b><i>${sm}</i></div></div></div>`)).join("") +
  Object.entries(B2).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${/^(h7|show)$/.test(k) ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis${items.length > 4 ? " l5" : items.length === 2 ? " l2" : ""}">${items.map(([e, a, b], j) => LI(`${k}_${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("wall", `<div class="ofw">${OFFERS.map(([l, e, j, a, b], i) => `<div class="ofc" id="of_${i + 1}"><div class="ofh"><b>${l}</b><span>JOBS</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div>`) +
  pg("score", `<div class="kick">HALFWAY</div><div class="big">IGNORED? ${Y("RULE BREAKER?")}</div><div class="ofw o2">${OFFERS.map(([l, e, j, a, b]) => `<div class="ofc on"><div class="ofh"><b>${l}</b><span>JOBS</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div><div class="scn">Write 1 letter in the comments \u{1F447}</div>`) +
  pg("recap", `<div class="kick">MY HONEST VERDICT</div><div class="big">IS MERCOR ${Y("LEGIT?")}</div><div class="rcg">${RC.map(([a, b], j) => `<div class="rci${j === 1 ? " rtr" : ""}" id="rc_${j + 1}"><b>${a}</b><i>${b}</i></div>`).join("")}</div>` +
   `<div class="nxt nvp" id="rc_bonus">Keep your current income</div><div class="nxt n2" id="rc_next">\u{1F1F3}\u{1F1EC} Until the naira lands</div>`) + `</div>`;
}
const GPN = [...new Set(SCD.sents.flatMap(s => s.act.filter(a => a.k === "set" && a.el === "gpx").map(a => a.v)))];
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">SITE 1</div><div class="cmdl" id="gp_head"></div></div>` +
  `<div class="gpf" id="gp_frame">${GPN.map(n => `<img class="gi" id="gi_${n}" src="gp/${n}.jpg">`).join("")}</div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>PARTS DONE</i><div class="sdn"><b id="sd_n">0</b><span id="sd_of">/ 8</span></div><div class="sdt" id="sd_t">Mercor</div></div>` +
  `<div class="sdbox sdup"><i id="sd_k">ON THE TABLE</i><div class="sdu" id="sd_u">\u2014</div></div></div>`;
}
const SHARE = { t1: "Send this to the friend", t2: "who keeps asking: \u201CIs Mercor real?\u201D", badge: "\u2705 NOW HE KNOWS", bw: "real" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const add = (id, h) => { const d = document.createElement("div"); d.id = id; d.innerHTML = h; $("vp").appendChild(d); };
 add("shr", SHARE_HTML()); add("qz", `<div class="qzt" id="qz_t">DOLLARS OR NAIRA?</div><div class="qzn" id="qz_n">3</div>`); add("stp", `<div class="stin">DONE \u2713</div>`);
 add("trp", `<div class="trn">YOUR BANK GETS</div><div class="trb">NAIRA</div>`); add("disc", `<div class="dsc"><div class="dsl">QUICK NOTE</div><div class="dsr"><b>FOR EDUCATION ONLY</b><i>\u2022</i><b>NOT SPONSORED</b><i>\u2022</i><b class="y">EARNINGS NOT GUARANTEED</b></div></div>`);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = [...TK.map((_, i) => `q${i + 1}`), ...Object.keys(B2), "wall", "score", "recap"];
const REV = { rc: 3, of: 3 }; Object.entries(B2).forEach(([k, v]) => REV[k] = v[2].length);
const SET0 = { tx: "wall", rcn: "0", gpx: GPN[0], done: "0", quiz: "0", trap: "0" }; Object.keys(REV).forEach(k => SET0[k] = "0");
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => { $("rc_bonus").classList.toggle("on", +v >= 1); $("rc_next").classList.toggle("on", +v >= 2); },
 done: v => { $("sd_n").textContent = v; }, quiz: v => { if (v !== "0") $("qz_t").textContent = "DOLLARS OR NAIRA?"; }, trap: v => {},
 gpx: v => { const m = v.match(/^s(\d)_/); if (m) { $("gp_kick").textContent = "REAL PAGE"; $("gp_head").textContent = GH["s" + m[1]]; } }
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
 if (t < 40) OFFERS.forEach((_, i) => { const el = $("of_" + (i + 1)), on = el.classList.contains("on"); el.style.opacity = 1; const nb = el.querySelector(".ofh b"), v = on ? OFFERS[i][0] : "?"; if (nb.textContent !== v) nb.textContent = v; el.querySelector(".ofb i").style.visibility = on ? "inherit" : "hidden"; const e = (EV.set.of || []).find(x => +x.v === i + 1), a = e ? t - e.t : -1; el.style.transform = `scale(${a >= 0 && a < 0.4 ? 1 + 0.08 * (1 - a / 0.4) : 1})`; });
 { const di = S.findIndex((s2, i) => s2.seg === "hook" && SAY[i][0] === "quick"), el = $("disc"); if (di >= 0) { const a = S[di].start - 0.1, b = S[di].end + 0.25, q = t >= a && t < b + 0.25 ? Math.min(clamp((t - a) / 0.2), 1 - clamp((t - b) / 0.25)) : 0; el.style.opacity = q; } }
 { const e = evAt("trap", t), on = e && e.v === "1", a = on ? t - e.t : 0; $("trp").style.opacity = on ? clamp(a / 0.08) : 0; if (on) $("trp").style.transform = `scale(${lerp(1.35, 1, eo(clamp(a / 0.25)))}) translateX(${Math.sin(a * 60) * 10 * Math.max(0, 1 - a / 0.5)}px)`; }
 { const e = evAt("done", t), a = e && e.v !== "8" ? t - e.t : 99, q = a < 1.7 ? Math.min(clamp(a / 0.14), 1 - clamp((a - 1.45) / 0.25)) : 0; $("stp").style.opacity = q; $("stp").style.transform = `rotate(-7deg) scale(${lerp(1.7, 1, eo(clamp(a / 0.2)))})`;
   $("sd_n").style.transform = `scale(${1 + 0.35 * Math.max(0, 1 - a / 0.4)})`; }
 { const e = evAt("quiz", t), on = e && e.v !== "0", a = on ? t - e.t : 0; $("qz").style.opacity = on ? clamp(a / 0.15) : 0; if (on) { const nx = (EV.set.quiz || []).find(x => x.t > e.t), d = nx ? nx.t - e.t : 2.4, k = Math.min(2, Math.floor(3 * a / d)); $("qz_n").textContent = 3 - k; $("qz_n").style.transform = `scale(${1.25 - 0.25 * eo(((3 * a / d) % 1) / 0.4)})`; } }
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (si < 0 ? S[S.length - 1] : S[si]).seg;  const m = SC.segs[seg] || {}; const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nm = seg === "hook" ? "Mercor" : seg === "cta" ? "My verdict" : m.name; if ($("sd_t").textContent !== nm) $("sd_t").textContent = nm;
   const g = n >= 1 && n <= 9 ? NG[n - 1] : null; const u = g ? g[1] : seg === "hook" ? "366 JOBS" : "NEVER PAY", kk = g ? g[0] : seg === "hook" ? "ON THE TABLE" : "REMEMBER";
   if ($("sd_u").textContent !== u) { $("sd_u").textContent = u; $("sd_k").textContent = kk; $("sd_u").style.color = u === "FREE" ? "#22c55e" : /NEVER/.test(u) ? "#ff4d4d" : "#fff"; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = S[ci].end + 9, tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F605}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
