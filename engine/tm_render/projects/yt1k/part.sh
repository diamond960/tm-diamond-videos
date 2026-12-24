# part.sh K N : render chunk K of N with 4 workers
export NODE_PATH=/usr/local/lib/node_modules FW=1920 FH=1080; cd "$(dirname "$0")/render"
F=$(python3 -c "import json;print(int((json.load(open('timeline_fixed.json'))['duration']+8.5)*30))"); K=$1;N=$2;A=$((F*K/N));B=$((F*(K+1)/N));W=${W:-4}
for j in $(seq 0 $((W-1))); do node render.js video $((A+(B-A)*j/W)) $((A+(B-A)*(j+1)/W)) p${K}_$j.mp4 > r${K}_$j.log 2>&1 & done; wait; tail -qn1 r${K}_*.log; echo PARTDONE $K
