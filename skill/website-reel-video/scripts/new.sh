#!/bin/bash
# new.sh <video folder>  starts a video folder from the template, never over an existing one
set -e; S="$(cd "$(dirname "$0")" && pwd)"; V="$1"
[ -z "$V" ] && { echo "usage: new.sh <video folder>"; exit 1; }
[ -e "$V/reel.html" ] && { echo "$V already holds a video, pick another folder"; exit 1; }
for c in ffmpeg ffprobe node swiftc; do command -v $c >/dev/null || echo "MISSING: $c"; done
[ -d "/Applications/Google Chrome.app" ] || echo "MISSING: Google Chrome"
mkdir -p "$V/voice"; cp "$S/../template/"* "$V/"
echo '*' > "$V/.gitignore"   # voices and videos stay out of git without touching the project's own .gitignore
[ -d "$S/node_modules" ] || (cd "$S" && npm i --silent)
[ -x "$S/synth" ] || swiftc -O "$S/synth.swift" -o "$S/synth"
echo "ready: $V"
