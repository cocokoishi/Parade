#!/usr/bin/env bash
# Local conversion only. Drop the resulting file next to the HTML in local/.
set -euo pipefail
root="$(cd -- "$(dirname -- "$0")/.." && pwd)"
if (( $# == 0 )); then
  shopt -s nullglob
  set -- "$root"/*.[mM]4[aA]
fi
if (( $# != 1 )) || [[ ! -f "$1" ]]; then
  printf 'Usage: %s [path/to/your-recording.m4a]\n' "$0" >&2
  exit 2
fi
umask 077
mkdir -p "$root/local"
out="$root/local/parade.mp3"
tmp="$(mktemp "$root/local/audio.XXXXXXXX")"
trap 'rm -f -- "$tmp"' EXIT
ffmpeg -nostdin -hide_banner -loglevel error -xerror -y -i "$1" -map 0:a:0 \
  -vn -map_metadata -1 -map_chapters -1 -c:a libmp3lame -b:a 320k -ar 44100 \
  -ac 2 -write_xing 1 -f mp3 "$tmp"
ffmpeg -nostdin -hide_banner -loglevel error -xerror -i "$tmp" -f null -
mv -- "$tmp" "$out"
printf 'Ready: %s\n' "$out"

if command -v node >/dev/null 2>&1; then node "$root/tools/prepare-sync.mjs"; fi
