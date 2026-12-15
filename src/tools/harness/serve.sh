#!/bin/bash
# serve src/dist on http://localhost:8765 (three.min.js copied in from the site folder)
source "$(dirname "$0")/common.sh"
cp "$SITE/three.min.js" "$SRC/dist/" 2>/dev/null
pgrep -f "http.server 8765" >/dev/null || (cd "$SRC/dist" && nohup python3 -m http.server 8765 >/dev/null 2>&1 &)
sleep 1
