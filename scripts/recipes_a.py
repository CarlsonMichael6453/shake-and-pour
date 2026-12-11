"""Recipes for drinks 1–50. Specs follow widely taught bar standards (IBA, classic bar books, and the modern specs named in each tip)."""

from cabinet import garnish, ing

R = {}


def add(slug, **kw):
    R[slug] = kw


add(
    "negroni",
    method="Stirred",
    ice="Large clear cube",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Bitter", "Spirit-Forward", "Herbal"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Keep the vermouth in the fridge. Equal parts only tastes polished when the vermouth is fresh.",
    ingredients=[
        ing("gin", "Gin", 1),
        ing("campari", "Campari", 1),
        ing("sweet-vermouth", "Sweet vermouth", 1),
        garnish("Orange peel", "1 wide peel"),
    ],
    steps=[
        "Add the gin, Campari, and sweet vermouth to a mixing glass.",
        "Fill with ice and stir until the glass frosts and the drink turns silky.",
        "Strain over a large clear cube in a rocks glass.",
        "Express an orange peel over the surface, glide it around the rim, and drop it in.",
    ],
)

add(
    "margarita",
    method="Shaken",
    ice="Served up, or cubed ice in a rocks glass",
    difficulty="Easy",
    minutes=4,
    family="Tequila",
    tags=["Citrus", "Tart", "Refreshing"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Salt only half the rim so each sip can be salty or clean. A 100% agave blanco keeps the lime bright.",
    ingredients=[
        ing("tequila", "Blanco tequila", 2),
        ing("orange-liqueur", "Orange liqueur", 1),
        ing("lime", "Fresh lime juice", 1),
        garnish("Salt", "for the rim"),
        garnish("Lime wheel", "1 wheel"),
    ],
    steps=[
        "Swipe a spent lime around half the rim of a coupe or rocks glass and dip that half in salt.",
        "Add tequila, orange liqueur, and lime juice to a shaker.",
        "Fill with ice and shake hard until the tin is frosty.",
        "Strain into the glass — up, or over fresh ice if you want it longer.",
        "Garnish with a lime wheel.",
    ],
)

add(
    "old-fashioned",
    method="Stirred",
    ice="Large clear cube",
    difficulty="Easy",
    minutes=4,
    family="Whiskey",
    tags=["Spirit-Forward", "Sweet", "Bitter"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A barspoon of rich demerara syrup dissolves more evenly than a dry sugar cube, and it still tastes like the original cocktail.",
    ingredients=[
        ing("bourbon", "Bourbon or rye", 2, any_of=["bourbon", "rye"]),
        ing("demerara", "Demerara syrup", 0.25, "1 barspoon"),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Orange peel", "1 twist"),
        garnish("Cocktail cherry", "1 cherry"),
    ],
    steps=[
        "Add whiskey, demerara syrup, and bitters to a mixing glass.",
        "Fill with ice and stir until well chilled and diluted.",
        "Strain over a large cube in a rocks glass.",
        "Express an orange twist over the drink and drop it in with a cocktail cherry.",
    ],
)

add(
    "dry-martini",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Spirit-Forward", "Herbal"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Stir, don't shake, if you want it crystal clear. Five-to-one is dry without tasting like cold gin alone.",
    ingredients=[
        ing("gin", "Gin", 2.5),
        ing("dry-vermouth", "Dry vermouth", 0.5),
        garnish("Lemon twist or olive", "1 twist or 1 olive"),
    ],
    steps=[
        "Chill a martini glass or coupe with ice while you stir.",
        "Add gin and dry vermouth to a mixing glass, fill with ice, and stir until very cold.",
        "Dump the ice from the serving glass.",
        "Strain the martini in. No ice in the glass.",
        "Twist a lemon peel over the top, or garnish with a single olive.",
    ],
)

add(
    "espresso-martini",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Vodka",
    tags=["Coffee", "Sweet", "Spirit-Forward"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="The crema is the point. Use espresso that was just pulled, and shake hard enough that the tin hurts a little.",
    ingredients=[
        ing("vodka", "Vodka", 1.5),
        ing("coffee-liqueur", "Coffee liqueur", 1),
        ing("espresso", "Fresh espresso", 1),
        ing("simple", "Simple syrup", 0.25),
        garnish("Coffee beans", "3 beans"),
    ],
    steps=[
        "Pull a fresh shot of espresso and let it stand for a few seconds so it isn't scalding.",
        "Add vodka, coffee liqueur, espresso, and syrup to a shaker.",
        "Fill with ice and shake hard until the tin is painfully cold and frothy.",
        "Double-strain into a chilled coupe.",
        "Float three coffee beans on the crema.",
    ],
)

add(
    "daiquiri",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Rum",
    tags=["Citrus", "Tart", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="This is a sour, not a blended slush. If it tastes sharp, add a teaspoon more syrup; if it tastes dull, add a squeeze more lime.",
    ingredients=[
        ing("white-rum", "White rum", 2),
        ing("lime", "Fresh lime juice", 1),
        ing("simple", "Simple syrup", 0.75),
        garnish("Lime wheel", "1 thin wheel"),
    ],
    steps=[
        "Add rum, lime juice, and simple syrup to a shaker.",
        "Fill with ice and shake until the tin frosts.",
        "Double-strain into a chilled coupe.",
        "Garnish with a thin lime wheel, or leave it bare.",
    ],
)

add(
    "aperol-spritz",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Wine & beer",
    tags=["Bitter", "Sparkling", "Refreshing"],
    timer=None,
    tip="The 3-2-1 pour (Prosecco, Aperol, soda) keeps it refreshing instead of syrupy. Use a big wine glass so the orange has room.",
    ingredients=[
        ing("prosecco", "Prosecco", 3),
        ing("aperol", "Aperol", 2),
        ing("soda", "Soda water", 1),
        garnish("Orange slice", "1 half-moon"),
    ],
    steps=[
        "Fill a large wine glass with ice.",
        "Pour in the Prosecco, then the Aperol.",
        "Add a splash of soda and give one gentle turn with a barspoon.",
        "Tuck in an orange slice and serve while it's still sparkling.",
    ],
)

add(
    "paloma",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Tequila",
    tags=["Citrus", "Refreshing", "Tart"],
    timer=None,
    tip="Grapefruit soda does the heavy lifting. A pinch of salt on the rim, or in the drink, makes the citrus taste sweeter.",
    ingredients=[
        ing("tequila", "Blanco tequila", 2),
        ing("lime", "Fresh lime juice", 0.5),
        ing("grapefruit-soda", "Grapefruit soda", label="to top"),
        garnish("Salt", "optional rim"),
        garnish("Grapefruit or lime wedge", "1 wedge"),
    ],
    steps=[
        "If you like, salt half the rim of a highball glass.",
        "Add tequila and lime juice, then fill the glass with ice.",
        "Top with grapefruit soda and stir once.",
        "Garnish with a grapefruit or lime wedge.",
    ],
)

add(
    "whiskey-sour",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Whiskey",
    tags=["Citrus", "Tart", "Spirit-Forward"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Egg white is optional, but a dry shake (no ice) before the ice shake is what turns it into that silky foam cap.",
    ingredients=[
        ing("bourbon", "Bourbon or rye", 2, any_of=["bourbon", "rye"]),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.75),
        ing("egg-white", "Egg white", 0.75, "1 white", optional=True),
        garnish("Lemon wheel or cherry", "1"),
        garnish("Angostura bitters", "3 drops on the foam"),
    ],
    steps=[
        "Add whiskey, lemon juice, syrup, and egg white if you're using it to a shaker.",
        "If using egg white, seal and shake for a few seconds with no ice to build foam.",
        "Add ice and shake hard until the tin frosts.",
        "Strain over fresh ice in a rocks glass, or into a coupe.",
        "Dot the foam with bitters and garnish with lemon or a cherry.",
    ],
)

add(
    "manhattan",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Whiskey",
    tags=["Spirit-Forward", "Sweet", "Herbal"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Rye keeps the drink spicy and dry. Bourbon makes a softer, rounder Manhattan if that's what's open.",
    ingredients=[
        ing("rye", "Rye whiskey", 2),
        ing("sweet-vermouth", "Sweet vermouth", 1),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Cocktail cherry", "1 cherry"),
    ],
    steps=[
        "Add rye, sweet vermouth, and bitters to a mixing glass.",
        "Fill with ice and stir until the drink is ice-cold and polished.",
        "Strain into a chilled coupe or Nick and Nora glass.",
        "Garnish with a cocktail cherry.",
    ],
)

add(
    "amaretto-sour",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Liqueur & amaro",
    tags=["Nutty", "Citrus", "Sweet"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="The bourbon is the modern bar move, popularized by Jeffrey Morgenthaler. It keeps the almond from tasting like candy.",
    ingredients=[
        ing("amaretto", "Amaretto", 1.5),
        ing("bourbon", "Bourbon", 0.75),
        ing("lemon", "Fresh lemon juice", 1),
        ing("simple", "Simple syrup", 0.25, optional=True),
        ing("egg-white", "Egg white", 0.75, "1 white", optional=True),
        garnish("Lemon wheel", "1"),
        garnish("Cocktail cherry", "1"),
    ],
    steps=[
        "Add amaretto, bourbon, lemon juice, and egg white if using to a shaker.",
        "Dry-shake briefly if you added egg white.",
        "Add ice and shake until cold and foamy.",
        "Strain over fresh ice in a rocks glass.",
        "Garnish with a lemon wheel and a cherry.",
    ],
)

add(
    "mojito",
    method="Muddled",
    ice="Crushed ice",
    difficulty="Easy",
    minutes=5,
    family="Rum",
    tags=["Minty", "Refreshing", "Citrus"],
    timer={"step": 1, "verb": "muddle", "seconds": 8},
    tip="Press the mint just enough to perfume the lime. Shredded mint turns the drink bitter and grassy.",
    ingredients=[
        ing("lime", "Lime, cut into wedges", label="1 lime"),
        ing("sugar", "Sugar", label="2 tsp"),
        ing("mint", "Fresh mint leaves", label="8 leaves"),
        ing("white-rum", "White rum", 2),
        ing("soda", "Soda water", label="to top"),
        garnish("Mint sprig", "1 bouquet"),
    ],
    steps=[
        "Put lime wedges and sugar in a highball glass.",
        "Add the mint and muddle gently, just until the lime gives up its juice.",
        "Pour in the rum and fill the glass with crushed ice.",
        "Top with soda and churn once from the bottom with a barspoon.",
        "Cap with more crushed ice and a fresh mint sprig.",
    ],
)

add(
    "gimlet",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Tart", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A classic gimlet was gin and bottled lime cordial, about three to one. Fresh lime and a little syrup is the brighter version most bars pour now.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lime", "Fresh lime juice", 0.75),
        ing("simple", "Simple syrup", 0.5),
        garnish("Lime wheel", "1"),
    ],
    steps=[
        "Add gin, lime juice, and syrup to a shaker.",
        "Fill with ice and shake until very cold.",
        "Strain into a chilled coupe, or over a large cube.",
        "Garnish with a lime wheel.",
    ],
)

add(
    "bloody-mary",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=5,
    family="Vodka",
    tags=["Savory", "Spicy", "Refreshing"],
    timer=None,
    tip="Stir it, don't shake it, or the tomato turns foamy. Season until it tastes good enough to drink without the vodka.",
    ingredients=[
        ing("vodka", "Vodka", 2),
        ing("tomato", "Tomato juice", 4),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("worcestershire", "Worcestershire sauce", label="3 dashes"),
        ing("hot-sauce", "Hot sauce", label="3 dashes"),
        ing("celery-salt", "Celery salt", label="1 pinch"),
        ing("black-pepper", "Black pepper", label="1 grind"),
        garnish("Celery stick, lemon, olives", "as you like"),
    ],
    steps=[
        "Fill a highball or pint glass with ice.",
        "Add vodka, tomato juice, lemon, Worcestershire, hot sauce, celery salt, and pepper.",
        "Stir from the bottom until the color is even.",
        "Taste, then add another dash of hot sauce or lemon if it needs a lift.",
        "Garnish with celery, a lemon wedge, and olives or pickles.",
    ],
)

add(
    "americano",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Liqueur & amaro",
    tags=["Bitter", "Refreshing", "Sparkling"],
    timer=None,
    tip="This is the Negroni's lighter parent. Add a splash more soda if you want it sessionable.",
    ingredients=[
        ing("campari", "Campari", 1.5),
        ing("sweet-vermouth", "Sweet vermouth", 1.5),
        ing("soda", "Soda water", label="to top"),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a rocks or highball glass with ice.",
        "Pour in Campari and sweet vermouth.",
        "Top with soda and stir once.",
        "Garnish with an orange slice.",
    ],
)

add(
    "moscow-mule",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Vodka",
    tags=["Refreshing", "Spicy", "Citrus"],
    timer=None,
    tip="A copper mug looks the part and keeps the drink colder, but a highball glass tastes the same. Use a fiery ginger beer, not ginger ale.",
    ingredients=[
        ing("vodka", "Vodka", 2),
        ing("lime", "Fresh lime juice", 0.5),
        ing("ginger-beer", "Ginger beer", label="to top"),
        garnish("Lime wheel", "1"),
        garnish("Mint sprig", "optional"),
    ],
    steps=[
        "Squeeze lime juice into a copper mug or highball glass.",
        "Add vodka and fill with ice.",
        "Top with ginger beer and stir once.",
        "Garnish with a lime wheel and, if you like, a mint sprig.",
    ],
)

add(
    "bamboo",
    method="Stirred",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Wine & beer",
    tags=["Low-ABV", "Herbal", "Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Both bottles are perishable. Fino and dry vermouth belong in the fridge, and they should be finished within a few weeks of opening.",
    ingredients=[
        ing("fino", "Fino sherry", 1.5),
        ing("dry-vermouth", "Dry vermouth", 1.5),
        ing("orange-bitters", "Orange bitters", label="2 dashes"),
        ing("angostura", "Angostura bitters", label="1 dash"),
        garnish("Lemon twist", "1"),
    ],
    steps=[
        "Add fino, dry vermouth, and both bitters to a mixing glass.",
        "Fill with ice and stir until very cold.",
        "Strain into a chilled coupe or Nick and Nora.",
        "Express a lemon twist over the top and discard it, or drop it in.",
    ],
)

add(
    "zombie",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Pro",
    minutes=7,
    family="Rum",
    tags=["Tropical", "Boozy", "Spicy"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Donn Beach limited guests to two. Build it with three different rums so it tastes deep, not just hot.",
    ingredients=[
        ing("jamaican-rum", "Jamaican rum", 1.5),
        ing("aged-rum", "Aged rum", 1.5),
        ing("overproof-rum", "Overproof rum", 1),
        ing("lime", "Fresh lime juice", 0.75),
        ing("grapefruit-juice", "Grapefruit juice", 0.5),
        ing("falernum", "Falernum", 0.5),
        ing("grenadine", "Grenadine", 0.25),
        ing("angostura", "Angostura bitters", label="1 dash"),
        ing("absinthe", "Absinthe", label="1 dash"),
        garnish("Mint sprig", "1"),
        garnish("Lime wheel", "1"),
    ],
    steps=[
        "Add every liquid, including the dashes, to a shaker.",
        "Fill with ice.",
        "Shake until the tin frosts.",
        "Strain into a tiki mug or hurricane glass packed with crushed ice.",
        "Garnish with mint and a lime wheel. Skip the flaming shell at home.",
    ],
)

add(
    "boulevardier",
    method="Stirred",
    ice="Large clear cube",
    difficulty="Easy",
    minutes=4,
    family="Whiskey",
    tags=["Bitter", "Spirit-Forward", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="A touch more whiskey than Campari and vermouth makes a rounder drink than a strict equal-parts pour.",
    ingredients=[
        ing("bourbon", "Bourbon or rye", 1.5, any_of=["bourbon", "rye"]),
        ing("campari", "Campari", 1),
        ing("sweet-vermouth", "Sweet vermouth", 1),
        garnish("Orange peel", "1"),
    ],
    steps=[
        "Add whiskey, Campari, and sweet vermouth to a mixing glass.",
        "Fill with ice and stir until silky and cold.",
        "Strain over a large cube in a rocks glass.",
        "Express an orange peel over the top and drop it in.",
    ],
)

add(
    "penicillin",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Whiskey",
    tags=["Smoky", "Citrus", "Spicy"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Sam Ross's spec floats Islay whisky on top so you smell smoke before you taste honey. Don't stir the float in.",
    ingredients=[
        ing("scotch", "Blended Scotch", 2),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("honey-ginger", "Honey-ginger syrup", 0.75),
        ing("peated-scotch", "Peated Scotch", 0.25, "floated"),
        garnish("Candied ginger", "1 piece"),
    ],
    steps=[
        "Add blended Scotch, lemon juice, and honey-ginger syrup to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain over a large cube in a rocks glass.",
        "Float the peated Scotch over the back of a spoon.",
        "Garnish with candied ginger.",
    ],
)

add(
    "pisco-sour",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Brandy",
    tags=["Citrus", "Tart", "Floral"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Three drops of Angostura on the foam is the traditional finish. Drag a toothpick through them if you want a little pattern.",
    ingredients=[
        ing("pisco", "Pisco", 2),
        ing("lime", "Fresh lime juice", 1),
        ing("simple", "Simple syrup", 0.75),
        ing("egg-white", "Egg white", 0.75, "1 white"),
        garnish("Angostura bitters", "3 drops"),
    ],
    steps=[
        "Add pisco, lime, syrup, and egg white to a shaker.",
        "Seal and dry-shake with no ice until the tin sounds foamy.",
        "Add ice and shake hard until cold.",
        "Double-strain into a small coupe.",
        "Wait a few seconds, then place three drops of bitters on the foam.",
    ],
)

add(
    "clover-club",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Gin",
    tags=["Fruity", "Citrus", "Floral"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Raspberry syrup, not grenadine, is what makes the color and the berry flavor. A handful of muddled raspberries and sugar works if you don't have syrup.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("raspberry-syrup", "Raspberry syrup", 0.5),
        ing("egg-white", "Egg white", 0.75, "1 white"),
        garnish("Fresh raspberries", "3"),
    ],
    steps=[
        "Add gin, lemon, raspberry syrup, and egg white to a shaker.",
        "Dry-shake without ice to emulsify the foam.",
        "Add ice and shake until the tin is frosty.",
        "Double-strain into a chilled coupe.",
        "Garnish with three raspberries on a pick.",
    ],
)

add(
    "french-75",
    method="Shaken",
    ice="Served up, topped with sparkling wine",
    difficulty="Medium",
    minutes=5,
    family="Gin",
    tags=["Citrus", "Sparkling", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Shake only the gin sour, then top with cold Champagne. Shaking the bubbles flattens the drink.",
    ingredients=[
        ing("gin", "Gin", 1.5),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.5),
        ing("champagne", "Champagne", label="to top"),
        garnish("Lemon twist", "1"),
    ],
    steps=[
        "Add gin, lemon juice, and syrup to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into a chilled flute or coupe.",
        "Top slowly with Champagne.",
        "Express a lemon twist over the top and drop it in.",
    ],
)

add(
    "mai-tai",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Medium",
    minutes=5,
    family="Rum",
    tags=["Tropical", "Nutty", "Citrus"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Trader Vic's Mai Tai has no pineapple juice. Orgeat and orange liqueur over a good rum blend is the whole drink.",
    ingredients=[
        ing("jamaican-rum", "Jamaican rum", 1),
        ing("aged-rum", "Aged rum", 1),
        ing("lime", "Fresh lime juice", 1),
        ing("orange-liqueur", "Orange curaçao", 0.5),
        ing("orgeat", "Orgeat", 0.5),
        garnish("Mint sprig", "1"),
        garnish("Spent lime shell", "1"),
    ],
    steps=[
        "Add both rums, lime, orange curaçao, and orgeat to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain into a double rocks glass filled with crushed ice.",
        "Nestle a spent lime shell against the ice and a big mint sprig beside it.",
    ],
)

add(
    "gin-fizz",
    method="Shaken",
    ice="None in the glass",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Sparkling", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A true fizz is served without ice. Add the soda last so the bubbles stay big. Egg white turns it into a Silver Fizz.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 1),
        ing("simple", "Simple syrup", 0.75),
        ing("egg-white", "Egg white", 0.75, "1 white", optional=True),
        ing("soda", "Soda water", label="to top"),
        garnish("Lemon wheel", "optional"),
    ],
    steps=[
        "Add gin, lemon, syrup, and egg white if using to a shaker.",
        "Shake hard with ice until very cold.",
        "Strain into a tall fizz or highball glass with no ice.",
        "Top with cold soda so the drink lifts and foams.",
        "Garnish with a lemon wheel if you want one.",
    ],
)

add(
    "porn-star-martini",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=5,
    family="Vodka",
    tags=["Tropical", "Sweet", "Fruity"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Douglas Ankrah's drink is meant to be sipped alternately with the cold Prosecco on the side, not stirred together.",
    ingredients=[
        ing("vanilla-vodka", "Vanilla vodka", 1.5),
        ing("passion-liqueur", "Passion fruit liqueur", 0.5),
        ing("passion-puree", "Passion fruit puree", 1),
        ing("lime", "Fresh lime juice", 0.5),
        ing("simple", "Simple syrup", 0.25),
        ing("prosecco", "Prosecco", 2, "served on the side"),
        garnish("Half a passion fruit", "1 half"),
    ],
    steps=[
        "Add vanilla vodka, passion fruit liqueur, puree, lime, and syrup to a shaker.",
        "Fill with ice and shake hard.",
        "Double-strain into a chilled coupe.",
        "Float a passion-fruit half, seeds up, on the drink.",
        "Pour the Prosecco into a small glass and serve it on the side.",
    ],
)

add(
    "gin-basil-smash",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=5,
    family="Gin",
    tags=["Herbal", "Citrus", "Refreshing"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="Jörg Meyer's 2008 smash wants a lot of basil. Slap the garnish so it smells like the drink before you taste it.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 1),
        ing("simple", "Simple syrup", 0.75),
        ing("basil", "Fresh basil leaves", label="8 leaves"),
        garnish("Basil sprig", "1"),
    ],
    steps=[
        "Put the basil leaves in a shaker and add the lemon and syrup.",
        "Gently muddle, just enough to bruise the leaves.",
        "Add the gin and ice, then shake hard.",
        "Double-strain over fresh ice in a rocks glass.",
        "Garnish with a slapped basil sprig.",
    ],
)

add(
    "vodka-martini",
    method="Stirred",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Vodka",
    tags=["Spirit-Forward"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Because vodka has less aroma than gin, a lemon twist does more work here than an olive. Keep the vermouth cold.",
    ingredients=[
        ing("vodka", "Vodka", 2.5),
        ing("dry-vermouth", "Dry vermouth", 0.5),
        garnish("Lemon twist or olive", "1"),
    ],
    steps=[
        "Chill a martini glass or coupe.",
        "Add vodka and dry vermouth to a mixing glass full of ice.",
        "Stir until the drink is icy and slightly diluted.",
        "Strain into the chilled glass with no ice.",
        "Garnish with a lemon twist or an olive.",
    ],
)

add(
    "bees-knees",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Citrus", "Floral", "Sweet"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Stir honey with an equal amount of warm water first. Cold honey won't blend and leaves a slick at the bottom of the tin.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("honey", "Honey syrup (1:1)", 0.75),
        garnish("Lemon twist", "optional"),
    ],
    steps=[
        "If your honey is thick, stir it 1:1 with warm water and let it cool.",
        "Add gin, lemon, and honey syrup to a shaker with ice.",
        "Shake until cold and fully mixed.",
        "Double-strain into a chilled coupe.",
        "Garnish with a lemon twist, or leave it plain.",
    ],
)

add(
    "vesper",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Mixed",
    tags=["Spirit-Forward", "Citrus", "Herbal"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Bond asked for it shaken, so this one is shaken. Use a large lemon peel — the oils are half the aroma. Kina Lillet is gone; Lillet Blanc is the usual stand-in.",
    ingredients=[
        ing("gin", "Gin", 3),
        ing("vodka", "Vodka", 1),
        ing("lillet", "Lillet Blanc", 0.5),
        garnish("Lemon peel", "1 large peel"),
    ],
    steps=[
        "Add gin, vodka, and Lillet Blanc to a shaker.",
        "Fill with ice and shake until very cold.",
        "Double-strain into a chilled deep martini glass or coupe.",
        "Express a large lemon peel over the surface and drop it in.",
    ],
)

add(
    "last-word",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Herbal", "Citrus", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Equal parts is the recipe. If the Chartreuse shouts, your lime is probably shy — juice it fresh.",
    ingredients=[
        ing("gin", "Gin", 0.75),
        ing("green-chartreuse", "Green Chartreuse", 0.75),
        ing("maraschino", "Maraschino liqueur", 0.75),
        ing("lime", "Fresh lime juice", 0.75),
        garnish("Lime wheel", "optional"),
    ],
    steps=[
        "Add gin, green Chartreuse, maraschino, and lime to a shaker.",
        "Fill with ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "Garnish with a lime wheel, or serve it plain.",
    ],
)

add(
    "paper-plane",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Whiskey",
    tags=["Bitter", "Citrus", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Sam Ross built this as four equal parts in 2007. Amaro Nonino is the bottle that makes it taste like a Paper Plane and not a generic sour.",
    ingredients=[
        ing("bourbon", "Bourbon", 0.75),
        ing("aperol", "Aperol", 0.75),
        ing("nonino", "Amaro Nonino", 0.75),
        ing("lemon", "Fresh lemon juice", 0.75),
    ],
    steps=[
        "Add bourbon, Aperol, Amaro Nonino, and lemon juice to a shaker.",
        "Fill with ice and shake until the tin frosts.",
        "Double-strain into a chilled coupe.",
        "Serve with no garnish.",
    ],
)

add(
    "caipirinha",
    method="Muddled",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Rum",
    tags=["Citrus", "Refreshing", "Tart"],
    timer={"step": 1, "verb": "muddle", "seconds": 8},
    tip="Cut the lime into wedges and muddle the peel as well as the flesh. The oil in the skin is why a Caipirinha doesn't taste like lime soda.",
    ingredients=[
        ing("lime", "Lime, cut into wedges", label="1 lime"),
        ing("sugar", "Sugar", label="2 tsp"),
        ing("cachaca", "Cachaça", 2),
    ],
    steps=[
        "Put the lime wedges and sugar in a rocks glass.",
        "Muddle until the sugar starts to dissolve and the peel smells loud.",
        "Add the cachaça.",
        "Fill the glass with ice and churn with a barspoon until cold.",
    ],
)

add(
    "mezcal-margarita",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=4,
    family="Mezcal",
    tags=["Smoky", "Citrus", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A joven or espadín mezcal is smoky enough. A very heavy mezcal can cover the lime, so don't reach for the peatiest bottle first.",
    ingredients=[
        ing("mezcal", "Mezcal", 2),
        ing("lime", "Fresh lime juice", 1),
        ing("orange-liqueur", "Orange liqueur", 0.75),
        ing("agave", "Agave syrup", 0.25, optional=True),
        garnish("Lime wheel", "1"),
        garnish("Salt or Tajín", "optional rim"),
    ],
    steps=[
        "Salt or Tajín half the rim if you want it.",
        "Add mezcal, lime, orange liqueur, and agave if using to a shaker with ice.",
        "Shake until cold.",
        "Strain over fresh ice in a rocks glass.",
        "Garnish with a lime wheel.",
    ],
)

add(
    "aviation",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Gin",
    tags=["Floral", "Citrus", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Crème de violette is a accent, not a main pour. Too much and the drink tastes like soap and turns purple-gray.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("maraschino", "Maraschino liqueur", 0.5),
        ing("creme-violette", "Crème de violette", 0.25),
        ing("lemon", "Fresh lemon juice", 0.75),
        garnish("Brandied cherry", "1"),
    ],
    steps=[
        "Add gin, maraschino, crème de violette, and lemon to a shaker.",
        "Fill with ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "The drink should be a pale sky blue-violet.",
        "Garnish with a brandied cherry.",
    ],
)

add(
    "negroni-sbagliato",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Wine & beer",
    tags=["Bitter", "Sparkling", "Refreshing"],
    timer=None,
    tip="Sbagliato means mistaken — Prosecco went in where the gin should have. Pour the Prosecco last so it stays lively.",
    ingredients=[
        ing("campari", "Campari", 1.5),
        ing("sweet-vermouth", "Sweet vermouth", 1.5),
        ing("prosecco", "Prosecco", label="to top"),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a rocks or large wine glass with ice.",
        "Add Campari and sweet vermouth.",
        "Top with cold Prosecco and stir once, gently.",
        "Garnish with an orange slice.",
    ],
)

add(
    "scotch-sour",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Whiskey",
    tags=["Citrus", "Smoky", "Tart"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="A friendly blended Scotch lets the lemon show. A very peaty bottle turns this into a different, smokier sour — still good, just not subtle.",
    ingredients=[
        ing("scotch", "Blended Scotch", 2),
        ing("lemon", "Fresh lemon juice", 0.75),
        ing("simple", "Simple syrup", 0.75),
        ing("egg-white", "Egg white", 0.75, "1 white", optional=True),
        garnish("Lemon wheel", "1"),
        garnish("Cocktail cherry", "1"),
    ],
    steps=[
        "Add Scotch, lemon, syrup, and egg white if using to a shaker.",
        "Dry-shake first if you used egg white.",
        "Add ice and shake until cold.",
        "Strain over fresh ice, or up into a coupe.",
        "Garnish with a lemon wheel and a cherry.",
    ],
)

add(
    "brandy-crusta",
    method="Shaken",
    ice="Served up",
    difficulty="Pro",
    minutes=6,
    family="Brandy",
    tags=["Citrus", "Spirit-Forward", "Sweet"],
    timer={"step": 2, "verb": "shake", "seconds": 12},
    tip="The long lemon peel should line the inside of the glass like a spiral. Joseph Santini's 1850s New Orleans drink is the ancestor of the Sidecar.",
    ingredients=[
        ing("cognac", "Cognac", 2),
        ing("orange-liqueur", "Orange curaçao", 0.5),
        ing("maraschino", "Maraschino liqueur", 0.25),
        ing("lemon", "Fresh lemon juice", 0.5),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Sugar", "for the rim"),
        garnish("Lemon peel", "1 long spiral"),
    ],
    steps=[
        "Rub a lemon wedge around the rim of a small wine glass and crust it in sugar.",
        "Coil a long lemon peel inside the glass so it spirals from rim toward the bowl.",
        "Add cognac, curaçao, maraschino, lemon juice, and bitters to a shaker with ice.",
        "Shake until cold.",
        "Strain carefully into the prepared glass so the sugar rim stays dry.",
    ],
)

add(
    "milano-torino",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=2,
    family="Liqueur & amaro",
    tags=["Bitter", "Sweet", "Low-ABV"],
    timer=None,
    tip="Campari from Milan, sweet vermouth from Turin. Add soda and it's an Americano; add gin and it's a Negroni.",
    ingredients=[
        ing("campari", "Campari", 1.5),
        ing("sweet-vermouth", "Sweet vermouth", 1.5),
        garnish("Orange slice", "1"),
    ],
    steps=[
        "Fill a rocks glass with ice.",
        "Pour in equal parts Campari and sweet vermouth.",
        "Stir briefly until cold.",
        "Garnish with an orange slice.",
    ],
)

add(
    "bramble",
    method="Shaken",
    ice="Crushed ice",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Fruity", "Citrus", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Dick Bradsell drizzled the crème de mûre over crushed ice so it bleeds down like a bramble stain. Don't stir it in.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lemon", "Fresh lemon juice", 1),
        ing("simple", "Simple syrup", 0.5),
        ing("creme-mure", "Crème de mûre", 0.5),
        garnish("Blackberries", "2"),
        garnish("Lemon slice", "1"),
    ],
    steps=[
        "Add gin, lemon, and syrup to a shaker with ice.",
        "Shake until cold, then strain over crushed ice in a rocks glass.",
        "Drizzle crème de mûre slowly over the ice so it streaks down.",
        "Garnish with blackberries and a lemon slice.",
        "Serve with a short straw.",
    ],
)

add(
    "garibaldi",
    method="Built",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=4,
    family="Liqueur & amaro",
    tags=["Bitter", "Citrus", "Refreshing"],
    timer=None,
    tip="The drink lives or dies on fluffy orange juice. Shake the juice alone with ice for a few seconds, or blend it briefly, so it turns opaque and creamy.",
    ingredients=[
        ing("campari", "Campari", 1.5),
        ing("orange-juice", "Fresh orange juice", 4),
        garnish("Orange wedge", "1"),
    ],
    steps=[
        "Shake or briefly blend the orange juice with ice until it looks fluffy, then strain it.",
        "Fill a highball glass with fresh ice.",
        "Pour in the Campari.",
        "Top with the fluffy orange juice and give one gentle lift with a spoon.",
        "Garnish with an orange wedge.",
    ],
)

add(
    "champagne-cocktail",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=3,
    family="Wine & beer",
    tags=["Sparkling", "Bitter", "Sweet"],
    timer=None,
    tip="Let the bitters soak into the sugar cube before you pour. A small cognac float is traditional and optional.",
    ingredients=[
        ing("sugar", "Sugar cube", label="1 cube"),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        ing("cognac", "Cognac", 0.5, optional=True),
        ing("champagne", "Champagne", label="to top"),
        garnish("Lemon twist", "1"),
    ],
    steps=[
        "Drop a sugar cube into a flute and dash bitters onto it until it is stained.",
        "Add the cognac if you are using it.",
        "Pour cold Champagne slowly down the side so the cube fizzes.",
        "Express a lemon twist over the top and rest it on the rim.",
    ],
)

add(
    "cuba-libre",
    method="Built",
    ice="Cubed ice",
    difficulty="Easy",
    minutes=3,
    family="Rum",
    tags=["Refreshing", "Sweet", "Citrus"],
    timer=None,
    tip="The lime is what separates a Cuba Libre from a rum and cola. Squeeze a generous wedge, then drop it in.",
    ingredients=[
        ing("white-rum", "White or gold rum", 2, any_of=["white-rum", "gold-rum"]),
        ing("lime", "Fresh lime juice", 0.5),
        ing("cola", "Cola", label="to top"),
        garnish("Lime wedge", "1"),
    ],
    steps=[
        "Squeeze a lime wedge into a highball glass and drop it in.",
        "Add the rum and fill with ice.",
        "Top with cold cola.",
        "Stir once, gently, so the fizz stays.",
    ],
)

add(
    "pina-colada",
    method="Blended",
    ice="Blended with ice",
    difficulty="Easy",
    minutes=5,
    family="Rum",
    tags=["Tropical", "Creamy", "Sweet"],
    timer={"step": 1, "verb": "blend", "seconds": 15},
    tip="Cream of coconut, not coconut water, is the body of the drink. A squeeze of lime keeps it from tasting flat.",
    ingredients=[
        ing("gold-rum", "Gold or white rum", 2, any_of=["gold-rum", "white-rum"]),
        ing("pineapple", "Pineapple juice", 2),
        ing("coconut-cream", "Cream of coconut", 1.5),
        ing("lime", "Fresh lime juice", 0.5),
        garnish("Pineapple wedge", "1"),
        garnish("Cocktail cherry", "1"),
    ],
    steps=[
        "Add rum, pineapple juice, cream of coconut, lime, and a cup of ice to a blender.",
        "Blend until smooth and thick, with no ice chunks.",
        "Pour into a hurricane or poco grande glass.",
        "Garnish with a pineapple wedge and a cherry.",
    ],
)

add(
    "east-8-hold-up",
    method="Shaken",
    ice="Cubed ice",
    difficulty="Medium",
    minutes=5,
    family="Vodka",
    tags=["Tropical", "Citrus", "Bitter"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="From Milk & Honey in London. The little hit of Aperol is what keeps the passion fruit from tasting like juice.",
    ingredients=[
        ing("vodka", "Vodka", 1.75),
        ing("passion-puree", "Passion fruit puree", 0.75),
        ing("lime", "Fresh lime juice", 0.75),
        ing("simple", "Simple syrup", 0.5),
        ing("aperol", "Aperol", 0.5),
        garnish("Passion fruit half", "optional"),
    ],
    steps=[
        "Add vodka, passion fruit, lime, syrup, and Aperol to a shaker.",
        "Fill with ice and shake until cold.",
        "Strain over fresh ice in a rocks glass, or up into a coupe.",
        "Garnish with passion fruit if you have a half left.",
    ],
)

add(
    "vieux-carre",
    method="Stirred",
    ice="Large clear cube",
    difficulty="Pro",
    minutes=5,
    family="Mixed",
    tags=["Spirit-Forward", "Herbal", "Sweet"],
    timer={"step": 1, "verb": "stir", "seconds": 20},
    tip="Named for the French Quarter. Both bitters matter: Peychaud's is bright and anise-like, Angostura is warmer.",
    ingredients=[
        ing("rye", "Rye whiskey", 0.75),
        ing("cognac", "Cognac", 0.75),
        ing("sweet-vermouth", "Sweet vermouth", 0.75),
        ing("benedictine", "Bénédictine", 0.25, "1 barspoon"),
        ing("peychauds", "Peychaud's bitters", label="2 dashes"),
        ing("angostura", "Angostura bitters", label="2 dashes"),
        garnish("Lemon peel", "1"),
    ],
    steps=[
        "Add rye, cognac, vermouth, Bénédictine, and both bitters to a mixing glass.",
        "Fill with ice and stir until the drink is smooth and cold.",
        "Strain over a large cube in a rocks glass.",
        "Express a lemon peel over the top. A cherry is the other classic garnish.",
    ],
)

add(
    "bellini",
    method="Built",
    ice="None",
    difficulty="Easy",
    minutes=3,
    family="Wine & beer",
    tags=["Fruity", "Sparkling", "Sweet"],
    timer=None,
    tip="Harry's Bar in Venice used white peach puree, not peach schnapps. Ripe white peaches make a softer color and a better drink.",
    ingredients=[
        ing("peach-puree", "White peach puree", 2),
        ing("prosecco", "Prosecco", label="to top"),
        garnish("Peach slice", "optional"),
    ],
    steps=[
        "Spoon the peach puree into a chilled flute.",
        "Pour cold Prosecco slowly while tilting the glass.",
        "Stir once, very gently, to marry the puree without killing the bubbles.",
        "Garnish with a peach slice only if it fits the glass.",
    ],
)

add(
    "sidecar",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Brandy",
    tags=["Citrus", "Spirit-Forward", "Tart"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="A sugar rim is traditional and optional. If you use one, rim only half the glass so the cognac still tastes dry.",
    ingredients=[
        ing("cognac", "Cognac", 2),
        ing("orange-liqueur", "Orange liqueur", 0.75),
        ing("lemon", "Fresh lemon juice", 0.75),
        garnish("Sugar", "optional rim"),
        garnish("Orange twist", "1"),
    ],
    steps=[
        "Sugar half the rim of a coupe if you want it.",
        "Add cognac, orange liqueur, and lemon to a shaker with ice.",
        "Shake until the tin frosts.",
        "Strain into the coupe.",
        "Garnish with an orange twist.",
    ],
)

add(
    "southside",
    method="Shaken",
    ice="Served up",
    difficulty="Easy",
    minutes=4,
    family="Gin",
    tags=["Minty", "Citrus", "Refreshing"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Think of it as a Mojito strained into a coupe. Shake hard enough to extract the mint, then double-strain so no flecks end up in the glass.",
    ingredients=[
        ing("gin", "Gin", 2),
        ing("lime", "Fresh lime juice", 0.75),
        ing("simple", "Simple syrup", 0.75),
        ing("mint", "Fresh mint leaves", label="6 leaves"),
        garnish("Mint leaf", "1"),
    ],
    steps=[
        "Lightly slap the mint and drop it into a shaker.",
        "Add gin, lime, and syrup, then fill with ice.",
        "Shake until cold and fragrant.",
        "Double-strain into a chilled coupe.",
        "Float a single mint leaf.",
    ],
)

add(
    "naked-and-famous",
    method="Shaken",
    ice="Served up",
    difficulty="Medium",
    minutes=4,
    family="Mezcal",
    tags=["Smoky", "Bitter", "Citrus"],
    timer={"step": 1, "verb": "shake", "seconds": 12},
    tip="Joaquín Simó's 2011 equal-parts drink from Death & Co. Yellow Chartreuse is softer than green; don't swap them and expect the same drink.",
    ingredients=[
        ing("mezcal", "Mezcal", 0.75),
        ing("yellow-chartreuse", "Yellow Chartreuse", 0.75),
        ing("aperol", "Aperol", 0.75),
        ing("lime", "Fresh lime juice", 0.75),
    ],
    steps=[
        "Add mezcal, yellow Chartreuse, Aperol, and lime to a shaker.",
        "Fill with ice and shake until cold.",
        "Double-strain into a chilled coupe.",
        "Serve without a garnish.",
    ],
)
