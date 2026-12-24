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
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:118px">NEW DRIVE</span>', "t": 0},
      {"y": 168, "h": '<span class="anton yel" style="font-size:128px">NO SOFTWARE</span>', "t": 0.3},
      {"y": 330, "h": '<span class="serif" style="font-size:58px">stay till the end</span>', "w": "stay", "si": 1, "o": -0.1}]
def TX(page, at): return [CL("gp", at), OP("tx", at), S("tx", page, at)]
def GP(name, at, snd=None): return [CL("tx", at), OP("gp", at), SHOT(name, at, snd)]
HK = [{"y": 34, "h": '<span class="anton wh" style="font-size:112px">YOUR IPHONE IS A</span>', "t": 0},
      {"y": 162, "h": '<span class="anton yel" style="font-size:158px">SCANNER</span>', "t": 0.3},
      {"y": 336, "h": '<span class="serif" style="font-size:56px">paper to PDF, no app to install</span>', "w": "no", "si": 1, "o": -0.1}]
seg("hook", [
 ("i", "Stop sending photos of your documents. Your iPhone has a real scanner hidden inside.", [SHOT("head", B(0.0))]),
 ("i", "It turns paper into a clean PDF, with no app to install. And at the end, I'll show you an even faster way.", [], 0.4),
], hw="gp", hc={"x": 800, "y": 500, "z": 0.95, "z2": 0.99}, hbg=0.45, hk=HK,
   chips=["Open", "Scan", "Save", "Send", "Faster"])
seg("f1", [
 ("t", "Step one: open the scanner.", [*TX("op", B(-0.3))], 0.2),
 ("x", "Find the app called Files. It's a blue folder, and it's already on your iPhone.", [R("op", 1, W("files", 0.0))], 0.2),
 ("x", "At the top, tap the More button, the one with three dots. Then tap Scan Documents.", [R("op", 2, W("more", 0.0)), R("op", 3, W("scan", -0.1))], 0.2),
 ("x", "These are Apple's own steps, so nothing here is a trick.", [*GP("files", W("these", -0.2))], 0.3),
], n=1, b1="STEP 1", name="Open the scanner")
seg("f2", [
 ("t", "Step two: scan the paper.", [*TX("sc", B(-0.3))], 0.2),
 ("x", "Put it flat on a dark table, in good light. The camera finds the edges more easily.", [R("sc", 1, W("dark", 0.0))], 0.2),
 ("x", "Hold the phone above it. In Auto mode, it scans by itself. If it doesn't, tap the shutter button.", [*GP("auto", W("in", -0.2))], 0.2),
 ("x", "If it asks you to adjust, drag the corners to the edges of the page, and tap Keep Scan.", [*TX("sc", W("if", -0.2)), R("sc", 2, W("drag", 0.0)), R("sc", 3, W("keep", -0.1))], 0.2),
 ("x", "More than one page? Keep scanning. They all go into the same document.", [R("sc", 4, W("more", 0.0))], 0.3),
], n=2, b1="STEP 2", name="Scan the paper")
seg("f3", [
 ("t", "Step three: save it.", [*GP("save", B(-0.3))], 0.2),
 ("x", "Tap Done. Then choose where to keep it, and tap Save.", [SHOT("save", W("choose", -0.2), P)], 0.2),
 ("x", "Give it a clear name, like School Certificate. Not Scanned Document twelve.", [*TX("nm", W("give", -0.2)), R("nm", 1, W("clear", 0.0)), R("nm", 2, W("not", 0.0))], 0.3),
], n=3, b1="STEP 3", name="Save it")
seg("f4", [
 ("t", "Step four: send it.", [*GP("send", B(-0.3))], 0.2),
 ("x", "In Files, touch and hold the document, then tap Share. Send it by email, or in a chat.", [SHOT("send", W("touch", -0.2), P)], 0.2),
 ("x", "But be careful with your ID, your passport, and your bank papers. Only send those to people you've checked.", [*TX("wr", W("but", -0.2)), R("wr", 1, W("id", 0.0)), R("wr", 2, W("only", 0.0))], 0.3),
], n=4, b1="STEP 4", name="Send it")
seg("f5", [
 ("t", "Now, the faster way.", [*GP("prev", B(-0.3))], 0.2),
 ("x", "If your iPhone has the Preview app, open it, and tap Scan Documents. Your scan opens straight away as a PDF.", [SHOT("prev", W("tap", -0.2), P), SHOT("prevpdf", W("opens", -0.3), P)], 0.2),
 ("x", "You won't see Preview on older iOS versions. That's fine. Files does the same job.", [], 0.3),
], n=5, b1="FASTER", name="Preview app")
seg("cta", [
 ("o", "Files, three dots, Scan Documents, Save, and Share.", [
   *TX("end", B(-0.3)), R("en", 1, W("files", -0.1)), R("en", 2, W("scan", -0.1)), R("en", 3, W("save", -0.1)), R("en", 4, W("share", -0.1))], 0.3),
 ("o", "Know someone who still sends crooked photos of their papers? Send them this. Your eyes will thank you.", [], 0.35),
 ("o", "Save this, and follow {TM_diamond.|T M Diamond.}", []),
])
