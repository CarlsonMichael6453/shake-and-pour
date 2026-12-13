"""Resize the Shaker Tap brand art into the public icons and tip-jar image.

Source files live in scripts/brand/. Run from the repo root:

    python3 scripts/make_icons.py
"""

import shutil
import subprocess
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
BRAND = ROOT / "scripts" / "brand"
ICONS = ROOT / "public" / "icons"
IMAGES = ROOT / "public" / "images"


def save_png(image: Image.Image, path: Path, quantize: bool) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, "PNG", optimize=True)
    # Photographic icons stay crisp and much smaller with a careful palette.
    if quantize and shutil.which("pngquant"):
        subprocess.run(
            [
                "pngquant",
                "--quality=70-92",
                "--speed",
                "1",
                "--force",
                "--output",
                str(path),
                str(path),
            ],
            check=True,
        )


def main() -> None:
    icon = Image.open(BRAND / "app-icon-1024.png").convert("RGB")
    ICONS.mkdir(parents=True, exist_ok=True)
    for size, name in [
        (512, "icon-512.png"),
        (192, "icon-192.png"),
        (180, "apple-touch-icon.png"),
        (32, "favicon-32x32.png"),
        (16, "favicon-16x16.png"),
    ]:
        save_png(icon.resize((size, size), Image.Resampling.LANCZOS), ICONS / name, quantize=size >= 180)

    # Maskable icons are clipped to a circle. Keep the shaker inside the
    # center safe zone; the artwork is already on black, so the pad disappears.
    mask = Image.new("RGB", (512, 512), (0, 0, 0))
    inner = icon.resize((410, 410), Image.Resampling.LANCZOS)
    mask.paste(inner, ((512 - 410) // 2, (512 - 410) // 2))
    save_png(mask, ICONS / "icon-maskable-512.png", quantize=True)

    tip = Image.open(BRAND / "tip-jar-coins-1024.png").convert("RGB")
    tip = tip.resize((512, 512), Image.Resampling.LANCZOS)
    save_png(tip, IMAGES / "tip-jar.png", quantize=True)
    print("wrote icons to", ICONS)
    print("wrote", IMAGES / "tip-jar.png")


if __name__ == "__main__":
    main()
