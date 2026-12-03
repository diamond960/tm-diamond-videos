// LANDSCAPE long video (1920x1080): Make Money With $0, Part 3 - 9 legit survey apps that pay.
// Layout = the TM_Diamond long-video template: chapter tracker on top, main panel (#vp) left, TM DIAMOND side panel
// (app n/9 + up next) right, cartoon presenter bottom-right, captions under the panel.
const VPW = 1308, VPH = 816, VPFULL = { x: 800, y: 500, z: 0.8175 };
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
const FRAME = { tx: { x: 800, y: 500, z: 0.8175 }, gp: { x: 800, y: 500, z: 0.8175 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const TITLE = "MAKE MONEY WITH $0 · PART 3";
const NEXT = { hook: "App 1: Toluna", f1: "App 2: AttaPoll", f2: "App 3: Poll Pay", f3: "App 4: Freecash", f4: "App 5: ySense", f5: "App 6: YouGov",
  f6: "App 7: Prolific", f7: "App 8: Google Opinion Rewards", f8: "App 9: Survey Junkie", f9: "Which ones to start with", f10: "3 rules before you start",
  f11: "Part 4: As a student", cta: "Part 4: As a student" };
const E = (c) => `<span class="emo">${c}</span>`;   // sizes come from ui.css
// ---------- text slides (full panel) ----------
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic}</div><div><b>${a}</b>${b ? `<i>${b}</i>` : ""}</div></div>`;
const TC = (id, ic, a, b) => `<div class="tc" id="${id}"><div class="tci">${ic}</div><b>${a}</b><i>${b}</i></div>`;
const GL = "\u{1F30D}", CARDI = "\u{1F4B3}", CASH = "\u{1F4B5}", GIFT = "\u{1F381}";
const APPS = [
 ["a1", "TOLUNA <span class='y'>INFLUENCERS</span>", [[GL, "Works in", "70+ countries, incl. Nigeria, Kenya, Ghana"], [GIFT, "Pays with", "Gift cards, products or cash"], ["\u{1F465}", "Size", "81M+ members"]]],
 ["a2", "<span class='y'>ATTAPOLL</span>", [[GL, "Works in", "Many countries: your minimum shows in the app"], [CARDI, "Pays with", "Bank, PayPal, Revolut, gift cards"], ["\u{1F4B7}", "Cash out", "From £3 in the UK"]]],
 ["a3", "POLL <span class='y'>PAY</span>", [[GL, "Works in", "“Anywhere in the world”"], [CARDI, "Pays with", "PayPal, Amazon, Google Play, iTunes"], [CASH, "One survey", "Up to $10 · 10–15 min"]]],
 ["a4", "<span class='y'>FREECASH</span>", [[GL, "Works in", "Nigeria is on its PayPal list"], [CARDI, "Pays with", "PayPal, gift cards, crypto"], [CASH, "Cash out", "PayPal from $5 · first cash out $25"]]],
 ["a5", "<span class='y'>YSENSE</span>", [[GL, "Works in", "Most countries, not all: check yours"], [CARDI, "Pays with", "PayPal, Payoneer, Skrill, gift cards"], ["\u{1F9E9}", "Earn from", "Surveys, offers, quick tasks"]]],
 ["a6", "<span class='y'>YOUGOV</span>", [[GL, "Works in", "UK, Americas, Europe, Middle East, India, Asia Pacific"], [GIFT, "Pays with", "Points → a reward you choose"], ["\u{1F4CA}", "Tip", "Longer survey = more points"]]],
 ["a7", "<span class='y'>PROLIFIC</span>", [[GL, "Works in", "Most OECD countries \u00b7 18+ \u00b7 not Nigeria, Kenya, Ghana"], ["\u{1F393}", "What", "Real research studies"], [CASH, "Pay", "At least £6 / $8 an hour"]]],
 ["a8", "GOOGLE <span class='y'>OPINION REWARDS</span>", [[GL, "Works in", "39 countries \u00b7 18+ \u00b7 not Nigeria, Kenya, Ghana"], [CARDI, "Pays with", "Google Play credit or PayPal"], [CASH, "Cash out", "PayPal at every $2"]]],
 ["a9", "SURVEY <span class='y'>JUNKIE</span>", [[GL, "Works in", "US, Canada, Australia, UK · 18+"], [CARDI, "Pays with", "PayPal, bank, gift cards"], [CASH, "Cash out", "From $5 (500 points)"]]]];
const RECAP = [["\u{1F30D}", "Toluna"], ["\u{1F4F1}", "AttaPoll"], ["\u{1F5F3}️", "Poll Pay"], ["\u{1FA99}", "Freecash"], ["\u{1F9E9}", "ySense"], ["\u{1F4CA}", "YouGov"], ["\u{1F393}", "Prolific"], ["\u{1F50E}", "Google"], ["\u{1F4B5}", "Survey Junkie"]];
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  APPS.map(([k, big, cards], i) => pg(k, `<div class="kick">APP ${i + 1} / 9</div><div class="big">${big}</div><div class="tcrow">${cards.map(([e, a, b], j) => TC(`${k}c${j + 1}`, E(e), a, b)).join("")}</div>`)).join("") +
  pg("pick", `<div class="kick">WHERE TO START</div><div class="big">WHICH ONES <span class="y">FOR YOU?</span></div><div class="lis">${LI("pk1", E("\u{1F30D}"), "Nigeria, Kenya or Ghana", "→ Toluna, Poll Pay, Freecash")}${LI("pk2", E("\u{1F1FA}\u{1F1F8}"), "US, UK or Canada", "→ All 9 · Prolific pays by the hour")}${LI("pk3", E("\u{1F4F2}"), "Anywhere", "→ Use 2–3 apps at the same time")}</div>`) +
  pg("rules", `<div class="kick red">BEFORE YOU START</div><div class="big">3 <span class="y">RULES</span></div><div class="lis">${LI("ru1", E("\u{1F6AB}"), "Asked to pay first? It's a scam", "Real survey apps are free to join")}${LI("ru2", E("\u{1F464}"), "One account · real details · no VPN", "Breaking this can close your account and take your balance")}${LI("ru3", E("☕"), "Pocket money, not a salary", "Use the time you'd spend scrolling anyway")}</div>`) +
  pg("recap", `<div class="kick">PART 3 RECAP</div><div class="big">9 APPS THAT <span class="y">PAY</span></div><div class="rcp">${RECAP.map(([e, n], i) => `<div class="rc" id="rc${i + 1}">${E(e)}<b>${n}</b></div>`).join("")}</div>` +
   `<div class="nxt" id="rc_next"><span>NEXT</span> PART 4: Make money as a student</div>`) + `</div>`;
}
// ---------- real web pages (captured in Edge on the Windows capture PC, no sign-in) ----------
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">APP 1</div><div class="big2" id="gp_head">TOLUNA</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/sj_100.jpg"></div></div>`;
}
// ---------- side panel + presenter wrapper ----------
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>APP</i><div class="sdn"><b id="sd_n"></b><span id="sd_of">/ 9</span></div><div class="sdt" id="sd_t">Survey apps that pay</div></div>` +
  `<div class="sdbox sdup"><i>UP NEXT</i><div class="sdu" id="sd_u">App 1: Toluna</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who's on their phone all day", badge: "\u{1F4F1} MY PHONE PAYS ME", bw: "pay" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = ["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "pick", "rules", "recap"];
const REV = { rc: ["rc", 9], ru: ["ru", 3], pk: ["pk", 3] };
["a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9"].forEach(k => REV[k] = [k + "c", 3]);
const SET0 = { tx: "a1", rc: "0", ru: "0", pk: "0", a1: "0", a2: "0", a3: "0", a4: "0", a5: "0", a6: "0", a7: "0", a8: "0", a9: "0", rcn: "0", gpx: "sj_100" };
// screen prefix -> heading over the real page
const GPH = { toluna: [1, "TOLUNA"], tolpdf: [1, "TOLUNA <span class='y'>COUNTRIES</span>"], atta: [2, "ATTAPOLL"], pollpay: [3, "POLL PAY"],
  freecash: [4, "FREECASH"], fclim: [4, "FREECASH <span class='y'>CASH OUT</span>"], fcpp: [4, "FREECASH <span class='y'>PAYPAL LIST</span>"], ysense: [5, "YSENSE"],
  yougov: [6, "YOUGOV"], prolific: [7, "PROLIFIC"], prolfaq: [7, "PROLIFIC <span class='y'>WHO CAN JOIN</span>"], prolpay: [7, "PROLIFIC <span class='y'>MINIMUM PAY</span>"], gor: [8, "GOOGLE <span class='y'>OPINION REWARDS</span>"],
  gorpay: [8, "GOOGLE <span class='y'>PAYMENTS</span>"], sj: [9, "SURVEY <span class='y'>JUNKIE</span>"] };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => $("rc_next").classList.toggle("on", v === "1"),
 gpx: v => { const k = v.replace(/_[^_]*$/, ""), h = GPH[k]; if (h) { $("gp_kick").textContent = "APP " + h[0]; $("gp_head").innerHTML = h[1]; } }
};
Object.entries(REV).forEach(([k, [pre, n]]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(pre + i).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = "";
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   $("gp_frame").style.transformOrigin = "100% 50%";
   // real page: shrunk to the right during the hook; otherwise a slow push-in from the moment it appears
   const e = evAt("gpx", t), age = e ? t - e.t : 0, z = 1 + 0.05 * clamp(age / 6);
   $("gp_frame").style.transform = q > 0 ? `translate(${130 * q}px,${130 * q}px) scale(${1 - 0.45 * q})` : "none";
   $("gp_img").style.transformOrigin = "50% 30%"; $("gp_img").style.transform = q > 0 ? "none" : `scale(${z})`;
   document.querySelector(".gpk").style.opacity = 1 - q;
   const src = `gp/${e ? e.v : "sj_100"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 // side panel: app n/9, its name, up next
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (S[Math.max(0, si)] || S[S.length - 1]).seg; const m = SC.segs[seg] || {};
   const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nTxt = n >= 1 && n <= 9 ? String(n) : (n >= 10 ? "!" : (seg === "cta" ? "✓" : "–"));
   if ($("sd_n").textContent !== nTxt) { $("sd_n").textContent = nTxt; $("sd_t").textContent = m.name || "Survey apps that pay"; $("sd_u").textContent = NEXT[seg] || ""; } }
 // share card on the cta sentence that says "send"
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
