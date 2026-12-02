cd "$(dirname "$0")"
SPEED=${SPEED:-1.1}
PYTHONPATH= HOME=/home/user /home/user/venv/bin/python tts.py am_michael $SPEED > tts.log 2>&1
HF_HOME=/home/user/.hf python3 align.py > align.log 2>&1
PYTHONPATH= HOME=/home/user /home/user/venv/bin/python feat.py > feat.log 2>&1
echo PREPDONE
