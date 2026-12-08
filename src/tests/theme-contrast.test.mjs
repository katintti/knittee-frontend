/* Saavutettavuustesti: teeman tärkeimmät teksti- ja taustaparit täyttävät
   WCAG 2.2:n kontrastivaatimuksen 4,5:1 (1.4.3) sekä vaalealla että tummalla teemalla. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const css = await readFile(new URL("../styles/tokens.css", import.meta.url), "utf8");
const [lightCss, darkCss] = css.split("@media (prefers-color-scheme: dark)");

function readTokens(block) {
  const tokens = {};
  for (const [, name, hex] of block.matchAll(/--md-([a-z-]+):\s*(#[0-9a-f]{6})/gi)) {
    tokens[name] = hex;
  }
  return tokens;
}

export function luminance(hex) {
  const channels = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255);
  const [r, g, b] = channels.map((c) =>
    c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const pairs = [
  ["on-surface", "surface"],
  ["on-surface-variant", "surface"],
  ["on-surface", "surface-container-low"],
  ["on-primary", "primary"],
  ["primary", "surface"],
  ["on-error-container", "error-container"]
];

for (const [name, block] of [["vaalea", lightCss], ["tumma", darkCss]]) {
  const tokens = readTokens(block);
  for (const [fg, bg] of pairs) {
    test(`${name}: ${fg} / ${bg} vähintään 4,5:1`, () => {
      assert.ok(tokens[fg] && tokens[bg], `muuttuja puuttuu: ${fg} tai ${bg}`);
      const ratio = contrast(tokens[fg], tokens[bg]);
      assert.ok(ratio >= 4.5, `kontrasti ${ratio.toFixed(2)}:1`);
    });
  }
}

test("kontrastilaskenta: musta valkoisella on 21:1", () => {
  assert.equal(Math.round(contrast("#000000", "#FFFFFF")), 21);
});
