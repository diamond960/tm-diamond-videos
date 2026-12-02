// Cybersecurity incident report in Word: generic Word-style mock (no logos), two-page report filled section by section, Save As PDF.
const CB = (c) => `<div class="cb"><svg width="10" height="10"><path d="M0 5.5h10" stroke="${c}"/></svg></div><div class="cb"><svg width="10" height="10"><rect x=".5" y=".5" width="9" height="9" fill="none" stroke="${c}"/></svg></div><div class="cb"><svg width="10" height="10"><path d="M0 0l10 10M10 0L0 10" stroke="${c}"/></svg></div>`;
const DD = (id, v, w) => `<div class="ddk" id="${id}" style="min-width:${w || 230}px"><span class="ddv">${v}</span><span>&#8964;</span></div>`;
const WINS = { wd: "w_wd", sv: "w_sv" };
const WINPAGES = { wd: [null], sv: [null] };
const LIGHTWIN = new Set(["wd", "sv"]);
const FB = { x: 800, y: 489, z: 0.7 };
const FRAME = { wd: FB, sv: { x: 800, y: 455, z: 1.0 } };
const WXI = ["Settings"];
const SELRX = /^zz_$/;
const ROWX = /^zz_$/;
const MAXZ = 1.35;
const pageShow = p => [p];
const SUMT = "On Dec 1, a staff member entered their password on a fake sign-in page from a phishing email. The attacker used the account to send 120 spam emails before it was locked at 11:02 AM. No customer data was accessed, and the account is secure again.";
function wdWin() {
 const tabs = `<div class="wtabs"><span id="rb_file">File</span><span class="on">Home</span><span>Insert</span><span>Design</span><span>Layout</span><span>References</span><span>Mailings</span><span>Review</span><span>View</span><span>Help</span></div>`;
 const rib = `<div class="wrib"><div class="wgrp"><div class="wpaste"><i></i>Paste</div><span class="gl">Clipboard</span></div>` +
  `<div class="wgrp"><div class="wrow"><span class="wsel" style="width:150px">Calibri (Body)</span><span class="wsel" style="width:46px">11</span></div><div class="wrow wbt"><b>B</b><i>I</i><u>U</u><span>ab</span><span>x&#8322;</span><span>x&#178;</span><span class="wa">A</span></div><span class="gl">Font</span></div>` +
  `<div class="wgrp"><div class="wrow wbt"><span>&#8801;</span><span>&#8803;</span><span>&#8676;</span><span>&#8677;</span></div><div class="wrow wbt"><span>&#9776;</span><span>&#9783;</span><span>&#9781;</span><span>&#182;</span></div><span class="gl">Paragraph</span></div>` +
  `<div class="wgrp"><div class="wsty">${[["AaBbCcDc", "Normal", ""], ["AaBbCcDc", "No Spacing", ""], ["AaBbCc", "Heading 1", "color:#2b579a;font-size:15px"], ["AaB", "Title", "font-size:20px"]].map(([a, b, s]) => `<div><span style="${s}">${a}</span><em>${b}</em></div>`).join("")}</div><span class="gl">Styles</span></div>` +
  `<div class="wgrp"><div class="wrow wbt" style="flex-direction:column;align-items:flex-start;gap:4px"><span>&#128269; Find</span><span>&#8644; Replace</span></div><span class="gl">Editing</span></div></div>`;
 const H = (t) => `<div class="cvh">${t}</div>`;
 const KV = (id, k, v) => `<div class="kv"${id ? ` id="${id}"` : ""}><span class="k">${k}</span><span class="v">${v}</span></div>`;
 const p1 = `<div class="wpage" id="p1"><div class="irt">CYBERSECURITY INCIDENT REPORT</div><div class="irsub">CONFIDENTIAL &#183; Internal use only</div>` +
  `<div class="fld" id="f_hdr"><div class="ph" id="ph_hdr">[Incident ID]<br>[Reported by]<br>[Date]<br>[Severity: Low / Medium / High / Critical]</div><div id="ir_hdr">` +
  KV("hd1", "Incident ID", `<span id="irid"></span><span class="car" id="iridcar"></span><span class="ov2" id="irid_f">IR-2026-014</span>`) +
  KV("hd2", "Reported by", "Alex Johnson, IT Support") + KV("hd3", "Date", "December 2, 2026") +
  KV("hd4", "Severity", `<span class="sev" id="ir_sev">HIGH</span>`) + `</div></div>` +
  H("SUMMARY") + `<div class="fld" id="f_sum"><span class="ph" id="ph_sum">[What happened, who was affected, and where things stand now]</span><span id="irs"></span><span class="car" id="irscar"></span><span class="ov" id="irs_f">${SUMT}</span></div>` +
  H("TIMELINE (EST)") + `<div class="fld" id="f_tl"><div class="ph" id="ph_tl">[Date and time &#183; What happened]</div><div id="ir_tl">` +
  [["tl_r1", "Dec 1, 9:12 AM", "Phishing email arrives in a staff inbox"], ["tl_r2", "Dec 1, 9:20 AM", "Staff member types password on fake page"], ["tl_r3", "Dec 1, 10:45 AM", "Email security flags 120 spam emails"], ["tl_r4", "Dec 1, 11:02 AM", "Account locked and password reset"]]
   .map(([id, a, b]) => `<div class="tlr" id="${id}"><b>${a}</b><span>${b}</span></div>`).join("") + `</div></div>` +
  H("AFFECTED SYSTEMS &amp; DATA") + `<div class="fld" id="f_af"><div class="ph" id="ph_af">[Computers &#183; Accounts &#183; Data &#183; Customer data exposed?]</div><div id="ir_af">` +
  `<div id="af_r1"><b>Account:</b> j.doe@northfield.example (email)</div><div id="af_r2"><b>Data:</b> emails and contacts in that mailbox</div><div id="af_cust"><b>Customer data exposed:</b> <span class="no">NO</span></div></div></div></div>`;
 const p2 = `<div class="wpage" id="p2">` +
  H("EVIDENCE") + `<div class="fld" id="f_ev"><div class="ph" id="ph_ev">[Sender &#183; Links &#183; IP addresses &#183; Screenshots]</div><div id="ir_ev">` +
  [["ev_r1", "Sender", "it-support@micros0ft-help.example"], ["ev_r2", "Fake link", "login-m365.example/verify"], ["ev_r3", "Attacker IP", "203.0.113.45"], ["ev_r4", "Screenshots", "3 attached (email, fake page, sign-in log)"]]
   .map(([id, k, v]) => `<div class="kv" id="${id}"><span class="k">${k}</span><span class="v">${v}</span></div>`).join("") + `</div></div>` +
  H("ACTIONS TAKEN") + `<div class="fld" id="f_ac"><div class="ph" id="ph_ac">[What you did to stop it]</div><ul id="ir_ac"><li id="ac_1">Reset the password (11:02 AM)</li><li id="ac_2">Signed the user out on all devices</li><li id="ac_3">Blocked the sender and the fake link</li></ul></div>` +
  H("ROOT CAUSE &amp; LESSONS LEARNED") + `<div class="fld" id="f_rc"><div class="ph" id="ph_rc">[Why it happened &#183; How to stop it next time]</div><div id="ir_rc">` +
  `<div id="rc_1"><b>Root cause:</b> the account had no two-step sign-in, so a stolen password was enough.</div><div id="rc_2"><b>Next time:</b> turn on two-step sign-in for all staff and run phishing training every quarter.</div></div></div>` +
  `<div class="irsig">Prepared by: Alex Johnson &#160;&#183;&#160; Reviewed by: ______________</div></div>`;
 const page = `<div class="wdoc">${p1}${p2}<div id="w_toast">&#10003; Saved: IR-2026-014-Incident-Report.pdf</div></div>`;
 const sb = `<div class="wsb"><span id="sb_page">Page 1 of 2</span><span>298 words</span><span>English (United States)</span><div style="flex:1"></div><span>Focus</span><span>&#8212; &#9679; +</span><span>60%</span></div>`;
 return `<div class="win lt" id="w_wd" style="left:40px;top:24px;width:1520px;height:930px;transform-origin:50% 50%"><div class="wtb"><span class="wauto">AutoSave <i></i></span><span class="wtitle">Incident Report &#8211; Word</span><div style="flex:1"></div>${CB("#fff")}</div>${tabs}${rib}${page}${sb}</div>`;
}
function svWin() {
 return `<div class="win lt" id="w_sv" style="left:420px;top:200px;width:760px;height:500px;transform-origin:50% 50%"><div class="svtb"><span>Save As</span><div style="flex:1"></div>${CB("#333")}</div>` +
  `<div class="svaddr">&#8592; &#8594; &#8593; &nbsp; <span>This PC &#8250; Documents &#8250; Incident reports</span></div>` +
  `<div class="svnav"><div>&#9733; Quick access</div><div>Desktop</div><div class="on">Documents</div><div>Downloads</div><div>Pictures</div></div>` +
  `<div class="svfiles"><div class="svfh"><span>Name</span><span>Date modified</span></div><div><span>&#128462; IR-2026-009-Incident-Report.pdf</span><span>10/14/2026</span></div><div><span>&#128462; IR-2026-011-Incident-Report.pdf</span><span>11/3/2026</span></div><div><span>&#128462; Security-policy.docx</span><span>8/21/2026</span></div></div>` +
  `<div class="svbot"><div class="svr"><span>File name:</span><div class="svin" id="sv_fn"><span id="svfn">IR-2026-014-Incident-Report</span></div></div>` +
  `<div class="svr"><span>Save as type:</span>${DD("sv_type", "Word Document (*.docx)", 470)}</div>` +
  `<div class="svb"><div class="svbtn acc" id="sv_save">Save</div><div class="svbtn">Cancel</div></div></div></div>`;
}
const SHARE = { t1: "Send this to a friend", t2: "who wants a job in cybersecurity", badge: "&#128188; HIRED", bw: "boss" };
const SHARE_HTML = () => `<div class="shh"><span class="shic"><svg width="38" height="38" viewBox="0 0 24 24"><path d="M14 5l7 7-7 7v-4.2c-5 0-8.3 1.5-11 5.2 1-5.2 4-10.3 11-11.3z" fill="#111"/></svg></span><b>SHARE IT</b></div>` +
 `<div class="shrow"><div class="shav"><span>&#128526;</span><i>YOU</i><em id="shr_gen">${SHARE.badge}</em></div><div class="shpath"><b id="shr_plane">&#9992;&#65039;</b></div><div class="shav"><span id="shr_face">&#128553;</span><i>FRIEND</i></div></div>` +
 `<div class="sht1">${SHARE.t1}</div><div class="sht2">${SHARE.t2}</div>`;
function buildUI() { $("wins").innerHTML = wdWin() + svWin(); const sh = document.createElement("div"); sh.id = "shr"; sh.innerHTML = SHARE_HTML(); $("vp").appendChild(sh); }
const SET0 = { ir: "full", hd: "0", saved: "0" };
const VIS = (id, on) => { $(id).style.visibility = on ? "inherit" : "hidden"; };
const SETF = { ir: v => { }, hd: v => { }, saved: v => { } };
function evAt(k, t) { const L2 = EV.set[k] || []; let cur = null; for (const e of L2) { if (e.t <= t) cur = e; else break; } return cur; }
const SECS = [["ph_sum", null, 2], ["ph_tl", "ir_tl", 3], ["ph_af", "ir_af", 4], ["ph_ev", "ir_ev", 5], ["ph_ac", "ir_ac", 6], ["ph_rc", "ir_rc", 7]];
function CUSTOM(t) {
 const e = evAt("ir", t), v = e ? e.v : "full", full = v === "full", s = full ? 9 : +v, et = e ? t - e.t : 9;
 const fadeIn = (k) => (!full && s === k) ? eo(clamp(et / 0.35)) : 1;
 // header
 VIS("ph_hdr", s < 1); VIS("ir_hdr", s >= 1);
 VIS("irid", !full && s >= 1); VIS("irid_f", full);
 const he = evAt("hd", t), hd = full ? 9 : (he ? +he.v : 0), ht = he ? t - he.t : 9;
 VIS("hd2", hd >= 1); VIS("hd3", hd >= 1); VIS("hd4", hd >= 2);
 $("hd2").style.opacity = $("hd3").style.opacity = hd === 1 ? eo(clamp(ht / 0.3)) : 1;
 { const p = hd === 2 ? clamp(ht / 0.35) : 1; $("ir_sev").style.transform = `scale(${lerp(0.4, 1, eback(p))})`; }
 // summary (typed) and the other sections (revealed)
 VIS("irs", !full && s >= 2); VIS("irs_f", full);
 SECS.forEach(([ph, body, k]) => { VIS(ph, s < k); if (body) { VIS(body, s >= k); $(body).style.opacity = fadeIn(k); } });
 // typing carets
 ["irid", "irs"].forEach(k => { const L2 = EV.type[k] || []; const on = L2.some(q => t >= q.a - 0.2 && t < q.b + 0.7); if (!on) $(k + "car").style.visibility = "hidden"; });
 { const se = evAt("saved", t); $("w_toast").style.opacity = se && se.v === "on" ? clamp((t - se.t) / 0.2) : 0; }
 // share card
 { const el = $("shr"), ci = S.findIndex(s2 => s2.seg === "cta");
   if (ci >= 0) { const a = S[ci].start - 0.05, b = Math.min(cSave - 0.45, S[ci].end + 0.08), tS = wordT(ci, "send", 0), tG = wordT(ci, SHARE.bw, 0);
     const q = t >= a && t < b + 0.25 ? clamp(Math.min(eback(clamp((t - a) / 0.35)), 1 - clamp((t - b) / 0.25))) : 0;
     el.style.opacity = q; el.style.transform = `scale(${lerp(0.7, 1, q)})`;
     const p = clamp((t - tS) / 0.9), pe = eio(p), pl = $("shr_plane"); pl.style.left = (100 * pe) + "%"; pl.style.top = (-Math.sin(Math.PI * pe) * 50) + "px"; pl.style.opacity = t < tS - 0.1 || p >= 1 ? 0 : 1;
     const face = p >= 1 ? "\u{1F604}" : "\u{1F629}"; if ($("shr_face").textContent !== face) $("shr_face").textContent = face;
     const g = clamp((t - tG + 0.1) / 0.3); $("shr_gen").style.opacity = g; $("shr_gen").style.transform = `translateX(-50%) scale(${lerp(0.5, 1, eback(g))})`; } }
}
