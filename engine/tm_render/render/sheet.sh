export NODE_PATH=/usr/local/lib/node_modules
N=$1; shift; rm -f snap_*.jpg s_*.jpg
timeout 115 node render.js snap "$@" 2>&1 | grep PAGEERR | head -3
L=""; for t in "$@"; do f=snap_$t.jpg; [ -f $f ] || f=snap_$(python3 -c "v=float('$t');print(int(v) if v==int(v) else v)").jpg; convert $f -resize 216x384 s_$t.jpg; L="$L s_$t.jpg"; done
montage $L -tile 5x -geometry +3+3 $N.jpg
