// Builds a password screen for every encrypted case study.
//
//   npm run locks
//
// For each entry in lock/cases.json it fills lock/lock-template.html and writes
// public/case-studies/<name>.html, next to the encrypted <name>.bundle.
// The bundles themselves are made in the private case-study repo
// (tools/protect.js) and copied into public/case-studies/ unchanged.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const template = readFileSync(join(ROOT, "lock/lock-template.html"), "utf8")
  .replace(/<!--[\s\S]*?-->\n/g, ""); // drop authoring comments
const cases = JSON.parse(readFileSync(join(ROOT, "lock/cases.json"), "utf8"));

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

for (const { name, title, iterations } of cases) {
  if (!/^[a-z0-9-]+$/.test(name)) throw new Error(`Bad case name: ${name}`);
  const bundle = join(ROOT, "public/case-studies", `${name}.bundle`);
  if (!existsSync(bundle)) throw new Error(`Missing ${name}.bundle in public/case-studies/`);
  const html = template
    .replace("__TITLE__", escapeHtml(title))
    .replace("__BUNDLE__", `${name}.bundle`)
    .replace("__ITER__", String(Number(iterations)));
  writeFileSync(join(ROOT, "public/case-studies", `${name}.html`), html);
  console.log(`wrote public/case-studies/${name}.html`);
}
