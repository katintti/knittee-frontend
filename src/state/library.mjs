/* Mallikirjasto: omat suunnitelmat (muokattavia) ja tallennetut ohjeet (vain luettavia, ADR-004). */
import { COLORS } from "./pattern.mjs";

const COLOR_IDS = COLORS.map((color) => color.id);

export function createSavedGuide({ name, source, cols, rows, stitches, rowsPer10, cells }) {
  if (!String(source ?? "").trim()) {
    throw new RangeError("Ohjeella on oltava lähde (nimi tai linkki).");
  }
  const colors = [...new Set(cells.flat())];
  return {
    id: `o${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`,
    type: "saved",
    name: String(name).trim() || "Nimetön ohje",
    source: String(source).trim(),
    cols,
    rows,
    stitches,
    rowsPer10,
    colors,
    bg: colors[0],
    cells: cells.map((row) => row.slice())
  };
}

export function isEditable(model) {
  return model.type === "own";
}

export function upsertModel(models, model) {
  const index = models.findIndex((m) => m.id === model.id);
  if (index === -1) return [...models, model];
  if (!isEditable(models[index])) return models; // tallennettua ohjetta ei voi korvata
  return models.map((m, i) => (i === index ? model : m));
}

export function removeModel(models, id) {
  return models.filter((m) => m.id !== id);
}

/* Tarkistaa tallennetun mallin rakenteen, ettei vioittunut tai käsin muokattu
   localStorage kaada sovellusta. */
export function isValidModel(model) {
  if (!model || typeof model !== "object") return false;
  if (typeof model.id !== "string" || !["own", "saved"].includes(model.type)) return false;
  if (typeof model.name !== "string") return false;
  if (!Number.isInteger(model.cols) || !Number.isInteger(model.rows)) return false;
  if (model.cols < 1 || model.rows < 1 || model.cols > 60 || model.rows > 60) return false;
  if (!Array.isArray(model.cells) || model.cells.length !== model.rows) return false;
  return model.cells.every(
    (row) => Array.isArray(row) && row.length === model.cols && row.every((id) => COLOR_IDS.includes(id))
  );
}
