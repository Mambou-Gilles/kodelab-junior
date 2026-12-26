#!/bin/bash
# render.sh file.py Scene "Final name.mp4" "t1 t2 t3" : full render, then grab check frames
f=$1; s=$2; out=$3
[ -z "$SKIP" ] && timeout 590 manim -q h --disable_caching "$f" "$s" -o render_tmp > /tmp/full_$s.log 2>&1
[ -z "$SKIP" ] && { grep -q "File ready" /tmp/full_$s.log || { grep -E "Error" /tmp/full_$s.log | tail -3; exit 1; }; }
[ -z "$SKIP" ] && cp "$(find media/videos/${f%.py} -name render_tmp.mp4)" "$out"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$out"
i=0; frames=()
for t in $4; do ffmpeg -v error -y -ss $t -i "$out" -frames:v 1 /tmp/chk_${s}_$i.png; frames+=(/tmp/chk_${s}_$i.png); i=$((i+1)); done
python3 grid.py /tmp/chk_$s.png "${frames[@]}"
