"""Merge the source drink list with bartender recipes into src/data/catalog.json."""

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(Path(__file__).resolve().parent))

from cabinet import CABINET  # noqa: E402
from recipes_a import R as RA  # noqa: E402
from recipes_b import R as RB  # noqa: E402
from recipes_c import R as RC  # noqa: E402

SOURCE = Path(__file__).resolve().parent / "drinks-source.json"
OUT = ROOT / "src" / "data" / "catalog.json"

METHODS = {"Shaken", "Stirred", "Built", "Muddled", "Blended", "Layered", "Swizzled"}
DIFFICULTIES = {"Easy", "Medium", "Pro"}
TAGS = {
    "Citrus",
    "Bitter",
    "Sweet",
    "Smoky",
    "Refreshing",
    "Spirit-Forward",
    "Herbal",
    "Creamy",
    "Tropical",
    "Savory",
    "Sparkling",
    "Coffee",
    "Fruity",
    "Floral",
    "Minty",
    "Nutty",
    "Spicy",
    "Tart",
    "Boozy",
    "Low-ABV",
}
FAMILIES = {
    "Gin",
    "Vodka",
    "Whiskey",
    "Tequila",
    "Mezcal",
    "Agave",
    "Rum",
    "Brandy",
    "Wine & beer",
    "Liqueur & amaro",
    "Mixed",
    "Mocktail",
}
VERBS = {"shake", "stir", "blend", "muddle", "swizzle"}
# Words a step must contain for a timer of that kind to sit on it.
TIMER_STEP_WORDS = {
    "shake": r"\bshak",
    "stir": r"\bstir",
    "blend": r"\bblend|\bblitz",
    "muddle": r"\bmuddl|\bpress|\bcrush",
    "swizzle": r"\bswizzl|\bchurn",
}
TIMER_METHODS = {"Shaken", "Stirred", "Blended", "Muddled", "Swizzled"}
STYLE = {
    "cocktail": "Cocktail",
    "highball": "Highball",
    "shot": "Shot",
    "mocktail": "Mocktail",
    "sour": "Sour",
    "spritz": "Spritz",
    "tiki": "Tiki",
    "long drink": "Long drink",
    "fizz": "Fizz",
    "hot drink": "Hot drink",
    "beer cocktail": "Beer cocktail",
    "punch": "Punch",
}
HIGHBALLISH = {"highball", "long drink", "fizz", "spritz", "beer cocktail"}

CABINET_IDS = {item[0] for item in CABINET}

STARTER = [
    "gin",
    "vodka",
    "tequila",
    "bourbon",
    "rye",
    "white-rum",
    "campari",
    "sweet-vermouth",
    "dry-vermouth",
    "orange-liqueur",
    "aperol",
    "coffee-liqueur",
    "simple",
    "lemon",
    "lime",
    "angostura",
    "soda",
    "tonic",
    "ginger-beer",
    "cola",
]


def filter_category(category: str) -> str:
    if category == "mocktail":
        return "Mocktail"
    if category == "shot":
        return "Shot"
    if category in HIGHBALLISH:
        return "Highball"
    return "Cocktail"


def main() -> None:
    recipes = {}
    recipes.update(RA)
    recipes.update(RB)
    recipes.update(RC)

    with SOURCE.open() as handle:
        source = json.load(handle)

    errors = []
    source_slugs = [drink["slug"] for drink in source]
    if len(source_slugs) != 150:
        errors.append(f"expected 150 source drinks, found {len(source_slugs)}")
    if len(set(source_slugs)) != len(source_slugs):
        errors.append("duplicate slugs in source")

    missing = [slug for slug in source_slugs if slug not in recipes]
    extra = [slug for slug in recipes if slug not in source_slugs]
    if missing:
        errors.append("missing recipes: " + ", ".join(missing))
    if extra:
        errors.append("extra recipes: " + ", ".join(extra))

    used_ids = set()
    drinks = []
    for raw in source:
        slug = raw["slug"]
        recipe = recipes.get(slug)
        if not recipe:
            continue
        if recipe["method"] not in METHODS:
            errors.append(f"{slug}: bad method {recipe['method']}")
        if recipe["difficulty"] not in DIFFICULTIES:
            errors.append(f"{slug}: bad difficulty")
        if recipe["family"] not in FAMILIES:
            errors.append(f"{slug}: bad family {recipe['family']}")
        if not recipe["tags"] or any(tag not in TAGS for tag in recipe["tags"]):
            errors.append(f"{slug}: bad tags {recipe['tags']}")
        steps = recipe["steps"]
        if not 4 <= len(steps) <= 6:
            errors.append(f"{slug}: {len(steps)} steps")
        if not recipe["tip"].strip():
            errors.append(f"{slug}: empty tip")
        if not 1 <= recipe["minutes"] <= 12:
            errors.append(f"{slug}: odd prep time")
        timer = recipe["timer"]
        if recipe["method"] in TIMER_METHODS and recipe["method"] != "Shaken":
            pass
        if recipe["method"] in {"Shaken", "Stirred", "Blended", "Swizzled"} and not timer:
            # Muddled drinks may use a muddle timer; shaken/stirred/blended/swizzled should have one.
            if recipe["method"] != "Muddled":
                errors.append(f"{slug}: {recipe['method']} missing timer")
        if recipe["method"] == "Muddled" and not timer:
            errors.append(f"{slug}: muddled drink missing timer")
        if timer:
            if timer["verb"] not in VERBS:
                errors.append(f"{slug}: bad timer verb")
            if not 0 <= timer["step"] < len(steps):
                errors.append(f"{slug}: timer step out of range")
            if not 6 <= timer["seconds"] <= 30:
                errors.append(f"{slug}: odd timer length")
            if 0 <= timer["step"] < len(steps) and timer["verb"] in TIMER_STEP_WORDS:
                # The timer has to sit on the step that tells you to shake/stir/etc,
                # not on the "add everything to the shaker" step before it.
                words = TIMER_STEP_WORDS[timer["verb"]]
                if not re.search(words, steps[timer["step"]].lower()):
                    errors.append(
                        f"{slug}: {timer['verb']} timer is on step {timer['step']}, "
                        "which doesn't mention it"
                    )
        ings = recipe["ingredients"]
        if len(ings) < 2:
            errors.append(f"{slug}: too few ingredients")
        for item in ings:
            cid = item["id"]
            if cid:
                used_ids.add(cid)
                if cid not in CABINET_IDS:
                    errors.append(f"{slug}: unknown cabinet id {cid}")
            if item["anyOf"]:
                for alt in item["anyOf"]:
                    used_ids.add(alt)
                    if alt not in CABINET_IDS:
                        errors.append(f"{slug}: unknown anyOf {alt}")
                if cid and cid not in item["anyOf"]:
                    errors.append(f"{slug}: primary id not in anyOf")
            if item["oz"] is not None and item["oz"] <= 0:
                errors.append(f"{slug}: non-positive oz for {item['name']}")
            if item["counts"] and not cid and not item["anyOf"]:
                errors.append(f"{slug}: counting ingredient without id ({item['name']})")

        drinks.append(
            {
                "rank": raw["rank"],
                "name": raw["name"],
                "slug": slug,
                "category": raw["category"],
                "style": STYLE[raw["category"]],
                "filterCategory": filter_category(raw["category"]),
                "baseSpirit": raw["base_spirit"],
                "spiritFamily": recipe["family"],
                "description": raw["description"],
                "glassware": raw["glassware"],
                "garnish": raw["garnish"],
                "appearance": raw["appearance"],
                "method": recipe["method"],
                "ice": recipe["ice"],
                "difficulty": recipe["difficulty"],
                "prepMinutes": recipe["minutes"],
                "tags": recipe["tags"],
                "ingredients": recipe["ingredients"],
                "steps": recipe["steps"],
                "timer": timer,
                "tip": recipe["tip"],
            }
        )

    unknown_starter = [item for item in STARTER if item not in CABINET_IDS]
    if unknown_starter:
        errors.append("bad starter ids: " + ", ".join(unknown_starter))

    if errors:
        print("\n".join(errors))
        sys.exit(1)

    catalog = {
        "cabinet": [
            {"id": cid, "name": name, "group": group} for cid, name, group in CABINET
        ],
        "starterBar": STARTER,
        "drinks": drinks,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n")
    print(f"wrote {len(drinks)} drinks to {OUT}")
    print(f"cabinet items {len(CABINET)}, referenced {len(used_ids)}")
    # The extra mocktails live beside the original 150 and are merged after
    # this file is written, so a catalog rebuild does not drop them.
    from add_mocktails import merge_mocktails

    merge_mocktails()


if __name__ == "__main__":
    main()
