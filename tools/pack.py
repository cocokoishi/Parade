#!/usr/bin/env python3
"""Build a one-file viewer. Audio is opt-in, only in the ignored local folder."""

from argparse import ArgumentParser
from base64 import b64encode
import json
import os
from pathlib import Path
import re
import subprocess
from tempfile import NamedTemporaryFile

ROOT = Path(__file__).resolve().parent.parent


def read(name):
    return (ROOT / name).read_text(encoding="utf-8")


def inline(script):
    source = read(script[1])
    if "</script" in source.lower():
        raise ValueError(f"Unexpected script terminator in {script[1]}")
    return f'<script>\n{source}\n</script>'


def checked_response(path):
    """Only allow two numeric data assignments inside the private page."""
    lanes, hits = path.read_text(encoding="ascii").splitlines()
    if not re.fullmatch(r'window\.PARADE_RESPONSE="[a-zA-Z0-9+/=]+";', lanes):
        raise ValueError("Unexpected analysis data")
    match = re.fullmatch(r'window\.PARADE_HITS=(\{.*\});', hits)
    tracks = json.loads(match[1]) if match else {}
    if set(tracks) != {"low", "mid", "high", "extra", "accent"}:
        raise ValueError("Missing attack data")
    for track in tracks.values():
        if not isinstance(track, list):
            raise ValueError("Expected an attack list")
        last = -1
        for hit in track:
            if (set(hit) != {"time", "strength"} or
                    any(type(x) not in (int, float) for x in hit.values()) or
                    not 0 <= hit["time"] < 86400 or not last < hit["time"] or
                    not 0 <= hit["strength"] <= 1):
                raise ValueError("Invalid attack data")
            last = hit["time"]
    return lanes + "\nwindow.PARADE_HITS=" + json.dumps(tracks, separators=(",", ":")) + ";\n"


def build(private=False, standalone=False):
    if private and standalone:
        raise ValueError("A tracked build must never contain a recording")
    page = read("index.html")
    page = page.replace('<link rel="stylesheet" href="style.css">',
                        f'<style>\n{read("style.css")}\n</style>')
    page = re.sub(r'<script src="(src/[a-z]+\.js)"></script>', inline, page)
    if '<script src=' in page or 'rel="stylesheet"' in page:
        raise ValueError("Unresolved local resource")
    target = ROOT / ("local/Parade.local.html" if private else "dist/Parade.html")
    if standalone:
        target = ROOT / "Parade.html"
    target.parent.mkdir(exist_ok=True)
    if target.parent.resolve() != target.parent:
        raise ValueError("Refusing to write into a symlinked directory")
    reference = '<audio id="soundtrack" preload="metadata"'
    if page.count(reference) != 1:
        raise ValueError("Unexpected audio markup")
    if private:
        track = ROOT / "local/parade.mp3"
        if not track.is_file():
            raise SystemExit("First run tools/prepare-audio.sh with your local recording.")
        response = ROOT / "local/response.js"
        prepare = ROOT / "tools/prepare-sync.mjs"
        algorithms = (ROOT / "cinema/analysis.mjs", ROOT / "cinema/performance.mjs")
        if not response.is_file() or any(f.stat().st_mtime > response.stat().st_mtime
                                        for f in (track, prepare, *algorithms)):
            subprocess.run(["node", str(prepare)], check=True)
        measurements = checked_response(response)
        page = page.replace(reference, f'<script>{measurements}</script>\n    ' + reference)
        data = b64encode(track.read_bytes()).decode("ascii")
        page = page.replace(reference, reference + f' src="data:audio/mpeg;base64,{data}"')
    else:
        page = page.replace(reference, reference + ' data-online')
        if re.search(r'data:audio/|;base64,', page, re.I):
            raise ValueError("Audio or embedded binary data in the public build")
    with NamedTemporaryFile(mode="w", dir=target.parent, delete=False,
                            encoding="utf-8", prefix="build-") as tmp:
        tmp.write(page)
    os.replace(tmp.name, target)
    if not private:
        target.chmod(0o644)
    print(f"{target.relative_to(ROOT)}  {target.stat().st_size:,} bytes")
    return target


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    outputs = parser.add_mutually_exclusive_group()
    outputs.add_argument("--with-audio", action="store_true",
                         help="make only a private copy with your local MP3")
    outputs.add_argument("--standalone", action="store_true",
                         help="refresh the tracked, audio-free Parade.html")
    args = parser.parse_args()
    build(args.with_audio, args.standalone)
