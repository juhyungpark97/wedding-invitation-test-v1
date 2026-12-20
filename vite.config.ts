import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import svgr from "vite-plugin-svgr"
import fs from "fs"

import pkg from "./package.json"
import { createHtmlPlugin } from "vite-plugin-html"
import {
  GROOM_FULLNAME,
  BRIDE_FULLNAME,
  WEDDING_DATE,
  LOCATION,
  WEDDING_DATE_FORMAT,
} from "./src/const"

const distFolder = "build"

let base = "/"

try {
  const url = new URL(pkg.homepage)
  base = url.pathname
} catch (e) {
  base = pkg.homepage || "/"
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    svgr(),
    createHtmlPlugin({
      pages: [
        {
          filename: "index.html",
          template: "index.html",
          injectOptions: {
            data: {
              GROOM_FULLNAME,
              BRIDE_FULLNAME,
              DESCRIPTION: `${WEDDING_DATE.format(WEDDING_DATE_FORMAT)} ${LOCATION}`,
            },
          },
        },
        { filename: "home/index.html", template: "home/index.html" },
        { filename: "theme1/index.html", template: "theme1/index.html" },
        { filename: "theme2/index.html", template: "theme2/index.html" },
        { filename: "theme3/index.html", template: "theme3/index.html" },
        { filename: "themes/index.html", template: "themes/index.html" },
      ],
    }),
    {
      name: "manifest-inject",
      writeBundle() {
        const content = fs.readFileSync("public/manifest.json", "utf-8")
        const processed = content
          .replace(/<%= GROOM_FULLNAME %>/g, GROOM_FULLNAME)
          .replace(/<%= BRIDE_FULLNAME %>/g, BRIDE_FULLNAME)
        fs.writeFileSync(`${distFolder}/manifest.json`, processed)
      },
    },
  ],
  server: { port: 3000, host: true },
  build: {
    outDir: distFolder,
    rollupOptions: {
      input: {
        main: "index.html",
        home: "home/index.html",
        theme1: "theme1/index.html",
        theme2: "theme2/index.html",
        theme3: "theme3/index.html",
        themes: "themes/index.html",
      },
    },
  },
  base,
})
