// Writes a real page for every address in the app, after the build.
//
// GitHub Pages can only serve files. Without these, a link to a drink answers
// "404 not found" before the app takes over, so chat apps show no preview and
// search engines skip the page. With them, every drink has its own title,
// description and photo for link previews, and loads with a normal "200 OK".
//
// Used by vite.config.ts. It can also be run on its own after a build:
//   node scripts/static-pages.mjs https://example.com/shake-and-pour/

import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const APP_NAME = "Shaker Tap";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function replaceOnce(html, pattern, replacement, what) {
  if (!pattern.test(html)) {
    throw new Error(`static-pages: could not find the ${what} tag in index.html`);
  }
  return html.replace(pattern, () => replacement);
}

/** Returns index.html with the title and link-preview tags swapped for one page. */
export function withPageMeta(html, { title, description, url, image }) {
  let out = html;
  out = replaceOnce(out, /<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`, "title");
  out = replaceOnce(
    out,
    /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
    `<meta name="description" content="${escapeHtml(description)}" />`,
    "description",
  );
  out = replaceOnce(
    out,
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:title" content="${escapeHtml(title)}" />`,
    "og:title",
  );
  out = replaceOnce(
    out,
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:description" content="${escapeHtml(description)}" />`,
    "og:description",
  );
  out = replaceOnce(
    out,
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/>/,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    "og:url",
  );
  out = replaceOnce(
    out,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    "canonical",
  );
  if (image) {
    out = replaceOnce(
      out,
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeHtml(image)}" />`,
      "og:image",
    );
  }
  out = replaceOnce(
    out,
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:title" content="${escapeHtml(title)}" />`,
    "twitter:title",
  );
  out = replaceOnce(
    out,
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
    `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
    "twitter:description",
  );
  return out;
}

/** The list of pages to write, built from the drink catalog. */
export function pageList(catalog, siteUrl) {
  const pages = [
    {
      path: "bar",
      title: `My Bar · ${APP_NAME}`,
      description: "Tick the bottles you own and see which drinks you can pour tonight.",
    },
    {
      path: "progress",
      title: `Progress · ${APP_NAME}`,
      description: "Your level, badges, favorites and the drinks you've made.",
    },
    {
      path: "about",
      title: `About · ${APP_NAME}`,
      description: "About Shaker Tap, a pocket bar book by KoiFlame Studios LLC.",
    },
    {
      path: "feedback",
      title: `Feedback · ${APP_NAME}`,
      description: "Tell us what's working in Shaker Tap and what isn't.",
    },
  ];
  for (const drink of catalog.drinks) {
    const image = `${siteUrl}images/drinks/${drink.rank}-${drink.slug}-1.jpg`;
    pages.push({
      path: `drink/${drink.slug}`,
      title: `${drink.name} recipe · ${APP_NAME}`,
      description: drink.description,
      image,
    });
    pages.push({
      path: `make/${drink.slug}`,
      title: `Make a ${drink.name} · ${APP_NAME}`,
      description: `Step by step: ${drink.description}`,
      image,
    });
  }
  return pages.map((page) => ({ ...page, url: `${siteUrl}${page.path}/` }));
}

export function buildStaticPages({ dist = "dist", siteUrl, catalogPath = "src/data/catalog.json" }) {
  if (!/^https?:\/\/.+\/$/.test(siteUrl)) {
    throw new Error(`static-pages: the site address must start with http and end with "/" (got "${siteUrl}")`);
  }
  const html = readFileSync(join(dist, "index.html"), "utf8");
  if (html.includes("__SITE_URL__")) {
    throw new Error("static-pages: __SITE_URL__ was not filled in before the pages were written");
  }
  const catalog = JSON.parse(readFileSync(catalogPath, "utf8"));
  const pages = pageList(catalog, siteUrl);
  for (const page of pages) {
    const folder = join(dist, page.path);
    mkdirSync(folder, { recursive: true });
    writeFileSync(join(folder, "index.html"), withPageMeta(html, page));
  }
  // Any address that still isn't a real file falls back to the app itself.
  copyFileSync(join(dist, "index.html"), join(dist, "404.html"));
  return pages.length;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const siteUrl = process.argv[2];
  if (!siteUrl) {
    console.error("Usage: node scripts/static-pages.mjs <site address ending in />");
    process.exit(1);
  }
  const count = buildStaticPages({ siteUrl });
  console.log(`static-pages: wrote ${count} pages`);
}
