# xp: full-screen animated explainer engine (1920x1080, canvas)
Reference: projects/remote_v2 (data.py = the sentences, scenes.js = one scene per sentence).
1. Write data.py (short sentences) and make the voice with tm_render prep (gen, tts, align) -> voice.wav, scene.json, render/timeline_fixed.json.
2. `bash setup.sh PROJECT WORKDIR CAPTURES_DIR` puts page, libs, assets and scenes in WORKDIR/render.
3. Preview: `node render.js snap t1 t2 ...` at 2-3 times per scene, look at ALL of them, fix.
4. Sounds: snd() in scenes.js. mix.py thins and levels them; read its repeat list.
5. `bash final.sh WORKDIR prep`, then `part K 3` (0-2) and `join OUT.mp4 UPLOAD_URL`, each as a background command on size xl. 3:24 of video took about 6 minutes; `VERT=1` on setup.sh, render.js and final.sh makes a 9:16 Short (reference projects/lenovo_short), props in common.js. Keep the file under 95 MB (CRF env).
   Dense real screens make big files: if OUT is over 90 MB, re-encode once (libx264 -crf 21 -preset medium, copy audio) before uploading.
6. Check frames of the finished file, a transcript and loudness (-14 to -16 LUFS).
Toolbox in stage.js: maps (flat, globe), flags, 3D objects (assets/em), browser windows for real screenshots, phone, papers, captions, presenter, transitions in/out/left/right/up/iris/wipe/fade/cut.

## Voice and real screens (Dec 27 2026)
- VOICE: use `engine/tm_render/tts_cb.py` (Chatterbox Turbo, reference = the same TM voice), not tts.py: livelier pitch, every line transcribed and redone if wrong, cached in cb_cache. Setup in the Higgsfield sandbox: venv with chatterbox-tts, HF_HOME on /home/user, ref.wav = 13 s of the existing narration. ~12 s per line on CPU: split long scripts over several 15-min background runs (cached). If it can't be installed, fall back to tts.py and say so.
- REAL WINDOWS SCREENS: Settings/apps/commands = GitHub Actions windows runner capture; crash screens, recovery menus, Safe Mode list, memory test = `.github/workflows/vmcap.yml` (Windows evaluation ISO in QEMU, steps in vmcap/). Show them with `scr()` (camera pan/zoom, cursor, highlight) and `typeReveal()` for typed commands. Never fake a result: if a screen can't be captured, draw it clearly as a drawing.

## Slow-PC reference (long/21, Dec 31 2026)
- `monW()` in common.js = a computer screen lying in the desk world (real 1280x720 captures, cursor, highlight). Projects slowpc / slowpc_short; shots.py builds the captures folder and hides the capture PC's version text.
- Staging a real slow PC on the GitHub runner: start the CPU hog with Win32_Process.Create (own row in Task Manager) AND give it the same priority as the script (runner scripts are BelowNormal, otherwise your timed job starves). Quick Assist installs there with winget (9P7BP5VNWKX5).
- windows-11-arm runner = stuck on a privacy screen, don't use.
