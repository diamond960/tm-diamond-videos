cd /home/user/repo_of && git fetch -q origin main && git checkout -qf origin/main; W=/home/user/$2; mkdir -p $W/render; cp engine/tm_render/*.py $W/; cp engine/xp/projects/$1/data.py $W/; cd $W; python3 gen.py | head -1
export HF_HOME=/home/user/.hf HOME=/home/user TMPDIR=/home/user/tmp PYTHONUNBUFFERED=1 REF=/home/user/ref.wav SPEED=1.06; P="env PYTHONPATH= /home/user/cb/bin/python tts_cb.py"
for i in 0 1; do PART=$i/2 TH=2 $P 2>&1 | tr '\r' '\n' | grep -v "it/s" | grep "|\|retry\|FILLED\|Error" & done; wait
$P 2>&1 | tr '\r' '\n' | grep "CBDONE\|Error"
python3 align.py 2>&1 | tail -1; PYTHONPATH= /home/user/venv/bin/python feat.py; echo VOICE_OK $1
