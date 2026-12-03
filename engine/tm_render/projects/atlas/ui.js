// LANDSCAPE long video (1920x1080): Atlas Capture - real or fake, full setup step by step.
const VPW = 1308, VPH = 816, VPFULL = { x: 800, y: 500, z: 0.8175 };
const WINS = { tx: "w_tx", gp: "w_gp" };
const WINPAGES = { tx: [null], gp: [null] };
const LIGHTWIN = new Set([]);
const FRAME = { tx: { x: 800, y: 500, z: 0.8175 }, gp: { x: 800, y: 500, z: 0.8175 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/, ROWX = /^zz_$/;
const MAXZ = 1.25;
const pageShow = p => [p];
const TITLE = "ATLAS CAPTURE · FULL SETUP";
const NEXT = { hook: "What Atlas Capture is", f1: "Who can join", f2: "What you need", f3: "Download and sign up", f4: "Headstrap set-up",
  f5: "Your first task", f6: "Submit and review", f7: "How you get paid", f8: "What it really pays", f9: "Real or fake?",
  f10: "Mistakes that get you banned", f11: "Recap", f12: "Next: micro1 step by step", cta: "Next: micro1 step by step" };
const E = (c) => `<span class="emo">${c}</span>`;
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic}</div><div><b>${a}</b>${b ? `<i>${b}</i>` : ""}</div></div>`;
const PAGES = {
 what: ["WHAT IS IT?", "ATLAS <span class='y'>CAPTURE</span>", [["\u{1F4F1}", "An iPhone app", "Run by Atlas Capture LLC"], ["\u{1F9FA}", "You film your chores", "Laundry, dishes, counters, plants"], ["\u{1F916}", "Videos teach robots", "Real hands doing real tasks"], ["⏱️", "Paid per approved hour", "Only approved video counts"]]],
 who: ["WHO CAN JOIN?", "WHO CAN <span class='y'>JOIN?</span>", [["\u{1F30D}", "Most countries can sign up", "Tasks and payouts vary by country"], ["\u{1F1F3}\u{1F1EC}", "Nigeria: yes", "A recorder there was paid (Globe and Mail)"], ["\u{1F1FA}\u{1F1F8}", "US: yes", "On the US App Store"], ["\u{1F51E}", "Adults only: 18+", "App Store age rating"], ["\u{1F34E}", "iPhone only", "No Android app"]]],
 need: ["BEFORE YOU START", "WHAT YOU <span class='y'>NEED</span>", [["\u{1F4F1}", "iPhone 11 or newer", "Not SE, 16e, 6-8, X, XR, XS"], ["\u{1F9E2}", "A headstrap", "Phone at eye level · from the app"], ["\u{1F4F6}", "Steady internet", "You upload video"], ["\u{1FAAA}", "Your real ID", "Verified before your first payout"]]],
 s1: ["STEP 1", "DOWNLOAD + <span class='y'>SIGN UP</span>", [["\u{1F50E}", "App Store → “Atlas Capture”", "On your iPhone"], ["✅", "Seller: Atlas Capture LLC", "Free to download"], ["\u{1F4E7}", "Sign up + verify your email", "Real name, same as your ID"], ["☝️", "One person, one account", "Never a second account"]]],
 s2: ["STEP 2", "THE <span class='y'>HEADSTRAP</span>", [["\u{1F440}", "Phone at eye level", "Films your hands, not your face"], ["\u{1F9EA}", "Do a test first", "Strap on, camera open, hands out"], ["\u270B", "Both hands in the middle", "Then the angle is right"], ["\u{1F4A1}", "Light on · space clear · charged", "Dark, shaky video gets rejected"]]],
 s3: ["STEP 3", "YOUR FIRST <span class='y'>TASK</span>", [["\u{1F4CB}", "Pick a task", "Read the pay and the time first"], ["⏱️", "2 minutes or more", "Atlas's fold-laundry example"], ["\u270B", "Hands in view · normal speed", "Do the whole task"], ["\u{1F6AB}", "Nothing private", "No faces, no documents"]]],
 s4: ["STEP 4", "SUBMIT + <span class='y'>REVIEW</span>", [["⬆️", "Upload on Wi-Fi", "Video files are big"], ["\u{1F50D}", "Approved · held · rejected", "Rejections come with a reason"], ["\u{1F4B5}", "Only approved hours pay", "Read the reason, fix it"], ["\u{1F4C5}", "30 days to dispute", "Reported from its terms"]]],
 pay: ["STEP 5", "GETTING <span class='y'>PAID</span>", [["\u{1F4C5}", "Wallet updates every Monday", "Approved hours only"], ["\u{1F4B3}", "Withdraw from $10", "Atlas's own minimum"], ["\u{1F513}", "Unlocks at 5 approved hours", "Before that: no withdrawals"], ["\u{1FAAA}", "Verify your ID first", "Before your first payout"], ["\u{1F3E6}", "Bank or crypto wallet", "What the app shows · varies by country"]]],
 earn: ["THE HONEST NUMBER", "WHAT IT <span class='y'>PAYS</span>", [["\u{1F4C4}", "No published rate", "Per approved hour · varies by country and task"], ["\u{1F4F0}", "Reported: about $2.86-$2.94 an hour", "Philippines and Nigeria · Globe and Mail, Oct 2026"], ["⚠️", "Reported, not promised", "Yours may be different"], ["☕", "Small extra money", "Not a salary"]]],
 real: ["REAL OR FAKE?", "THE <span class='y'>VERDICT</span>", [["✅", "Real company, live app", "Reporters spoke to people it paid"], ["⭐", "App Store: 4.7", "About 1,700 ratings (US)"], ["⚠️", "Trustpilot: 1.9", "About 95 reviews · late payments, paused accounts"], ["\u{1F512}", "Your video = your data", "May include biometric data · ask to delete"]]],
 ban: ["DON'T DO THIS", "GETS YOU <span class='r'>BANNED</span>", [["\u{1F310}", "VPN or fake location", "Use it only where you live"], ["\u{1FAAA}", "Fake or borrowed ID", "Payout is tied to your verified ID"], ["\u{1F465}", "Shared accounts", "Not yours, not theirs"], ["\u{1F311}", "Sloppy videos", "Hands out of view · dark · half done"], ["\u{1F916}", "“Atlas Capture APK”", "Not the real app · iPhone only"]]],
 recap: ["RECAP", "ATLAS CAPTURE IN <span class='y'>5</span>", [["\u{1F4F1}", "iPhone 11+ on a headstrap", "Film your chores"], ["\u{1F30D}", "Most countries · Nigeria + US", "Adults · iPhone only"], ["\u270B", "Hands in view", "Only approved hours pay"], ["\u{1F4C5}", "Mondays · $10 after 5 hours", "ID verified first"], ["⚠️", "Reported pay is low", "About $3 an hour"]]]
};
const RV = k => k === "recap" ? "rc" : k;
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  Object.entries(PAGES).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${k === "ban" ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis">${items.map(([e, a, b], j) => LI(k === "recap" ? `rc${j + 1}` : `${k}${j + 1}`, E(e), a, b)).join("")}</div>` +
   (k === "recap" ? `<div class="nxt" id="rc_next"><span>NEXT</span> micro1: step by step</div><div class="nvr" id="rc_never">\u{1F6AB} A real app never asks you to pay to join</div>` : ""))).join("") + `</div>`;
}
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">OFFICIAL SITE</div><div class="big2" id="gp_head">ATLAS CAPTURE</div></div>` +
  `<div class="gpf" id="gp_frame"><img id="gp_img" src="gp/as_record.jpg"></div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>STEP</i><div class="sdn"><b id="sd_n"></b><span id="sd_of">/ 12</span></div><div class="sdt" id="sd_t">Atlas Capture</div></div>` +
  `<div class="sdbox sdup"><i>UP NEXT</i><div class="sdu" id="sd_u">What Atlas Capture is</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who's always cleaning the house", badge: "\u{1F9FA} CHORES ON CAMERA", bw: "film" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
const DISC_HTML = `<div class="dsc"><div class="dsl">QUICK NOTE</div><div class="dsr"><b>FOR EDUCATION ONLY</b><i>•</i><b>NOT SPONSORED</b><i>•</i><b class="y">EARNINGS NOT GUARANTEED</b></div></div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh);
 const dc = document.createElement("div"); dc.id = "disc"; dc.innerHTML = DISC_HTML; $("vp").appendChild(dc);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = Object.keys(PAGES);
const REV = {}; TXP.forEach(k => REV[RV(k)] = [k === "recap" ? "rc" : k, PAGES[k][2].length]);
const SET0 = { tx: "what", rcn: "0", gpx: "as_record" }; TXP.forEach(k => SET0[RV(k)] = "0");
const GPH = [["as_", "APP'S OWN SCREENSHOT", "ATLAS CAPTURE <span class='y'>APP</span>"], ["as_page", "APP STORE", "ATLAS CAPTURE <span class='y'>APP STORE</span>"],
 ["as_seller", "APP STORE", "THE <span class='y'>REAL</span> APP"], ["as_rating", "APP STORE", "RATINGS"], ["atlas", "OFFICIAL SITE", "ATLASCAPTURE.IO"],
 ["vision", "OFFICIAL SITE", "CHECK YOUR <span class='y'>IPHONE</span>"], ["safety", "OFFICIAL SITE", "SAFETY <span class='y'>AND PAY</span>"],
 ["support", "OFFICIAL SITE", "ATLAS <span class='y'>SUPPORT</span>"], ["faq", "OFFICIAL FAQ", "ATLAS <span class='y'>FAQ</span>"],
 ["origin", "REVIEW SITE", "ORIGIN DATA <span class='y'>PARTNERS</span>"], ["trust", "TRUSTPILOT", "REVIEWS"], ["privacy", "PRIVACY POLICY", "YOUR <span class='y'>VIDEO</span>"], ["terms", "TERMS OF USE", "ATLAS <span class='y'>RULES</span>"]];
const gph = v => { let best = null; GPH.forEach(h => { if (v.startsWith(h[0]) && (!best || h[0].length > best[0].length)) best = h; }); return best; };
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => { $("rc_next").classList.toggle("on", +v >= 1); $("rc_never").classList.toggle("on", +v >= 2); },
 gpx: v => { const h = gph(v); if (h) { $("gp_kick").textContent = h[1]; $("gp_head").innerHTML = h[2]; } }
};
Object.entries(REV).forEach(([k, [pre, n]]) => { SETF[k] = v => { for (let i = 1; i <= n; i++) $(pre + i).classList.toggle("on", i <= +v); }; });
function evAt(k, t) { const L2 = EV.set[k] || []; let c = null; for (const e of L2) { if (e.t <= t) c = e; else break; } return c; }
let lastImg = "";
function CUSTOM(t) {
 $("tb").style.visibility = "hidden";
 { const hk = S.findIndex(s2 => s2.seg !== "hook"), inHook = hk > 0 && t < S[hk].start - 0.3, q = inHook ? 1 : clamp(1 - (t - S[hk].start + 0.3) / 0.4);
   $("gp_frame").style.transformOrigin = "100% 50%";
   const e = evAt("gpx", t), age = e ? t - e.t : 0, z = 1 + 0.05 * clamp(age / 6);
   $("gp_frame").style.transform = q > 0 ? `translate(${120 * q}px,${180 * q}px) scale(${1 - 0.5 * q})` : "none";
   $("gp_img").style.transformOrigin = "50% 30%"; $("gp_img").style.transform = q > 0 ? "none" : `scale(${z})`;
   document.querySelector(".gpk").style.opacity = 1 - q;
   const src = `gp/${e ? e.v : "as_record"}.jpg`; if (src !== lastImg) { $("gp_img").src = src; lastImg = src; } }
 { const di = S.findIndex((s2, i) => s2.seg === "hook" && SAY[i][0] === "quick"), el = $("disc");
   if (di >= 0) { const a = S[di].start - 0.1, b = S[di].end + 0.15, q = t >= a && t < b + 0.2 ? Math.min(eo(clamp((t - a) / 0.25)), 1 - clamp((t - b) / 0.2)) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.92, 1, q)})`; } }
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (S[Math.max(0, si)] || S[S.length - 1]).seg; const m = SC.segs[seg] || {};
   const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nTxt = n >= 1 && n <= 12 ? String(n) : (seg === "cta" ? "✓" : "–");
   if ($("sd_n").textContent !== nTxt) { $("sd_n").textContent = nTxt; $("sd_t").textContent = m.name || "Atlas Capture"; $("sd_u").textContent = NEXT[seg] || ""; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
