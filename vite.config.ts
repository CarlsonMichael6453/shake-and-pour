import { existsSync } from "node:fs";
import { join } from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import { buildStaticPages } from "./scripts/static-pages.mjs";

// Where the app is published. Link previews need the full address, so change
// this (or set SITE_URL when building) if the app ever moves to its own domain.
const SITE_URL = process.env.SITE_URL ?? "https://carlsonmichael6453.github.io/shake-and-pour/";

function githubPagesSpa(): Plugin {
  let building = false;
  let outDir = "dist";
  return {
    name: "github-pages-spa",
    configResolved(config) {
      building = config.command === "build";
      outDir = config.build.outDir;
    },
    transformIndexHtml(html) {
      return html.replaceAll("__SITE_URL__", SITE_URL);
    },
    closeBundle() {
      // Only after a finished build: the dev server also calls this when it stops.
      if (!building || !existsSync(join(outDir, "index.html"))) return;
      // One real page per drink (for link previews and a normal "200 OK"),
      // plus 404.html as the fallback for everything else.
      buildStaticPages({ dist: outDir, siteUrl: SITE_URL });
    },
  };
}

export default defineConfig({
  base: "/shake-and-pour/",
  plugins: [react(), githubPagesSpa()],
});
