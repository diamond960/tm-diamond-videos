# usage: bash final.sh OUTNAME UPLOAD_URL   (run from project dir)
set -e
cd "$(dirname "$0")"; P=$(pwd); OUT=$1; URL=$2
cd render; export NODE_PATH=/usr/local/lib/node_modules
node dbg.js > dbg.log 2>&1; cat dbg.log
cd $P; PYTHONPATH= /home/user/venv/bin/python audio.py
END=$(python3 -c "import json;print(json.load(open('render/timeline_fixed.json'))['duration']+1.35)")
F=$(python3 -c "print(int($END*30)+1)"); A=$((F/3)); B=$((2*F/3))
ffmpeg -v error -y -i voice.wav -i music.wav -i sfx.wav -filter_complex "[0:a]aresample=48000,pan=stereo|c0=c0|c1=c0,highpass=f=70,equalizer=f=3000:t=q:w=1:g=2,acompressor=threshold=-20dB:ratio=3:attack=5:release=90,loudnorm=I=-15:TP=-2:LRA=7,apad,asplit=2[v][vk];[1:a]volume=${MV:-0.20}[m];[m][vk]sidechaincompress=threshold=0.025:ratio=5:attack=25:release=350[md];[2:a]volume=0.75[f];[v][md][f]amix=inputs=3:normalize=0:duration=longest,alimiter=limit=0.93,atrim=0:$END[a]" -map "[a]" -ar 48000 mix.wav
cd render
node render.js video 0 $A part0.mp4 > r0.log 2>&1 &
node render.js video $A $B part1.mp4 > r1.log 2>&1 &
node render.js video $B $F part2.mp4 > r2.log 2>&1 &
wait
printf "file 'part0.mp4'\nfile 'part1.mp4'\nfile 'part2.mp4'\n" > parts.txt
ffmpeg -v error -y -f concat -safe 0 -i parts.txt -c copy video_silent.mp4
cd $P
ffmpeg -v error -y -i render/video_silent.mp4 -i mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart $OUT
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,nb_frames -of compact $OUT
ffmpeg -hide_banner -nostats -i $OUT -map 0:a -af ebur128 -f null - 2>&1 | grep -A1 "Integrated" | tail -1
D=$(python3 -c "print($END)"); for q in 0.03 0.3 0.6 0.9; do t=$(python3 -c "print(round($D*$q,1))"); ffmpeg -v error -y -ss $t -i $OUT -frames:v 1 -vf scale=360:-1 f_$q.jpg; done; convert f_0.03.jpg f_0.3.jpg f_0.6.jpg f_0.9.jpg +append fin.jpg
curl -sS -o /dev/null -w "upload %{http_code}\n" -X PUT -H "Content-Type: video/mp4" -H "If-None-Match: *" --data-binary @$OUT "$URL"
echo ALLDONE
