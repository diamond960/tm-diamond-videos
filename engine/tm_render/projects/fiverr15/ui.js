// LANDSCAPE long video (1920x1080): Fiverr: how to set up a gig that gets orders.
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
 ["\u{1F464}", "Become a seller", "Account, videos, phone", "SELLER"],
 ["\u{1F3F7}\uFE0F", "A title a buyer actually clicks", "I will + a strong verb", "TITLE"],
 ["\u{1F4B2}", "Scope and pricing", "Basic, Standard, Premium", "PRICING"],
 ["\u270D\uFE0F", "The description, and the questions", "1,200 characters + FAQ", "DESCRIPTION"],
 ["\u{1F5BC}\uFE0F", "The gallery", "At least one image", "GALLERY"],
 ["\u{1F680}", "Publish, and the rule breaker", "Checks + the rules", "PUBLISH"],
 ["\u{1F3E6}", "How you really get paid", "Clearing + payout", "GET PAID"]];
const OFFERS = [ // letter, emoji, job, line1, line2
 ["A", "\u{1F937}", "\u201CI will do any job for you\u201D", "$5, one package", "A group photo"],
 ["B", "\u{1F3A8}", "\u201CI will design a modern logo for your small business\u201D", "3 packages, a clear sample", "Answers to common questions"],
 ["C", "\u{1F4F1}", "\u201CI will design your logo\u201D", "Picture: \u201CWhatsApp me for 50% off\u201D", "+ a phone number"]];
const B2 = { // slides: kicker, title, items [emoji, line, small]
 b1: ["STEP 1 \u00B7 WHAT YOU NEED", `READY TO ${Y("JOIN")}`, [["\u{1F4BB}", "A computer", "Gig creation: desktop only"], ["\u{1F4E7}", "An email address", "Your own"], ["\u{1F4F1}", "A phone number", "You must verify it"], ["\u{1F3AF}", "One skill", "That you can really deliver"], ["\u{1F512}", "Your username", "Can't be changed later"]]],
 ac: ["STEP 2 \u00B7 FIVERR HELP CENTER", `BECOME A ${Y("SELLER")}`, [["1\uFE0F\u20E3", "Join, continue with email", "Fiverr's sign-up"], ["2\uFE0F\u20E3", "Choose your username", "Permanent"], ["3\uFE0F\u20E3", "Type the emailed code", "Activates the account"], ["4\uFE0F\u20E3", "Become a Seller: mandatory fields", "Real name, real photo, skills"], ["5\uFE0F\u20E3", "Verify your phone", "Before your first gig"]]],
 t3: ["STEP 3 \u00B7 YOUR TITLE", `SAY WHAT ${Y("YOU DO")}`, [["\u274C", "\u201CI will do any job for you\u201D", "Nobody searches for that"], ["\u2705", "What you do + who it's for", "A strong verb, a real keyword"], ["\u2705", "\u201CI will design a modern logo for your small business\u201D", "Clear"], ["\u2705", "\u201CI will clean up your Excel data in 24 hours\u201D", "Clear"]]],
 pk: ["STEP 4 \u00B7 PACKAGES", `UP TO ${Y("THREE")}`, [["\u{1F949}", "Basic", "1 logo idea, 3 days, 1 revision"], ["\u{1F948}", "Standard", "3 ideas + the source file"], ["\u{1F947}", "Premium", "Everything + a social media kit"], ["\u{1F642}", "A price you're happy to work for", "You get 80% of it"]]],
 ds: ["STEP 5 \u00B7 UP TO 1,200 CHARACTERS", `YOUR ${Y("DESCRIPTION")}`, [["1\uFE0F\u20E3", "Who it's for", "In the buyer's words"], ["2\uFE0F\u20E3", "Exactly what they get", "Files, sizes, formats"], ["3\uFE0F\u20E3", "How long it takes", "A time you can beat"], ["4\uFE0F\u20E3", "What you need from them", "So you can start"]]],
 fq: ["STEP 5 \u00B7 UP TO 10 QUESTIONS", `YOUR ${Y("FAQ")}`, [["\u2753", "Do I get the source file?", "Answer it once"], ["\u{1F3A8}", "Can you change the colors?", "Answer it once"], ["\u{1F4AC}", "One less message", "For every answer"]]],
 rq: ["STEP 5 \u00B7 REQUIREMENTS", `WHAT THE ${Y("BUYER")} SENDS`, [["\u{1F3EA}", "The business name", "Spelled right"], ["\u{1F3A8}", "The colors they like", "Or don't like"], ["\u2764\uFE0F", "An example they love", "A link or a picture"]]],
 gl: ["STEP 6 \u00B7 THE GALLERY", `SHOW A ${Y("SAMPLE")}`, [["\u{1F5BC}\uFE0F", "No clients yet? Make a sample", "Say it's a sample"], ["\u{1F370}", "A logo for a made-up bakery", "Wide, clear, simple"], ["\u{1F6AB}", "No phone, email or link", "Never in your pictures"]]],
 show: ["STEP 7 \u00B7 GIG C", `\u201CWHATSAPP ${Y("ME\u201D")}`, [["\u{1F4F1}", "\u201CWhatsApp me for 50% off\u201D", "In the gig picture"], ["\u260E\uFE0F", "+ a phone number", "Contact details"]]],
 rv: ["THE ANSWERS", `A, C ${Y("AND B")}`, [["\u{1F937}", "Gig A: ignored", "No buyer can find or understand it"], ["\u{1F6A8}", "Gig C: breaks the rules", "Contact details off Fiverr"], ["\u2705", "Gig B: a buyer can trust it", "Still not a promise"]]],
 od: ["STEP 8 \u00B7 AN ORDER", `HOW IT ${Y("FLOWS")}`, [["\u{1F4B3}", "The buyer pays Fiverr first", "When they order"], ["\u{1F4E6}", "You click Deliver your order", "When the work is done"], ["\u23F3", "The buyer has 3 days", "To respond"], ["\u2705", "No reply? It counts as complete", "Then clearing starts"]]],
 po: ["STEP 8 \u00B7 FIVERR HELP CENTER", `PAYOUT ${Y("METHODS")}`, [["\u{1F3E6}", "Bank transfer (via Payoneer)", "$20 minimum"], ["\u{1F7E0}", "Payoneer account", "$10 minimum, up to 2 business days"], ["\u{1F17F}\uFE0F", "PayPal", "$1 minimum, if your PayPal can receive"]]],
 m8: ["THE GUESS \u00B7 A $50 ORDER", `WHAT ${Y("REACHES YOU?")}`, [["\u{1F4B5}", "Buyer pays $50", "Through Fiverr"], ["\u2702\uFE0F", "You receive 80%", "$40"], ["\u23F3", "14-day clearing", "Then a $0\u2013$3 withdrawal fee"], ["\u2705", "$37 to $40", "About 2 weeks after completion"]]],
 spd: ["SPEED ROUND", `3 ${Y("QUESTIONS")}`, [["\u{1F382}", "How old, on your own account?", "18"], ["\u{1F3F7}\uFE0F", "How many tags?", "Up to five"], ["\u23F3", "Clearing period?", "14 days for most new sellers"]]],
 plan: ["START TODAY", `YOUR ${Y("7 DAYS")}`, [["1", "Sign up, become a seller", "Real name, verify your phone"], ["2", "One skill, one clear title", "Strong verb + keyword"], ["3", "Make one sample", "Your gallery picture"], ["4", "Packages, description, FAQ", "Five questions answered"], ["5\u20137", "Publish + payout set up", "Answer every message on Fiverr"]]]
};
const RC = [["Gig A", "IGNORED"], ["Gig C", "BREAKS THE RULES"], ["Gig B", "A BUYER CAN TRUST IT"]];
const NG = [["TO JOIN", "FREE"], ["YOUR PHONE", "VERIFY"], ["TAGS", "UP TO 5"], ["YOU RECEIVE", "80%"], ["DESCRIPTION", "1,200"], ["IMAGES", "1 TO 3"], ["CONTACT INFO?", "NEVER"], ["CLEARING", "14 DAYS"], ["START", "TODAY"]];
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic === "|" ? "<b class='pip'>|</b>" : E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const TITLE = "FIVERR: YOUR FIRST GIG";
const GH = { s1: "Fiverr Help Center: your account", s2: "Fiverr Help Center: become a seller", s3: "Fiverr Help Center: creating a gig", s4: "Fiverr Help Center: pricing", s5: "Fiverr Help Center: description", s6: "Fiverr Help Center: gallery", s7: "Fiverr Help Center: the rules", s8: "Fiverr Help Center: getting paid" };
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  TK.map(([f, q, sm, tag], i) => pg(`q${i + 1}`, `<div class="tkc"><div class="tkh"><b>STEP ${i + 1}</b><span class="tkt">${tag}</span><i>OF 8</i></div>` +
   `<div class="ofr"><div class="tka">${E(f)}</div><div><b>${q}</b><i>${sm}</i></div></div></div>`)).join("") +
  Object.entries(B2).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${/^(h7|show)$/.test(k) ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis${items.length > 4 ? " l5" : ""}">${items.map(([e, a, b], j) => LI(`${k}_${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("wall", `<div class="ofw">${OFFERS.map(([l, e, j, a, b], i) => `<div class="ofc" id="of_${i + 1}"><div class="ofh"><b>GIG ${l}</b><span>FIVERR</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div>`) +
  pg("score", `<div class="kick">HALFWAY</div><div class="big">IGNORED? ${Y("RULE BREAKER?")}</div><div class="ofw o2">${OFFERS.map(([l, e, j, a, b]) => `<div class="ofc on"><div class="ofh"><b>GIG ${l}</b><span>FIVERR</span></div><div class="ofb">${E(e)}<b>${j}</b><i>${a}</i><i>${b}</i></div></div>`).join("")}</div><div class="scn">Write 1 letter in the comments \u{1F447}</div>`) +
  pg("recap", `<div class="kick">THE ANSWERS</div><div class="big">1 IGNORED. ${Y("1 BROKE THE RULES.")}</div><div class="rcg">${RC.map(([a, b], j) => `<div class="rci${j === 1 ? " rtr" : ""}" id="rc_${j + 1}"><b>${a}</b><i>${b}</i></div>`).join("")}</div>` +
   `<div class="nxt nvp" id="rc_bonus">Never pay to join</div><div class="nxt n2" id="rc_next"><span>NEXT</span> Set up for remote work</div>`) + `</div>`;
}
const GPN = [...new Set(SCD.sents.flatMap(s => s.act.filter(a => a.k === "set" && a.el === "gpx").map(a => a.v)))];
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">SITE 1</div><div class="cmdl" id="gp_head"></div></div>` +
  `<div class="gpf" id="gp_frame">${GPN.map(n => `<img class="gi" id="gi_${n}" src="gp/${n}.jpg">`).join("")}</div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>STEPS DONE</i><div class="sdn"><b id="sd_n">0</b><span id="sd_of">/ 8</span></div><div class="sdt" id="sd_t">Your first gig</div></div>` +
  `<div class="sdbox sdup"><i id="sd_k">ON THE TABLE</i><div class="sdu" id="sd_u">\u2014</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "with a skill, who says \u201Cnext month\u201D", badge: "\u{1F4BB} START NOW", bw: "before" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const add = (id, h) => { const d = document.createElement("div"); d.id = id; d.innerHTML = h; $("vp").appendChild(d); };
 add("shr", SHARE_HTML()); add("qz", `<div class="qzt" id="qz_t">SAFE OR NOT?</div><div class="qzn" id="qz_n">3</div>`); add("stp", `<div class="stin">DONE \u2713</div>`);
 add("trp", `<div class="trn">GIG C</div><div class="trb">BREAKS THE RULES</div>`); add("disc", `<div class="dsc"><div class="dsl">QUICK NOTE</div><div class="dsr"><b>FOR EDUCATION ONLY</b><i>\u2022</i><b>NOT SPONSORED</b><i>\u2022</i><b class="y">EARNINGS NOT GUARANTEED</b></div></div>`);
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
   const nm = seg === "hook" ? "Your first gig" : seg === "cta" ? "Ready to publish" : m.name; if ($("sd_t").textContent !== nm) $("sd_t").textContent = nm;
   const g = n >= 1 && n <= 9 ? NG[n - 1] : null; const u = g ? g[1] : seg === "hook" ? "3 GIGS" : "NEVER PAY", kk = g ? g[0] : seg === "hook" ? "ON THE TABLE" : "REMEMBER";
   if ($("sd_u").textContent !== u) { $("sd_u").textContent = u; $("sd_k").textContent = kk; $("sd_u").style.color = u === "FREE" ? "#22c55e" : /NEVER/.test(u) ? "#ff4d4d" : "#fff"; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F605}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
