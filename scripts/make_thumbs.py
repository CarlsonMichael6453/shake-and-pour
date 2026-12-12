#!/usr/bin/env python3
"""Make the small photos the drink lists use.

The full photos are 1024 pixels square and about 100 KB each. A list of 150 of
them is roughly 15 MB to scroll through, which hurts on phone data. This writes
a 480 pixel copy of each drink's first photo into public/images/thumbs/.

Run it after adding or changing a drink photo:
    python3 scripts/make_thumbs.py
Needs Pillow (pip install pillow).
"""

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "public" / "images" / "drinks"
TARGET = ROOT / "public" / "images" / "thumbs"
SIZE = 480
QUALITY = 74


def main() -> None:
    TARGET.mkdir(parents=True, exist_ok=True)
    wanted = set()
    total = 0
    for photo in sorted(SOURCE.glob("*-1.jpg")):
        out = TARGET / photo.name
        wanted.add(out.name)
        with Image.open(photo) as image:
            small = image.convert("RGB").resize((SIZE, SIZE), Image.LANCZOS)
            small.save(out, "JPEG", quality=QUALITY, optimize=True, progressive=True)
        total += out.stat().st_size
    # Drop thumbnails whose drink photo is gone.
    for stale in TARGET.glob("*.jpg"):
        if stale.name not in wanted:
            stale.unlink()
    print(f"{len(wanted)} thumbnails, {total / 1_000_000:.1f} MB in total")


if __name__ == "__main__":
    main()
