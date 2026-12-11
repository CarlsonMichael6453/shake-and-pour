"""Draw the Shake & Pour app icons. A coupe glass on espresso, no text."""

from pathlib import Path

from PIL import Image, ImageDraw

OUT = Path(__file__).resolve().parents[1] / "public" / "icons"
OUT.mkdir(parents=True, exist_ok=True)

ESPRESSO = (20, 14, 10)
WALNUT = (42, 27, 18)
GOLD = (230, 176, 92)
CREAM = (244, 232, 214)
AMBER = (224, 138, 46)
CITRUS = (242, 164, 54)
LEAF = (214, 196, 92)


def draw_mark(size: int, padding: float) -> Image.Image:
    image = Image.new("RGB", (size, size), ESPRESSO)
    draw = ImageDraw.Draw(image)
    inset = int(size * padding)
    radius = int(size * 0.22)
    draw.rounded_rectangle(
        [inset, inset, size - 1 - inset, size - 1 - inset],
        radius=radius,
        fill=WALNUT,
        outline=GOLD,
        width=max(2, size // 48),
    )

    cx = size // 2
    cy = int(size * 0.56)
    bowl_w = int(size * 0.42)
    bowl_h = int(size * 0.16)
    stem_top = cy + int(bowl_h * 0.02)
    # Bowl
    draw.pieslice(
        [cx - bowl_w // 2, cy - bowl_h, cx + bowl_w // 2, cy + bowl_h],
        start=200,
        end=340,
        fill=CREAM,
    )
    # Liquid, slightly inside the bowl
    shrink = int(size * 0.025)
    draw.pieslice(
        [
            cx - bowl_w // 2 + shrink,
            cy - bowl_h + shrink,
            cx + bowl_w // 2 - shrink,
            cy + bowl_h - shrink // 2,
        ],
        start=205,
        end=335,
        fill=AMBER,
    )
    # Stem
    stem_w = max(3, size // 36)
    stem_h = int(size * 0.14)
    draw.rectangle(
        [cx - stem_w // 2, stem_top, cx + stem_w // 2, stem_top + stem_h],
        fill=CREAM,
    )
    # Foot
    foot_w = int(size * 0.2)
    foot_h = max(4, size // 28)
    foot_y = stem_top + stem_h - foot_h // 2
    draw.rounded_rectangle(
        [cx - foot_w // 2, foot_y, cx + foot_w // 2, foot_y + foot_h],
        radius=foot_h // 2,
        fill=CREAM,
    )
    # Citrus wheel, upper right of the bowl
    citrus_r = int(size * 0.075)
    citrus_c = (cx + int(size * 0.2), cy - int(size * 0.16))
    draw.ellipse(
        [
            citrus_c[0] - citrus_r,
            citrus_c[1] - citrus_r,
            citrus_c[0] + citrus_r,
            citrus_c[1] + citrus_r,
        ],
        fill=CITRUS,
        outline=GOLD,
        width=max(1, size // 128),
    )
    draw.ellipse(
        [
            citrus_c[0] - citrus_r // 3,
            citrus_c[1] - citrus_r // 3,
            citrus_c[0] + citrus_r // 3,
            citrus_c[1] + citrus_r // 3,
        ],
        fill=LEAF,
    )
    return image


def main() -> None:
    draw_mark(512, 0.04).save(OUT / "icon-512.png", optimize=True)
    draw_mark(192, 0.04).save(OUT / "icon-192.png", optimize=True)
    draw_mark(180, 0.02).save(OUT / "apple-touch-icon.png", optimize=True)
    # Maskable icons need the mark inside the safe center.
    draw_mark(512, 0.16).save(OUT / "icon-maskable-512.png", optimize=True)
    draw_mark(32, 0.02).resize((32, 32), Image.Resampling.LANCZOS).save(OUT / "favicon-32.png")
    print("wrote icons to", OUT)


if __name__ == "__main__":
    main()
