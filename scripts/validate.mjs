import { readFileSync } from "node:fs";
import assert from "node:assert/strict";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const html = read("index.html");
const openTag = "<script>";
const closeTag = "</script>";
const start = html.indexOf(openTag);
const end = html.indexOf(closeTag, start + openTag.length);
assert.ok(start >= 0 && end > start, "Expected inline application script");
assert.equal(html.indexOf(openTag, start + openTag.length), -1, "Expected exactly one inline application script");
new Function(html.slice(start + openTag.length, end));
new Function(read("sw.js"));
const manifest = JSON.parse(read("manifest.webmanifest"));

for (const marker of [
  'id="guessForm"', "ia-codebreak-state-v2", "PRACTICE MODE",
  'id="signal-start"', 'id="grid-new"', "@media(max-width:",
  "prefers-reduced-motion", "ia-signalshift-best",
  'rel="manifest"', "navigator.serviceWorker.register", "function safeGet(key)", "function safeSet(key,value)", "signalClearTimers()", "signalSequenceTimer"
]) assert.ok(html.includes(marker), "Missing feature marker: " + marker);

assert.equal(manifest.name, "Infinity Arcade");
assert.equal(manifest.display, "standalone");
assert.ok(manifest.icons.some(icon => icon.src === "./icon.svg"));
assert.ok(read("sw.js").includes("caches.open"));
assert.ok(read("sw.js").includes("infinity-arcade-v2"), "Service worker cache version should change when update strategy changes");
assert.ok(read("sw.js").includes('key.startsWith("infinity-arcade-")'), "Service worker must only clean up its own caches");
assert.ok(read("sw.js").includes("request.mode === \"navigate\""), "App navigation should use network-first updates");
assert.ok(read("sw.js").includes("caches.match(\"./index.html\")"), "Offline navigation should fall back to the cached app shell");
assert.doesNotMatch(html, /IN DEVELOPMENT|COMING SOON/i, "No placeholder game cards should remain");

const gemHtml = read("gem-rush-deluxe.html");
const gemStart = gemHtml.indexOf(openTag);
const gemEnd = gemHtml.indexOf(closeTag, gemStart + openTag.length);
assert.ok(gemStart >= 0 && gemEnd > gemStart, "Expected Gem Rush Deluxe inline game script");
new Function(gemHtml.slice(gemStart + openTag.length, gemEnd));
for (const marker of [
  'id="daily"', "function seeded(seed)", "function dateSeed()",
  "ia-gemrush-daily-", "function expandPower", "function powerAt",
  "touchstart", "function finish(won)"
]) assert.ok(gemHtml.includes(marker), "Missing Gem Rush Deluxe feature marker: " + marker);

console.log("Infinity Arcade validation passed: game JS, PWA manifest, service worker and core feature markers.");
