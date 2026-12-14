#!/usr/bin/env python3
"""
Scan media/<category>/ and write data/media.js, which the site reads.

Usage
-----
    python tools/build_media.py                # optimize new files + rebuild manifest
    python tools/build_media.py --no-optimize  # only rebuild the manifest

What "optimize" does (only to files that need it):
  * .heic/.heif photos      -> .jpg           (needs: pip install pillow-heif)
  * big photos (>2000px)    -> resized to 1800px, re-saved as high-quality JPEG
  * .mov/.m4v videos        -> web-friendly .mp4 (H.264)   (needs: ffmpeg)
  * videos without a poster -> poster frame saved in media/_posters/ (needs: ffmpeg)
Originals of converted videos/photos are moved to media/_originals/ (git-ignored).

Also listed on the site: .pdf documents and .glb/.gltf 3D models.

Folders: every sub-folder of media/ is a category (cansat, capstone, ...).
Folders starting with "_" are ignored. Captions live in media/captions.json,
keyed by "<category>/<filename-without-extension>".
"""
import json
import shutil
import subprocess
import sys
from pathlib import Path

try:
    from PIL import Image, ImageOps
except ImportError:  # pragma: no cover
    Image = None

ROOT = Path(__file__).resolve().parent.parent
MEDIA = ROOT / "media"
OUT = ROOT / "data" / "media.js"
CAPTIONS = MEDIA / "captions.json"

IMG = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"}
HEIC = {".heic", ".heif"}
VID = {".mp4", ".webm"}
PDF = {".pdf"}
MODEL = {".glb", ".gltf"}
CONVERT_VID = {".mov", ".m4v", ".avi", ".mkv"}

MAX_SIDE = 2000      # photos larger than this get resized
TARGET_SIDE = 1800
HAVE_FFMPEG = shutil.which("ffmpeg") is not None


def log(msg):
    print(f"  {msg}")


def archive(path: Path):
    dest_dir = MEDIA / "_originals" / path.parent.name
    dest_dir.mkdir(parents=True, exist_ok=True)
    shutil.move(str(path), str(dest_dir / path.name))


def optimize_images(files):
    if Image is None:
        log("Pillow not installed - skipping photo optimization (pip install pillow)")
        return
    try:
        import pillow_heif
        pillow_heif.register_heif_opener()
        heic_ok = True
    except ImportError:
        heic_ok = False

    for f in files:
        ext = f.suffix.lower()
        if ext in HEIC:
            if not heic_ok:
                log(f"{f.name}: HEIC needs 'pip install pillow-heif' - skipped")
                continue
            target = f.with_suffix(".jpg")
            with Image.open(f) as im:
                im = ImageOps.exif_transpose(im).convert("RGB")
                im.thumbnail((TARGET_SIDE, TARGET_SIDE), Image.LANCZOS)
                im.save(target, "JPEG", quality=84, optimize=True, progressive=True)
            archive(f)
            log(f"{f.name} -> {target.name}")
        elif ext in {".jpg", ".jpeg", ".png", ".webp"}:
            try:
                with Image.open(f) as im:
                    big = max(im.size) > MAX_SIDE
                    if not big:
                        continue
                    im = ImageOps.exif_transpose(im)
                    im.thumbnail((TARGET_SIDE, TARGET_SIDE), Image.LANCZOS)
                    if ext in {".jpg", ".jpeg"}:
                        im.convert("RGB").save(f, "JPEG", quality=84, optimize=True, progressive=True)
                    elif ext == ".png":
                        im.save(f, "PNG", optimize=True)
                    else:
                        im.save(f, "WEBP", quality=84)
                log(f"{f.name}: resized to {TARGET_SIDE}px")
            except Exception as e:  # corrupt / unsupported file
                log(f"{f.name}: could not optimize ({e})")


def optimize_videos(files):
    if not HAVE_FFMPEG:
        if any(f.suffix.lower() in CONVERT_VID for f in files):
            log("ffmpeg not found - .mov files can't be converted (install ffmpeg)")
        return
    for f in files:
        if f.suffix.lower() not in CONVERT_VID:
            continue
        target = f.with_suffix(".mp4")
        cmd = ["ffmpeg", "-v", "error", "-y", "-i", str(f),
               "-c:v", "libx264", "-preset", "veryfast", "-crf", "24",
               "-vf", "scale='min(1280,iw)':-2", "-pix_fmt", "yuv420p",
               "-c:a", "aac", "-b:a", "128k", "-movflags", "+faststart", str(target)]
        if subprocess.run(cmd).returncode == 0:
            archive(f)
            log(f"{f.name} -> {target.name}")
        else:
            log(f"{f.name}: conversion failed")


def ensure_posters(videos):
    posters = MEDIA / "_posters"
    posters.mkdir(exist_ok=True)
    for v in videos:
        p = posters / f"{v.stem}.jpg"
        if p.exists() or not HAVE_FFMPEG:
            continue
        cmd = ["ffmpeg", "-v", "error", "-y", "-ss", "1", "-i", str(v),
               "-frames:v", "1", "-vf", "scale=720:-2", "-q:v", "3", str(p)]
        if subprocess.run(cmd).returncode != 0:  # clip shorter than 1s
            cmd[cmd.index("-ss") + 1] = "0"
            subprocess.run(cmd)


def probe_video(path: Path):
    if shutil.which("ffprobe") is None:
        return None, None
    try:
        out = subprocess.run(
            ["ffprobe", "-v", "error", "-select_streams", "v:0",
             "-show_entries", "stream=width,height", "-of", "csv=p=0", str(path)],
            capture_output=True, text=True, check=True).stdout.strip()
        w, h = out.split(",")[:2]
        return int(w), int(h)
    except Exception:
        return None, None


def pretty(stem: str) -> str:
    s = stem.replace("_", " ").replace("-", " ").strip()
    return s[:1].upper() + s[1:]


def main():
    optimize = "--no-optimize" not in sys.argv
    if not MEDIA.exists():
        print("No media/ folder found.")
        return 1

    cats = sorted(d for d in MEDIA.iterdir() if d.is_dir() and not d.name.startswith(("_", ".")))

    if optimize:
        print("Optimizing new media...")
        for c in cats:
            files = sorted(p for p in c.iterdir() if p.is_file())
            optimize_images(files)
            optimize_videos(files)
        for c in cats:
            ensure_posters([p for p in c.iterdir() if p.suffix.lower() in VID])

    captions = {}
    if CAPTIONS.exists():
        captions = json.loads(CAPTIONS.read_text(encoding="utf-8"))

    items = []
    for c in cats:
        for f in sorted(p for p in c.iterdir() if p.is_file()):
            ext = f.suffix.lower()
            if ext in IMG:
                kind = "image"
            elif ext in VID:
                kind = "video"
            elif ext in PDF:
                kind = "pdf"
            elif ext in MODEL:
                kind = "model"
            else:
                continue

            key = f"{c.name}/{f.stem}"
            meta = captions.get(key, {})
            w = h = None
            poster = None

            if kind == "image" and Image is not None:
                try:
                    with Image.open(f) as im:
                        w, h = im.size
                except Exception:
                    pass
            elif kind == "video":
                w, h = probe_video(f)
                pp = MEDIA / "_posters" / f"{f.stem}.jpg"
                if pp.exists():
                    poster = pp.relative_to(ROOT).as_posix()
                    if w is None and Image is not None:
                        try:
                            with Image.open(pp) as im:
                                w, h = im.size
                        except Exception:
                            pass

            items.append({
                "id": key,
                "src": f.relative_to(ROOT).as_posix(),
                "type": kind,
                "category": c.name,
                "title": meta.get("title") or pretty(f.stem),
                "caption": meta.get("caption", ""),
                "alt": meta.get("alt") or meta.get("title") or pretty(f.stem),
                "featured": bool(meta.get("featured", False)),
                "order": meta.get("order", 1000),
                "w": w, "h": h, "poster": poster,
            })

    items.sort(key=lambda i: (i["category"], i["order"], i["src"]))
    for i in items:
        i.pop("order")

    OUT.parent.mkdir(exist_ok=True)
    OUT.write_text(
        "// AUTO-GENERATED by tools/build_media.py - do not edit by hand.\n"
        "// Add files to media/<category>/ and (optionally) captions to media/captions.json.\n"
        "window.MEDIA = " + json.dumps(items, indent=2, ensure_ascii=False) + ";\n",
        encoding="utf-8")

    counts = {k: sum(i["type"] == k for i in items) for k in ("image", "video", "pdf", "model")}
    print(f"Wrote {OUT.relative_to(ROOT)} - {len(items)} items "
          f"({counts['image']} photos, {counts['video']} videos, "
          f"{counts['pdf']} PDFs, {counts['model']} 3D models)")
    return 0


if __name__ == "__main__":
    sys.exit(main())