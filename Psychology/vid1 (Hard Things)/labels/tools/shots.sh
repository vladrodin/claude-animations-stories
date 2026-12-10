#!/bin/bash
# usage: shots.sh PREFIX t1,t2,...   -> stills, then sheets of 6 at scratchpad/PREFIX_N.jpg
cd /Users/ameliasletgauer/Desktop/ClaudeFiles/Animation
V="2D/Psychology/vid1 (Hard Things)"; B="$V/animatic/build"; SP=/private/tmp/claude-502/s/653022540365/scratchpad
bash _shared/toolkit/turn.sh nice -n 19 .venv/bin/python _shared/story-kit/tools/render.py "$V" --stills "$2" 2>&1 | tail -1
IFS=',' read -ra TS <<< "$2"; F=()
for t in "${TS[@]}"; do F+=("$B/still_$(printf %07.2f "$t").jpg"); done
n=0; while [ $n -lt ${#F[@]} ]; do .venv/bin/python _shared/toolkit/look.py sheet "$SP/${1}_$n.jpg" "${F[@]:$n:6}" --w 1000 >/dev/null; echo "$SP/${1}_$n.jpg"; n=$((n+6)); done
