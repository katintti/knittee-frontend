import assert from "node:assert/strict";
import test from "node:test";
import { getMotif } from "../state/motifs.mjs";
import { motifCells } from "../state/placement.mjs";

const key = (cells) => cells.map(([r, c]) => `${r},${c}`).sort();

test("risti sijoittuu keskikohdan ympärille", () => {
  const cells = motifCells(getMotif("risti"), { row: 5, col: 5, gridCols: 20 });
  assert.deepEqual(key(cells), ["4,5", "5,4", "5,5", "5,6", "6,5"]);
});

test("tähti sisältää oikean määrän ruutuja", () => {
  const cells = motifCells(getMotif("tahti"), { row: 10, col: 10, gridCols: 30 });
  const expected = getMotif("tahti").rows.join("").split("#").length - 1;
  assert.equal(cells.length, expected);
});

test("vaakatoisto lisää motiivin väli huomioiden (väli 1)", () => {
  const cells = motifCells(getMotif("risti"), { row: 5, col: 2, gridCols: 20, repeatX: 2, gap: 1 });
  // toinen risti alkaa leveys 3 + väli 1 = 4 sarakkeen päästä
  assert.ok(key(cells).includes("5,2"));
  assert.ok(key(cells).includes("5,6"));
  assert.equal(cells.length, 10);
});

test("väli 0: toistot ovat suoraan toisissaan kiinni", () => {
  const cells = motifCells(getMotif("risti"), { row: 5, col: 2, gridCols: 20, repeatX: 2, gap: 0 });
  assert.ok(key(cells).includes("5,5"));
});

test("pystytoisto siirtää motiivia korkeus + väli rivin verran", () => {
  const cells = motifCells(getMotif("risti"), { row: 2, col: 5, gridCols: 20, repeatY: 2, gap: 2 });
  assert.ok(key(cells).includes("2,5"));
  assert.ok(key(cells).includes("7,5")); // 2 + (3 + 2)
});

test("reunus täyttää koko leveyden ja toistuu vain pystysuunnassa", () => {
  const cells = motifCells(getMotif("reunus"), { row: 3, col: 7, gridCols: 12, repeatX: 5, repeatY: 2, gap: 1 });
  assert.equal(cells.length, 24);
  assert.ok(cells.every(([, c]) => c >= 0 && c < 12));
  assert.deepEqual([...new Set(cells.map(([r]) => r))].sort((a, b) => a - b), [3, 5]);
});

test("ruudukon yli menevä motiivi palauttaa myös ulkopuoliset ruudut (rajaus tehdään applyCellsissä)", () => {
  const cells = motifCells(getMotif("risti"), { row: 0, col: 0, gridCols: 5 });
  assert.ok(cells.some(([r, c]) => r < 0 || c < 0));
});

test("virheelliset toistoarvot rajataan", () => {
  const huge = motifCells(getMotif("risti"), { row: 5, col: 5, gridCols: 20, repeatX: "999", repeatY: "abc", gap: -4 });
  assert.equal(huge.length, 10 * 5); // vaaka rajattu 10:een, pysty oletus 1, väli 0
});
