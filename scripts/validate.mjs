import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const html = read("index.html");
const scripts = [...html.matchAll(/<script>([\\s\\S]*?)<\\/script>/gi)];
assert.equal(scripts.length, 1, "Expected exactly one inline application script");
new Function(scripts[0][1]);
new Function(read("sw.js"));
const manifest = JSON.parse(read("manifest.webmanifest"));

for (const marker of [
  'id="guessForm"', "ia-codebreak-state-v2", "PRACTICE MODE",
  'id="signal-start"', 'id="grid-new"', "@media(max-width:",
  "prefers-reduced-motion", "ia-signalshift-best",
  'rel="manifest"', "navigator.serviceWorker.register"
]) assert.ok(html.includes(marker), "Missing feature marker: " + marker);

assert.equal(manifest.name, "Infinity Arcade");
assert.equal(manifest.display, "standalone");
assert.ok(manifest.icons.some(icon => icon.src === "./icon.svg"));
assert.match(read("sw.js"), /caches\\.open/);
assert.doesNotMatch(html, /IN DEVELOPMENT|COMING SOON/i, "No placeholder game cards should remain");
console.log("Infinity Arcade validation passed: game JS, PWA manifest, service worker and core feature markers.");
