"""Publish rendered media to Cloudflare R2 so the app can stream it from NEXT_PUBLIC_MEDIA_BASE.

Uploads
  public/audio/<id>.<lang>.mp3  ->  audio/<id>.<lang>.mp3
  public/shots/**               ->  shots/**        (with --shots; only needed if you stop shipping shots in the repo)
  video-out/<id>.<lang>.mp4     ->  video/<id>.<lang>.mp4   (when videos exist)

Usage:
  python scripts/publish_media.py --dry-run
  python scripts/publish_media.py --skip-existing
  python scripts/publish_media.py --bucket my-bucket --shots
Requires: Node (npx wrangler) logged in with access to the bucket (npx wrangler login).
Bucket defaults to $R2_BUCKET or "palantirtutor-media". Then set NEXT_PUBLIC_MEDIA_BASE to the bucket's public URL.
"""
import argparse
import json
import os
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MANIFEST = ROOT / "video-out" / ".published.json"
TYPES = {".mp3": "audio/mpeg", ".mp4": "video/mp4", ".vtt": "text/vtt", ".png": "image/png", ".jpg": "image/jpeg",
         ".jpeg": "image/jpeg", ".gif": "image/gif", ".webp": "image/webp", ".svg": "image/svg+xml"}


def plan(with_shots: bool) -> list:
    items = []
    for f in sorted((ROOT / "public" / "audio").glob("*.mp3")):
        items.append((f, f"audio/{f.name}"))
    for f in sorted((ROOT / "video-out").glob("*.mp4")) if (ROOT / "video-out").exists() else []:
        items.append((f, f"video/{f.name}"))
    if with_shots:
        base = ROOT / "public" / "shots"
        for f in sorted(base.rglob("*")) if base.exists() else []:
            if f.is_file():
                items.append((f, "shots/" + f.relative_to(base).as_posix()))
    return items


def upload(bucket: str, src: Path, key: str) -> None:
    ctype = TYPES.get(src.suffix.lower(), "application/octet-stream")
    cmd = ["npx", "wrangler", "r2", "object", "put", f"{bucket}/{key}", "--file", str(src),
           "--content-type", ctype, "--cache-control", "public, max-age=31536000", "--remote"]
    subprocess.run(cmd, check=True, shell=(os.name == "nt"))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--bucket", default=os.environ.get("R2_BUCKET", "palantirtutor-media"))
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--skip-existing", action="store_true", help="skip files already uploaded with the same size and mtime")
    ap.add_argument("--shots", action="store_true", help="also upload public/shots/")
    a = ap.parse_args()
    done = json.loads(MANIFEST.read_text(encoding="utf-8")) if MANIFEST.exists() else {}
    items = plan(a.shots)
    if not items:
        sys.exit("nothing to publish: render audio first (python scripts/build_audio.py)")
    for src, key in items:
        stamp = f"{src.stat().st_size}:{int(src.stat().st_mtime)}"
        if a.skip_existing and done.get(key) == stamp:
            continue
        print(f"{'would upload' if a.dry_run else 'upload'} {key} ({src.stat().st_size / 1048576:.1f} MB)", flush=True)
        if a.dry_run:
            continue
        upload(a.bucket, src, key)
        done[key] = stamp
        MANIFEST.parent.mkdir(parents=True, exist_ok=True)
        MANIFEST.write_text(json.dumps(done, indent=1), encoding="utf-8")


if __name__ == "__main__":
    main()
