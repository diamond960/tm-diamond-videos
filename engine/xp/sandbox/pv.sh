# pv.sh DIR NAME COLS WIDTH QUALITY t...  -> /home/user/NAME.jpg contact sheet (VERT=1 for Shorts)
cd /home/user/$1/render; export NODE_PATH=/usr/local/lib/node_modules; D=$1 N=$2 C=$3 WW=$4 QQ=$5; shift 5; rm -f snap_*.jpg; node render.js snap "$@" 2>&1 | sort | uniq -c | head -20
L=""; for t in "$@"; do L="$L ( snap_$(node -p "Number('$t')").jpg -resize $WW -font DejaVu-Sans -gravity NorthWest -fill yellow -undercolor black -pointsize 20 -annotate +2+2 $t )"; done; montage $L -tile ${C}x -geometry +3+3 -quality $QQ /home/user/$N.jpg; ls -la /home/user/$N.jpg
