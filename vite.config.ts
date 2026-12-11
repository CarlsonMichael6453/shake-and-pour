import { copyFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";

function githubPagesSpa(): Plugin {
  return {
    name: "github-pages-spa",
    closeBundle() {
      copyFileSync("dist/index.html", "dist/404.html");
    },
  };
}

export default defineConfig({
  base: "/shake-and-pour/",
  plugins: [react(), githubPagesSpa()],
});
