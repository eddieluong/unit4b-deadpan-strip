#!/bin/sh
set -e; mkdir -p out/tmp ../release
node ~/lemo-opuscar/core/render/video.mjs . --fps 30 --workers 2 --size 1080x1920 --out out/silent.mp4 > out/tmp/render.log 2>&1
HF_HUB_OFFLINE=1 ~/lemo-opuscar/.venv/bin/python mix.py > out/tmp/mix.log 2>&1
sh ~/lemo-opuscar/core/render/mux.sh out/silent.mp4 out/mix.wav ../release/Tap27-last-minute-gift.mp4 30 > out/tmp/mux.log 2>&1
