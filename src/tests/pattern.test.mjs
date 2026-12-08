import assert from "node:assert/strict";
import test from "node:test";
import {
  MAX_SIZE, applyCells, countColors, createPattern, sizeInCm, validateDimensions
} from "../state/pattern.mjs";

const base = { name: "Testi", cols: 10, rows: 8, stitches: 36, rowsPer10: 52, colors: ["valkoinen", "punainen"] };

test("uusi malli on taustavärin täyttämä", () => {
  const p = createPattern(base);
  assert.equal(p.cells.length, 8);
  assert.equal(p.cells[0].length, 10);
  assert.ok(p.cells.flat().every((c) => c === "valkoinen"));
  assert.equal(p.type, "own");
});

test("koko senttimetreinä: 40 × 30 silmukkaa on noin 11,1 × 5,8 cm", () => {
  const s = sizeInCm({ cols: 40, rows: 30, stitches: 36, rowsPer10: 52 });
  assert.equal(s.width.toFixed(1), "11.1");
  assert.equal(s.height.toFixed(1), "5.8");
});

test("validointi hylkää liian suuren ja liian pienen koon", () => {
  assert.ok(validateDimensions({ ...base, cols: MAX_SIZE + 1, stitches: 36, rowsPer10: 52 }).cols);
  assert.ok(validateDimensions({ ...base, rows: 0, stitches: 36, rowsPer10: 52 }).rows);
  assert.ok(validateDimensions({ ...base, cols: 2.5, stitches: 36, rowsPer10: 52 }).cols);
  assert.ok(validateDimensions({ cols: 10, rows: 10, stitches: NaN, rowsPer10: 52 }).stitches);
  assert.deepEqual(validateDimensions({ ...base, stitches: 36, rowsPer10: 52 }), {});
});

test("createPattern vaatii kaksi väriä ja kelvollisen koon", () => {
  assert.throws(() => createPattern({ ...base, colors: ["punainen"] }), RangeError);
  assert.throws(() => createPattern({ ...base, cols: 99 }), RangeError);
});

test("applyCells ei muuta alkuperäistä mallia", () => {
  const p = createPattern(base);
  const { pattern, changed } = applyCells(p, [[0, 0, "punainen"]]);
  assert.equal(changed, 1);
  assert.equal(pattern.cells[0][0], "punainen");
  assert.equal(p.cells[0][0], "valkoinen");
});

test("applyCells ohittaa ruudukon ulkopuoliset ja jo samanväriset ruudut", () => {
  const p = createPattern(base);
  const { pattern, changed } = applyCells(p, [[-1, 0, "punainen"], [0, 99, "punainen"], [1, 1, "valkoinen"]]);
  assert.equal(changed, 0);
  assert.equal(pattern, p);
});

test("applyCells ohittaa mallin ulkopuolisen värin", () => {
  const p = createPattern(base);
  assert.equal(applyCells(p, [[0, 0, "sininen"]]).changed, 0);
});

test("tallennettua ohjetta ei voi muuttaa", () => {
  const p = { ...createPattern(base), type: "saved" };
  const result = applyCells(p, [[0, 0, "punainen"]]);
  assert.equal(result.changed, 0);
  assert.equal(result.pattern, p);
});

test("countColors laskee ruudut väreittäin", () => {
  const { pattern } = applyCells(createPattern(base), [[0, 0, "punainen"], [0, 1, "punainen"]]);
  assert.deepEqual(countColors(pattern), { valkoinen: 78, punainen: 2 });
});
