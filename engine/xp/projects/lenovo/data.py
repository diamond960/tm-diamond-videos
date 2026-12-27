# long/17 "Lenovo laptop won't turn on" (owner topic 2026-12-27). Facts: Lenovo HT510410, HT062552, ThinkPad X9-14 user guide FAQ. Sentence order = si in scenes.js
# Weakest opening = "in this video"; strongest moment = dead laptop + the hidden reset hole (= opening). Loop: the hole, opened at 0:06, closed in f4. Payoff: it starts, or you know exactly what broke.
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [
 ("i", "You press the power button on your Lenovo. No light. No sound. Nothing.", 0.3),
 ("i", "Before you pay anyone, look underneath. Many Lenovo laptops hide a tiny reset hole, and a paper clip can bring a dead one back.", 0.3),
 ("i", "But go in order, because the first thing to check isn't inside the laptop at all.", 0.35),
])
seg("f1", [
 ("x", "So, what kind of dead is it? Press the power button once, then look and listen.", 0.3),
 ("x", "A light, or a fan, but a black screen? Then it's on. We'll fix that one in a minute.", 0.3),
 ("x", "No light and no sound? Then power isn't getting in. Start here.", 0.3),
 ("x", "But if it's swollen, smells burnt, or got wet, stop. Don't charge it. Take it to a technician.", 0.4),
], n=1)
seg("f2", [
 ("x", "Step one. Unplug everything except the charger. The mouse, the {USB|U S B} stick, the monitor, the dock.", 0.3),
 ("x", "Now plug the charger straight into the wall. Not into a power strip.", 0.3),
 ("x", "Is the wall working? Charge your phone from it. If the phone doesn't charge, your laptop was never the problem.", 0.35),
 ("x", "Next, follow the cable with your hand. On many chargers, it comes apart at the brick. So push it in, firmly.", 0.3),
 ("x", "Then look for the small charging light on the laptop. No light? Try another charger, one that's made for your model.", 0.3),
 ("x", "Light on? Don't press anything yet. Give it ten minutes. Lenovo says some batteries need about ten percent before the laptop can start.", 0.35),
 ("x", "Now press power. Still dead? Then we drain it.", 0.35),
], n=2)
seg("f3", [
 ("x", "Here's why. A little leftover charge can keep a laptop stuck, like a frozen phone.", 0.3),
 ("x", "So unplug the charger. And if your battery comes out, take it out too.", 0.3),
 ("x", "Then hold the power button down, and count to thirty. Lenovo says at least ten seconds, and thirty in some {ThinkPad|think pad} guides, so do thirty.", 0.35),
 ("x", "Let go. Battery back in. Charger back in. And press power once.", 0.4),
 ("x", "Screen on? You're done. Still nothing? Then it's time for that hole.", 0.4),
], n=3)
seg("f4", [
 ("x", "Unplug the charger again, and turn the laptop over. The hole is tiny, and it's in a different place on each model, so check your user guide.", 0.3),
 ("x", "Straighten a paper clip. Push it in gently, until you feel the button, and hold it for ten seconds.", 0.35),
 ("x", "Then plug the charger in, and press power.", 0.45),
 ("x", "But don't confuse it with this one. On many {IdeaPads|idea pads}, a small hole on the side is the Novo button. It opens a start-up menu, for when Windows won't load.", 0.3),
 ("x", "And never poke the microphone holes.", 0.4),
], n=4)
seg("f5", [
 ("x", "Now, the other kind of dead. The light is on, but the screen is black.", 0.3),
 ("x", "Press Windows, Control, Shift, and B, all together. That can wake the screen up.", 0.3),
 ("x", "Then turn the brightness up. On many Lenovos, that's {F6|F six}.", 0.3),
 ("x", "Still black? Connect it to a TV with an {HDMI|H D M I} cable. If you see your desktop there, the laptop works. Only the screen is broken, and you can still copy your files.", 0.4),
], n=5)
seg("f6", [
 ("x", "Nothing worked? Then it's probably a part inside. The charging port, the battery, or the main board.", 0.3),
 ("x", "If it beeps, or a light blinks in a pattern, film it. That pattern is a code, and a technician can look it up.", 0.3),
 ("x", "And before you pay, type your serial number into Lenovo's warranty page. If it's still covered, the repair could be free.", 0.3),
 ("x", "Then tell the technician exactly what you tried. It's much harder to sell you a part you don't need.", 0.45),
], n=6)
seg("cta", [
 ("o", "Now send this to that friend whose laptop always dies the night before something important.", 0.3),
])
