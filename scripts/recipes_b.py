"""Recipes for drinks 51–100."""

from cabinet import garnish, ing

R = {}


def add(slug, **kw):
    R[slug] = kw


add(
    "spicy-margarita",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=5,
    family="Tequila",
    tags=["Spicy", "Citrus", "Tart"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Muddle two thin jalapeño slices for heat without seeds and pith, which turn the drink harsh. Taste a drop before you pour.",
    ingredients=[
        ing("tequila", "Blanco tequila", 2),
        ing("lime", "Fresh lime juice", 1),
        ing("orange-liqueur", "Orange liqueur", 0.75),
        ing("jalapeno", "Jalapeño slices", label="2 thin slices"),
        ing("agave", "Agave syrup", 0.25, optional=True),
        garnish("Lime wheel", "1"),
        garnish("Jalapeño slice", "1"),
    ],
    steps=[
        "Drop the jalapeño slices into a shaker and lightly muddle.",
        "Add tequila, lime, orange liqueur, and agave if you want it rounder.",
        "Fill with ice and shake until cold.",
        "Double-strain over fresh ice in a rocks glass.",
        "Garnish with a lime wheel and a fresh jalapeño slice.",
    ],
)

add(
    "jungle-bird",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=4,
    family="Rum",
    tags=["Bitter", "Tropical", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Created at the Aviary Bar in Kuala Lumpur in 1978. Black rum and Campari should both be visible in the flavor — neither one ought to disappear.",
    ingredients=[
        ing("black-rum", "Black rum", 1.5),
        ing("campari", "Campari", 0.75),
        ing("pineapple", "Pineapple juice", 1.5),
        ing("lime", "Fresh lime juice", 0.5),
        ing("simple", "Simple syrup", 0.5),
        garnish("Pineapple wedge", "1"),
    ],
    steps=[
        "Add rum, Campari, pineapple, lime, and syrup to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass.",
        "Garnish with a pineapple wedge.",
    ],
)

add(
    "corpse-reviver-no-2",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Herbal", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Harry Craddock's note still holds: four of these and you will be revived. The absinthe is a dash or a rinse, not a pour.",
    ingredients=[
        ing("gin", "Gin", 0.75),
        ing("orange-liqueur", "Orange liqueur", 0.75),
        ing("lillet", "Lillet Blanc", 0.75),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("absinthe", "Absinthe", label="1 dash or a rinse"),
    ],
    steps=[
        "Rinse a chilled coupe with absinthe and discard the extra, or add a dash to the tin.",
        "Add gin, orange liqueur, Lillet, and lemon to the shaker with ice.",
        "Shake until cold.",
        "Double-strain into the coupe.",
        "Serve with no garnish.",
    ],
)

add(
    "singapore-sling",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Pro",
    minutes=6,
    family="Gin",
    tags=["Fruity", "Tropical", "Sparkling"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="The tourist version is mostly juice and grenadine. This bar spec keeps the gin, cherry liqueur, and Bénédictine in the foreground.",
    ingredients=[
        ing("gin", "Gin", 1.5),
        ing("cherry-liqueur", "Cherry liqueur", 0.5),
        ing("benedictine", "Bénédictine", 0.25),
        ing("orange-liqueur", "Orange liqueur", 0.25),
        ing("lime", "Fresh lime juice", 0.5),
        ing("pineapple", "Pineapple juice", 2),
        ing("angostura", "Angostura bitters", label="1 dash"),
        ing("soda", "Soda water", label="a splash"),
        garnish("Pineapple and cherry", "1 each"),
    ],
    steps=[
        "Add gin, cherry liqueur, Bénédictine, orange liqueur, lime, pineapple, and bitters to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into an ice-filled highball.",
        "Top with a short splash of soda.",
        "Garnish with pineapple and a cherry.",
    ],
)

add(
    "cosmopolitan",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Vodka",
    tags=["Citrus", "Fruity", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Dale DeGroff's version uses a little cranberry, not a glass of it. The drink should be pink and tart, not candy-sweet.",
    ingredients=[
        ing("citrus-vodka", "Citrus vodka", 1.5, any_of=["citrus-vodka", "vodka"]),
        ing("orange-liqueur", "Orange liqueur", 0.5),
        ing("lime", "Fresh lime juice", 0.5),
        ing("cranberry", "Cranberry juice", 1),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Add vodka, orange liqueur, lime, and cranberry to a shaker.",
        "Fill with ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "Express an orange twist over the top and drop it in.",
    ],
)

add(
    "fitzgerald",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Bitter", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Dale DeGroff's gin sour with Angostura in the tin, not just on top. The bitters should tint the drink a soft blush.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.75),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Lemon peel", "1"),
    ],
    steps=[
        "Add gin, lemon, syrup, and bitters to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass.",
        "Express a lemon peel over the top.",
    ],
)

add(
    "sazerac",
    method="Stirred",
    ice="Served up in a chilled rocks glass",
    difficulty="Pro",
    minutes=5,
    family="Whiskey",
    tags=["Spirit-Forward", "Herbal", "Bitter"],
    timer={"step": 2, "verb": "stir", "seconds": 20},
    tip="Rinse the glass with absinthe and dump it. The drink should smell like anise before it tastes like rye. No ice in the finished glass.",
    ingredients=[
        ing("rye", "Rye whiskey", 2),
        ing("demerara", "Demerara syrup", 0.25, "1 barspoon"),
        ing("peychauds", "Peychaud's bitters", label="4 dashes"),
        ing("absinthe", "Absinthe", label="glass rinse"),
        garnish("Lemon peel", "1"),
    ],
    steps=[
        "Rinse a chilled rocks glass with absinthe and discard the excess.",
        "Add rye, demerara syrup, and Peychaud's to a mixing glass.",
        "Fill with ice and stir until very cold.",
        "Strain into the rinsed glass with no ice.",
        "Express a lemon peel over the drink and discard the peel.",
    ],
)

add(
    "sex-on-the-beach",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Fruity", "Sweet", "Refreshing"],
    timer=None,
    tip="Pour the cranberry last if you want a sunset gradient. A gentle stir is enough — this is a highball, not a shaken sour.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("peach-schnapps", "Peach schnapps", 0.5),
        ing("orange-juice", "Orange juice", 2),
        ing("cranberry", "Cranberry juice", 2),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a highball glass with ice.",
        "Add vodka, peach schnapps, and orange juice.",
        "Pour the cranberry over the back of a spoon if you want layers, then stir once.",
        "Garnish with an orange slice.",
    ],
)

add(
    "french-martini",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Vodka",
    tags=["Fruity", "Sweet", "Tropical"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Shake longer than you think. Pineapple juice needs the air to turn this pale, foamy pink instead of flat.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("raspberry-liqueur", "Raspberry liqueur", 0.5),
        ing("pineapple", "Pineapple juice", 1.5),
        garnish("Raspberry", "1"),
    ],
    steps=[
        "Add vodka, raspberry liqueur, and pineapple juice to a shaker.",
        "Fill with ice and shake hard until frothy.",
        "Strain into a chilled coupe.",
        "Garnish with a single raspberry.",
    ],
)

add(
    "enzoni",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Gin",
    tags=["Bitter", "Fruity", "Citrus"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Vincenzo Errico's riff from Milk & Honey. The grapes should be crushed, not pureed into sludge — five is plenty.",
    ingredients=[
        ing("gin", "Gin", 1),
        ing("campari", "Campari", 1),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.5),
        ing("grapes", "Green grapes", label="5 grapes"),
        garnish("Green grapes", "3 on a pick"),
    ],
    steps=[
        "Drop five grapes into a shaker and muddle them.",
        "Add gin, Campari, lemon, and syrup.",
        "Fill with ice and shake.",
        "Double-strain over fresh ice in a rocks glass.",
        "Garnish with three grapes on a pick.",
    ],
)

add(
    "old-cuban",
    method="Shaken",
    ice="Served up, topped with sparkling wine",
    difficulty="Pro",
    minutes=6,
    family="Rum",
    tags=["Minty", "Sparkling", "Citrus"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Audrey Saunders's drink is a Mojito that grew up and put on Champagne. Don't muddle the mint to paste.",
    ingredients=[
        ing("aged-rum", "Aged rum", 1.5),
        ing("lime", "Fresh lime juice", 0.75),
        ing("simple", "Simple syrup", 0.75),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        ing("mint", "Fresh mint leaves", label="6 leaves"),
        ing("champagne", "Champagne", label="to top"),
        garnish("Mint sprig", "1"),
    ],
    steps=[
        "Lightly press the mint in a shaker, then add rum, lime, syrup, and bitters.",
        "Fill with ice.",
        "Shake until cold.",
        "Double-strain into a chilled coupe.",
        "Top with Champagne and a mint sprig.",
    ],
)

add(
    "ramos-gin-fizz",
    method="Shaken",
    ice="None in the glass",
    difficulty="Pro",
    minutes=8,
    family="Gin",
    tags=["Citrus", "Creamy", "Floral"],
    timer={"step": 2, "verb": "shake", "seconds": 20},
    tip="The New Orleans original was shaken for minutes, sometimes passed down the bar. Twenty honest seconds at home still builds a pillow if the tin stays sealed.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("lime", "Fresh lime juice", 0.5),
        ing("simple", "Simple syrup", 0.75),
        ing("egg-white", "Egg white", 0.75, "1 white"),
        ing("cream", "Heavy cream", 0.5),
        ing("orange-flower", "Orange flower water", label="3 drops", optional=True),
        ing("soda", "Soda water", label="to top"),
    ],
    steps=[
        "Add gin, both citrus juices, syrup, egg white, cream, and orange flower water to a shaker.",
        "Dry-shake with no ice until the mix sounds thick.",
        "Add ice and shake hard — longer than a normal sour.",
        "Strain into a tall glass with no ice.",
        "Pour soda down the center so the foam rises into a cap. Wait, then add a little more soda if you want the cap above the rim.",
    ],
)

add(
    "tommys-margarita",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Tequila",
    tags=["Citrus", "Tart", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Julio Bermejo's Tommy's Margarita skips orange liqueur. Agave syrup keeps the drink tasting like agave all the way through.",
    ingredients=[
        ing("tequila", "Blanco tequila", 2),
        ing("lime", "Fresh lime juice", 1),
        ing("agave", "Agave syrup", 0.75),
        garnish("Lime wheel", "1"),
    ],
    steps=[
        "Add tequila, lime juice, and agave syrup to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass.",
        "Garnish with a lime wheel. Salt is optional and usually skipped.",
    ],
)

add(
    "martinez",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Herbal", "Sweet", "Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Often called a missing link between the Manhattan and the Martini. Old Tom gin is historic; a standard London dry gin still makes a beautiful drink.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("sweet-vermouth", "Sweet vermouth", 1),
        ing("maraschino", "Maraschino liqueur", 0.25, "1 barspoon"),
        ing("orange-bitters", "Orange bitters", label="2 dashes"),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Add gin, sweet vermouth, maraschino, and orange bitters to a mixing glass.",
        "Fill with ice and stir until polished.",
        "Strain into a chilled coupe.",
        "Garnish with an orange twist.",
    ],
)

add(
    "white-lady",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Gin",
    tags=["Citrus", "Floral", "Tart"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Harry Craddock's Savoy version includes egg white. Skip it and you still have a bright gin sidecar; keep it and the drink turns satin.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("orange-liqueur", "Orange liqueur", 0.75),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("egg-white", "Egg white", 0.75, "1 white", optional=True),
        garnish("Lemon twist", "optional"),
    ],
    steps=[
        "Add gin, orange liqueur, lemon, and egg white if using to a shaker.",
        "Dry-shake first when egg white is in the tin.",
        "Add ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "Garnish with a small lemon twist, or leave it bare.",
    ],
)

add(
    "hugo-spritz",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Wine & beer",
    tags=["Floral", "Sparkling", "Refreshing"],
    timer=None,
    tip="A northern Italian spritz. Don't drown the elderflower — half an ounce is plenty against a full pour of Prosecco.",
    ingredients=[
        ing("elderflower", "Elderflower liqueur", 0.5),
        ing("prosecco", "Prosecco", 4),
        ing("soda", "Soda water", 1),
        ing("mint", "Fresh mint sprig", label="1 sprig"),
        ing("lime", "Lime wheel", label="1 wheel"),
    ],
    steps=[
        "Fill a large wine glass with ice and add the mint and lime wheel.",
        "Pour in elderflower liqueur and Prosecco.",
        "Add a splash of soda.",
        "Stir once, gently, and serve.",
    ],
)

add(
    "blood-and-sand",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Whiskey",
    tags=["Fruity", "Sweet", "Herbal"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Equal parts is the IBA spec. Shake it — the orange juice needs to be integrated or the Scotch floats apart.",
    ingredients=[
        ing("scotch", "Blended Scotch", 0.75),
        ing("cherry-liqueur", "Cherry liqueur", 0.75),
        ing("sweet-vermouth", "Sweet vermouth", 0.75),
        ing("orange-juice", "Fresh orange juice", 0.75),
        garnish("Orange peel", "1"),
    ],
    steps=[
        "Add Scotch, cherry liqueur, sweet vermouth, and orange juice to a shaker.",
        "Fill with ice and shake until cold and slightly foamy.",
        "Double-strain into a chilled coupe.",
        "Garnish with an orange peel.",
    ],
)

add(
    "hemingway-daiquiri",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Rum",
    tags=["Citrus", "Tart", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="The Floridita version Hemingway drank was a double, with grapefruit and maraschino and no added sugar. It should finish dry.",
    ingredients=[
        ing("white-rum", "White rum", 2),
        ing("lime", "Fresh lime juice", 0.75),
        ing("grapefruit-juice", "Grapefruit juice", 0.5),
        ing("maraschino", "Maraschino liqueur", 0.5),
        garnish("Lime wheel", "optional"),
    ],
    steps=[
        "Add rum, lime, grapefruit juice, and maraschino to a shaker with ice.",
        "Shake until cold.",
        "Double-strain into a chilled coupe.",
        "Garnish with a lime wheel, or serve it naked.",
    ],
)

add(
    "long-island-iced-tea",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Mixed",
    tags=["Citrus", "Boozy", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="The cola is a splash for color and aroma, not a full soda pour. If it tastes like cola, you added too much.",
    ingredients=[
        ing("vodka", "Vodka", 0.5),
        ing("gin", "Gin", 0.5),
        ing("white-rum", "White rum", 0.5),
        ing("tequila", "Blanco tequila", 0.5),
        ing("orange-liqueur", "Orange liqueur", 0.5),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.5),
        ing("cola", "Cola", label="a splash"),
        garnish("Lemon wedge", "1"),
    ],
    steps=[
        "Add all five spirits, lemon, and syrup to a shaker with ice.",
        "Shake briefly, just to chill.",
        "Strain into an ice-filled highball.",
        "Top with a short splash of cola so it turns tea-colored.",
        "Garnish with a lemon wedge.",
    ],
)

add(
    "white-negroni",
    method="Stirred",
    ice="Large clear cube",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Bitter", "Herbal", "Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Wayne Collins's white Negroni uses Suze and Lillet in place of Campari and sweet vermouth. A grapefruit peel fits it better than orange.",
    ingredients=[
        ing("gin", "Gin", 1.5),
        ing("suze", "Suze", 1),
        ing("lillet", "Lillet Blanc", 1),
        garnish("Grapefruit peel", "1"),
    ],
    steps=[
        "Add gin, Suze, and Lillet Blanc to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain over a large cube in a rocks glass.",
        "Express a grapefruit peel over the top and drop it in.",
    ],
)

add(
    "dark-n-stormy",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Rum",
    tags=["Spicy", "Refreshing", "Spirit-Forward"],
    timer=None,
    tip="Build ginger beer and lime first, then float the dark rum so the first sip is spicy and the last is stormy. Gosling's is the trademarked version.",
    ingredients=[
        ing("black-rum", "Black rum", 2),
        ing("ginger-beer", "Ginger beer", label="to top"),
        ing("lime", "Fresh lime juice", 0.5),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Fill a highball with ice and add lime juice.",
        "Pour in ginger beer, leaving a little room.",
        "Float the black rum on top by pouring it over the back of a spoon.",
        "Garnish with a lime wedge. Stir only when you're halfway through, if you stir at all.",
    ],
)

add(
    "chartreuse-swizzle",
    method="Swizzled",
    ice="Crushed ice",
    difficulty="Medium",
    minutes=5,
    family="Liqueur & amaro",
    tags=["Herbal", "Tropical", "Refreshing"],
    timer={"step": 2, "verb": "swizzle", "seconds": 12},
    tip="Marcovaldo Dionysos's modern tiki drink. Swizzle until the glass frosts on the outside — that's how you know it's diluted.",
    ingredients=[
        ing("green-chartreuse", "Green Chartreuse", 1.5),
        ing("pineapple", "Pineapple juice", 1),
        ing("lime", "Fresh lime juice", 0.75),
        ing("falernum", "Falernum", 0.5),
        ing("mint", "Fresh mint", label="1 sprig"),
        garnish("Mint sprig", "1"),
        garnish("Grated nutmeg", "a dusting"),
    ],
    steps=[
        "Add Chartreuse, pineapple, lime, and falernum to a highball or tiki glass.",
        "Fill with crushed ice and add the mint.",
        "Swizzle — spin a barspoon between your palms — until the outside of the glass frosts.",
        "Top with more crushed ice.",
        "Garnish with mint and a dust of nutmeg.",
    ],
)

add(
    "dirty-martini",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Mixed",
    tags=["Savory", "Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Olive brine is salty and cloudy. A quarter to a half ounce is dirty; more than that is a glass of brine. Gin or vodka both work.",
    ingredients=[
        ing("gin", "Gin or vodka", 2.5, any_of=["gin", "vodka"]),
        ing("dry-vermouth", "Dry vermouth", 0.5),
        ing("olive-brine", "Olive brine", 0.5),
        garnish("Olives", "2 or 3"),
    ],
    steps=[
        "Add gin or vodka, dry vermouth, and olive brine to a mixing glass.",
        "Fill with ice and stir until very cold.",
        "Strain into a chilled martini glass or coupe.",
        "Garnish with two or three olives on a pick.",
    ],
)

add(
    "tom-collins",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Sparkling", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A Collins is a sour lengthened with soda and ice. Shake the gin, lemon, and sugar first so the citrus doesn't sit at the bottom.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 1),
        ing("simple", "Simple syrup", 0.75),
        ing("soda", "Soda water", label="to top"),
        garnish("Lemon wheel", "1"),
        garnish("Cocktail cherry", "optional"),
    ],
    steps=[
        "Add gin, lemon, and syrup to a shaker with ice.",
        "Shake until cold.",
        "Strain into an ice-filled Collins glass.",
        "Top with soda and stir once.",
        "Garnish with a lemon wheel.",
    ],
)

add(
    "hanky-panky",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Herbal", "Bitter", "Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Ada Coleman's Savoy classic. Fernet is measured in a barspoon. A full half-ounce will bully the gin.",
    ingredients=[
        ing("gin", "Gin", 1.5),
        ing("sweet-vermouth", "Sweet vermouth", 1.5),
        ing("fernet", "Fernet-Branca", 0.15, "1 barspoon"),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Add gin, sweet vermouth, and a barspoon of Fernet to a mixing glass.",
        "Fill with ice and stir until cold and aromatic.",
        "Strain into a chilled coupe.",
        "Express an orange twist over the top and drop it in.",
    ],
)

add(
    "white-russian",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Creamy", "Coffee", "Sweet"],
    timer=None,
    tip="Float the cream if you want the layered look, then let the drinker stir. Shake it only if you want a uniform tan color from the first sip.",
    ingredients=[
        ing("vodka", "Vodka", 2),
        ing("coffee-liqueur", "Coffee liqueur", 1),
        ing("cream", "Heavy cream", 1),
    ],
    steps=[
        "Fill a rocks glass with ice.",
        "Add vodka and coffee liqueur and stir.",
        "Float the cream on top by pouring over the back of a spoon.",
        "Serve with a short stirrer so it can be mixed to taste.",
    ],
)

add(
    "breakfast-martini",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Gin",
    tags=["Citrus", "Bitter", "Sweet"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Salvatore Calabrese built this around orange marmalade. Shake hard and double-strain so no peel bits make it into the coupe.",
    ingredients=[
        ing("gin", "Gin", 1.75),
        ing("orange-liqueur", "Orange liqueur", 0.5),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("marmalade", "Orange marmalade", label="1 barspoon"),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Add marmalade, gin, orange liqueur, and lemon to a shaker.",
        "Stir once so the marmalade loosens.",
        "Fill with ice and shake hard.",
        "Double-strain into a chilled coupe.",
        "Garnish with an orange twist.",
    ],
)

add(
    "painkiller",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Easy",
    minutes=5,
    family="Rum",
    tags=["Tropical", "Creamy", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Pusser's rum made this famous. Fresh nutmeg on top is not optional if you can help it — the aroma is the drink's signature.",
    ingredients=[
        ing("dark-rum", "Dark rum", 2),
        ing("pineapple", "Pineapple juice", 4),
        ing("orange-juice", "Orange juice", 1),
        ing("coconut-cream", "Cream of coconut", 1),
        garnish("Grated nutmeg", "a dusting"),
        garnish("Pineapple wedge", "1"),
    ],
    steps=[
        "Add rum, pineapple, orange juice, and cream of coconut to a shaker with ice.",
        "Shake until cold and combined.",
        "Strain into a tall glass filled with crushed or cubed ice.",
        "Grate nutmeg over the top and garnish with pineapple.",
    ],
)

add(
    "trinidad-sour",
    method="Shaken",
    ice="Served up",
    difficulty="Pro",
    minutes=4,
    family="Liqueur & amaro",
    tags=["Bitter", "Nutty", "Citrus"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Giuseppe González's spec uses a full ounce and a half of Angostura as the base spirit. It is intense on purpose. Orgeat rounds the edges.",
    ingredients=[
        ing("angostura", "Angostura bitters", 1.5),
        ing("orgeat", "Orgeat", 1),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("rye", "Rye whiskey", 0.5),
    ],
    steps=[
        "Add Angostura, orgeat, lemon, and rye to a shaker.",
        "Fill with ice and shake until cold and frothy.",
        "Double-strain into a chilled coupe.",
        "Serve with no garnish. The drink should be a deep spice-brown.",
    ],
)

add(
    "brandy-alexander",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Brandy",
    tags=["Creamy", "Sweet", "Nutty"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Fresh nutmeg does more than a dust of pre-ground spice. Shake with plenty of ice so the cream stays light instead of heavy.",
    ingredients=[
        ing("cognac", "Cognac", 1.5),
        ing("creme-cacao", "Dark crème de cacao", 1),
        ing("cream", "Heavy cream", 1),
        garnish("Grated nutmeg", "a dusting"),
    ],
    steps=[
        "Add cognac, crème de cacao, and cream to a shaker with ice.",
        "Shake until the tin is very cold and the texture is silky.",
        "Strain into a chilled coupe.",
        "Grate nutmeg across the surface.",
    ],
)

add(
    "lemon-drop-martini",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Vodka",
    tags=["Citrus", "Sweet", "Tart"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Sugar the rim, but keep the drink itself tart. A lemon drop should make you pucker and then smile.",
    ingredients=[
        ing("vodka", "Vodka", 2),
        ing("orange-liqueur", "Orange liqueur", 0.5),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.5),
        garnish("Sugar", "for the rim"),
        garnish("Lemon twist", "1"),
    ],
    steps=[
        "Rub a lemon wedge around the rim of a coupe and dip it in sugar.",
        "Add vodka, orange liqueur, lemon, and syrup to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into the sugared coupe.",
        "Garnish with a lemon twist.",
    ],
)

add(
    "irish-coffee",
    method="Built",
    ice="Served hot",
    difficulty="Medium",
    minutes=5,
    family="Whiskey",
    tags=["Coffee", "Sweet", "Creamy"],
    timer=None,
    tip="Warm the glass first so the cream doesn't melt on contact. Float lightly whipped cream on top — don't stir it in. You drink the coffee through the cream.",
    ingredients=[
        ing("irish", "Irish whiskey", 1.5),
        ing("sugar", "Brown sugar", label="1 tsp"),
        ing("hot-coffee", "Hot coffee", label="about 4 oz"),
        ing("cream", "Lightly whipped cream", label="a thick float"),
    ],
    steps=[
        "Warm a footed glass with hot water, then empty it.",
        "Add brown sugar and Irish whiskey, then fill with hot coffee to about an inch below the rim.",
        "Stir until the sugar dissolves.",
        "Float lightly whipped cream over the back of a warm spoon so it sits on top.",
        "Do not stir. Sip the coffee through the cream.",
    ],
)

add(
    "godfather",
    method="Built",
    ice="Large clear cube",
    difficulty="Easy",
    minutes=2,
    family="Whiskey",
    tags=["Nutty", "Spirit-Forward", "Sweet"],
    timer=None,
    tip="Two ingredients, no citrus. Use a Scotch you actually like to sip, because there is nowhere for a harsh whisky to hide.",
    ingredients=[
        ing("scotch", "Blended Scotch", 2),
        ing("amaretto", "Amaretto", 0.75),
        garnish("Orange peel", "optional"),
    ],
    steps=[
        "Add Scotch and amaretto to a rocks glass.",
        "Add one large cube.",
        "Stir gently until cold.",
        "Express an orange peel over the top if you want a little brightness.",
    ],
)

add(
    "bijou",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Herbal", "Sweet", "Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Bijou means jewel: gin the diamond, Chartreuse the green, sweet vermouth the red. Equal parts is the classic Harry Johnson balance.",
    ingredients=[
        ing("gin", "Gin", 1),
        ing("green-chartreuse", "Green Chartreuse", 1),
        ing("sweet-vermouth", "Sweet vermouth", 1),
        ing("orange-bitters", "Orange bitters", label="1 dash"),
        garnish("Cherry or lemon twist", "1"),
    ],
    steps=[
        "Add gin, green Chartreuse, sweet vermouth, and orange bitters to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain into a chilled coupe.",
        "Garnish with a cherry or a lemon twist.",
    ],
)

add(
    "el-presidente",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Rum",
    tags=["Spirit-Forward", "Herbal", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A Cuban classic. Blanc vermouth keeps it pale and dry; a barspoon of grenadine adds color and a little berry, not a sweet sink.",
    ingredients=[
        ing("white-rum", "White rum", 1.5),
        ing("blanc-vermouth", "Blanc vermouth", 0.75),
        ing("orange-liqueur", "Orange curaçao", 0.5),
        ing("grenadine", "Grenadine", label="1 barspoon"),
        garnish("Orange peel", "1"),
    ],
    steps=[
        "Add rum, blanc vermouth, curaçao, and a barspoon of grenadine to a mixing glass.",
        "Fill with ice and stir until silky.",
        "Strain into a chilled coupe.",
        "Garnish with an orange peel.",
    ],
)

add(
    "la-louisiane",
    method="Stirred",
    ice="Served up",
    difficulty="Pro",
    minutes=5,
    family="Whiskey",
    tags=["Herbal", "Spirit-Forward", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A New Orleans cousin of the Vieux Carré, heavier on the rye. The absinthe dashes should perfume the glass, not dominate it.",
    ingredients=[
        ing("rye", "Rye whiskey", 2),
        ing("sweet-vermouth", "Sweet vermouth", 0.75),
        ing("benedictine", "Bénédictine", 0.75),
        ing("peychauds", "Peychaud's bitters", label="3 dashes"),
        ing("absinthe", "Absinthe", label="3 dashes"),
        garnish("Cocktail cherry", "1"),
    ],
    steps=[
        "Add rye, vermouth, Bénédictine, Peychaud's, and absinthe to a mixing glass.",
        "Fill with ice and stir until cold and aromatic.",
        "Strain into a chilled coupe.",
        "Garnish with a cocktail cherry.",
    ],
)

add(
    "gin-and-tonic",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Gin",
    tags=["Refreshing", "Bitter", "Citrus"],
    timer=None,
    tip="Use a copa or a big glass, plenty of ice, and a tonic you'd drink on its own. Express the lime peel over the top so the oils hit the gin.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("tonic", "Tonic water", label="to top"),
        ing("lime", "Lime wedge", label="1 wedge"),
    ],
    steps=[
        "Fill a large wine or highball glass with ice.",
        "Pour in the gin.",
        "Top with cold tonic, pouring down the side or a barspoon to keep the fizz.",
        "Squeeze a lime wedge over the drink and drop it in. Stir once.",
    ],
)

add(
    "japanese-whisky-highball",
    method="Built",
    ice="Cubed ice, very cold",
    difficulty="Easy",
    minutes=3,
    family="Whiskey",
    tags=["Refreshing", "Spirit-Forward"],
    timer=None,
    tip="The Japanese highball is about cold and carbonation. Stir only once or twice. Over-stirring knocks the gas out and leaves it flat.",
    ingredients=[
        ing("japanese", "Japanese whisky", 2),
        ing("soda", "Highly carbonated soda water", label="to top"),
        garnish("Lemon peel", "optional"),
    ],
    steps=[
        "Fill a tall glass to the top with fresh, cold ice.",
        "Pour in the whisky.",
        "Top with very cold soda.",
        "Stir once, gently, from the bottom. Add a lemon peel only if you want citrus in the aroma.",
    ],
)

add(
    "ranch-water",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Tequila",
    tags=["Refreshing", "Citrus", "Tart"],
    timer=None,
    tip="A West Texas cooler: tequila, lime, and fizzy water. Topo Chico is the cult mixer, but any lively soda water works.",
    ingredients=[
        ing("tequila", "Blanco tequila", 2),
        ing("lime", "Fresh lime juice", 0.5),
        ing("soda", "Soda water", label="to top"),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Add tequila and lime juice to an ice-filled highball.",
        "Top with cold soda.",
        "Stir once.",
        "Garnish with a lime wedge.",
    ],
)

add(
    "tequila-sunrise",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Tequila",
    tags=["Fruity", "Sweet", "Refreshing"],
    timer=None,
    tip="Pour the grenadine last, down the side or over a spoon, and don't stir. The sunrise only happens if the grenadine sinks.",
    ingredients=[
        ing("tequila", "Blanco tequila", 2),
        ing("orange-juice", "Orange juice", 4),
        ing("grenadine", "Grenadine", 0.5),
        garnish("Orange slice", "1"),
        garnish("Cherry", "1"),
    ],
    steps=[
        "Fill a highball with ice and add the tequila.",
        "Pour in the orange juice.",
        "Drizzle grenadine slowly down the inside of the glass so it settles.",
        "Garnish with an orange slice and a cherry. Do not stir.",
    ],
)

add(
    "mint-julep",
    method="Muddled",
    ice="Crushed ice",
    difficulty="Medium",
    minutes=5,
    family="Whiskey",
    tags=["Minty", "Spirit-Forward", "Sweet"],
    timer={"step": 1, "verb": "muddle", "seconds": 8},
    tip="A julep cup is traditional, but a rocks glass works. Keep adding crushed ice as it settles. The mint garnish should be big enough to bump your nose.",
    ingredients=[
        ing("mint", "Fresh mint leaves", label="8 leaves"),
        ing("simple", "Simple syrup", 0.5),
        ing("bourbon", "Bourbon", 2.5),
        garnish("Mint bouquet", "1 large sprig"),
    ],
    steps=[
        "Gently press the mint with the syrup in a julep cup or rocks glass.",
        "Add the bourbon.",
        "Fill with crushed ice and churn until the outside frosts.",
        "Mound more crushed ice on top.",
        "Slap a big mint bouquet, plant it beside a straw, and serve.",
    ],
)

add(
    "new-york-sour",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Whiskey",
    tags=["Citrus", "Fruity", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Shake the sour, then float the red wine over the back of a spoon. A dry, fruity red shows up as a clean burgundy stripe.",
    ingredients=[
        ing("bourbon", "Bourbon or rye", 2, any_of=["bourbon", "rye"]),
        ing("lemon", "Fresh lemon juice", 1),
        ing("simple", "Simple syrup", 0.75),
        ing("red-wine", "Dry red wine", 0.5, "floated"),
        garnish("Lemon wheel", "optional"),
    ],
    steps=[
        "Add whiskey, lemon, and syrup to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass.",
        "Float the red wine slowly over the back of a spoon.",
        "Leave the stripe intact when you serve it.",
    ],
)

add(
    "black-russian",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Vodka",
    tags=["Coffee", "Sweet", "Spirit-Forward"],
    timer=None,
    tip="This is the White Russian before the cream. It should taste like boozy iced coffee, not like a dessert sauce.",
    ingredients=[
        ing("vodka", "Vodka", 2),
        ing("coffee-liqueur", "Coffee liqueur", 1),
    ],
    steps=[
        "Fill a rocks glass with ice.",
        "Add vodka and coffee liqueur.",
        "Stir until cold and the color is even.",
        "Serve as is — cream would make it a White Russian.",
    ],
)

add(
    "mimosa",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=2,
    family="Wine & beer",
    tags=["Sparkling", "Citrus", "Fruity"],
    timer=None,
    tip="Equal parts is the classic brunch pour. Add the sparkling wine second, and don't stir more than once.",
    ingredients=[
        ing("orange-juice", "Fresh orange juice", 3),
        ing("champagne", "Champagne", 3),
        garnish("Orange slice", "optional"),
    ],
    steps=[
        "Pour orange juice into a chilled flute, about halfway.",
        "Top with cold Champagne.",
        "Give one gentle turn if the color isn't even.",
        "Garnish with a small orange slice only if the glass has room.",
    ],
)

add(
    "kir-royal",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=2,
    family="Wine & beer",
    tags=["Fruity", "Sparkling", "Sweet"],
    timer=None,
    tip="A Kir uses still white wine; a Kir Royal uses Champagne. A little cassis goes a long way — the drink should be blush, not blackcurrant soda.",
    ingredients=[
        ing("creme-cassis", "Crème de cassis", 0.5),
        ing("champagne", "Champagne", label="to top"),
    ],
    steps=[
        "Pour crème de cassis into a chilled flute.",
        "Top slowly with cold Champagne.",
        "Do not stir, or stir once at most.",
        "Serve while the bubbles are still fine.",
    ],
)
