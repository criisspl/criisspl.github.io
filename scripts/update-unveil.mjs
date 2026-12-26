// Copies the built Unveil app (private repo, next to this one or in the given folder) to public/unveil/, where it is
// served as its live demo. Run `npm run build` there first: node scripts/update-unveil.mjs [path/to/unveil]
import { cp, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const dist = join(process.argv[2] ?? "../unveil", "dist");
const target = "public/unveil";

const headers = await readFile(join(dist, "_headers"), "utf8");
const html = await readFile(join(dist, "index.html"), "utf8");
// GitHub Pages doesn't allow headers: the CSP goes in a meta tag, which doesn't support frame-ancestors.
const csp = headers.match(/Content-Security-Policy: (.+)/)?.[1].replace(/;\s*frame-ancestors[^;]*/, "");
if (!csp) throw new Error("dist/_headers has no Content-Security-Policy");

await rm(target, { recursive: true, force: true });
await cp(dist, target, { recursive: true });
await rm(join(target, "_headers"));
await rm(join(target, ".well-known"), { recursive: true });
const meta = `<meta charset="utf-8" />\n    <meta http-equiv="Content-Security-Policy" content="${csp}" />`;
if (!html.includes('<meta charset="utf-8" />'))
  throw new Error("dist/index.html has no charset to put the CSP after");
await writeFile(join(target, "index.html"), html.replace('<meta charset="utf-8" />', meta));
console.log(`${target} updated`);
