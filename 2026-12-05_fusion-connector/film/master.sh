#!/bin/sh
# Mux + two-pass loudnorm to -14 LUFS / -1.5 dBTP (works with ffmpeg 6; the library's mux.sh needs ffmpeg 7).
set -e
V=$1; A=$2; OUT=$3
J=$(ffmpeg -hide_banner -nostats -i "$A" -af loudnorm=I=-14:TP=-2.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$J" | grep "\"$1\"" | sed 's/.*: "\(.*\)".*/\1/'; }
ffmpeg -hide_banner -v error -y -i "$A" -af "loudnorm=I=-14:TP=-2.5:LRA=11:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true,alimiter=limit=${LIMIT:-0.83}:level=disabled,aresample=48000" -ar 48000 "${A%.wav}_norm.wav"
ffmpeg -hide_banner -v error -y -i "$V" -i "${A%.wav}_norm.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
ffmpeg -hide_banner -nostats -i "$OUT" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2
echo "wrote $OUT"
