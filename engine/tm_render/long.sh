# Long (landscape 1920x1080) render in steps that each fit the sandbox's 15-minute background limit.
# usage (run from the project dir, each as its own background command):
#   bash long.sh mix                 # debug check + audio mix (MV=0: no music)
#   bash long.sh part K N            # render chunk K of N (0-based), 3 workers inside the chunk
#   bash long.sh join OUT.mp4 'UPLOAD_URL'
set -e
cd "$(dirname "$0")"; P=$(pwd)
export NODE_PATH=/usr/local/lib/node_modules FW=1920 FH=1080
END=$(python3 -c "import json;print(json.load(open('render/timeline_fixed.json'))['duration']+1.35)")
F=$(python3 -c "print(int($END*30)+1)")
case "$1" in
mix)
  cd render; node dbg.js > dbg.log 2>&1; cat dbg.log; cd $P
  PYTHONPATH= /home/user/venv/bin/python audio.py
  ffmpeg -v error -y -i voice.wav -i music.wav -i sfx.wav -filter_complex "[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,highpass=f=70,equalizer=f=3000:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-15:TP=-2:LRA=7,apad,asplit=2[v][vk];[1:a]volume=${MV:-0}[m];[m][vk]sidechaincompress=threshold=0.025:ratio=5:attack=25:release=350[md];[2:a]volume=0.75[f];[v][md][f]amix=inputs=3:normalize=0:duration=longest,alimiter=limit=0.93,atrim=0:$END[a]" -map "[a]" -ar 48000 mix.wav
  echo "MIXDONE frames=$F";;
part)
  K=$2; N=$3; A=$((F*K/N)); B=$((F*(K+1)/N)); cd render
  S1=$((A+(B-A)/3)); S2=$((A+2*(B-A)/3))
  node render.js video $A $S1 p${K}_0.mp4 > rp${K}_0.log 2>&1 &
  node render.js video $S1 $S2 p${K}_1.mp4 > rp${K}_1.log 2>&1 &
  node render.js video $S2 $B p${K}_2.mp4 > rp${K}_2.log 2>&1 &
  wait; tail -n1 rp${K}_*.log; echo "PARTDONE $K";;
join)
  OUT=$2; URL=$3; cd render; : > parts.txt
  N=$(ls p*_0.mp4 | wc -l); for K in $(seq 0 $((N-1))); do for j in 0 1 2; do echo "file 'p${K}_$j.mp4'" >> parts.txt; done; done
  ffmpeg -v error -y -f concat -safe 0 -i parts.txt -c copy video_silent.mp4; cd $P
  ffmpeg -v error -y -i render/video_silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $OUT
  ffprobe -v error -show_entries format=duration,size:stream=codec_name,width,height -of compact $OUT
  [ -n "$URL" ] && curl -sS -o /dev/null -w "upload %{http_code}\n" -X PUT -H "Content-Type: video/mp4" -H "If-None-Match: *" --data-binary @$OUT "$URL"
  echo ALLDONE;;
esac
