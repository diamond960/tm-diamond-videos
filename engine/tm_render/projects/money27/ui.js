// LANDSCAPE long video (1920x1080): How to make money online in 2027 - 8 websites, one is a trap.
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
const TK = [ // face, offer line, small, tag
 ["\u{1F9E0}", "Do small tasks for AI companies", "Fixed pay for each project", "SMALL TASKS"],
 ["\u{1F3A7}", "Listen to a recording. Type what you hear.", "Paid every Friday", "TYPING"],
 ["\u{1F5E3}\uFE0F", "Use a website and say what you think", "Paid for each test", "TESTING"],
 ["\u{1F469}\u200D\u{1F3EB}", "Teach the language you already speak", "You set your own price", "TEACHING"],
 ["\u{1F4F8}", "Upload your own photos", "Paid each time one sells", "PHOTOS"],
 ["\u{1F6E0}\uFE0F", "Open a small shop for one skill", "Buyers come to you", "ONE SKILL"],
 ["\u2B50", "Rate products from home", "Paid every day", "RATING"],
 ["\u{1F4BC}", "Apply for real online jobs", "Clients from all over the world", "JOBS"]];
const WALL = ["Small tasks for AI companies", "Listen and type", "Test websites", "Teach your language", "Sell your photos", "Sell one small skill", "Rate products", "Apply for online jobs"];
const B2 = { // slides: kicker, title, items [emoji, line, small]
 b1: ["SITE 1 \u00B7 ONEFORMA", `HOW TO ${Y("START")}`, [["\u{1F3E2}", "Owned by Centific", "A real company"], ["\u{1F30D}", "People in 100+ countries", "It depends on the project"], ["\u{1F464}", "Create a free profile", "Languages, country, what you know"], ["\u{1F4DD}", "Apply to projects that match you", "Open the jobs page"]]],
 c1: ["SITE 1 \u00B7 THE CATCH", `NOT ALWAYS ${Y("WORK")}`, [["\u{1F5FA}\uFE0F", "Projects depend on language + country", "You only see what fits you"], ["\u{1F634}", "Some weeks: nothing", "That's normal"], ["\u26A0\uFE0F", "Never make it your only plan", "Use it beside something else"], ["\u{1F4A1}", "Yoruba, Igbo, Hausa, Pidgin?", "Write it in your profile"]]],
 b2: ["SITE 2 \u00B7 GOTRANSCRIPT", `WHAT YOU ${Y("NEED")}`, [["\u{1F4BB}", "A computer", "And a quiet room"], ["\u{1F3A7}", "Good headphones", "And patience"], ["\u{1F393}", "No degree", "Anyone can take the test"], ["1\uFE0F\u20E3", "Step 1: rules + short quiz", "Read them slowly"], ["2\uFE0F\u20E3", "Step 2: type a sample", "Pass it, then pick jobs"]]],
 c2: ["SITE 2 \u00B7 THE CATCH", `AUDIO TIME ISN'T ${Y("WORK TIME")}`, [["\u{1F3A7}", "Paid per minute of AUDIO", "Not per minute of work"], ["\u23F1\uFE0F", "1 minute of audio", "= 4 or 5 minutes of typing for a beginner"], ["\u{1F504}", "Your language is closed today?", "Check again next week"]]],
 c3: ["SITE 3 \u00B7 THE CATCH", `NOT FOR ${Y("EVERYONE")}`, [["\u{1F3AF}", "Each test wants a certain person", "Being turned away is normal"], ["\u{1F6AB}", "Never use a VPN", "Or a fake country"], ["\u{1F512}", "They can close your account", "And you lose what you earned"]]],
 b4: ["SITE 4 \u00B7 PREPLY", `HOW TO ${Y("APPLY")}`, [["\u{1F4DC}", "No teaching certificate needed", "Be clear and patient"], ["\u{1F51E}", "18 or older", "Real ID"], ["\u{1F1F3}\u{1F1EC}", "Nigeria: you can apply", "It's not on the blocked list"], ["\u{1F3A5}", "Record a short video", "Who you are, who you help, how you teach"], ["\u{1F4C5}", "Reviewed within 5 working days", "Good light, no noise, smile"]]],
 c4: ["SITE 4 \u00B7 THE CATCH", `THE TRIAL ${Y("LESSON")}`, [["\u{1F9FE}", "First lesson with each student", "Preply keeps 100% of it"], ["\u{1F501}", "The money is in lesson 2, 3, 4\u2026", "Students who come back every week"]]],
 b5: ["SITE 5 \u00B7 SHUTTERSTOCK", `DO IT ${Y("RIGHT")}`, [["\u{1F642}", "Someone's face in the photo?", "You need permission"], ["\u270D\uFE0F", "A signed release form", "No form, no sale"], ["\u{1F4E4}", "Free contributor account", "Upload your clearest photos"], ["\u{1F50E}", "Title + keywords", "\u201CNigerian jollof rice with chicken\u201D"]]],
 c5: ["SITE 5 \u00B7 THE CATCH", `IT'S ${Y("SLOW")}`, [["\u{1F40C}", "Nobody lives on 10 photos", "Keep adding more"], ["\u267B\uFE0F", "Upload once", "It can sell again and again"]]],
 b6: ["SITE 6 \u00B7 FIVERR", `GO ${Y("SMALLER")}`, [["\u274C", "\u201CI will do graphic design\u201D", "Thousands of others say the same"], ["\u2705", "\u201CI will design your church event flyer\u201D", "One buyer, one problem"], ["\u2705", "\u201CI will clean up your messy Excel sheet\u201D", "Clear, small, easy to buy"], ["\u{1F5BC}\uFE0F", "Add 3 samples", "Even if nobody paid you for them"]]],
 m6: ["SITE 6 \u00B7 FIVERR", `YOU KEEP ${Y("80%")}`, [["\u{1F193}", "Free to open", "No joining fee"], ["\u2705", "80% is yours", "Of each order"], ["\u{1F3EA}", "Fiverr keeps 20%", "Remember it when you set your price"], ["\u23F3", "Then a 14-day wait", "Before you can withdraw"]]],
 m3: ["SITE 3 \u00B7 USERTESTING", `HOW IT ${Y("PAYS")}`, [["\u{1F9EA}", "Depends on the kind of test", "And how long it takes"], ["\u{1F440}", "You see the amount first", "Before you start"], ["\u{1F4B3}", "Paid to PayPal", "14 days later"]]],
 c6: ["SITE 6 \u00B7 THE CATCH", `IT TAKES ${Y("TIME")}`, [["\u{1F3E0}", "Need rent on Friday?", "This isn't it"], ["\u{1F9F1}", "This is something you build", "Review by review"]]],
 t7: ["SITE 7 \u00B7 HOW IT GOES", `\u201CRATE ${Y("PRODUCTS")}\u201D`, [["\u{1F4AC}", "A friendly message", "WhatsApp or Telegram"], ["\u2B50", "Ten easy tasks", "Your balance goes up"], ["\u{1F381}", "Maybe a small first payment", "So you start to believe"], ["\u{1F512}", "Your account is locked", "\u201CAdd your own money to unlock it\u201D"]]],
 h7: ["IF YOU ALREADY PAID", `DO THIS ${Y("TODAY")}`, [["\u270B", "Stop sending money", "Even if they threaten you"], ["\u{1F4F1}", "Screenshot every message", "Keep the numbers and names"], ["\u{1F3E6}", "Call your bank", "And report the account"], ["\u26A0\uFE0F", "\u201CI'll get your money back\u201D", "Usually the second trap"]]],
 d7: ["THE ONE RULE", `NEVER PAY TO ${Y("GET PAID")}`, [["\u{1F914}", "Site 1 has tasks too", "So what's the difference?"], ["\u2705", "Real work", "You work, then they pay you"], ["\u274C", "A trap", "You pay first"], ["\u{1F6AB}", "Not for training, a badge, or to unlock", "Never"]]],
 b8: ["SITE 8 \u00B7 UPWORK", `DON'T WASTE ${Y("CONNECTS")}`, [["\u{1F3AB}", "Use the free ones first", "Nobody can promise you the job"], ["\u{1F4C5}", "Jobs posted today", "That match exactly what you do"], ["\u2714\uFE0F", "Client's payment method verified", "It's written on the job"], ["\u{1F4A1}", "Start with THEIR problem", "Not \u201Cdear sir, I am hardworking\u201D"]]],
 p8: ["COPY THIS", `3 SENTENCES ${Y("THAT WORK")}`, [["1\uFE0F\u20E3", "You need 200 receipts typed by Thursday.", "Their problem"], ["2\uFE0F\u20E3", "I did a sample of 5 for you. It's attached.", "Your proof"], ["3\uFE0F\u20E3", "I can start today.", "Your start date"], ["\u23F8\uFE0F", "Pause and copy it", "Change it for every job"]]],
 c8: ["SITE 8 \u00B7 GETTING PAID", `IN ${Y("NIGERIA")}`, [["\u{1F1F3}\u{1F1EC}", "Direct to Local Bank", "Nigeria is on Upwork's list"], ["\u{1F3E6}", "Paid in naira", "Check the fee on the withdrawal page"]]],
 pay: ["GETTING THE MONEY", `OPEN THIS ${Y("FIRST")}`, [["\u{1F4B3}", "Payoneer", "5 of the 7 websites pay through it"], ["\u{1FAAA}", "The exact name on your ID", "Everywhere"], ["1\uFE0F\u20E3", "One account only", "Never two"], ["\u{1F9FE}", "Read the fees page", "Small withdrawals can cost more"]]],
 who: ["PICK ONE", `WHICH ONE IS ${Y("FOR YOU?")}`, [["\u{1F3A7}", "You listen and type", "GoTranscript"], ["\u{1F5E3}\uFE0F", "You speak well", "Preply"], ["\u{1F6E0}\uFE0F", "You have a skill", "Fiverr or Upwork"], ["\u{1F4F8}", "You have a good phone camera", "Shutterstock"], ["\u{1F331}", "None of these yet", "Start with OneForma"]]],
 plan: ["START TODAY", `YOUR ${Y("7 DAYS")}`, [["1", "Pick one website", "Only one"], ["2", "Clean email + Payoneer", "Same name as your ID"], ["3", "Finish your profile", "Real photo, one clear sentence"], ["4", "Days 4\u20135: three samples", "Or practise for the test"], ["6", "Days 6\u20137: five careful applications", "Or publish your first gig"]]]
};
const RC = [["OneForma", "Small tasks"], ["GoTranscript", "Listen and type"], ["UserTesting", "Not in Nigeria"], ["Preply", "Teach a language"], ["Shutterstock", "Sell photos"], ["Fiverr", "One small skill"], ["\u201CRate products\u201D", "THE TRAP"], ["Upwork", "Real jobs"]];
const NG = [["100+ COUNTRIES", "Check the projects"], ["YES", "Worldwide"], ["NO", "Not on the list"], ["YES", "You can apply"], ["CHECK", "At sign-up"], ["YES", "Payoneer to your bank"], ["\u2014", "Is it real?"], ["YES", "Pays in naira"]];
const LI = (id, ic, a, b) => `<div class="li" id="${id}"><div class="lic">${ic === "|" ? "<b class='pip'>|</b>" : E(ic)}</div><div><b>${a}</b><i>${b}</i></div></div>`;
const TITLE = "MAKE MONEY ONLINE 2027";
const GH = { s1: "OneForma", s2: "GoTranscript", s3: "UserTesting", s4: "Preply", s5: "Shutterstock", s6: "Fiverr", s7: "FTC: task scams", s8: "Upwork", s9: "Payoneer" };
function txWin() {
 const pg = (k, h) => `<div class="tpg" id="tp_${k}">${h}</div>`;
 return `<div class="win sl" id="w_tx" style="left:0;top:0;width:1600px;height:1000px">` +
  TK.map(([f, q, sm, tag], i) => pg(`q${i + 1}`, `<div class="tkc"><div class="tkh"><b>SITE ${i + 1}</b><span class="tkt">${tag}</span><i>REAL OR TRAP?</i></div>` +
   `<div class="ofr"><div class="tka">${E(f)}</div><div><b>${q}</b><i>${sm}</i></div></div></div>`)).join("") +
  Object.entries(B2).map(([k, [kick, big, items]]) => pg(k, `<div class="kick${/^(c\d|t7|h7|d7)$/.test(k) ? " red" : ""}">${kick}</div><div class="big">${big}</div><div class="lis${items.length > 4 ? " l5" : ""}">${items.map(([e, a, b], j) => LI(`${k}_${j + 1}`, e, a, b)).join("")}</div>`)).join("") +
  pg("wall", `<div class="wall">${TK.map(([f, q, sm, tag], i) => `<div class="wl" id="wl_${i + 1}"><div class="wlh"><b>${i + 1}</b><span>PAYS YOU</span></div><div class="wlb">${E(f)}<i>${WALL[i]}</i></div></div>`).join("")}</div>`) +
  pg("score", `<div class="kick">PAST HALFWAY</div><div class="big">WHICH ONE IS ${Y("THE TRAP?")}</div><div class="wall w2">${TK.map(([f], i) => `<div class="wl"><div class="wlh"><b>${i + 1}</b></div><div class="wlb">${E(f)}<i>${WALL[i]}</i></div></div>`).join("")}</div><div class="scn">Write the number in the comments \u{1F447}</div>`) +
  pg("recap", `<div class="kick">THE BOARD</div><div class="big">7 REAL. ${Y("1 TRAP.")}</div><div class="rcg">${RC.map(([a, b], j) => `<div class="rci${j === 6 ? " rtr" : ""}" id="rc_${j + 1}"><b>${a}</b><i>${b}</i></div>`).join("")}</div>` +
   `<div class="nxt nvp" id="rc_bonus">Never pay to join</div><div class="nxt n2" id="rc_next"><span>NEXT</span> How to get a remote job</div>`) + `</div>`;
}
const GPN = [...new Set(SCD.sents.flatMap(s => s.act.filter(a => a.k === "set" && a.el === "gpx").map(a => a.v)))];
function gpWin() {
 return `<div class="win sl" id="w_gp" style="left:0;top:0;width:1600px;height:1000px"><div class="gpk"><div class="kick" id="gp_kick">SITE 1</div><div class="cmdl" id="gp_head"></div></div>` +
  `<div class="gpf" id="gp_frame">${GPN.map(n => `<img class="gi" id="gi_${n}" src="gp/${n}.jpg">`).join("")}</div></div>`;
}
function side() {
 return `<div id="side"><div class="sdh"><span class="sdl">TM</span><div><b>TM DIAMOND</b><i>${TITLE}</i></div></div>` +
  `<div class="sdbox"><i>REAL SITES FOUND</i><div class="sdn"><b id="sd_n">0</b><span id="sd_of">/ 7</span></div><div class="sdt" id="sd_t">Find the trap</div></div>` +
  `<div class="sdbox sdup"><i id="sd_k">WORKS IN NIGERIA?</i><div class="sdu" id="sd_u">\u2014</div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "before they pay for an online job", badge: "\u{1F6D1} DON'T PAY", bw: "before" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#129300;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() {
 $("wins").innerHTML = txWin() + gpWin();
 const add = (id, h) => { const d = document.createElement("div"); d.id = id; d.innerHTML = h; $("vp").appendChild(d); };
 add("shr", SHARE_HTML()); add("qz", `<div class="qzt" id="qz_t">REAL OR TRAP?</div><div class="qzn" id="qz_n">3</div>`); add("stp", `<div class="stin">REAL \u2713</div>`);
 add("trp", `<div class="trn">SITE 7</div><div class="trb">THE TRAP</div>`); add("disc", `<div class="dsc"><div class="dsl">QUICK NOTE</div><div class="dsr"><b>FOR EDUCATION ONLY</b><i>\u2022</i><b>NOT SPONSORED</b><i>\u2022</i><b class="y">EARNINGS NOT GUARANTEED</b></div></div>`);
 const sd = document.createElement("div"); sd.innerHTML = side(); $("stage").appendChild(sd.firstChild);
 const pw = document.createElement("div"); pw.id = "presw"; $("stage").insertBefore(pw, $("pres")); pw.appendChild($("pres"));
}
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const TXP = [...TK.map((_, i) => `q${i + 1}`), ...Object.keys(B2), "wall", "score", "recap"];
const REV = { rc: 8 }; Object.entries(B2).forEach(([k, v]) => REV[k] = v[2].length);
const SET0 = { tx: "q1", rcn: "0", gpx: GPN[0], done: "0", quiz: "0", trap: "0" }; Object.keys(REV).forEach(k => SET0[k] = "0");
const SETF = {
 tx: v => TXP.forEach(k => VIS("tp_" + k, k === v)),
 rcn: v => { $("rc_bonus").classList.toggle("on", +v >= 1); $("rc_next").classList.toggle("on", +v >= 2); },
 done: v => { $("sd_n").textContent = v; }, quiz: v => { if (v !== "0") $("qz_t").textContent = "REAL OR TRAP?"; }, trap: v => {},
 gpx: v => { const m = v.match(/^s(\d)_/); if (m) { $("gp_kick").textContent = m[1] === "9" ? "GET PAID" : m[1] === "7" ? "OFFICIAL WARNING" : "SITE " + m[1]; $("gp_head").textContent = GH["s" + m[1]]; } }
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
 if (t < 32) TK.forEach((_, i) => { const a = clamp((t - 0.5 - i * 0.3) / 0.3), el = $("wl_" + (i + 1)); el.style.opacity = clamp(a * 2); const k = t > 7.5 ? Math.max(0, Math.sin((t - 7.5) * 2.2 - i * 0.75)) : 0; el.style.transform = `scale(${lerp(0.5, 1, eback(a)) * (1 + 0.035 * k)})`; })
 { const di = S.findIndex((s2, i) => s2.seg === "hook" && SAY[i][0] === "quick"), el = $("disc"); if (di >= 0) { const a = S[di].start - 0.1, b = S[di].end + 0.25, q = t >= a && t < b + 0.25 ? Math.min(clamp((t - a) / 0.2), 1 - clamp((t - b) / 0.25)) : 0; el.style.opacity = q; } }
 { const e = evAt("trap", t), on = e && e.v === "1", a = on ? t - e.t : 0; $("trp").style.opacity = on ? clamp(a / 0.08) : 0; if (on) $("trp").style.transform = `scale(${lerp(1.35, 1, eo(clamp(a / 0.25)))}) translateX(${Math.sin(a * 60) * 10 * Math.max(0, 1 - a / 0.5)}px)`; }
 { const e = evAt("done", t), a = e ? t - e.t : 99, q = a < 1.7 ? Math.min(clamp(a / 0.14), 1 - clamp((a - 1.45) / 0.25)) : 0; $("stp").style.opacity = q; $("stp").style.transform = `rotate(-7deg) scale(${lerp(1.7, 1, eo(clamp(a / 0.2)))})`;
   $("sd_n").style.transform = `scale(${1 + 0.35 * Math.max(0, 1 - a / 0.4)})`; }
 { const e = evAt("quiz", t), on = e && e.v !== "0", a = on ? t - e.t : 0; $("qz").style.opacity = on ? clamp(a / 0.15) : 0; if (on) { const nx = (EV.set.quiz || []).find(x => x.t > e.t), d = nx ? nx.t - e.t : 2.4, k = Math.min(2, Math.floor(3 * a / d)); $("qz_n").textContent = 3 - k; $("qz_n").style.transform = `scale(${1.25 - 0.25 * eo(((3 * a / d) % 1) / 0.4)})`; } }
 { const si = S.findIndex(s2 => t < s2.end + 0.25); const seg = (si < 0 ? S[S.length - 1] : S[si]).seg; { const fc = S.findIndex(s2 => s2.seg === "cta"); if (t >= S[fc].start - 0.4 && t < S[fc + 2].start - 0.1) { $("vpdim").style.opacity = 0; } } const m = SC.segs[seg] || {}; const n = seg.startsWith("f") ? +seg.slice(1) : 0;
   const nm = seg === "hook" ? "Find the trap" : seg === "cta" ? "Trap found" : m.name; if ($("sd_t").textContent !== nm) $("sd_t").textContent = nm;
   const g = n >= 1 && n <= 8 ? NG[n - 1] : null; const u = g ? g[0] : seg === "hook" ? "8 websites" : n === 9 ? "Payoneer" : n === 10 ? "Just one site" : "Never pay to join", kk = g ? "WORKS IN NIGERIA?" : seg === "hook" ? "ON THE BOARD" : n === 9 ? "OPEN FIRST" : n === 10 ? "START WITH" : "REMEMBER";
   if ($("sd_u").textContent !== u) { $("sd_u").textContent = u; $("sd_k").textContent = kk; $("sd_u").style.color = u === "YES" ? "#22c55e" : u === "NO" ? "#ff4d4d" : "#fff"; } }
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta" && SAY[S.indexOf(s2)].includes("send"));
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F605}" : "\u{1F914}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
