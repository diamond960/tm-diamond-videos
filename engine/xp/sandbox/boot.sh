cd /home/user; export HOME=/home/user HF_HOME=/home/user/.hf TMPDIR=/home/user/tmp; mkdir -p tmp models aw/render/fonts
one() { [ -d repo_of/.git ] || (git clone -q --filter=blob:none --no-checkout --depth 1 https://github.com/diamond960/tm-diamond-videos repo_of && cd repo_of && git sparse-checkout init --cone && git sparse-checkout set engine && git checkout -q main)
G=https://raw.githubusercontent.com/google/fonts/main/ofl; F=aw/render/fonts; curl -sSfL -o $F/Anton.ttf $G/anton/Anton-Regular.ttf; curl -sSfgL -o $F/JetBrainsMono.ttf "$G/jetbrainsmono/JetBrainsMono%5Bwght%5D.ttf"; curl -sSfgL -o $F/Montserrat.ttf "$G/montserrat/Montserrat%5Bwght%5D.ttf"
for f in kokoro-v1.0.onnx voices-v1.0.bin; do [ -s models/$f ] || curl -sSfL -o models/$f https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/$f; done
PYTHONPATH= python3 -m venv venv; PYTHONPATH= venv/bin/pip install -q kokoro-onnx soundfile numpy
PYTHONPATH= venv/bin/python -c "
from kokoro_onnx import Kokoro; import soundfile as sf
k=Kokoro('/home/user/models/kokoro-v1.0.onnx','/home/user/models/voices-v1.0.bin')
y,sr=k.create('Okay, so here\'s the thing nobody tells you. You don\'t need the newest laptop to fix this. Look at this line right here. See it? That one word tells you exactly what went wrong, and once you know it, the rest is easy. Let me show you.',voice='am_michael',speed=1.0,lang='en-us'); sf.write('/home/user/ref.wav',y,sr)"; echo BOOT1; }
two() { PYTHONPATH= python3 -m venv cb; PYTHONPATH= cb/bin/pip install -q torch==2.6.0 torchaudio==2.6.0 --index-url https://download.pytorch.org/whl/cpu; PYTHONPATH= cb/bin/pip install -q chatterbox-tts faster-whisper soundfile "setuptools<81"
PYTHONPATH= cb/bin/python -c "from chatterbox.tts_turbo import ChatterboxTurboTTS as C;C.from_pretrained(device='cpu');print('CBOK')" 2>&1 | tail -1; echo BOOT2; }
one & two & wait; cp repo_of/engine/xp/sandbox/*.sh /home/user/
