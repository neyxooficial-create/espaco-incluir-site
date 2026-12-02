// Depois do build: 404.html (fallback do GitHub Pages) e .nojekyll.
import { copyFileSync, existsSync, rmSync, writeFileSync } from "node:fs";

const out = "dist/client";
for (const page of ["index.html", "privacidade/index.html", "acessibilidade/index.html", "404/index.html"]) {
  if (!existsSync(`${out}/${page}`)) throw new Error(`Página não gerada: ${page}`);
}
// A página "não encontrada" vira o 404.html; a pasta /404 não precisa ficar publicada.
copyFileSync(`${out}/404/index.html`, `${out}/404.html`);
rmSync(`${out}/404`, { recursive: true });
writeFileSync(`${out}/.nojekyll`, "");
console.log("postbuild: 404.html + .nojekyll prontos em", out);
