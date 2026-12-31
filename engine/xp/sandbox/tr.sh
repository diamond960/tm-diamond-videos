# tr.sh DIR -> transcript of DIR/out.mp4 against the script
cd /home/user/$1; ffmpeg -v error -y -i out.mp4 -ar 16000 -ac 1 /home/user/tmp/tr.wav; HF_HOME=/home/user/.hf PYTHONPATH= /home/user/cb/bin/python - <<'P'
import json,re,difflib,soundfile as sf; from faster_whisper import WhisperModel
s,_=WhisperModel('base.en',device='cpu',compute_type='int8').transcribe(sf.read('/home/user/tmp/tr.wav',dtype='float32')[0]); a=' '.join(x.text for x in s); b=' '.join(x['say'] for x in json.load(open('scene.json'))['sents'])
w=lambda q:re.findall(r"[a-z0-9']+",q.lower()); A,B=w(b),w(a); m=difflib.SequenceMatcher(None,A,B,autojunk=False); print(round(m.ratio(),3))
for o,i,j,k,l in m.get_opcodes():
    if o!='equal': print(A[i:j],'->',B[k:l])
P
