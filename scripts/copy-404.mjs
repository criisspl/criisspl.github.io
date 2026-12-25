// GitHub Pages serves 404.html for unknown paths: we reuse index.html.
import { copyFile } from "node:fs/promises";

await copyFile("dist/index.html", "dist/404.html");
console.log("dist/404.html created from dist/index.html");
