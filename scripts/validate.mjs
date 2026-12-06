import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(scripts.length, 1, "Expected exactly one inline application script");
new Function(scripts[0][1]);

for (const [label, pattern] of [
  ["Codebreak form", /id="guessForm"/],
  ["daily persistence", /ia-codebreak-state-v2/],
  ["practice mode", /PRACTICE MODE/],
  ["Signal Shift game", /id="signal-start"/],
  ["Gridlock game", /id="grid-new"/],
  ["mobile layout", /@media\\s*\\(max-width:/],
  ["reduced motion support", /prefers-reduced-motion/],
  ["solvable Gridlock shuffle", /for\\(let n=0;n<90;n\\+\\+\\)/],
]) assert.match(html, pattern, label);

assert.doesNotMatch(html, /IN DEVELOPMENT|COMING SOON/i, "No placeholder game cards should remain");
console.log("Infinity Arcade validation passed: inline JS syntax and core feature markers.");
