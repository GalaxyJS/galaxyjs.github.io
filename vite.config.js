import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { defineConfig } from "vite";
import { guides } from "./src/guides.js";

export default defineConfig({
  plugins: [{
    name: "static-guide-pages",
    apply: "build",
    writeBundle({ dir }) {
      const shell = readFileSync(`${dir}/index.html`, "utf8");
      for (const { path, title, intro } of guides) {
        mkdirSync(dir + path, { recursive: true });
        writeFileSync(`${dir}${path}index.html`, shell
          .replace("<title>GalaxyJS · Documentation</title>", `<title>${title} · GalaxyJS</title>`)
          .replace(/<meta name="description"[^>]+>/, `<meta name="description" content="${intro}">`));
      }
      mkdirSync(`${dir}/start`, { recursive: true });
      writeFileSync(`${dir}/start/index.html`, shell);
      writeFileSync(`${dir}/404.html`, shell);
      for (const file of ["galaxy.js", "galaxy.js.map"]) {
        copyFileSync(`galaxyjs/${file}`, `${dir}/${file}`);
      }
    },
  }],
});
