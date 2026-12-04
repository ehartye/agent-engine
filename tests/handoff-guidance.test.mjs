import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';

const ROOT = resolve(import.meta.dirname, '..');
const REF_DIR = join(ROOT, 'skills', 'engine-asset-import', 'references');
const readRef = (name) => readFileSync(join(REF_DIR, name), 'utf8');

test('webgl-startup-diagnostics.md warns not to commit <plugin-root> imports and offers standalone copy', () => {
  const text = readRef('webgl-startup-diagnostics.md');
  assert.match(text, /(?:never|do not)\s+commit[^.\n]*<plugin-root>/i);
  assert.match(text, /ephemeral|ad-hoc/i);
  assert.match(text, /copy[^.\n]*standalone[^.\n]*startup-diagnostics\.mjs|copy[^.\n]*\.mjs/i);
});

test('audio-integration.md recommends baked audio with native playback and does not instruct vendoring the player', () => {
  const text = readRef('audio-integration.md');
  assert.doesNotMatch(text, /\|\s*Player\s*\|\s*vendored\s*\(`beeps player export`\)/i);
  assert.doesNotMatch(text, /Re-vendor the player/i);
  assert.doesNotMatch(text, /^If a fact here disagrees with those, they win; fix this page\.$/m);
  assert.match(text, /lock,\s*store\s*(?:,|or|and)\s*codec/i);
  assert.match(text, /Ogg Opus/i);
  assert.match(text, /Unity,\s*Godot\s*and\s*UEFN\s*import\s*WAV/i);
  assert.match(text, /native audio/i);
  assert.match(text, /independently versioned/i);
  assert.match(text, /deprecat\w*[^.\n]*beeps player export|beeps player export[^.\n]*deprecat/i);
});

test('audio-memory-and-wiring.md does not instruct vendoring beeps player export with CI drift failures', () => {
  const text = readRef('audio-memory-and-wiring.md');
  assert.doesNotMatch(text, /Vendor the player\s*\(`beeps player export`\)\s*and commit it/i);
  assert.doesNotMatch(text, /catalog check in CI fails if it drifts/i);
  assert.doesNotMatch(text, /Read which[\s\S]*?player a game vendored from the `PLAYER_VERSION`/i);
  assert.match(text, /native audio|engine(?:'s)? native/i);
  assert.match(text, /independently versioned/i);
  assert.match(text, /do not vendor|deprecat\w*[^.\n]*vendored/i);
});

test('ci-for-generated-assets.md keeps build --check local and does not recommend pinned-generator CI checks', () => {
  const text = readRef('ci-for-generated-assets.md');
  assert.doesNotMatch(text, /\bE_TOOLCHAIN\b/);
  assert.doesNotMatch(text, /check out the generator at a pinned commit/i);
  assert.match(text, /build --check/);
  assert.match(text, /authoring[- ]time|pre-push/i);
  assert.match(text, /trade-?off/i);
  assert.match(text, /stale[- ]recipe/i);
});
