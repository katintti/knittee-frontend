/* Esikatselun mitat ja värien osuudet (P2: esikatselu, kuvio + koko oikein). */
import assert from "node:assert/strict";
import test from "node:test";
import { applyCells, createPattern } from "../state/pattern.mjs";
import { colorPaths, previewSummary, symbolMarks } from "../state/preview.mjs";

const base = createPattern({ name: "Testi", cols: 40, rows: 30, stitches: 36, rowsPer10: 52, colors: ["valkoinen", "punainen"] });

test("yhden kuvion ja 2 × 2 toiston mitat senttimetreinä", () => {
  const s = previewSummary(base);
  assert.equal(s.single.width.toFixed(1), "11.1");
  assert.equal(s.single.height.toFixed(1), "5.8");
  assert.equal(s.tiled.cols, 80);
  assert.equal(s.tiled.width.toFixed(1), "22.2");
});

test("värien määrät ja prosentit lasketaan ruuduista", () => {
  const { pattern } = applyCells(base, [[0, 0], [0, 1], [0, 2]], "punainen");
  const red = previewSummary(pattern).colors.find((c) => c.id === "punainen");
  assert.equal(red.count, 3);
  assert.equal(red.percent, 0); // 3 / 1200 pyöristyy nollaan
  const white = previewSummary(pattern).colors.find((c) => c.id === "valkoinen");
  assert.equal(white.count + red.count, 1200);
});

test("SVG:ssä on yksi polku väriä kohden ja ruutu on leveämpi kuin korkea", () => {
  const { pattern } = applyCells(base, [[1, 1]], "punainen");
  const { paths, width, height } = colorPaths(pattern);
  assert.deepEqual(Object.keys(paths).sort(), ["punainen", "valkoinen"]);
  assert.ok(width / 40 > height / 30);
});

test("värimerkit piirretään vain taustasta poikkeaviin ruutuihin ruudun keskelle", () => {
  const { pattern } = applyCells(base, [[0, 0], [2, 3]], "punainen");
  const { marks } = symbolMarks(pattern);
  assert.equal(marks.length, 2);
  assert.equal(marks[0].symbol, "●");
  assert.deepEqual([marks[0].x, marks[0].y], [52 / 2, 36 / 2]);
});
