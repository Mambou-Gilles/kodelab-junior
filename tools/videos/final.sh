#!/bin/bash
# final.sh Scene "Name" : narrated render with Bella, loudness fixed -> "Name - Bella voice.mp4"
s=$1; name=$2
KJ_VOICE=eleven timeout 590 manim -q h --disable_caching narrated.py ${s}Voice -o ${s}_raw > /tmp/final_$s.log 2>&1
grep -q "File ready" /tmp/final_$s.log || { grep -B2 -A4 "Error" /tmp/final_$s.log | tail -14; exit 1; }
raw=$(find media/videos/narrated -name ${s}_raw.mp4 | head -1)
ffmpeg -v error -y -i "$raw" -c:v copy -af loudnorm=I=-16:TP=-1.5 -c:a aac -b:a 160k "$name - Bella voice.mp4" && echo "OK $name $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$name - Bella voice.mp4")"
