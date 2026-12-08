/* Ruudukon näppäimistönavigointi ja ruudunlukijan nimet (ADR-001: DOM-ruudukko näppäimistöllä). */
import assert from "node:assert/strict";
import test from "node:test";
import { cellLabel, nextFocus } from "../components/patternGrid.mjs";

test("nuolet siirtävät kohdistusta yhden ruudun", () => {
  assert.deepEqual(nextFocus(5, 5, "ArrowUp", 20, 20), [4, 5]);
  assert.deepEqual(nextFocus(5, 5, "ArrowDown", 20, 20), [6, 5]);
  assert.deepEqual(nextFocus(5, 5, "ArrowLeft", 20, 20), [5, 4]);
  assert.deepEqual(nextFocus(5, 5, "ArrowRight", 20, 20), [5, 6]);
});

test("kohdistus ei mene ruudukon reunan yli", () => {
  assert.deepEqual(nextFocus(0, 0, "ArrowUp", 20, 20), [0, 0]);
  assert.deepEqual(nextFocus(0, 0, "ArrowLeft", 20, 20), [0, 0]);
  assert.deepEqual(nextFocus(19, 19, "ArrowDown", 20, 20), [19, 19]);
  assert.deepEqual(nextFocus(19, 19, "ArrowRight", 20, 20), [19, 19]);
});

test("Home ja End siirtävät rivin alkuun ja loppuun", () => {
  assert.deepEqual(nextFocus(3, 7, "Home", 20, 30), [3, 0]);
  assert.deepEqual(nextFocus(3, 7, "End", 20, 30), [3, 29]);
});

test("muut näppäimet eivät siirrä kohdistusta", () => {
  assert.equal(nextFocus(3, 7, "a", 20, 20), null);
  assert.equal(nextFocus(3, 7, " ", 20, 20), null);
});

test("ruudun nimi kertoo rivin, sarakkeen ja värin", () => {
  assert.equal(cellLabel(0, 4, "punainen"), "Rivi 1, sarake 5: punainen");
});
