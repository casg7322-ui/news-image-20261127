#!/bin/bash
# Build-time render only. Never run in the grader.
set -euo pipefail
DIR="$(cd "$(dirname "$0")" && pwd)"
CHROME="$HOME/.cache/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-linux64/chrome-headless-shell"
"$CHROME" --disable-gpu --no-sandbox --hide-scrollbars --force-device-scale-factor=1 \
  --window-size=1024,1024 --screenshot="$DIR/entry.png" "file://$DIR/page.html" 2>/dev/null
echo "rendered $DIR/entry.png"
