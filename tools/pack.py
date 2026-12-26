#!/usr/bin/env python3
"""Build a one-file viewer. Audio is opt-in, only in the ignored local folder."""

from argparse import ArgumentParser
from base64 import b64encode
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


def build(private=False, standalone=False, screening=False, preview=False):
    private = private or screening or preview
    film = None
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
    if screening or preview:
        stem = "Parade.preview" if preview else "Parade.screening"
        target = ROOT / "local" / (stem + ".html")
        film = target.with_suffix(".mp4")
        if not film.is_file():
            raise SystemExit("Render and assemble a private screening copy first.")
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
        algorithm = ROOT / "cinema/analysis.mjs"
        if not response.is_file() or any(f.stat().st_mtime > response.stat().st_mtime
                                        for f in (track, prepare, algorithm)):
            subprocess.run(["node", str(prepare)], check=True)
        measurements = response.read_text(encoding="ascii")
        if not re.fullmatch(r'window\.PARADE_RESPONSE="[a-zA-Z0-9+/=]+";\s*', measurements):
            raise ValueError("Unexpected analysis data")
        page = page.replace(reference, f'<script>{measurements}</script>\n    ' + reference)
        if film:
            art = film.with_suffix(".jpg")
            poster = b64encode(art.read_bytes()).decode("ascii")
            portrait = ROOT / "local/frames-900x1950/poster.jpg"
            source = ""
            if portrait.is_file():
                image = b64encode(portrait.read_bytes()).decode("ascii")
                source = f'<source media="(max-aspect-ratio: 4/5)" srcset="data:image/jpeg;base64,{image}">'
            player = (f'<picture>{source}<img id="print-art" alt="" src="data:image/jpeg;base64,{poster}"></picture>\n'
                      '<video id="soundtrack" preload="metadata" playsinline data-print></video>\n'
                      '<!-- screening-data -->\n'
                      f'<script>\n{read("src/screening.js")}\n</script>')
            page = page.replace(reference + "></audio>", player)
        else:
            data = b64encode(track.read_bytes()).decode("ascii")
            page = page.replace(reference, reference + f' src="data:audio/mpeg;base64,{data}"')
    else:
        page = page.replace(reference, reference + ' data-online')
        if re.search(r'data:audio/|;base64,', page, re.I):
            raise ValueError("Audio or embedded binary data in the public build")
    with NamedTemporaryFile(mode="w", dir=target.parent, delete=False,
                            encoding="utf-8", prefix="build-") as tmp:
        if film:
            start, end = page.split("<!-- screening-data -->")
            tmp.write(start)
            with film.open("rb") as reader:
                while data := reader.read(3 * 512 * 1024):
                    tmp.write('<script type="application/octet-stream" data-part>')
                    tmp.write(b64encode(data).decode("ascii"))
                    tmp.write('</script>\n')
            tmp.write(end)
        else:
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
    outputs.add_argument("--screening", action="store_true",
                         help="bundle the local pre-rendered movie and the live projector")
    outputs.add_argument("--preview", action="store_true",
                         help="package a short local test clip")
    args = parser.parse_args()
    build(args.with_audio, args.standalone, args.screening, args.preview)
