# bash final.sh WORKDIR prep | part K N | join OUT.mp4 'UPLOAD_URL'   (XL sandbox, each as its own background command)
set -e; cd $1; export NODE_PATH=/usr/local/lib/node_modules; END=$(python3 -c "import json;print(json.load(open('render/timeline_fixed.json'))['duration']+1.0)"); F=$(python3 -c "print(int($END*30))")
case $2 in
prep) (cd render; node render.js sfx); PYTHONPATH= /home/user/venv/bin/python mix.py
 ffmpeg -v error -y -i voice.wav -i sfx.wav -filter_complex "[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,highpass=f=70,equalizer=f=3000:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-15:TP=-2:LRA=7,apad[v];[1:a]aformat=channel_layouts=stereo[f];[v][f]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.89,atrim=0:$END[a]" -map "[a]" -ar 48000 mix.wav; echo PREP $F;;
part) K=$3; N=$4; A=$((F*K/N)); B=$((F*(K+1)/N)); cd render; for j in 0 1 2 3; do node render.js video $((A+(B-A)*j/4)) $((A+(B-A)*(j+1)/4)) p${K}_$j.mp4 > r${K}_$j.log 2>&1 & done; wait; tail -qn1 r${K}_*.log; echo PARTDONE;;
join) cd render; : > parts.txt; for f in $(ls p?_?.mp4); do echo "file '$f'" >> parts.txt; done; ffmpeg -v error -y -f concat -safe 0 -i parts.txt -c copy vs.mp4; cd ..; ffmpeg -v error -y -i render/vs.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $3; ffprobe -v error -show_entries format=duration,size -of compact $3; curl -sS -o /dev/null -w "upload %{http_code}\n" -X PUT -H "Content-Type: video/mp4" -H "If-None-Match: *" --data-binary @$3 "$4"; echo ALLDONE;;
esac
