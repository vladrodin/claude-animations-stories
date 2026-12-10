#!/bin/bash
# usage: ranges.sh k A,B [k A,B ...]  -> range render per batch, report copied, then the grep
cd /Users/ameliasletgauer/Desktop/ClaudeFiles/Animation
V="2D/Psychology/vid1 (Hard Things)"; SP=/private/tmp/claude-502/s/653022540365/scratchpad
while [ $# -ge 2 ]; do k=$1; r=$2; shift 2
  bash _shared/toolkit/turn.sh nice -n 19 .venv/bin/python _shared/story-kit/tools/render.py "$V" --range "$r" --pages 1 > "$SP/range_$k.log" 2>&1
  cp "$V/animatic/out/render_report_range.json" "$V/animatic/out/labels_${k}_range_report.json"
  echo "== $k $r"; grep -i "FAIL\|OVER FACE\|LABEL\|missing\|error" "$SP/range_$k.log" | sort | uniq -c | head -20
  python3 -c "import json,sys; r=json.load(open(sys.argv[1])); print('page_errors', r['page_errors'], 'missing', r['missing_sounds'], 'undrawn', r['views_not_drawn'])" "$V/animatic/out/labels_${k}_range_report.json"
done
