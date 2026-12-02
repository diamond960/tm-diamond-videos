TM_Diamond cartoon-presenter render engine (HTML + Playwright), used for the explainer Shorts made in the Higgsfield sandbox.

Rebuild the workspace (sandbox has internet):
- Engine: copy this folder to /home/user/<proj>/ (render/ files into render/).
- render/bg.png: https://d2ol7oe51mr4n9.cloudfront.net/user_3Jb3J2QQJTEPQKPjGfP7C3Bv1mR/61a4fe27-de45-46d8-b443-970ab74802b6.png
  (the dim and glow are baked in, so each project's ui.css ends with: #bgdim,#glow{display:none})
- render/fonts (Google Fonts, raw.githubusercontent.com/google/fonts/main/ofl): Anton.ttf = anton/Anton-Regular.ttf,
  PlayfairItalic.ttf = playfairdisplay/PlayfairDisplay-Italic[wght].ttf, JetBrainsMono.ttf = jetbrainsmono/JetBrainsMono[wght].ttf,
  Montserrat.ttf = montserrat/Montserrat[wght].ttf
- /home/user/models: kokoro-v1.0.onnx and voices-v1.0.bin from github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/
- python3 -m venv /home/user/venv; PYTHONPATH= HOME=/home/user /home/user/venv/bin/pip install kokoro-onnx soundfile numpy
Build: python3 gen.py; bash prep.sh; python3 build.py ui.js; render/sheet.sh NAME times...; MV=0 bash final.sh OUT.mp4 'UPLOAD_URL'
Projects: projects/<name>/{data.py, act.json, ui.js, ui.css}
