import assert from "node:assert/strict";
import test from "node:test";
import { canRedo, canUndo, createHistory, record, redo, undo } from "../state/history.mjs";
import { createSavedGuide, isEditable, isValidModel, removeModel, upsertModel } from "../state/library.mjs";
import { applyCells, createPattern } from "../state/pattern.mjs";

const grid = (v) => [[v, v], [v, v]];

test("kumoa palauttaa edellisen tilan ja tee uudelleen palauttaa takaisin", () => {
  let h = record(createHistory(), grid("a"));
  const undone = undo(h, grid("b"));
  assert.deepEqual(undone.cells, grid("a"));
  assert.equal(canRedo(undone.history), true);
  const redone = redo(undone.history, undone.cells);
  assert.deepEqual(redone.cells, grid("b"));
});

test("kumoa ilman historiaa palauttaa null", () => {
  assert.equal(undo(createHistory(), grid("a")), null);
  assert.equal(redo(createHistory(), grid("a")), null);
  assert.equal(canUndo(createHistory()), false);
});

test("uusi muutos tyhjentää tee uudelleen -pinon", () => {
  let h = record(createHistory(), grid("a"));
  const { history } = undo(h, grid("b"));
  assert.equal(canRedo(record(history, grid("c"))), false);
});

test("historian pituus rajataan", () => {
  let h = createHistory(3);
  for (let i = 0; i < 10; i += 1) h = record(h, grid(String(i)));
  assert.equal(h.past.length, 3);
  assert.deepEqual(h.past[2], grid("9"));
});

test("historia ei jaa viittauksia ruudukkoon", () => {
  const cells = grid("a");
  const h = record(createHistory(), cells);
  cells[0][0] = "muutettu";
  assert.equal(h.past[0][0][0], "a");
});

const own = createPattern({ name: "Oma", cols: 4, rows: 4, stitches: 36, rowsPer10: 52, colors: ["valkoinen", "punainen"] });

test("tallennettu ohje vaatii lähteen", () => {
  const data = { name: "Ohje", cols: 2, rows: 2, stitches: 20, rowsPer10: 28, cells: grid("punainen") };
  assert.throws(() => createSavedGuide({ ...data, source: "  " }), RangeError);
  const guide = createSavedGuide({ ...data, source: "Kirja X" });
  assert.equal(guide.type, "saved");
  assert.equal(isEditable(guide), false);
});

test("upsert lisää, päivittää oman mallin ja suojaa tallennetun ohjeen", () => {
  const guide = createSavedGuide({ name: "O", source: "S", cols: 2, rows: 2, stitches: 20, rowsPer10: 28, cells: grid("punainen") });
  let list = upsertModel([], own);
  list = upsertModel(list, guide);
  assert.equal(list.length, 2);
  const edited = applyCells(own, [[0, 0, "punainen"]]).pattern;
  list = upsertModel(list, edited);
  assert.equal(list[0].cells[0][0], "punainen");
  const tampered = { ...guide, name: "Muutettu" };
  assert.equal(upsertModel(list, tampered)[1].name, "O");
});

test("removeModel poistaa tunnisteella", () => {
  assert.deepEqual(removeModel([own], own.id), []);
});

test("isValidModel hylkää vioittuneen rakenteen", () => {
  assert.equal(isValidModel(own), true);
  assert.equal(isValidModel(null), false);
  assert.equal(isValidModel({ ...own, cells: [[]] }), false);
  assert.equal(isValidModel({ ...own, type: "muu" }), false);
  assert.equal(isValidModel({ ...own, cells: own.cells.map((r) => r.map(() => "<script>")) }), false);
});
