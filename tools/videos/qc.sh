#!/bin/bash
# qc.sh file.py Scene "t1 t2 ..." : quick low-quality silent render + a grid of frames
f=$1; s=$2
timeout 500 manim -ql --disable_caching "$f" "$s" -o q > /tmp/q_$s.log 2>&1
grep -q "File ready" /tmp/q_$s.log || { grep -B2 -A3 "Error" /tmp/q_$s.log | tail -12; exit 1; }
v=$(find media/videos/${f%.py} -name q.mp4 | head -1)
ffprobe -v error -show_entries format=duration -of csv=p=0 "$v"
fr=(); i=0; for t in $3; do ffmpeg -v error -y -ss $t -i "$v" -frames:v 1 /tmp/q_${s}_$i.png; fr+=(/tmp/q_${s}_$i.png); i=$((i+1)); done
ok=(); for x in "${fr[@]}"; do [ -f "$x" ] && ok+=("$x"); done; python3 grid.py /tmp/q_$s.png "${ok[@]}"
