#!/usr/bin/env python3
"""Check tracked files, optionally every reachable commit, for recordings."""

from argparse import ArgumentParser
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parent.parent
MEDIA = re.compile(
    r"(^|/)(local|dist|private)/|\.(m4[ab]|mp[34]|aac|og[ag]|opus|flac|wav|"
    r"aif[f]?|webm|mov|zip|local\.html|embedded\.html)$", re.I
)
EMBED = re.compile(rb"data\s*:\s*(audio|video)/[\w+.-]+[^,\s]{0,90},[a-z0-9+/]{12,}|[a-z0-9+/]{512,}={0,2}", re.I)


def git(*args):
    return subprocess.check_output(["git", *args], cwd=ROOT)


def inspect(history):
    entries = git("ls-files", "--stage", "-z").split(b"\x00")
    if history:
        for commit in git("rev-list", "--all").splitlines():
            entries.extend(git("ls-tree", "-r", "-z", commit).split(b"\x00"))
    files = set()
    problems = set()
    for entry in entries:
        if not entry:
            continue
        fields, name = entry.split(b"\t", 1)
        tag = fields.split()[1:]
        oid = tag[1] if tag[0] == b"blob" else tag[0]
        filename = name.decode(errors="replace")
        if MEDIA.search(filename):
            problems.add(filename)
        if oid in files:
            continue
        files.add(oid)
        data = git("cat-file", "blob", oid)
        if (b"\x00" in data or data.startswith((b"ID3", b"OggS", b"fLaC", b"RIFF"))
                or data[4:8] == b"ftyp" or EMBED.search(data)):
            problems.add(filename)
    if problems:
        raise SystemExit("Check for media or binary: " + ", ".join(sorted(problems)))
    print(f"{len(files)} tracked blobs checked. No audio, binary or embedded media found.")


if __name__ == "__main__":
    parser = ArgumentParser(description=__doc__)
    parser.add_argument("--history", action="store_true",
                        help="also check the history of every local ref")
    inspect(parser.parse_args().history)
