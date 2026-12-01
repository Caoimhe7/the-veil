import { copyFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const indexHtml = join(root, "dist", "index.html");
const fallbackHtml = join(root, "dist", "404.html");

if (!existsSync(indexHtml)) {
  console.error("spa-fallback: dist/index.html missing after build");
  process.exit(1);
}

copyFileSync(indexHtml, fallbackHtml);
console.log("spa-fallback: wrote dist/404.html for host 404 pages");
