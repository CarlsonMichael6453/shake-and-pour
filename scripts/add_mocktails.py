"""Fold the 30 extra mocktails into src/data/catalog.json.

The original book is built by build_catalog.py. This adds ranks 151–180 from
scripts/new-mocktails.json, marks Shirley Temple and Roy Rogers as kid-friendly,
and keeps the cabinet in step with scripts/cabinet.py. Safe to run twice.
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "src" / "data" / "catalog.json"
SOURCE = Path(__file__).resolve().parent / "new-mocktails.json"

# name -> (cabinet id or None, anyOf or None, whether My Bar should count it)
INGREDIENTS = {
    "Butterfly pea flower tea, chilled": ("butterfly-pea", None, True),
    "Lemonade": ("lemonade", None, True),
    "Simple syrup": ("simple", None, True),
    "Fresh lemon juice": ("lemon", None, True),
    "Edible silver glitter": (None, None, False),
    "Strawberry syrup": ("strawberry-syrup", None, True),
    "Vanilla syrup": ("vanilla-syrup", None, True),
    "Lemon-lime soda": ("lemon-lime", None, True),
    "Cotton candy": ("cotton-candy", None, True),
    "Blue curaçao syrup (non-alcoholic)": ("blue-syrup", None, True),
    "Coconut water": ("coconut-water", None, True),
    "Seedless watermelon, cubed and frozen": ("watermelon", None, True),
    "Fresh lime juice": ("lime", None, True),
    "Honey or agave syrup": ("honey", ["honey", "agave"], True),
    "Cold water": (None, None, False),
    "Orange juice": ("orange-juice", None, True),
    "Half and half": ("half-and-half", None, True),
    "Vanilla sparkling soda or club soda": ("vanilla-soda", ["vanilla-soda", "soda"], True),
    "Blue sports drink or blue punch": ("sports-drink", None, True),
    "Pineapple juice": ("pineapple", None, True),
    "Grenadine": ("grenadine", None, True),
    "Fresh strawberries": ("strawberries", None, True),
    "Club soda": ("soda", None, True),
    "Mango nectar": ("mango-nectar", None, True),
    "Ginger ale": ("ginger-ale", None, True),
    "Maraschino cherry juice": ("cherry-juice", None, True),
    "Frozen pineapple chunks": ("pineapple", None, True),
    "Coconut cream": ("coconut-cream", None, True),
    "Mixed berries": ("berries", None, True),
    "Honey syrup": ("honey", None, True),
    "White grape juice": ("grape-juice", None, True),
    "Raspberry syrup": ("raspberry-syrup", None, True),
    "Blue sports drink": ("sports-drink", None, True),
    "Whipped cream": (None, None, False),
    "Rainbow sprinkles": (None, None, False),
    "Rainbow sherbet": ("sherbet", None, True),
    "Tonic water": ("tonic", None, True),
    "Espresso, chilled": ("espresso", None, True),
    "Fresh orange juice": ("orange-juice", None, True),
    "Cucumber slices": ("cucumber", None, True),
    "Mint leaves": ("mint", None, True),
    "Hibiscus tea, chilled": ("hibiscus", None, True),
    "Ginger syrup": ("ginger-syrup", None, True),
    "Sparkling water": ("soda", None, True),
    "Fresh grapefruit juice": ("grapefruit-juice", None, True),
    "Rosemary simple syrup": ("rosemary-syrup", None, True),
    "Apple cider": ("apple-cider", None, True),
    "Cinnamon syrup": ("cinnamon-syrup", None, True),
    "Ginger beer": ("ginger-beer", None, True),
    "Blackberries": ("blackberries", None, True),
    "Non-alcoholic gin alternative": ("na-gin", None, True),
    "Soda water": ("soda", None, True),
    "Agave syrup": ("agave", None, True),
    "Jalapeño slices": ("jalapeno", None, True),
    "Peach nectar": ("peach-nectar", None, True),
    "Yuzu juice": ("yuzu", None, True),
    "Basil leaves": ("basil", None, True),
    "Blood orange juice": ("blood-orange", None, True),
    "Cranberry juice, unsweetened": ("cranberry", None, True),
    "Sage honey syrup": ("sage-honey", None, True),
    "Peach purée": ("peach-puree", None, True),
    "Lavender syrup": ("lavender-syrup", None, True),
    "Maple syrup": ("maple", None, True),
    "Smoked tea, brewed and chilled": ("smoked-tea", None, True),
    "Tomato juice": ("tomato", None, True),
    "Worcestershire sauce": ("worcestershire", None, True),
    "Hot sauce": ("hot-sauce", None, True),
    "Non-alcoholic lager": ("na-lager", None, True),
    "Root beer, chilled": ("root-beer", None, True),
    "Vanilla ice cream": ("ice-cream", None, True),
    "Chocolate syrup": ("chocolate-syrup", None, True),
}

METHODS = {
    "build": "Built",
    "shake": "Shaken",
    "muddle": "Muddled",
    "blend": "Blended",
    "layered": "Layered",
}
ICE = {
    "cubed": "Cubed ice",
    "crushed": "Crushed ice",
    "frozen": "Frozen",
    "none": "No ice",
    "large cube": "Large clear cube",
}
TIMER_WORDS = {
    "shake": r"\bshak",
    "muddle": r"\bmuddl",
    "blend": r"\bblend|\bblitz",
}
TIMER_SECONDS = {"shake": 10, "muddle": 8, "blend": 12}
KID_CLASSICS = {"shirley-temple", "roy-rogers"}


def title_tag(tag: str) -> str:
    return " ".join(word.capitalize() for word in tag.split())


def ingredient(raw: dict) -> dict:
    name = raw["name"]
    if name not in INGREDIENTS:
        raise SystemExit(f"unmapped ingredient: {name}")
    cid, any_of, counts = INGREDIENTS[name]
    note = raw.get("note") or ""
    optional = "optional" in note.lower()
    label = note if note and note.lower() != "optional" else None
    if not counts:
        cid = None
        any_of = None
    return {
        "id": cid,
        "name": name,
        "oz": None if not counts and raw.get("oz", 0) < 0.1 else raw.get("oz"),
        "label": label,
        "optional": optional,
        "counts": counts,
        "anyOf": any_of,
    }


def timer_for(method: str, steps: list) -> dict | None:
    verb = {"shake": "shake", "muddle": "muddle", "blend": "blend"}.get(method)
    if not verb:
        return None
    pattern = TIMER_WORDS[verb]
    for index, step in enumerate(steps):
        if re.search(pattern, step.lower()):
            return {"step": index, "verb": verb, "seconds": TIMER_SECONDS[verb]}
    raise SystemExit(f"no {verb} step in: {steps}")


def convert(raw: dict) -> dict:
    steps = raw["steps"]
    tags = []
    for tag in raw["flavorTags"]:
        label = title_tag(tag)
        if label not in tags:
            tags.append(label)
    return {
        "rank": raw["rank"],
        "name": raw["name"],
        "slug": raw["slug"],
        "category": "mocktail",
        "style": "Mocktail",
        "filterCategory": "Mocktail",
        "baseSpirit": "none",
        "spiritFamily": "Mocktail",
        "description": raw["description"],
        "glassware": raw["glassware"],
        "garnish": raw["garnish"],
        "appearance": raw["appearance"],
        "method": METHODS[raw["method"]],
        "ice": ICE[raw["ice"]],
        "difficulty": raw["difficulty"].capitalize(),
        "prepMinutes": raw["prepMinutes"],
        "tags": tags,
        "kidFriendly": bool(raw["kidFriendly"]),
        "photoCount": 1,
        "ingredients": [ingredient(item) for item in raw["ingredients"]],
        "steps": steps,
        "timer": timer_for(raw["method"], steps),
        "tip": raw["bartenderTip"],
        "substitutions": list(raw["substitutions"]),
    }


def merge_mocktails() -> None:
    from cabinet import CABINET

    catalog = json.loads(CATALOG.read_text())
    known = {item["id"] for item in catalog["cabinet"]}
    for cid, name, group in CABINET:
        if cid not in known:
            catalog["cabinet"].append({"id": cid, "name": name, "group": group})
            known.add(cid)

    incoming = json.loads(SOURCE.read_text())
    if len(incoming) != 30:
        raise SystemExit(f"expected 30 new mocktails, found {len(incoming)}")
    converted = [convert(raw) for raw in incoming]
    slugs = {drink["slug"] for drink in converted}
    if len(slugs) != 30:
        raise SystemExit("duplicate slugs in the new mocktails")

    drinks = [drink for drink in catalog["drinks"] if drink["slug"] not in slugs]
    for drink in drinks:
        if drink["slug"] in KID_CLASSICS:
            drink["kidFriendly"] = True
    drinks.extend(converted)
    drinks.sort(key=lambda drink: drink["rank"])
    if len(drinks) != 180:
        raise SystemExit(f"expected 180 drinks after the merge, found {len(drinks)}")
    if len({drink["slug"] for drink in drinks}) != 180:
        raise SystemExit("duplicate slugs in the merged catalog")
    catalog["drinks"] = drinks
    CATALOG.write_text(json.dumps(catalog, indent=2, ensure_ascii=False) + "\n")
    kids = sum(1 for drink in drinks if drink.get("kidFriendly"))
    mocktails = sum(1 for drink in drinks if drink["filterCategory"] == "Mocktail")
    print(f"catalog: {len(drinks)} drinks, {mocktails} mocktails, {kids} kid-friendly")


if __name__ == "__main__":
    merge_mocktails()
