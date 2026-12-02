def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def HL(els, at, d, cam=True):
    h = {"k": "hl", "els": els, "at": at, "d": d}
    if not cam: h["nocam"] = 1
    return h
def CARD(lb, t, at, d): return {"k": "card", "lb": lb, "t": t, "at": at, "d": d}
SUMT = "On Dec 1, a staff member entered their password on a fake sign-in page from a phishing email. The attacker used the account to send 120 spam emails before it was locked at 11:02 AM. No customer data was accessed, and the account is secure again."
HK = [{"y": 410, "h": '<div class="anton yel" style="font-size:146px;line-height:.95">INCIDENT<br>REPORT</div>', "t": 0},
      {"y": 738, "h": '<span class="serif" style="font-size:64px">write it like a pro</span>', "w": "report", "si": 0, "o": -0.05},
      {"y": 822, "h": '<span class="anton yel" style="font-size:100px">7 </span><span class="anton wh" style="font-size:100px">SIMPLE STEPS</span>', "w": "seven", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "Something got hacked at work, and your boss wants an incident report?", []),
 ("i", "Here's exactly what to write, in seven steps.", [], 0.5),
], hw="wd", hc={"x": 800, "y": 489, "z": 0.7, "z2": 0.76}, hbg=0.85, hk=HK,
   chips=["Header", "Summary", "Timeline", "Affected", "Evidence", "Actions", "Lessons"])
seg("f1", [
 ("t", "Step one: the header.", [
   S("ir", "0", B(-0.3)), S("hd", "0", B(-0.3)),
   HL(["f_hdr"], W("header", -0.1), 1.2)], 0.3),
 ("x", "Give it an incident number, your name, today's date, and a severity, like low, medium, high or critical.", [
   S("ir", "1", W("incident", -0.15)),
   {"k": "type", "el": "irid", "text": "IR-2026-014", "at": W("incident", -0.05), "to": W("number", 0.25)},
   S("hd", "1", W("name", -0.1)),
   HL(["hd2", "hd3"], W("name", -0.05), 1.6),
   S("hd", "2", W("severity", -0.05), snd="pop"),
   HL(["hd4"], W("severity", 0.05), 2.6)], 0.4),
], n=1, b1="STEP 1", name="Header")
seg("f2", [
 ("t", "Step two: a short summary.", [
   S("ir", "2", W("summary", -0.15))], 0.3),
 ("x", "In two or three sentences, say what happened, who was affected, and where things stand now.", [
   {"k": "type", "el": "irs", "text": SUMT, "at": W("two", -0.05), "to": W("now", 0.3)},
   HL(["f_sum"], W("happened", -0.1), 3.4)], 0.3),
 ("x", "In our example, a staff member typed their password into a fake login page from a phishing email.", [
   HL(["f_sum"], W("example", -0.1), 2.0),
   CARD("PHISHING", "A fake email that tricks you into giving away your password", W("phishing", -0.25), 2.8)], 0.4),
], n=2, b1="STEP 2", name="Summary")
seg("f3", [
 ("t", "Step three: the timeline.", [
   S("ir", "3", W("timeline", -0.15)),
   HL(["f_tl"], W("timeline", 0.0), 1.2)], 0.3),
 ("x", "List each event in order with the date and time: when it started, when it was spotted, and when it was stopped.", [
   HL(["tl_r1", "tl_r2"], W("started", -0.15), 1.2),
   HL(["tl_r3"], W("spotted", -0.15), 1.2),
   HL(["tl_r4"], W("stopped", -0.15), 1.6)], 0.4),
], n=3, b1="STEP 3", name="Timeline")
seg("f4", [
 ("t", "Step four: what was affected.", [
   S("ir", "4", W("affected", -0.15))], 0.3),
 ("x", "Name every computer, account and type of data involved, and say clearly whether customer data was exposed.", [
   HL(["af_r1", "af_r2"], W("name", -0.1), 2.6),
   HL(["af_cust"], W("customer", -0.15), 2.0)], 0.3),
 ("x", "If it was, tell your manager right away. Some laws give you only seventy-two hours to report it.", [
   CARD("DEADLINE", "Some laws: report a data breach within 72 hours", W("laws", -0.15), 3.0)], 0.4),
], n=4, b1="STEP 4", name="Affected")
seg("f5", [
 ("t", "Step five: the evidence.", [
   S("ir", "5", W("evidence", -0.15))], 0.3),
 ("x", "Add the sender's address, the fake link, the attacker's [IP|I P] address, and screenshots.", [
   HL(["ev_r1"], W("senders", -0.1), 1.0),
   HL(["ev_r2"], W("fake", -0.1), 0.9),
   HL(["ev_r3"], W("i", -0.1), 1.1),
   HL(["ev_r4"], W("screenshots", -0.15), 1.4)], 0.3),
 ("x", "Never delete the phishing email or the system logs, the records of what happened. They are your proof.", [
   CARD("DON'T DELETE", "Keep the email and the logs as proof", W("never", 0.0), 3.4)], 0.4),
], n=5, b1="STEP 5", name="Evidence")
seg("f6", [
 ("t", "Step six: what you did about it.", [
   S("ir", "6", W("did", -0.15))], 0.3),
 ("x", "For example, you reset the password, signed the user out everywhere, and blocked the sender.", [
   HL(["ac_1"], W("reset", -0.15), 1.1),
   HL(["ac_2"], W("signed", -0.15), 1.3),
   HL(["ac_3"], W("blocked", -0.15), 1.4)], 0.4),
], n=6, b1="STEP 6", name="Actions")
seg("f7", [
 ("t", "Step seven: the cause and the lesson.", [
   S("ir", "7", W("cause", -0.15))], 0.3),
 ("x", "Explain why it happened, and what will stop it next time, like turning on two-step sign-in for everyone.", [
   HL(["rc_1"], W("why", -0.15), 1.8),
   HL(["rc_2"], W("stop", -0.15), 2.6)], 0.3),
 ("x", "Finally, save it as a PDF and send it to your manager or security team.", [
   {"k": "click", "el": "rb_file", "at": W("save", -0.15), "nocam": 1},
   {"k": "open", "win": "sv", "at": W("save", 0.15)},
   {"k": "drop", "el": "sv_type", "opts": ["Word Document (*.docx)", "PDF (*.pdf)", "Plain Text (*.txt)", "Web Page (*.htm)"], "v": "PDF (*.pdf)", "at": W("as", 0.0), "pickAt": W("pdf", 0.15)},
   {"k": "click", "el": "sv_save", "at": W("send", -0.05)},
   {"k": "close", "win": "sv", "at": W("send", 0.3)},
   S("saved", "on", W("send", 0.35), snd="ding")], 0.4),
], n=7, b1="STEP 7", name="Lessons")
seg("cta", [
 ("o", "Know someone who wants a job in cybersecurity? Send them this video. Their future boss will thank you.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
