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
        { filename: "home.html", template: "home.html" },
        { filename: "theme1.html", template: "theme1.html" },
        { filename: "theme2.html", template: "theme2.html" },
        { filename: "theme3.html", template: "theme3.html" },
        { filename: "themes.html", template: "themes.html" },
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
    {
      name: "nested-route-html",
      closeBundle() {
        for (const route of ["home", "theme1", "theme2", "theme3", "themes"]) {
          const source = `${distFolder}/${route}.html`
          const routeDirectory = `${distFolder}/${route}`
          if (fs.existsSync(source)) {
            fs.mkdirSync(routeDirectory, { recursive: true })
            fs.renameSync(source, `${routeDirectory}/index.html`)
          }
        }
      },
    },
  ],
  server: { port: 3000, host: true },
  build: {
    outDir: distFolder,
    rollupOptions: {
      input: {
        main: "index.html",
        home: "home.html",
        theme1: "theme1.html",
        theme2: "theme2.html",
        theme3: "theme3.html",
        themes: "themes.html",
      },
    },
  },
  base,
})
