# long/18 "Blue Screen of Death" (owner brief 2026-12-27). Facts: Microsoft Support (unexpected restarts and stop codes, startup settings, Windows RE, recovery options, SFC/DISM, BitLocker key). Checked 2026-12-27.
# Central idea: the crash screen is a clue; WHEN it crashes decides where you look. Promise closed at the end: you don't have to wipe a PC that needed one driver.
# Cut on purpose: history of the BSOD, lists of stop codes, registry, driver verifier, dump files (beginners get lost there).
SEGS = []
def seg(id, L, **kw): SEGS.append(dict(seg=id, s=[(k, t, [], g) for k, t, g in L], b1="", name="", **kw))
seg("hook", [
 ("i", "You're working. And then, this.", 0.35),
 ("i", "Your work's gone, the PC restarts, and you've got no idea what just happened. But that screen isn't only bad news. It's a clue. And I'll show you how to use it, so you don't wipe a whole computer that only needed one driver.", 0.35),
 ("i", "Oh, and if yours is black instead of blue? Same crash. Windows 11 changed the color.", 0.4),
])
seg("f1", [
 ("x", "We crashed a test computer on purpose, so you can see it up close. This line here, the stop code. That's your clue. Take a photo of it before it disappears.", 0.35),
 ("x", "Sometimes there's a file name too, next to the words, what failed. Get that as well. It can point straight at the driver that did it.", 0.35),
 ("x", "Did it happen once, and never again? Relax. Microsoft says a restart usually sorts it out. It's when it keeps coming back that you've got work to do.", 0.35),
 ("x", "So here's the question that saves you hours. When does it crash? In the middle of a game? When you plug something in? Or before Windows even opens?", 0.35),
 ("x", "Because this can be a bad driver, broken Windows files, bad memory, a dying drive, or just heat. There's no single fix for all of them. But the timing tells you where to look first.", 0.4),
], n=1)
seg("f2", [
 ("x", "Start with the one that costs nothing. Shut it down, and unplug everything you added. The printer, the USB drives, that new dock. Leave the mouse and keyboard.", 0.3),
 ("x", "If the crashes stop, plug things back in, one at a time. The one that brings it back? That's your guy.", 0.35),
 ("x", "And think. What changed just before this started? A new app? New memory? An update? Undo that first.", 0.4),
], n=2)
seg("f3", [
 ("x", "Now, if Windows still opens, look at the drivers. Right-click Start, and choose Device Manager. See that little yellow sign? That's Windows telling you this device has a problem.", 0.3),
 ("x", "Right-click the device, and update the driver. But if the trouble began right after a driver update, do the opposite. Properties, Driver, Roll Back Driver.", 0.3),
 ("x", "Gray button, like this one? Then there's no older driver to go back to. Fine. Move on.", 0.35),
 ("x", "Windows updates can do it too. Go to Settings, Windows Update, Update history, then Uninstall updates. Only remove the newest one, and only if that's when it started. Those updates also close security holes, so put it back later.", 0.45),
], n=3)
seg("f4", [
 ("x", "But what if you never even reach the desktop? That's what Safe Mode is for. Windows starts with just the basics, so the bad driver usually stays asleep.", 0.3),
 ("x", "To get there, you need this blue menu. When Windows fails to start a few times, it opens by itself.", 0.3),
 ("x", "If it doesn't, turn the PC on, and when you see the Windows logo, hold the power button until it shuts off. Do that twice. The third time, let it run. It's rough on the computer, so only do it when Windows won't open.", 0.35),
 ("x", "Then it's Troubleshoot, Advanced options, Startup Settings, Restart. And when this list shows up, press four.", 0.35),
 ("x", "It may ask for a BitLocker key first. Don't panic, you haven't been hacked. On your phone, open this page, sign in with your Microsoft account, and look for the key there.", 0.35),
 ("x", "Now, does it run fine in Safe Mode? Then Windows itself is probably okay. It's something you added. Remove the newest driver or app, and restart.", 0.45),
], n=4)
seg("f5", [
 ("x", "Still crashing? Then let's check Windows' own files. It's two commands, one at a time. Search for Command Prompt, and pick, Run as administrator.", 0.3),
 ("x", "The first one downloads clean copies of Windows files from Microsoft. Type it exactly like this. It'll sit there, and look frozen. It isn't. Let it finish.", 0.35),
 ("x", "The second one checks every system file, and swaps out the broken ones. {sfc /scannow.|S F C, space, slash, scan now.} And don't close that window until it says one hundred percent.", 0.35),
 ("x", "And look at that. On our test computer, it actually found broken files, and repaired them. If you get that message, restart. You might be done.", 0.35),
 ("x", "If it finds nothing, that's still useful. Your files are fine. So now we look at the hardware.", 0.4),
], n=5)
seg("f6", [
 ("x", "First, the drive. This command checks it while Windows is open. And if it finds errors, stop, and copy your important files somewhere safe. Today. Before you try anything else.", 0.35),
 ("x", "Then the memory. Save your work, search for Windows Memory Diagnostic, and click Restart now. This is one blue screen you actually want. It tests your memory, and then Windows opens again and tells you the result.", 0.35),
 ("x", "And feel the laptop. If it only crashes in games, or when it's burning hot, clean the vents, and get it off the bed.", 0.4),
], n=6)
seg("f7", [
 ("x", "Nothing worked? Back to the blue menu. Try Startup Repair first. Then System Restore. It takes Windows back to a day when it worked. Your files stay, but newer apps and drivers can disappear.", 0.35),
 ("x", "On newer versions of Windows 11, you may also see Point in time restore. Careful with that one. It takes your personal files back too.", 0.35),
 ("x", "Reset this PC is the last one. Choose Keep my files, and still make a backup, because your apps will be gone.", 0.35),
 ("x", "And if it crashes even after a reset, or the memory test finds errors? Stop fixing Windows. That's a hardware repair. But you're walking in with a stop code, and a list of what you've ruled out. Nobody has to guess.", 0.45),
], n=7)
seg("cta", [
 ("o", "So, what does your screen say? Put your stop code in the comments, and tell us when it crashes. Someone here may have already beaten it.", 0.35),
 ("o", "And send this to that friend who's one blue screen away from throwing the laptop out the window.", 0.3),
])
