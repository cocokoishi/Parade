#!/usr/bin/env python3
"""Mux exact presentation timestamps from local Three.js readbacks and local audio."""

from argparse import ArgumentParser
import json
from pathlib import Path
import re
import shutil
import subprocess
from tempfile import TemporaryDirectory

ROOT = Path(__file__).resolve().parent.parent
LOCAL = ROOT / "local"


def probe(path, *extra):
    command = ["ffprobe", "-v", "error", "-of", "json", *extra, str(path)]
    return json.loads(subprocess.check_output(command))


def assemble(size, audio, preview):
    if not re.fullmatch(r"[0-9]+x[0-9]+(-aa)?", size):
        raise ValueError("Specify the name of a local frame size, e.g. 1920x1080")
    frames = LOCAL / ("frames-" + size)
    if LOCAL.resolve() != LOCAL or frames.resolve() != frames:
        raise ValueError("Cannot export through a symlink")
    config = json.loads((frames / "print.json").read_text(encoding="utf-8"))
    stamps = sorted(int(p.stem) for p in frames.glob("*.jpg") if p.stem.isdigit())
    if not stamps or stamps[0] != 0:
        raise ValueError("The first frame is missing")
    end = config["end"]
    if preview:
        end = min(end, round(1e6 * preview))
        stamps = [t for t in stamps if t < end]
    if not set(t for t in config["edits"] if t < end).issubset(stamps):
        raise ValueError("A shot is missing. Complete the first rendering pass.")
    if max(b - a for a, b in zip(stamps, stamps[1:] + [end])) > 600000:
        raise ValueError("Gap exceeds one beat. Complete the first rendering pass.")
    if not audio:
        sources = [p for p in ROOT.iterdir() if p.suffix.lower() == ".m4a"]
        audio = sources[0] if len(sources) == 1 else LOCAL / "parade.mp3"
    # ffconcat reports one timebase tick for the final image. Close out
    # the held frame at the exact end, even for a short test extract.
    images = list(stamps)
    if end - stamps[-1] > 250:
        images.append(stamps[-1])
        stamps.append(end-250)
    source = Path(audio).resolve(strict=True)
    info = probe(source, "-select_streams", "a:0", "-show_entries",
                 "stream=codec_name,duration,start_time")["streams"][0]
    if abs(float(info["duration"]) - config["end"] / 1e6) > 0.7:
        raise ValueError("This recording has a different running time")
    # The supplied M4A is already AAC. Keep those packets intact, with their
    # original encoder delay. Other audio containers can use a local encode.
    audio_options = (["-c:a", "copy"] if info["codec_name"] == "aac"
                     else ["-c:a", "aac", "-b:a", "288k"])
    target = LOCAL / ("Parade.preview.mp4" if preview else "Parade.screening.mp4")
    with TemporaryDirectory(dir=LOCAL) as tmp:
        program = Path(tmp) / "edit.ffconcat"
        movie = Path(tmp) / "screening.mp4"
        with program.open("w", encoding="ascii") as f:
            f.write("ffconcat version 1.0\n")
            for t, b, image in zip(stamps, stamps[1:] + [end], images):
                f.write(f"file '../{frames.name}/{image:09d}.jpg'\n")
                # Millisecond, half-millisecond and quarter-millisecond cuts.
                f.write("option framerate 4000\n")
                f.write(f"duration {(b-t)/1e6:.6f}\n")
        cmd = [
            "ffmpeg", "-nostdin", "-v", "error", "-xerror", "-f", "concat", "-safe", "0",
            "-i", str(program), "-i", str(source), "-map", "0:v:0", "-map", "1:a:0",
            "-map_metadata", "-1", "-map_chapters", "-1", "-t", f"{end/1e6:.6f}",
            "-vf", "scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p",
            "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
            "-fps_mode", "vfr", "-enc_time_base:v", "1:4000", "-video_track_timescale", "4000",
            # The demuxer uses 4000 ticks per second for precision. Signal a
            # reasonable nominal rate to x264, keeping the original MP4 PTS.
            "-c:v", "libx264", "-threads", "2", "-preset", "medium", "-crf", "20",
            "-x264-params", "fps=24/1:force-cfr=1", "-bf", "0",
            "-g", "32", *audio_options, "-movflags", "+faststart", str(movie)
        ]
        subprocess.run(cmd, check=True)
        video = probe(movie, "-select_streams", "v:0", "-show_entries", "packet=pts_time")
        actual = sorted(round(float(p["pts_time"])*1e6) for p in video["packets"])
        if actual != stamps:
            raise ValueError("Encoded timestamps do not match the 3D renders")
        streams = probe(movie, "-show_entries", "stream=codec_type,duration,start_time,width,height")
        for item in streams["streams"]:
            if abs(float(item["start_time"])) > 0.001:
                raise ValueError("Unexpected stream offset")
            if item["codec_type"] == "video":
                if abs(float(item["duration"]) - end/1e6) > .001:
                    raise ValueError("Unexpected picture duration")
                if [item["width"], item["height"]] != [config["width"], config["height"]]:
                    raise ValueError("Encoded size changed")
            elif abs(float(item["duration"]) - end/1e6) > 0.05:
                raise ValueError("Audio duration changed")
        movie.chmod(0o600)
        poster = Path(tmp) / "poster.jpg"
        shutil.copyfile(frames / "poster.jpg", poster)
        poster.chmod(0o600)
        poster.replace(target.with_suffix(".jpg"))
        movie.replace(target)
    print(f"{target.name}  {len(stamps)} verified frames, {end/1e6:.3f} s, {target.stat().st_size:,} bytes")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--size", default="1920x1080")
    parser.add_argument("--audio", type=Path, help="Path to the matching local recording")
    parser.add_argument("--preview", type=float, help="Export a shorter local test clip")
    args = parser.parse_args()
    assemble(args.size, args.audio, args.preview)
