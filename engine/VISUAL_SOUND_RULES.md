# VISUAL + SOUND RULES (owner's two master notes, 2026-12-27). Read with RETENTION.md before EVERY video. They override older card/sound rules.

## Sound
- NEVER the "pew, pew, pew" (it was the synthetic `pop()` in tm_render/audio.py: a falling tone on every card; removed). No synthetic effects at all.
- Every effect comes from HIS library: engine/xp/sfx (from "TM_diamond Tutorial SFX Kit.zip" and "all-sfx.zip" in his Drive effects folder). New ones: take them from there and measure them first. If the library can't be opened, say so plainly.
- Avoid library files that fall in pitch like a laser: like-pop, cancel, crt-power-off, lightning-zap, data-transfer, alarm-beep.
- Match the action: zoom in = soft whoosh, zoom out = reverse whoosh, map = soft click/sweep, text = silent or very soft, big reveal = boom/hit, message = message sound, money = coins.
- Not every movement gets a sound. One sound at a time, about one every 2-3 s at most, never the same file close together. The voice always wins. Silence is a choice. No music.

## Picture
- No static cards, bullet lists or PowerPoint. Each important sentence gets its own visual that SHOWS the idea (map, flag, object, real screen, comparison, small story).
- Countries: animated map, zoom, highlighted country, flag, pins, connecting lines. Comparisons: show both sides.
- Everything enters AND leaves smoothly (easing, motion blur, slide, zoom, mask, wipe, fade), and the transition fits the content. No random zoom or bounce.
- Full-screen visuals often; the red-hoodie presenter comes and goes with a reason. Dark tech look, yellow highlight, TM Diamond logo, Anton/Montserrat type.
- First 2 s: a strong picture, not a title card.

## Which engine
- LONG videos: engine/xp (README there; reference projects/remote_v2). One scene per sentence.
- SHORTS: engine/tm_render keeps his layout (real screen on top, red-hoodie presenter below), now with library sounds. Replace drawn info cards with real screens, objects and maps wherever possible.

## Voice and real screens (Dec 27 2026)
- VOICE: use `engine/tm_render/tts_cb.py` (Chatterbox Turbo, reference = the same TM voice), not tts.py: livelier pitch, every line transcribed and redone if wrong, cached in cb_cache. Setup in the Higgsfield sandbox: venv with chatterbox-tts, HF_HOME on /home/user, ref.wav = 13 s of the existing narration. ~12 s per line on CPU: split long scripts over several 15-min background runs (cached). If it can't be installed, fall back to tts.py and say so.
- REAL WINDOWS SCREENS: Settings/apps/commands = GitHub Actions windows runner capture; crash screens, recovery menus, Safe Mode list, memory test = `.github/workflows/vmcap.yml` (Windows evaluation ISO in QEMU, steps in vmcap/). Show them with `scr()` (camera pan/zoom, cursor, highlight) and `typeReveal()` for typed commands. Never fake a result: if a screen can't be captured, draw it clearly as a drawing.
