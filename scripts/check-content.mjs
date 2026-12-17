// Fails the build if confidential names or em dashes appear in site content.
//
// What it scans:
//   1. Source content: everything in src/, plus README.md and WALKTHROUGH.md
//   2. Rendered output: the visible text of every HTML page in dist/
//
// It does not scan the JS bundles in dist/, because library code (react-native-web)
// legitimately contains words like "textShadow" and "ShadowRoot", which would be false alarms.
//
// Usage: node scripts/check-content.mjs   (run after `npm run export:web`)

import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const rules = [
  { name: "confidential name", pattern: /\bShadow\b/i },
  { name: "internal ticket name", pattern: /Catalyst ASM/i },
  { name: "em dash", pattern: /\u2014/ },
];

function walk(dir, filter) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? walk(path, filter) : filter(path) ? [path] : [];
  });
}

// Keep only what a visitor can read: drop scripts, styles and tags.
function visibleText(html) {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ");
}

const targets = [
  ...walk("src", (p) => /\.(ts|tsx|css|json)$/.test(p)).map((p) => ({ path: p, text: readFileSync(p, "utf8") })),
  ...["README.md", "WALKTHROUGH.md"]
    .filter((p) => existsSync(p))
    .map((p) => ({ path: p, text: readFileSync(p, "utf8") })),
  ...walk("dist", (p) => p.endsWith(".html")).map((p) => ({ path: p, text: visibleText(readFileSync(p, "utf8")) })),
];

const problems = [];
for (const { path, text } of targets) {
  text.split("\n").forEach((line, i) => {
    for (const rule of rules) {
      if (rule.pattern.test(line)) problems.push(`${path}:${i + 1}  ${rule.name}`);
    }
  });
}

if (problems.length) {
  console.error(`Content check failed:\n${problems.join("\n")}`);
  process.exit(1);
}
console.log(`Content check passed (${targets.length} files scanned).`);
