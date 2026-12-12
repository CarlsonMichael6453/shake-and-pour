"""Recipes for drinks 101–150."""

from cabinet import garnish, ing

R = {}


def add(slug, **kw):
    R[slug] = kw


add(
    "pimms-cup",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=5,
    family="Gin",
    tags=["Refreshing", "Herbal", "Fruity"],
    timer=None,
    tip="Pimm's is a gin-based cup. Load the glass with cucumber and mint — the fruit is part of the recipe, not a photo prop.",
    ingredients=[
        ing("pimms", "Pimm's No. 1", 2),
        ing("lemon-lime", "Lemon-lime soda", label="to top"),
        ing("cucumber", "Cucumber slices", label="3 slices"),
        ing("mint", "Fresh mint", label="1 sprig"),
        ing("orange", "Orange slice", label="1"),
        garnish("Strawberry or extra cucumber", "optional"),
    ],
    steps=[
        "Add cucumber, orange, and mint to a highball and fill with ice.",
        "Pour in the Pimm's.",
        "Top with lemon-lime soda.",
        "Stir once from the bottom so the fruit perfume gets into the drink.",
        "Serve with a straw.",
    ],
)

add(
    "screwdriver",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Vodka",
    tags=["Citrus", "Refreshing", "Fruity"],
    timer=None,
    tip="Fresh orange juice makes this a different drink from carton juice. Two ounces of vodka is plenty — this should still taste like oranges.",
    ingredients=[
        ing("vodka", "Vodka", 2),
        ing("orange-juice", "Fresh orange juice", label="to top"),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Add the vodka.",
        "Top with orange juice and stir.",
        "Garnish with an orange slice.",
    ],
)

add(
    "sea-breeze",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Fruity", "Refreshing", "Tart"],
    timer=None,
    tip="The IBA ratio leans on cranberry, with grapefruit as the tart edge. Fresh grapefruit juice is sharper and better than bottled if you have it.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("cranberry", "Cranberry juice", 3),
        ing("grapefruit-juice", "Grapefruit juice", 1),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Add vodka, cranberry, and grapefruit juice.",
        "Stir until the color is even.",
        "Garnish with a lime wedge.",
    ],
)

add(
    "harvey-wallbanger",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Citrus", "Herbal", "Sweet"],
    timer=None,
    tip="It's a Screwdriver with a Galliano float. Pour the Galliano over a spoon so the vanilla-anise layer sits on top.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("orange-juice", "Orange juice", 4),
        ing("galliano", "Galliano", 0.5, "floated"),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a highball with ice and add vodka and orange juice.",
        "Stir.",
        "Float Galliano on top.",
        "Garnish with an orange slice.",
    ],
)

add(
    "grasshopper",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Liqueur & amaro",
    tags=["Minty", "Creamy", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Equal parts is the classic after-dinner spec. Shake it hard so the cream turns pale mint instead of separating.",
    ingredients=[
        ing("creme-menthe-green", "Green crème de menthe", 1),
        ing("creme-cacao", "White crème de cacao", 1),
        ing("cream", "Heavy cream", 1),
        garnish("Mint leaf", "optional"),
    ],
    steps=[
        "Add green crème de menthe, white crème de cacao, and cream to a shaker.",
        "Fill with ice and shake until thick and cold.",
        "Strain into a chilled coupe.",
        "Garnish with a small mint leaf if you want the color echoed.",
    ],
)

add(
    "blue-lagoon",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Sweet", "Citrus", "Refreshing"],
    timer=None,
    tip="Blue curaçao is sweet orange liqueur with color. The lemonade (or lemon and soda) is what keeps it from tasting like syrup.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("blue-curacao", "Blue curaçao", 0.75),
        ing("lemonade", "Lemonade", label="to top"),
        garnish("Lemon wheel", "1"),
        garnish("Cherry", "1"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Add vodka and blue curaçao.",
        "Top with lemonade and stir until the blue is even.",
        "Garnish with a lemon wheel and a cherry.",
    ],
)

add(
    "hurricane",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Rum",
    tags=["Tropical", "Fruity", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Pat O'Brien's New Orleans original leans on passion fruit, not a generic fruit punch. Fresh lime or lemon keeps the sweetness in check.",
    ingredients=[
        ing("dark-rum", "Dark rum", 2),
        ing("white-rum", "White rum", 1),
        ing("passion-puree", "Passion fruit puree", 2),
        ing("lemon", "Fresh lemon juice", 1),
        ing("orange-juice", "Orange juice", 1),
        ing("grenadine", "Grenadine", 0.5),
        garnish("Orange slice and cherry", "1 each"),
    ],
    steps=[
        "Add both rums, passion fruit, lemon, orange juice, and grenadine to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into a hurricane glass filled with fresh ice.",
        "Garnish with an orange slice and a cherry.",
    ],
)

add(
    "appletini",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Fruity", "Sweet", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Sour apple schnapps is already sweet. The lemon juice is there so the drink tastes like green apple and not like candy alone.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("apple-schnapps", "Sour apple schnapps", 1),
        ing("lemon", "Fresh lemon juice", 0.5),
        garnish("Apple slice", "1 thin slice"),
    ],
    steps=[
        "Add vodka, apple schnapps, and lemon to a shaker with ice.",
        "Shake until cold.",
        "Strain into a chilled coupe.",
        "Garnish with a thin apple slice.",
    ],
)

add(
    "midori-sour",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Liqueur & amaro",
    tags=["Sweet", "Citrus", "Fruity"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Midori is sweet melon liqueur. Equal attention to lemon and lime keeps the neon color and stops it tasting like a mixer shot.",
    ingredients=[
        ing("midori", "Midori", 1.5),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("lime", "Fresh lime juice", 0.5),
        ing("soda", "Soda water", label="a splash", optional=True),
        garnish("Lime wheel", "1"),
    ],
    steps=[
        "Add Midori, lemon, and lime to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass.",
        "Add a splash of soda if you want it longer.",
        "Garnish with a lime wheel.",
    ],
)

add(
    "rusty-nail",
    method="Built",
    ice="Large clear cube",
    difficulty="Easy",
    minutes=2,
    family="Whiskey",
    tags=["Sweet", "Herbal", "Spirit-Forward"],
    timer=None,
    tip="Drambuie is Scotch liqueur sweetened with heather honey and herbs. Stir just enough to chill — this is nearly a sipper.",
    ingredients=[
        ing("scotch", "Blended Scotch", 1.5),
        ing("drambuie", "Drambuie", 0.75),
        garnish("Lemon twist", "optional"),
    ],
    steps=[
        "Add Scotch and Drambuie to a rocks glass.",
        "Add one large cube.",
        "Stir until cold.",
        "Twist a lemon peel over the top if you want a brighter aroma.",
    ],
)

add(
    "rob-roy",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Whiskey",
    tags=["Spirit-Forward", "Sweet", "Herbal"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A Rob Roy is a Manhattan with Scotch. A blended whisky stays friendly; a smoky Islay makes a bolder, peaty version.",
    ingredients=[
        ing("scotch", "Blended Scotch", 2),
        ing("sweet-vermouth", "Sweet vermouth", 1),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Cocktail cherry", "1"),
    ],
    steps=[
        "Add Scotch, sweet vermouth, and bitters to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain into a chilled coupe.",
        "Garnish with a cocktail cherry.",
    ],
)

add(
    "gibson",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Spirit-Forward", "Savory"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="The cocktail onion is the whole difference from a Dry Martini. One onion is correct; three is a statement. Rinse them if the jar liquid is harsh.",
    ingredients=[
        ing("gin", "Gin", 2.5),
        ing("dry-vermouth", "Dry vermouth", 0.5),
        garnish("Cocktail onions", "1 to 3"),
    ],
    steps=[
        "Add gin and dry vermouth to a mixing glass of ice.",
        "Stir until icy.",
        "Strain into a chilled martini glass or coupe.",
        "Garnish with one to three cocktail onions on a pick.",
    ],
)

add(
    "french-connection",
    method="Built",
    ice="Large clear cube",
    difficulty="Easy",
    minutes=2,
    family="Brandy",
    tags=["Nutty", "Sweet", "Spirit-Forward"],
    timer=None,
    tip="An after-dinner pour: cognac and amaretto, nothing else. Let the cube melt a little before the second sip.",
    ingredients=[
        ing("cognac", "Cognac", 1.5),
        ing("amaretto", "Amaretto", 1),
    ],
    steps=[
        "Add cognac and amaretto to a rocks glass.",
        "Add one large cube.",
        "Stir briefly until chilled.",
        "Serve without a garnish.",
    ],
)

add(
    "between-the-sheets",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Mixed",
    tags=["Citrus", "Spirit-Forward", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A Jazz Age sour: think Sidecar, with white rum sharing the cognac's job. It should be tart, not creamy.",
    ingredients=[
        ing("white-rum", "White rum", 0.75),
        ing("cognac", "Cognac", 0.75),
        ing("orange-liqueur", "Orange liqueur", 0.75),
        ing("lemon", "Fresh lemon juice", 0.5),
        garnish("Lemon twist", "1"),
    ],
    steps=[
        "Add rum, cognac, orange liqueur, and lemon to a shaker with ice.",
        "Shake until cold.",
        "Strain into a chilled coupe.",
        "Garnish with a lemon twist.",
    ],
)

add(
    "stinger",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=3,
    family="Brandy",
    tags=["Minty", "Spirit-Forward", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Use white crème de menthe so the drink stays pale. Green mint liqueur makes a different, brighter-looking cocktail.",
    ingredients=[
        ing("cognac", "Cognac", 2.25),
        ing("creme-menthe", "White crème de menthe", 0.75),
        garnish("Mint sprig", "optional"),
    ],
    steps=[
        "Add cognac and white crème de menthe to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain into a chilled coupe, or over a large cube.",
        "Garnish with a small mint sprig if you like.",
    ],
)

add(
    "horses-neck",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Brandy",
    tags=["Refreshing", "Citrus", "Sparkling"],
    timer=None,
    tip="The whole point is the long lemon peel spiraled in the glass so it looks like a horse's neck. Cut it in one piece with a channel knife or a peeler.",
    ingredients=[
        ing("cognac", "Cognac or whiskey", 2, any_of=["cognac", "bourbon", "rye"]),
        ing("ginger-ale", "Ginger ale", label="to top"),
        ing("angostura", "Angostura bitters", label="2 dashes", optional=True),
        garnish("Long lemon peel", "1 spiral"),
    ],
    steps=[
        "Cut a long lemon peel and coil it inside a highball so one end hangs over the rim.",
        "Fill the glass with ice.",
        "Add cognac or whiskey, and bitters if you want a drier edge.",
        "Top with ginger ale and stir once.",
    ],
)

add(
    "michelada",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Wine & beer",
    tags=["Savory", "Spicy", "Refreshing"],
    timer=None,
    tip="Season the beer, don't drown it. A light Mexican lager works better than a bitter IPA. Tajín on the rim is the modern standard.",
    ingredients=[
        ing("lager", "Mexican lager", label="to top"),
        ing("lime", "Fresh lime juice", 1),
        ing("hot-sauce", "Hot sauce", label="3 dashes"),
        ing("worcestershire", "Worcestershire sauce", label="3 dashes"),
        ing("salt", "Salt or Tajín", label="for the rim"),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Rim a pint glass with lime and dip it in salt or Tajín.",
        "Add lime juice, hot sauce, and Worcestershire.",
        "Fill with ice and pour in a cold lager.",
        "Stir once, gently, and garnish with a lime wedge.",
    ],
)

add(
    "carajillo",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Liqueur & amaro",
    tags=["Coffee", "Sweet", "Spirit-Forward"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="In Mexico the carajillo is usually Licor 43 shaken hard with espresso over ice. In Spain it is often brandy stirred into hot coffee. This spec is the cold, foamy one.",
    ingredients=[
        ing("licor-43", "Licor 43", 2),
        ing("espresso", "Fresh espresso", 1.5),
        garnish("Coffee beans", "optional"),
    ],
    steps=[
        "Pull a fresh espresso and let the worst of the heat leave it.",
        "Add Licor 43 and espresso to a shaker with ice.",
        "Shake hard until frothy and cold.",
        "Strain over a large cube, or serve up in a small glass.",
        "Grate a little orange zest or float three beans if you want a garnish.",
    ],
)

add(
    "oaxaca-old-fashioned",
    method="Stirred",
    ice="Large clear cube",
    difficulty="Medium",
    minutes=4,
    family="Agave",
    tags=["Smoky", "Spirit-Forward", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Phil Ward's 2007 drink from Death & Co. Reposado brings oak, mezcal brings smoke, and a teaspoon of agave replaces the sugar.",
    ingredients=[
        ing("reposado", "Reposado tequila", 1.5),
        ing("mezcal", "Mezcal", 0.5),
        ing("agave", "Agave syrup", label="1 tsp"),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Orange or grapefruit peel", "1, flamed if you like"),
    ],
    steps=[
        "Add reposado, mezcal, agave, and bitters to a mixing glass.",
        "Fill with ice and stir until cold and slightly sweet on the nose.",
        "Strain over a large cube in a rocks glass.",
        "Express a wide orange or grapefruit peel. Flame it only if you are comfortable with a match near alcohol.",
    ],
)

add(
    "division-bell",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Mezcal",
    tags=["Smoky", "Bitter", "Citrus"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Phil Ward's mezcal Last Word. Aperol takes the place of green Chartreuse, so the drink is smoky and bittersweet rather than alpine.",
    ingredients=[
        ing("mezcal", "Mezcal", 0.75),
        ing("aperol", "Aperol", 0.75),
        ing("maraschino", "Maraschino liqueur", 0.75),
        ing("lime", "Fresh lime juice", 0.75),
        garnish("Grapefruit peel", "1"),
    ],
    steps=[
        "Add mezcal, Aperol, maraschino, and lime to a shaker with ice.",
        "Shake until cold.",
        "Double-strain into a chilled coupe.",
        "Express a grapefruit peel over the top.",
    ],
)

add(
    "final-ward",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Whiskey",
    tags=["Herbal", "Citrus", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Another Phil Ward equal-parts riff, this time with rye and lemon in place of gin and lime. It should be bright and a little stern.",
    ingredients=[
        ing("rye", "Rye whiskey", 0.75),
        ing("green-chartreuse", "Green Chartreuse", 0.75),
        ing("maraschino", "Maraschino liqueur", 0.75),
        ing("lemon", "Fresh lemon juice", 0.75),
    ],
    steps=[
        "Add rye, green Chartreuse, maraschino, and lemon to a shaker.",
        "Fill with ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "Serve without a garnish.",
    ],
)

add(
    "tipperary",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Whiskey",
    tags=["Herbal", "Spirit-Forward", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Irish whiskey, sweet vermouth, and a smaller measure of green Chartreuse. The Chartreuse should thread through the whiskey, not replace it.",
    ingredients=[
        ing("irish", "Irish whiskey", 1.5),
        ing("sweet-vermouth", "Sweet vermouth", 0.75),
        ing("green-chartreuse", "Green Chartreuse", 0.5),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Add Irish whiskey, sweet vermouth, Chartreuse, and bitters to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain into a chilled coupe.",
        "Garnish with an orange twist.",
    ],
)

add(
    "old-pal",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Whiskey",
    tags=["Bitter", "Spirit-Forward", "Herbal"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A drier Boulevardier from 1920s Paris: dry vermouth instead of sweet. A lemon peel suits it better than an orange.",
    ingredients=[
        ing("rye", "Rye whiskey", 1),
        ing("dry-vermouth", "Dry vermouth", 1),
        ing("campari", "Campari", 1),
        garnish("Lemon peel", "1"),
    ],
    steps=[
        "Add rye, dry vermouth, and Campari to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain into a chilled coupe, or over a cube if you want it longer.",
        "Express a lemon peel over the top.",
    ],
)

add(
    "adonis",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Wine & beer",
    tags=["Low-ABV", "Herbal", "Nutty"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A 19th-century low-ABV classic. Fino keeps it crisp; an amontillado makes it nuttier. Either is a real Adonis.",
    ingredients=[
        ing("fino", "Fino or amontillado sherry", 1.5, any_of=["fino", "sweet-sherry"]),
        ing("sweet-vermouth", "Sweet vermouth", 1.5),
        ing("orange-bitters", "Orange bitters", label="2 dashes"),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Add sherry, sweet vermouth, and orange bitters to a mixing glass.",
        "Fill with ice and stir until cold.",
        "Strain into a chilled coupe or Nick and Nora.",
        "Garnish with an orange twist.",
    ],
)

add(
    "bronx",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Fruity", "Herbal"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A pre-Prohibition perfect martini with orange juice. Shake it, because of the juice, and keep the orange measure modest so the gin still leads.",
    ingredients=[
        ing("gin", "Gin", 1.5),
        ing("sweet-vermouth", "Sweet vermouth", 0.5),
        ing("dry-vermouth", "Dry vermouth", 0.5),
        ing("orange-juice", "Fresh orange juice", 1),
        garnish("Orange peel", "1"),
    ],
    steps=[
        "Add gin, both vermouths, and orange juice to a shaker with ice.",
        "Shake until cold and lightly foamy.",
        "Double-strain into a chilled coupe.",
        "Garnish with an orange peel.",
    ],
)

add(
    "pink-lady",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Gin",
    tags=["Fruity", "Citrus", "Floral"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Applejack gives the drink backbone; grenadine is only a blush of color and berry. The egg white is what makes it a lady and not a pink sour water.",
    ingredients=[
        ing("gin", "Gin", 1.5),
        ing("applejack", "Applejack", 0.5),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("grenadine", "Grenadine", 0.25),
        ing("egg-white", "Egg white", 0.75, "1 white"),
        garnish("Cocktail cherry", "1"),
    ],
    steps=[
        "Add gin, applejack, lemon, grenadine, and egg white to a shaker.",
        "Dry-shake without ice until foamy.",
        "Add ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "Garnish with a cherry.",
    ],
)

add(
    "hot-toddy",
    method="Built",
    ice="Served hot",
    difficulty="Easy",
    minutes=5,
    family="Whiskey",
    tags=["Sweet", "Citrus", "Spirit-Forward"],
    timer=None,
    tip="Hot, not boiling. Boiling water blasts the aroma out of the whiskey. Honey dissolves more easily if you stir it in before the lemon.",
    ingredients=[
        ing("bourbon", "Whiskey", 2, any_of=["bourbon", "rye", "irish"]),
        ing("honey", "Honey", label="2 tsp"),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("hot-water", "Hot water", label="about 4 oz"),
        garnish("Lemon wheel, clove, cinnamon", "as you like"),
    ],
    steps=[
        "Warm a mug with a splash of hot water, then tip it out.",
        "Add whiskey, honey, and lemon juice.",
        "Fill with hot water, just off the boil.",
        "Stir until the honey dissolves.",
        "Garnish with a lemon wheel, a clove, or a cinnamon stick.",
    ],
)

add(
    "sangria",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=6,
    family="Wine & beer",
    tags=["Fruity", "Sweet", "Refreshing"],
    timer=None,
    tip="This is a single-glass measure. For a pitcher, multiply by six and let the fruit sit in the fridge for an hour before you add soda.",
    ingredients=[
        ing("red-wine", "Dry red wine", 4),
        ing("cognac", "Cognac or brandy", 0.5),
        ing("orange-liqueur", "Orange liqueur", 0.5),
        ing("orange-juice", "Orange juice", 0.5),
        ing("simple", "Simple syrup", 0.25, optional=True),
        ing("orange", "Orange slices", label="2"),
        garnish("Apple slices", "a few"),
        garnish("Soda water", "optional splash"),
    ],
    steps=[
        "Add orange slices to a wine glass.",
        "Pour in red wine, cognac, orange liqueur, orange juice, and syrup if the wine is very dry.",
        "Add ice and stir.",
        "Top with a splash of soda if you want it livelier, and add apple slices.",
    ],
)

add(
    "pisco-punch",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Brandy",
    tags=["Tropical", "Citrus", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="The 19th-century San Francisco punch used a secret pineapple gum syrup. Pineapple juice plus a little rich syrup is the honest home version.",
    ingredients=[
        ing("pisco", "Pisco", 2),
        ing("pineapple", "Pineapple juice", 1.5),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("simple", "Simple syrup", 0.5),
        garnish("Pineapple chunk", "1"),
    ],
    steps=[
        "Add pisco, pineapple juice, lemon, and syrup to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass or small goblet.",
        "Garnish with a chunk of pineapple.",
    ],
)

add(
    "sherry-cobbler",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Easy",
    minutes=4,
    family="Wine & beer",
    tags=["Low-ABV", "Citrus", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A 19th-century hit that is back on modern menus. Crushed ice and a straw are part of the style, not decoration.",
    ingredients=[
        ing("sweet-sherry", "Amontillado or oloroso", 3, any_of=["sweet-sherry", "fino"]),
        ing("simple", "Simple syrup", 0.5),
        ing("orange", "Orange slices", label="2 slices"),
        garnish("Berries and mint", "a small handful"),
    ],
    steps=[
        "Add orange slices, sherry, and syrup to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into a glass packed with crushed ice.",
        "Top with more crushed ice, fruit, and mint, and serve with a straw.",
    ],
)

add(
    "suffering-bastard",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=4,
    family="Mixed",
    tags=["Citrus", "Spicy", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Joe Scialom created it in Cairo in the 1940s as a hangover cure. Shake the spirits and lime, then lengthen with ginger beer — don't shake the soda.",
    ingredients=[
        ing("gin", "Gin", 1),
        ing("cognac", "Cognac or brandy", 1),
        ing("lime", "Fresh lime juice", 0.5),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        ing("ginger-beer", "Ginger beer", label="to top"),
        garnish("Mint sprig", "1"),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Add gin, cognac, lime, and bitters to a shaker with ice.",
        "Shake until cold.",
        "Strain into an ice-filled Collins glass or tiki mug.",
        "Top with ginger beer.",
        "Garnish with mint and a lime wedge.",
    ],
)

add(
    "three-dots-and-a-dash",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Pro",
    minutes=6,
    family="Rum",
    tags=["Tropical", "Spicy", "Citrus"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Donn Beach's garnish is Morse code for V: three cherry dots and a pineapple dash. The allspice dram is the spice that makes the drink.",
    ingredients=[
        ing("agricole", "Rhum agricole", 1.5),
        ing("aged-rum", "Aged rum", 0.5),
        ing("lime", "Fresh lime juice", 0.5),
        ing("orange-juice", "Orange juice", 0.5),
        ing("honey", "Honey syrup (1:1)", 0.5),
        ing("falernum", "Falernum", 0.25),
        ing("allspice", "Allspice dram", 0.25),
        ing("angostura", "Angostura bitters", label="1 dash"),
        garnish("Three cherries and a pineapple stick", "the dots and the dash"),
    ],
    steps=[
        "Add both rums, lime, orange, honey syrup, falernum, allspice dram, and bitters to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into a tiki mug or pilsner packed with crushed ice.",
        "Garnish with three cherries in a row and one pineapple stick.",
    ],
)

add(
    "missionarys-downfall",
    method="Blended",
    ice="Blended, served up",
    difficulty="Pro",
    minutes=6,
    family="Rum",
    tags=["Minty", "Tropical", "Fruity"],
    timer={"step": 2, "verb": "blend", "seconds": 15},
    tip="Donn Beach's drink is blended with mint, not muddled in a glass. A short blend keeps it silky. Over-blending heats it and bruises the mint.",
    ingredients=[
        ing("white-rum", "White rum", 1),
        ing("peach-brandy", "Peach brandy", 0.5),
        ing("honey", "Honey syrup (1:1)", 0.75),
        ing("lime", "Fresh lime juice", 0.75),
        ing("pineapple", "Pineapple juice", 1),
        ing("mint", "Fresh mint leaves", label="8 leaves"),
        garnish("Mint sprig", "1"),
    ],
    steps=[
        "Add rum, peach brandy, honey syrup, lime, pineapple, and mint to a blender.",
        "Add a small handful of ice.",
        "Blend just until smooth and pale green.",
        "Strain into a chilled coupe or small goblet if you want it elegant, or pour it as a short frozen drink.",
        "Garnish with a mint sprig.",
    ],
)

add(
    "fernandito",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Liqueur & amaro",
    tags=["Bitter", "Sweet", "Refreshing"],
    timer=None,
    tip="Fernet con Coca is Argentina's everyday highball. A full two ounces of Fernet is the local strength; use less if you want it milder.",
    ingredients=[
        ing("fernet", "Fernet-Branca", 2),
        ing("cola", "Cola", label="to top"),
        garnish("Lime wedge", "optional"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Pour in the Fernet.",
        "Top with cold cola and stir once.",
        "Add a lime wedge only if you want a little acid against the bitterness.",
    ],
)

add(
    "planters-punch",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Medium",
    minutes=5,
    family="Rum",
    tags=["Tropical", "Citrus", "Spicy"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="The old rhyme is one of sour, two of sweet, three of strong, four of weak. This measure follows that shape with Jamaican rum in the lead.",
    ingredients=[
        ing("jamaican-rum", "Jamaican rum", 2),
        ing("lime", "Fresh lime juice", 1),
        ing("demerara", "Demerara syrup", 0.75),
        ing(None, "Cold water", 1, counts=False),
        ing("angostura", "Angostura bitters", label="3 dashes"),
        garnish("Mint sprig", "1"),
        garnish("Grated nutmeg", "a dusting"),
    ],
    steps=[
        "Add rum, lime, demerara syrup, water, and bitters to a shaker with ice.",
        "Shake until cold.",
        "Strain over crushed ice in a tall glass or tiki mug.",
        "Garnish with mint and a grate of nutmeg.",
    ],
)

add(
    "tequila-shot",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=1,
    family="Tequila",
    tags=["Spirit-Forward", "Citrus"],
    timer=None,
    tip="Use a blanco you'd sip. Lick the salt, take the tequila, then the lime — salt first changes how your tongue reads the spirit.",
    ingredients=[
        ing("tequila", "Blanco tequila", 1.5),
        garnish("Salt", "a pinch"),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Pour a chilled blanco into a shot glass.",
        "Put a pinch of salt on the back of your hand, or on the web between thumb and finger.",
        "Have a lime wedge ready.",
        "Salt, tequila, then lime, in that order.",
    ],
)

add(
    "jagerbomb",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=1,
    family="Liqueur & amaro",
    tags=["Herbal", "Sweet"],
    timer=None,
    tip="Drop the shot in and drink it while it's still fizzing. Let the glass sit and the Jägermeister sinks and the trick is over.",
    ingredients=[
        ing("jagermeister", "Jägermeister", 1),
        ing("energy-drink", "Cold energy drink", label="about 4 oz"),
    ],
    steps=[
        "Fill a rocks or pint glass about halfway with cold energy drink.",
        "Pour Jägermeister into a shot glass.",
        "Drop the shot glass into the energy drink.",
        "Drink it straight away while it is still mixed and fizzy.",
    ],
)

add(
    "lemon-drop-shot",
    method="Shaken",
    ice="None in the glass",
    difficulty="Easy",
    minutes=2,
    family="Vodka",
    tags=["Citrus", "Sweet", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 8},
    tip="The sugar rim is the sweet half of the bite. Keep the pour itself lemony so it still tastes like a lemon drop and not like syrup.",
    ingredients=[
        ing("vodka", "Vodka", 1.25),
        ing("lemon", "Fresh lemon juice", 0.5),
        garnish("Sugar", "for the rim"),
        garnish("Lemon wedge", "1"),
    ],
    steps=[
        "Sugar the rim of a shot glass.",
        "Add vodka and lemon juice to a shaker with ice and shake briefly.",
        "Strain into the shot glass.",
        "Serve with a lemon wedge on the side.",
    ],
)

add(
    "kamikaze",
    method="Shaken",
    ice="None in the glass",
    difficulty="Easy",
    minutes=2,
    family="Vodka",
    tags=["Citrus", "Tart", "Spirit-Forward"],
    timer={"step": 1, "verb": "shake", "seconds": 8},
    tip="A Kamikaze is a tiny vodka sour with orange liqueur. Serve it as a shot, or stretch the same ratio into a short coupe if you want to sip.",
    ingredients=[
        ing("vodka", "Vodka", 1),
        ing("orange-liqueur", "Orange liqueur", 0.5),
        ing("lime", "Fresh lime juice", 0.5),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Add vodka, orange liqueur, and lime to a shaker with ice.",
        "Shake briefly until cold.",
        "Strain into a shot glass.",
        "Serve with a lime wedge.",
    ],
)

add(
    "b-52",
    method="Layered",
    ice="None",
    difficulty="Medium",
    minutes=3,
    family="Liqueur & amaro",
    tags=["Coffee", "Creamy", "Sweet"],
    timer=None,
    tip="Layer in order of density: coffee liqueur, then Irish cream, then Grand Marnier. Touch the spoon to the inside of the glass and pour slowly.",
    ingredients=[
        ing("coffee-liqueur", "Coffee liqueur", 0.5),
        ing("irish-cream", "Irish cream", 0.5),
        ing("grand-marnier", "Grand Marnier", 0.5),
    ],
    steps=[
        "Pour coffee liqueur into a shot or pousse-café glass.",
        "Float Irish cream over the back of a spoon so it sits in a second band.",
        "Float Grand Marnier the same way for a third band.",
        "Serve without stirring so the three stripes stay clean.",
    ],
)

add(
    "green-tea-shot",
    method="Shaken",
    ice="None in the glass",
    difficulty="Easy",
    minutes=2,
    family="Whiskey",
    tags=["Sweet", "Fruity", "Citrus"],
    timer={"step": 1, "verb": "shake", "seconds": 8},
    tip="It tastes vaguely like iced tea if the peach and lemon are in balance. It does not contain tea. A splash of lemon-lime soda is the bar version some places use instead of sour mix.",
    ingredients=[
        ing("irish", "Irish whiskey", 0.5),
        ing("peach-schnapps", "Peach schnapps", 0.5),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("simple", "Simple syrup", 0.25),
        garnish("Lemon wedge", "optional"),
    ],
    steps=[
        "Add Irish whiskey, peach schnapps, lemon, and syrup to a shaker with ice.",
        "Shake briefly until cold.",
        "Strain into a shot glass.",
        "Serve with a lemon wedge if you want a chaser.",
    ],
)

add(
    "baby-guinness",
    method="Layered",
    ice="None",
    difficulty="Easy",
    minutes=2,
    family="Liqueur & amaro",
    tags=["Coffee", "Creamy", "Sweet"],
    timer=None,
    tip="The Irish cream has to sit on the coffee liqueur like the head of a pint. If it sinks, the cream was poured too fast or the liqueur was warm.",
    ingredients=[
        ing("coffee-liqueur", "Coffee liqueur", 0.75),
        ing("irish-cream", "Irish cream", 0.5),
    ],
    steps=[
        "Pour coffee liqueur into a shot glass, leaving room for a head.",
        "Rest a spoon against the side of the glass.",
        "Pour Irish cream slowly over the spoon so it floats.",
        "Stop when it looks like a tiny stout. Don't stir.",
    ],
)

add(
    "sambuca-shot",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=1,
    family="Liqueur & amaro",
    tags=["Herbal", "Sweet"],
    timer=None,
    tip="Con la mosca means with the fly: three coffee beans for health, wealth, and happiness. Sip it. If you flame it, blow it out before anyone drinks.",
    ingredients=[
        ing("sambuca", "Sambuca", 1.5),
        garnish("Coffee beans", "3"),
    ],
    steps=[
        "Pour sambuca into a shot glass.",
        "Float three coffee beans on top.",
        "If you light it, let it warm for a few seconds, then cover the glass to put the flame out.",
        "Drink it warm, not while it is still burning.",
    ],
)

add(
    "pickleback",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=1,
    family="Whiskey",
    tags=["Savory", "Spirit-Forward"],
    timer=None,
    tip="Whiskey first, pickle brine second, as a chaser — not mixed in one glass. Cold brine from a good pickle jar beats the thin liquid in some jars of chips.",
    ingredients=[
        ing("irish", "Irish whiskey", 1.5, any_of=["irish", "bourbon", "rye"]),
        ing("pickle-brine", "Pickle brine", 1.5),
        garnish("Pickle spear", "optional"),
    ],
    steps=[
        "Pour whiskey into one shot glass.",
        "Pour cold pickle brine into a second shot glass.",
        "Drink the whiskey.",
        "Chase it immediately with the brine. A pickle spear can follow.",
    ],
)

add(
    "washington-apple",
    method="Shaken",
    ice="None in the glass",
    difficulty="Easy",
    minutes=2,
    family="Whiskey",
    tags=["Fruity", "Sweet", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 8},
    tip="Canadian whisky, sour apple, and cranberry. It should taste like candied apple, with the whisky still noticeable underneath.",
    ingredients=[
        ing("canadian", "Canadian whisky", 0.75),
        ing("apple-schnapps", "Sour apple schnapps", 0.75),
        ing("cranberry", "Cranberry juice", 0.5),
        garnish("Apple slice", "optional"),
    ],
    steps=[
        "Add whisky, apple schnapps, and cranberry to a shaker with ice.",
        "Shake briefly until cold.",
        "Strain into a shot glass.",
        "Garnish with a thin apple slice if you have one.",
    ],
)

add(
    "shirley-temple",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Mocktail",
    tags=["Sweet", "Sparkling", "Fruity"],
    timer=None,
    tip="Grenadine is the color and the cherry flavor. A heavy hand makes it cloying — half an ounce is the grown-up measure of a kids' classic.",
    ingredients=[
        ing("lemon-lime", "Lemon-lime soda or ginger ale", label="to top", any_of=["lemon-lime", "ginger-ale"]),
        ing("grenadine", "Grenadine", 0.5),
        garnish("Maraschino cherry", "1"),
        garnish("Orange slice", "optional"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Add grenadine.",
        "Top with lemon-lime soda or ginger ale.",
        "Stir once and garnish with a cherry.",
    ],
)

add(
    "virgin-mojito",
    method="Muddled",
    ice="Crushed ice",
    difficulty="Easy",
    minutes=4,
    family="Mocktail",
    tags=["Minty", "Refreshing", "Citrus"],
    timer={"step": 1, "verb": "muddle", "seconds": 8},
    tip="Leave the rum out and keep everything else. Gentle muddling still matters — crushed mint tastes grassy even without alcohol.",
    ingredients=[
        ing("lime", "Lime, cut into wedges", label="1 lime"),
        ing("sugar", "Sugar", label="2 tsp"),
        ing("mint", "Fresh mint leaves", label="8 leaves"),
        ing("soda", "Soda water", label="to top"),
        garnish("Mint sprig", "1"),
    ],
    steps=[
        "Add lime wedges and sugar to a highball.",
        "Add mint and muddle gently.",
        "Fill with crushed ice.",
        "Top with soda and churn once.",
        "Finish with more ice and a mint sprig.",
    ],
)

add(
    "virgin-pina-colada",
    method="Blended",
    ice="Blended with ice",
    difficulty="Easy",
    minutes=4,
    family="Mocktail",
    tags=["Tropical", "Creamy", "Sweet"],
    timer={"step": 1, "verb": "blend", "seconds": 15},
    tip="Without rum, lime matters more. A half ounce keeps the coconut and pineapple from tasting like dessert sauce.",
    ingredients=[
        ing("pineapple", "Pineapple juice", 3),
        ing("coconut-cream", "Cream of coconut", 1.5),
        ing("lime", "Fresh lime juice", 0.5),
        garnish("Pineapple wedge", "1"),
        garnish("Cherry", "1"),
    ],
    steps=[
        "Add pineapple juice, cream of coconut, lime, and a cup of ice to a blender.",
        "Blend until smooth.",
        "Pour into a hurricane glass.",
        "Garnish with pineapple and a cherry.",
    ],
)

add(
    "arnold-palmer",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Mocktail",
    tags=["Citrus", "Refreshing", "Tart"],
    timer=None,
    tip="Half tea, half lemonade, named for the golfer. Unsweetened tea plus a lemonade that isn't syrupy is the version that still tastes refreshing after a full glass.",
    ingredients=[
        ing("iced-tea", "Iced tea", 4),
        ing("lemonade", "Lemonade", 4),
        garnish("Lemon wheel", "1"),
    ],
    steps=[
        "Fill a tall glass with ice.",
        "Pour iced tea and lemonade in equal parts.",
        "Stir.",
        "Garnish with a lemon wheel.",
    ],
)

add(
    "roy-rogers",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Mocktail",
    tags=["Sweet", "Sparkling"],
    timer=None,
    tip="The cola cousin of the Shirley Temple. Keep the grenadine to a splash so the cola still tastes like cola.",
    ingredients=[
        ing("cola", "Cola", label="to top"),
        ing("grenadine", "Grenadine", 0.5),
        garnish("Maraschino cherry", "1"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Add grenadine.",
        "Top with cola and stir once.",
        "Garnish with a cherry.",
    ],
)

add(
    "virgin-mary",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Mocktail",
    tags=["Savory", "Spicy", "Refreshing"],
    timer=None,
    tip="Build it like a Bloody Mary and simply leave the vodka out. Season until it tastes good on its own — tomato juice from the can is only the start.",
    ingredients=[
        ing("tomato", "Tomato juice", 5),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("worcestershire", "Worcestershire sauce", label="3 dashes"),
        ing("hot-sauce", "Hot sauce", label="3 dashes"),
        ing("celery-salt", "Celery salt", label="1 pinch"),
        ing("black-pepper", "Black pepper", label="1 grind"),
        garnish("Celery, lemon, olives", "as you like"),
    ],
    steps=[
        "Fill a highball with ice.",
        "Add tomato juice, lemon, Worcestershire, hot sauce, celery salt, and pepper.",
        "Stir from the bottom.",
        "Taste and adjust the heat or the lemon.",
        "Garnish the way you would a Bloody Mary.",
    ],
)

add(
    "cinderella",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Mocktail",
    tags=["Fruity", "Citrus", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A classic fancy mocktail from older bar books: three juices, a little grenadine, and sometimes a soda top. Shake the juices so they don't separate.",
    ingredients=[
        ing("orange-juice", "Orange juice", 2),
        ing("pineapple", "Pineapple juice", 2),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("grenadine", "Grenadine", 0.25),
        ing("soda", "Soda water", label="a splash", optional=True),
        garnish("Orange slice", "1"),
        garnish("Cherry", "1"),
    ],
    steps=[
        "Add orange juice, pineapple juice, lemon, and grenadine to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a highball or goblet.",
        "Top with a splash of soda if you want it lighter.",
        "Garnish with an orange slice and a cherry.",
    ],
)

add(
    "lemon-lime-and-bitters",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Mocktail",
    tags=["Bitter", "Citrus", "Refreshing"],
    timer=None,
    tip="An Australian and New Zealand bar staple. Dash the bitters in first and swirl them up the glass so you see the streaks. Bitters contain a trace of alcohol.",
    ingredients=[
        ing("angostura", "Angostura bitters", label="4 dashes"),
        ing("lemonade", "Lemonade", label="to top"),
        ing("lime", "Lime wedges", label="2 wedges"),
        garnish("Lime wheel", "1"),
    ],
    steps=[
        "Dash Angostura into a highball and swirl it up the sides.",
        "Add ice and squeeze in the lime wedges.",
        "Top with lemonade.",
        "Stir once and garnish with a lime wheel.",
    ],
)

add(
    "virgin-paloma",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Mocktail",
    tags=["Citrus", "Refreshing", "Tart"],
    timer=None,
    tip="Same bones as a Paloma, no tequila. Salt on the rim still wakes the grapefruit up.",
    ingredients=[
        ing("grapefruit-soda", "Grapefruit soda", label="to top"),
        ing("lime", "Fresh lime juice", 0.75),
        garnish("Salt", "optional rim"),
        garnish("Grapefruit wedge", "1"),
    ],
    steps=[
        "Salt half the rim of a highball if you like.",
        "Add lime juice and ice.",
        "Top with grapefruit soda and stir once.",
        "Garnish with a grapefruit wedge.",
    ],
)

add(
    "virgin-spritz",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Mocktail",
    tags=["Bitter", "Sparkling", "Refreshing"],
    timer=None,
    tip="Use a bitter alcohol-free aperitivo, not grenadine. The point is the same bitter-orange snap as an Italian spritz, with bubbles and an orange slice.",
    ingredients=[
        ing("na-aperitivo", "Non-alcoholic aperitivo", 2),
        ing("na-sparkling", "Non-alcoholic sparkling wine or soda", label="to top", any_of=["na-sparkling", "soda"]),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a large wine glass with ice.",
        "Pour in the non-alcoholic aperitivo.",
        "Top with alcohol-free sparkling wine, or soda if that's what you have.",
        "Stir once, gently, and add an orange slice.",
    ],
)
