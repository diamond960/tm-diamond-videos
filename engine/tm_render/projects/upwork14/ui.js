// LANDSCAPE long video (1920x1080): Upwork from zero to your first withdrawal (Nigeria).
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
 ["\u{1F30D}", "Check that you can join", "Age, country, what you need", "JOIN"],
 ["\u{1F464}", "Build a profile a client will actually click", "Photo, title, skills, sample", "PROFILE"],
 ["\u{1F194}", "Verify your identity", "ID + a short check", "VERIFY"],
 ["\u{1F39F}\uFE0F", "Connects, the tokens you spend to apply", "10 free a month", "CONNECTS"],
 ["\u270D\uFE0F", "A proposal the client reads to the end", "Three short parts", "PROPOSAL"],
 ["\u{1F4B5}", "How you really get paid", "Fixed price + hourly", "GET PAID"],
 ["\u{1F6A8}", "The messages: which one breaks the rules?", "The answers", "THE SCAM"],
 ["\u{1F3E6}", "Your first withdrawal", "Into your own bank", "WITHDRAW"]];
const OFFERS = [ // letter, emoji, job, line1, line2
 ["A", "\u{1F370}", "Logo for a bakery", "Sends an offer on Upwork", "Funds the first milestone"],
 ["B", "\u{1F4AC}", "\u201CGreat profile!\u201D", "\u201CLet's talk on WhatsApp\u201D", "\u201CI'll pay you outside Upwork\u201D"],
 ["C", "\u2328\uFE0F", "Data entry, $40/hour", "\u201CYou're hired!\u201D", "\u201CPay $25 for your training kit\u201D"]];
const B2 = { // slides: kicker, title, items [emoji, line, small]
 b1: ["STEP 1 \u00B7 WHAT YOU NEED", `READY TO ${Y("JOIN")}`, [["\u{1F4BB}", "A computer or a phone", "Buying Connects: web browser"], ["\u{1F4E7}", "An email address", "Your own"], ["\u{1F194}", "A government ID", "With your photo"], ["\u{1F4F7}", "A phone with a working camera", "For the ID check"], ["\u{1F3E6}", "Your real name", "It must match your bank account"]]],
 pf: ["STEP 2 \u00B7 UPWORK'S BEGINNERS GUIDE", `A ${Y("100%")} PROFILE`, [["\u{1F4F8}", "A real photograph of yourself", "Not a group photo, not altered"], ["\u{1F3F7}\uFE0F", "A profile title", "Your experience + top skills"], ["\u{1F527}", "At least one skill tag", "What clients search for"], ["\u{1F5C2}\uFE0F", "At least one portfolio item", "A sample is fine. Say it's a sample"]]],
 b2: ["STEP 2 \u00B7 YOUR TITLE", `SAY WHAT ${Y("YOU DO")}`, [["\u274C", "\u201CHardworking freelancer\u201D", "Says nothing"], ["\u2705", "\u201CLogo designer for small businesses\u201D", "Clear"], ["\u2705", "\u201CData entry and Excel cleanup\u201D", "Clear"], ["\u{1F3F7}\uFE0F", "At least one skill tag", "Words a client would search"]]],
 c2: ["STEP 2 \u00B7 YOUR RATE", `DON'T ${Y("FREEZE")}`, [["\u{1F4B2}", "Set an hourly rate", "A fair starting rate"], ["\u{1F504}", "You can change it any time", "Upwork's guide says so"], ["\u2B50", "Raise it with reviews", "As they come in"], ["\u{1F3C5}", "Rising Talent badge", "Needs a completed profile"]]],
 b3: ["STEP 3 \u00B7 THE CHECK", `PROVE IT'S ${Y("YOU")}`, [["\u{1F3A5}", "A short video call or phone photo", "Inside Upwork"], ["\u{1F9D1}", "You must match your ID", "And your profile photo"], ["\u{1F4F1}", "Scan a QR code", "Phone with a working camera"], ["\u{1F6AB}", "Never send your ID in a chat", "Not to any client"]]],
 b4: ["STEP 4 \u00B7 CONNECTS", `FREE ${Y("FIRST")}`, [["\u2B50", "Freelancer Plus: about $20/month", "100 Connects a month"], ["\u2705", "You don't need it to start", "Try the free plan first"], ["\u{1F3AF}", "Don't spray proposals", "Pick the jobs you can really do"]]],
 b5: ["STEP 5 \u00B7 YOUR PROPOSAL", `3 SHORT ${Y("PARTS")}`, [["\u274C", "\u201CDear sir, I am the best\u2026\u201D", "The client read that all day"], ["1\uFE0F\u20E3", "Their problem", "In their own words"], ["2\uFE0F\u20E3", "One sample", "That matches the job"], ["3\uFE0F\u20E3", "One smart question", "About the work"]]],
 p5: ["COPY THIS SHAPE", `IT ${Y("SOUNDS LIKE")} THIS`, [["1\uFE0F\u20E3", "You need a logo for a bakery that opens next month.", "Their problem"], ["2\uFE0F\u20E3", "Here's a logo I made for a sample bakery.", "Your sample"], ["3\uFE0F\u20E3", "Should yours feel modern, or traditional?", "One question"], ["\u23F8\uFE0F", "Pause and copy it", "Change it for every job"]]],
 b6: ["STEP 6 \u00B7 GET PAID", `TWO ${Y("KINDS")}`, [["\u{1F4E6}", "Fixed price", "Paid by milestone"], ["\u23F1\uFE0F", "Hourly", "Paid for your time"]]],
 c6: ["STEP 6 \u00B7 BE PATIENT", `THAT'S ${Y("NORMAL")}`, [["\u{1F4C5}", "First hourly pay: over a week", "10 days after the billing week"], ["\u{1F512}", "Fixed price: funded first", "No funded milestone? Don't start"]]],
 show: ["STEP 7 \u00B7 MESSAGE B", `\u201CLET'S TALK ON ${Y("WHATSAPP\u201D")}`, [["\u{1F4AC}", "\u201CLet's talk on WhatsApp\u201D", "Before any contract"], ["\u{1F4B8}", "\u201CI'll pay you outside Upwork\u201D", "Off the platform"], ["\u{1F914}", "\u201CSo you save the fee\u201D", "Sounds kind\u2026"]]],
 rv: ["THE ANSWERS", `B, C ${Y("AND A")}`, [["\u{1F6A8}", "Message C: the scam", "Real clients never ask for money upfront"], ["\u2705", "Message A: the real one", "An Upwork offer, milestone funded"], ["\u2B50", "Do great work", "Earn your first review"]]],
 h7: ["IF YOU ALREADY PAID", `DO THIS ${Y("TODAY")}`, [["\u{1F3E6}", "Contact your bank", "Or the app you used to send it"], ["\u23F0", "Today", "Not next week"], ["\u26A0\uFE0F", "\u201CI'll get your money back\u201D", "Never pay them"]]],
 m8: ["THE GUESS \u00B7 A $100 JOB", `WHAT ${Y("REACHES YOU?")}`, [["\u{1F4B5}", "Client pays $100", "Through Upwork"], ["\u2702\uFE0F", "Service fee 0% to 15%", "You keep $85 to $100"], ["\u{1F3E6}", "Withdrawal fee: $0.99", "Direct to Local Bank"], ["\u2705", "$84.01 to $99.01", "Before your bank's own fees"]]],
 spd: ["SPEED ROUND", `3 ${Y("QUESTIONS")}`, [["\u{1F382}", "How old?", "18, or the age of majority where you live"], ["\u{1F39F}\uFE0F", "To send a proposal?", "Connects + a verified identity"], ["\u{1F4B5}", "Who pays who?", "The client pays you, through Upwork"]]],
 plan: ["START TODAY", `YOUR ${Y("7 DAYS")}`, [["1", "Sign up with your real name", "Photo, title, skills"], ["2", "One portfolio sample", "Upload it"], ["3", "ID ready, tax form, bank", "Before you need them"], ["4", "Days 4\u20136: a few careful proposals", "Only jobs you can really do"], ["7", "Answer real clients on Upwork", "Ignore WhatsApp and money requests"]]]
};
const RC = [["Message A", "THE REAL ONE"], ["Message B", "CAN CLOSE YOUR ACCOUNT"], ["Message C", "THE SCAM"]];
const NG = [["NIGERIA?", "CAN JOIN"], ["PROFILE", "100%"], ["TO VERIFY", "7 DAYS"], ["FREE A MONTH", "10"], ["SERVICE FEE", "0\u201315%"], ["SECURITY HOLD", "5 DAYS"], ["PAY OUTSIDE?", "NEVER"], ["WITHDRAWAL FEE", "$0.99"], ["START", "TODAY"]];
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic === "|" ? "<b class='pip'>|</b>" : E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const TITLE = "UPWORK: $0 TO PAID";
const GH = { s1: "Upwork Help: who can join", s2: "Upwork guide for beginners", s3: "Upwork Help: verify your identity", s4: "Upwork Help: Connects", s5: "Upwork Help: service fee", s6: "Upwork Help: getting paid", s7: "Upwork Help: the rules", s8: "Upwork Help: withdrawing" };
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  TK.map(([f, q, sm, tag], i) => pg(`q${i + 1}`, `<div class="tkc"><div class="tkh"><b>STEP ${i + 1}</b><span class="tkt">${tag}</span><i>OF 8</i></div>` +
   `<div class="ofr"><div class="tka">${E(f)}</div><div><b>${q}</b><i>${sm}</i></div></div></div>`)).join("") +
  Object.entries(B2).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${/^(h7|show)$/.test(k) ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis${items.length > 4 ? " l5" : ""}">${items.map(([e, a, b], j) => LI(`${k}_${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("wall", `<div class="ofw">${OFFERS.map(([l, e, j, a, b], i) => `<div class="ofc" id="of_${i + 1}"><div class="ofh"><b>MESSAGE ${l}</b><span>INBOX</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div>`) +
  pg("score", `<div class="kick">HALFWAY</div><div class="big">CLOSES YOUR ACCOUNT? ${Y("SCAM?")}</div><div class="ofw o2">${OFFERS.map(([l, e, j, a, b]) => `<div class="ofc on"><div class="ofh"><b>OFFER ${l}</b><span>REMOTE</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div><div class="scn">Write 2 letters in the comments \u{1F447}</div>`) +
  pg("recap", `<div class="kick">THE ANSWERS</div><div class="big">1 REAL. ${Y("1 SCAM.")}</div><div class="rcg">${RC.map(([a, b], j) => `<div class="rci${j === 1 ? " rtr" : ""}" id="rc_${j + 1}"><b>${a}</b><i>${b}</i></div>`).join("")}</div>` +
   `<div class="nxt nvp" id="rc_bonus">Never pay to join</div><div class="nxt n2" id="rc_next"><span>NEXT</span> Fiverr: a gig that gets orders</div>`) + `</div>`;
}
const GPN = [...new Set(SCD.sents.flatMap(s => s.act.filter(a => a.k === "set" && a.el === "gpx").map(a => a.v)))];
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">SITE 1</div><div class="cmdl" id="gp_head"></div></div>` +
  `<div class="gpf" id="gp_frame">${GPN.map(n => `<img class="gi" id="gi_${n}" src="gp/${n}.jpg">`).join("")}</div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>STEPS DONE</i><div class="sdn"><b id="sd_n">0</b><span id="sd_of">/ 8</span></div><div class="sdt" id="sd_t">First withdrawal</div></div>` +
  `<div class="sdbox sdup"><i id="sd_k">ON THE TABLE</i><div class="sdu" id="sd_u">\u2014</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who says they'll start next month", badge: "\u{1F4BB} START NOW", bw: "before" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const add = (id, h) => { const d = document.createElement("div"); d.id = id; d.innerHTML = h; $("vp").appendChild(d); };
 add("shr", SHARE_HTML()); add("qz", `<div class="qzt" id="qz_t">SAFE OR NOT?</div><div class="qzn" id="qz_n">3</div>`); add("stp", `<div class="stin">DONE \u2713</div>`);
 add("trp", `<div class="trn">MESSAGE B</div><div class="trb">BREAKS THE RULES</div>`); add("disc", `<div class="dsc"><div class="dsl">QUICK NOTE</div><div class="dsr"><b>FOR EDUCATION ONLY</b><i>\u2022</i><b>NOT SPONSORED</b><i>\u2022</i><b class="y">EARNINGS NOT GUARANTEED</b></div></div>`);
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
 done: v => { $("sd_n").textContent = v; }, quiz: v => { if (v !== "0") $("qz_t").textContent = "SAFE OR NOT?"; }, trap: v => {},
 gpx: v => { const m = v.match(/^s(\d)_/); if (m) { $("gp_kick").textContent = m[1] === "7" ? "OFFICIAL RULE" : "STEP " + m[1]; $("gp_head").textContent = GH["s" + m[1]]; } }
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
   const nm = seg === "hook" ? "First withdrawal" : seg === "cta" ? "Ready to apply" : m.name; if ($("sd_t").textContent !== nm) $("sd_t").textContent = nm;
   const g = n >= 1 && n <= 9 ? NG[n - 1] : null; const u = g ? g[1] : seg === "hook" ? "3 MESSAGES" : "NEVER PAY", kk = g ? g[0] : seg === "hook" ? "ON THE TABLE" : "REMEMBER";
   if ($("sd_u").textContent !== u) { $("sd_u").textContent = u; $("sd_k").textContent = kk; $("sd_u").style.color = u === "CAN JOIN" ? "#22c55e" : /NEVER/.test(u) ? "#ff4d4d" : "#fff"; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F605}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
