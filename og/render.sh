#!/bin/sh
# Render og/og.html to og.png (1200x630).
# Serve the site first (e.g. `npx serve -l 8767 .`), then run: sh og/render.sh [base-url]
BASE="${1:-http://localhost:8767}"
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
cd "$(dirname "$0")/.." || exit 1
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1200,630 --virtual-time-budget=8000 --screenshot="$PWD/og.png" "$BASE/og/og" 2>/dev/null
sips -g pixelWidth -g pixelHeight og.png
