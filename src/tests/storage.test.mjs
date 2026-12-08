import assert from "node:assert/strict";
import test from "node:test";
import { createMemoryBackend, createStorage } from "../services/storage.mjs";
import { createPattern } from "../state/pattern.mjs";

const model = createPattern({ name: "Oma", cols: 4, rows: 4, stitches: 36, rowsPer10: 52, colors: ["valkoinen", "punainen"] });

test("mallit tallentuvat ja latautuvat", () => {
  const storage = createStorage(createMemoryBackend());
  assert.deepEqual(storage.saveModels([model]), { ok: true });
  const { models, corrupted } = storage.loadModels();
  assert.equal(models.length, 1);
  assert.equal(corrupted, false);
  assert.equal(models[0].name, "Oma");
});

test("tyhjä tallennus palauttaa tyhjän listan ilman virhettä", () => {
  const result = createStorage(createMemoryBackend()).loadModels();
  assert.deepEqual(result, { models: [], corrupted: false });
});

test("luonnos säilyy ja sen voi tyhjentää", () => {
  const storage = createStorage(createMemoryBackend());
  storage.saveDraft(model);
  assert.equal(storage.loadDraft().id, model.id);
  storage.clearDraft();
  assert.equal(storage.loadDraft(), null);
});

test("täysi tallennustila palauttaa virheen eikä kaada", () => {
  const storage = createStorage(createMemoryBackend(10));
  assert.deepEqual(storage.saveModels([model]), { ok: false, reason: "quota" });
});

test("tallennuksen puuttuminen (yksityinen selaus) palauttaa virheen", () => {
  const broken = { getItem: () => null, removeItem() {}, setItem() { throw new Error("ei käytössä"); } };
  assert.deepEqual(createStorage(broken).saveDraft(model), { ok: false, reason: "unavailable" });
});

test("vioittunut JSON ei kaada latausta", () => {
  const backend = createMemoryBackend();
  backend.setItem("knittee:models", "{ei json");
  const result = createStorage(backend).loadModels();
  assert.deepEqual(result, { models: [], corrupted: true });
});

test("kelvoton malli suodatetaan pois ja siitä ilmoitetaan", () => {
  const backend = createMemoryBackend();
  backend.setItem("knittee:models", JSON.stringify([model, { id: 1 }]));
  const { models, corrupted } = createStorage(backend).loadModels();
  assert.equal(models.length, 1);
  assert.equal(corrupted, true);
});
