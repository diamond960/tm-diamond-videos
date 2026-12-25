def W(w, o=0.0, k=0): return {"w": w, "k": k, "o": o}
def B(o=0.0): return {"s": o}
SEGS = []
def seg(id, s, **kw): SEGS.append(dict(seg=id, s=s, **kw))
def S(el, v, at, **kw):
    d = {"k": "set", "el": el, "v": v, "at": at}
    d.update(kw)
    return d
def OP(w, at): return {"k": "open", "win": w, "at": at}
def CL(w, at): return {"k": "close", "win": w, "at": at}
P = "pop"
def SHOT(name, at, snd=None):                    # real screen from the Windows capture PC (captures/part02)
    return S("gpx", name, at, snd=snd) if snd else S("gpx", name, at)
def R(k, n, at): return S(k, str(n), at, snd=P)
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:118px">OFFICE WORK</span>', "t": 0},
      {"y": 168, "h": '<span class="anton yel" style="font-size:132px">8 FAST KEYS</span>', "t": 0.3},
      {"y": 332, "h": '<span class="serif" style="font-size:56px">number five fixes 100 mistakes</span>', "w": "number", "si": 1, "o": -0.1}]
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
seg("hook", [
 ("i", "Still doing this by hand at work? Eight keyboard shortcuts can do it for you.", [SHOT("start", B(0.0)), SHOT("dsel", W("eight", -0.1), P), SHOT("ddone", W("for", 0.1), P)]),
 ("i", "Four for Excel, four for Word. And number five can fix a hundred mistakes at once.", [SHOT("doc", W("word", -0.1), P)], 0.35),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["", "", "", "", "", "", "", ""])
seg("f1", [
 ("t", "One. Fill the whole column.", [SHOT("dcell", B(-0.3))], 0.2),
 ("x", "Click the cell with your formula, and drag down to the last row. Now press {Ctrl + D.|control D.} Every row is calculated.", [SHOT("dsel", W("drag", 0.0)), SHOT("dkey", W("press", -0.1), P), SHOT("ddone", W("every", -0.35), P)], 0.3),
], n=1, b1="1", name="Fill down")
seg("f2", [
 ("t", "Two. Add up everything.", [SHOT("scell", B(-0.3))], 0.2),
 ("x", "Click the empty cell under your numbers. Press {Alt and =|alt and equals,} then Enter. There is your total.", [SHOT("sform", W("press", 0.35), P), SHOT("sdone", W("there", -0.25), P)], 0.3),
], n=2, b1="2", name="Instant total")
seg("f3", [
 ("t", "Three. Today's date.", [SHOT("tcell", B(-0.3))], 0.2),
 ("x", "Press {Ctrl and ;|control and semicolon.} No typing, and no wrong date.", [SHOT("tdone", W("semicolon", 0.3), P)], 0.3),
], n=3, b1="3", name="Today's date")
seg("f4", [
 ("t", "Four. Turn plain numbers into money.", [SHOT("msel", B(-0.3))], 0.2),
 ("x", "Select them, press {Ctrl + 1,|control one,} click Currency, then OK. Now it looks professional.", [SHOT("mdlg", W("control", 0.3), P), SHOT("mcur", W("currency", -0.15), P), SHOT("mok", W("then", 0.0), P), SHOT("mdone", W("now", -0.3), P)], 0.3),
], n=4, b1="4", name="Money format")
seg("f5", [
 ("t", "Now Word. Five. The boss's name is spelled wrong everywhere.", [SHOT("doc", B(-0.3))], 0.2),
 ("x", "Press {Ctrl + H.|control H.} Type the wrong word, then the correct word, and click Replace All. One click, every mistake is fixed.", [SHOT("ropen", W("control", 0.3), P), SHOT("rtype", W("correct", 0.0), P), SHOT("rdone", W("replace", 0.5), P), SHOT("rfix", W("every", -0.1), P)], 0.3),
], n=5, b1="5", name="Replace all")
seg("f6", [
 ("t", "Six. Typed a title in small letters?", [SHOT("clow", B(-0.3))], 0.2),
 ("x", "Don't type it again. Select it, and press {Shift + F3.|shift F three.} Keep pressing until it looks right.", [SHOT("csel", W("select", -0.1)), SHOT("ctit", W("three", 0.2), P), SHOT("csen", W("pressing", -0.1), P), SHOT("cup", W("until", 0.1), P)], 0.3),
], n=6, b1="6", name="Fix capital letters")
seg("f7", [
 ("t", "Seven. Turn words into a link.", [SHOT("lsel", B(-0.3))], 0.2),
 ("x", "Select the words, press {Ctrl + K,|control K,} paste the web address, and press Enter.", [SHOT("ldlg", W("control", 0.3), P), SHOT("ltyp", W("paste", 0.1), P), SHOT("ldone", W("enter", 0.1), P)], 0.3),
], n=7, b1="7", name="Make a link")
seg("f8", [
 ("t", "Eight. Need a new page?", [SHOT("bcur", B(-0.3))], 0.2),
 ("x", "Stop pressing Enter twenty times. Press {Ctrl + Enter,|control Enter,} and you're on the next page.", [SHOT("bkey", W("press", -0.1), P), SHOT("bdone", W("next", -0.4), P)], 0.3),
], n=8, b1="8", name="New page")
seg("cta", [
 ("o", "Save this list for work.", [*TX("end", B(-0.3))] + [R("en", i, B(-0.2 + 0.16 * i)) for i in range(1, 9)], 0.35),
 ("o", "Now send it to that coworker who still does everything with the mouse. They'll finish early, and buy you lunch.", [], 0.35),
 ("o", "And follow {TM_diamond.|T M Diamond.}", []),
])
