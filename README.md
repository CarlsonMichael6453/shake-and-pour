# Shaker Tap

A mobile-first guide to 180 bar drinks, made by **KoiFlame Studios LLC**. The GitHub Pages base path stays `/shake-and-pour/`.

Recipes include measured ingredients (ounces or milliliters), method, ice, difficulty, flavor tags, step-by-step instructions, and a bartender tip. Make It Now walks through a drink with a shake or stir timer. My Bar matches your bottles to what you can pour. Favorites, drinks made, and badges stay in this browser.

## Develop

```bash
npm install
npm run dev
```

Open `http://localhost:5173/shake-and-pour/`. The app is built for the GitHub Pages base path `/shake-and-pour/`.

## Build

```bash
npm run build
npm run preview
```

## Deploy

Merging to `main` runs `.github/workflows/deploy.yml` and publishes to [https://carlsonmichael6453.github.io/shake-and-pour/](https://carlsonmichael6453.github.io/shake-and-pour/).

The build also writes one small page per drink (`dist/drink/<slug>/index.html` and `dist/make/<slug>/index.html`), so a shared link opens with a normal "200 OK" and shows the drink's own name, description and photo in link previews. `scripts/static-pages.mjs` does this, called from `vite.config.ts`.

Link previews need the full site address. It is set as `SITE_URL` at the top of `vite.config.ts`. If the app moves to its own domain, change it there or build with `SITE_URL=https://example.com/ npm run build`, and change `base` in the same file to match.

## Photos

Each drink has two 1024 px photos in `public/images/drinks/`. Drink lists use a smaller 480 px copy of the first one from `public/images/thumbs/`, which is about a fifth of the download. After adding or changing a photo, remake the small copies:

```bash
pip install pillow
python3 scripts/make_thumbs.py
```

## Fonts

Fraunces and Outfit are served from `src/fonts/` (SIL Open Font License, see `src/fonts/LICENSE.txt`), so the app makes no request to any other site and works offline from the first visit.

## Phone features

- **Shake for a surprise** listens to the phone's motion sensor (`src/lib/motion.ts`). iPhones ask for permission the first time the button is tapped.
- **Share** on a drink opens the phone's share sheet, or copies the link on a computer (`src/lib/share.ts`).
- **Sound** is made in code with the Web Audio API (`src/lib/sound.ts`), so there are no sound files. It can be switched off under About.
- **Tip jar** is the "Buy the bartender a round" button in the footer. Paste a Ko-fi, Stripe Payment Link, or Buy Me a Coffee URL into `TIP_JAR_URL` in `src/config.ts` when it is ready. Until then the jar says the link is coming soon and offers a share button.

