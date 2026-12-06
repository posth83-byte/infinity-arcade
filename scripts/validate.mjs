import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/gi)];
assert.equal(scripts.length, 1, "Expected exactly one inline application script");
new Function(scripts[0][1]);

for (const marker of [
  'id="guessForm"',
  "ia-codebreak-state-v2",
  "PRACTICE MODE",
  'id="signal-start"',
  'id="grid-new"',
  "@media(max-width:",
  "prefers-reduced-motion",
  "for(let n=0;n<90;n++){",
]) assert.ok(html.includes(marker), "Missing feature marker: " + marker);

assert.doesNotMatch(html, /IN DEVELOPMENT|COMING SOON/i, "No placeholder game cards should remain");
console.log("Infinity Arcade validation passed: inline JS syntax and core feature markers.");
