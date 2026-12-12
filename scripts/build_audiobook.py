"""Render the ear-first audiobook "Foundry by Ear" / 《听懂 Foundry》 to MP3 with Microsoft neural voices (edge-tts).

Scripts: content/audiobook/<id>.json, one per track, with "en" and "zh" segment lists:
  {"v": "n"|"l", "t": text}   narrator or learner line
  {"pause": seconds}            silence for the listener to answer
  {"chime": true}               soft two-note tone between sections

Voices: narrator en-US-AndrewNeural / zh-CN-YunxiNeural, learner en-US-AvaNeural / zh-CN-XiaoxiaoNeural.

Outputs (git-ignored, under the project folder):
  audiobook/en/NN-<id>-<slug>.mp3, audiobook/zh/NN-<id>-<slug>.mp3   tagged with title, album, track number
  audiobook/<lang>/playlist.m3u                                       play order
  audiobook/index.json                                                 tracks with minutes per language
A track is re-rendered only when its script changes (hash in audiobook/.cache/), unless --force.

Usage: python scripts/build_audiobook.py [--lang en|zh] [--only 00-00,01-02] [--force]
Requires: pip install edge-tts; ffmpeg and ffprobe on PATH.
"""
import argparse
import asyncio
import hashlib
import json
import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

import edge_tts

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "content" / "audiobook"
OUT = ROOT / "audiobook"
VOICES = {
    "en": {"n": ("en-US-AndrewNeural", "-4%"), "l": ("en-US-AvaNeural", "+0%")},
    "zh": {"n": ("zh-CN-YunxiNeural", "-4%"), "l": ("zh-CN-XiaoxiaoNeural", "+0%")},
}
ALBUM = {"en": "Foundry by Ear", "zh": "听懂 Foundry"}
GAP_SAME, GAP_SWITCH = 0.35, 0.6  # seconds between lines by the same / a different voice
RATE = 24000
SEM = asyncio.Semaphore(8)


def run(*args: str) -> None:
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", *args], check=True)


def duration(path: Path) -> float:
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
                       capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


async def tts(text: str, voice: str, rate: str, out: Path) -> None:
    async with SEM:
        for attempt in range(5):
            try:
                await edge_tts.Communicate(text, voice, rate=rate).save(str(out))
                if out.exists() and out.stat().st_size > 0:
                    return
            except Exception as err:  # network hiccups: retry with backoff
                if attempt == 4:
                    raise RuntimeError(f"TTS failed for {out.name}: {err}") from err
            await asyncio.sleep(2 ** attempt)


def silence(path: Path, seconds: float) -> Path:
    if not path.exists():
        run("-f", "lavfi", "-i", f"anullsrc=r={RATE}:cl=mono", "-t", f"{seconds:.2f}", "-ac", "1", "-ar", str(RATE), str(path))
    return path


def chime(path: Path) -> Path:
    if not path.exists():
        run("-f", "lavfi", "-i", f"sine=frequency=660:duration=0.22:sample_rate={RATE}",
            "-f", "lavfi", "-i", f"sine=frequency=880:duration=0.32:sample_rate={RATE}",
            "-filter_complex", "[0][1]concat=n=2:v=0:a=1,volume=0.18,afade=t=out:st=0.4:d=0.14[a]",
            "-map", "[a]", "-ac", "1", "-ar", str(RATE), str(path))
    return path


def slug(s: str) -> str:
    """File-name-safe title: keeps letters, digits and Chinese characters."""
    return re.sub(r"[^a-z0-9\u4e00-\u9fff]+", "-", s.lower()).strip("-")[:48]


async def render(track: dict, lang: str, tmp: Path, out: Path, n: int, total: int) -> float:
    segs = [s for s in track[lang] if "t" not in s or re.search(r"[0-9A-Za-z\u4e00-\u9fff]", s["t"])]  # drop punctuation-only lines
    speech = [(i, s) for i, s in enumerate(segs) if "t" in s]
    files = {i: tmp / f"{lang}-{i:04d}.mp3" for i, _ in speech}
    await asyncio.gather(*[tts(s["t"], *VOICES[lang][s.get("v", "n")], files[i]) for i, s in speech])
    listing, prev = [], None
    for i, s in enumerate(segs):
        if "t" in s:
            if prev is not None:
                listing.append(silence(tmp / f"g{GAP_SAME if prev == s.get('v') else GAP_SWITCH}.wav", GAP_SAME if prev == s.get("v") else GAP_SWITCH))
            wav = files[i].with_suffix(".wav")
            run("-i", str(files[i]), "-ar", str(RATE), "-ac", "1", str(wav))
            listing.append(wav); prev = s.get("v", "n")
        elif "pause" in s:
            listing.append(silence(tmp / f"p{float(s['pause']):.1f}.wav", float(s["pause"]))); prev = None
        elif s.get("chime"):
            listing += [silence(tmp / "c0.wav", 0.8), chime(tmp / "chime.wav"), silence(tmp / "c1.wav", 0.8)]; prev = None
    lst = tmp / f"{lang}.txt"
    lst.write_text("\n".join(f"file '{p.as_posix()}'" for p in listing), encoding="utf-8")
    title = f"{track['id']} {track['title'][lang]}"
    run("-f", "concat", "-safe", "0", "-i", str(lst), "-ac", "1", "-ar", str(RATE), "-b:a", "48k",
        "-metadata", f"title={title}", "-metadata", f"album={ALBUM[lang]}", "-metadata", "artist=Palantir Tutor",
        "-metadata", f"track={n}/{total}", "-metadata", "genre=Audiobook", str(out))
    return duration(out)


async def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--lang", choices=["en", "zh"])
    ap.add_argument("--only", help="comma-separated track ids, e.g. 00-00,01-02")
    ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    for tool in ("ffmpeg", "ffprobe"):
        if not shutil.which(tool):
            sys.exit(f"{tool} not found on PATH")
    tracks = sorted((json.loads(p.read_text(encoding="utf-8")) for p in SRC.glob("*.json")), key=lambda t: t["order"])
    only = set(a.only.split(",")) if a.only else None
    langs = [a.lang] if a.lang else ["en", "zh"]
    cache = OUT / ".cache"; cache.mkdir(parents=True, exist_ok=True)
    index_path = OUT / "index.json"
    index = json.loads(index_path.read_text(encoding="utf-8")) if index_path.exists() else {}
    total = max(63, max((t["order"] for t in tracks), default=0))
    for lang in langs:
        (OUT / lang).mkdir(parents=True, exist_ok=True)
        for t in tracks:
            n = t["order"]
            if only and t["id"] not in only:
                continue
            name = f"{n:02d}-{t['id']}-{slug(t['title'][lang])}.mp3"
            out = OUT / lang / name
            h = hashlib.sha1(json.dumps([t[lang], t["title"], n, VOICES[lang]], ensure_ascii=False).encode()).hexdigest()
            stamp = cache / f"{t['id']}.{lang}.sha1"
            if out.exists() and stamp.exists() and stamp.read_text() == h and not a.force:
                continue
            for old in (OUT / lang).glob(f"*-{t['id']}-*.mp3"):
                old.unlink()
            with tempfile.TemporaryDirectory() as d:
                secs = await render(t, lang, Path(d), out, n, total)
            stamp.write_text(h)
            index.setdefault(t["id"], {"order": t["order"], "kind": t["kind"], "part": t["part"], "title": t["title"]})
            index[t["id"]].update({"title": t["title"], f"{lang}_file": f"{lang}/{name}", f"{lang}_min": round(secs / 60, 1)})
            print(f"{lang} {name}: {secs / 60:.1f} min", flush=True)
            index_path.write_text(json.dumps(index, ensure_ascii=False, indent=1), encoding="utf-8")
        files = sorted((OUT / lang).glob("*.mp3"))
        (OUT / lang / "playlist.m3u").write_text("#EXTM3U\n" + "\n".join(f.name for f in files) + "\n", encoding="utf-8")
    for t in tracks:  # rebuild the index from the files on disk, so it is complete after partial runs
        entry = {"order": t["order"], "kind": t["kind"], "part": t["part"], "title": t["title"], "covers": t.get("covers", [])}
        for lang in ("en", "zh"):
            hit = sorted((OUT / lang).glob(f"{t['order']:02d}-{t['id']}-*.mp3")) if (OUT / lang).exists() else []
            if hit:
                entry.update({f"{lang}_file": f"{lang}/{hit[0].name}", f"{lang}_min": round(duration(hit[0]) / 60, 1)})
        index[t["id"]] = entry
    index_path.write_text(json.dumps(dict(sorted(index.items(), key=lambda kv: kv[1]["order"])), ensure_ascii=False, indent=1), encoding="utf-8")
    mins = {l: round(sum(v.get(f"{l}_min", 0) for v in index.values()) / 60, 1) for l in ("en", "zh")}
    print(f"total hours: {mins}")


if __name__ == "__main__":
    asyncio.run(main())
