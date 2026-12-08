/* Mallin tila: puhtaita funktioita ilman DOMia. Mikään funktio ei muuta saamaansa
   mallia, vaan palauttaa uuden (ADR-004: yksi tilaobjekti, josta ruudukko piirretään). */

export const MAX_SIZE = 60; // ADR-001: ruudukon enimmäiskoko 60 × 60

export const COLORS = [
  { id: "valkoinen", name: "Valkoinen", symbol: "○" },
  { id: "punainen", name: "Punainen", symbol: "●" },
  { id: "sininen", name: "Sininen", symbol: "■" },
  { id: "keltainen", name: "Keltainen", symbol: "▲" }
];

const COLOR_IDS = COLORS.map((color) => color.id);

function uid() {
  return `m${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

export function validateDimensions({ cols, rows, stitches, rowsPer10 }) {
  const errors = {};
  const isInt = (n) => Number.isInteger(n);
  if (!isInt(cols) || cols < 1 || cols > MAX_SIZE) errors.cols = `Leveys 1–${MAX_SIZE} silmukkaa.`;
  if (!isInt(rows) || rows < 1 || rows > MAX_SIZE) errors.rows = `Korkeus 1–${MAX_SIZE} kerrosta.`;
  if (typeof stitches !== "number" || !(stitches >= 5 && stitches <= 80)) {
    errors.stitches = "Silmukkatiheys 5–80 silmukkaa / 10 cm.";
  }
  if (typeof rowsPer10 !== "number" || !(rowsPer10 >= 5 && rowsPer10 <= 120)) {
    errors.rowsPer10 = "Kerrostiheys 5–120 kerrosta / 10 cm.";
  }
  return errors;
}

export function sizeInCm({ cols, rows, stitches, rowsPer10 }) {
  return { width: (cols / stitches) * 10, height: (rows / rowsPer10) * 10 };
}

export function createPattern({ name, cols, rows, stitches, rowsPer10, colors }) {
  const errors = validateDimensions({ cols, rows, stitches, rowsPer10 });
  if (Object.keys(errors).length > 0) {
    throw new RangeError(Object.values(errors).join(" "));
  }
  const used = colors.filter((id) => COLOR_IDS.includes(id));
  if (used.length < 2) throw new RangeError("Valitse vähintään kaksi väriä.");
  const bg = used.includes("valkoinen") ? "valkoinen" : used[0];
  return {
    id: uid(),
    type: "own",
    name: String(name).trim() || "Nimetön malli",
    cols,
    rows,
    stitches,
    rowsPer10,
    colors: used,
    bg,
    cells: Array.from({ length: rows }, () => Array(cols).fill(bg))
  };
}

/* Muuttaa annetut ruudut [rivi, sarake, väri]. Ruudukon ulkopuoliset ja jo
   oikean värin ruudut ohitetaan. Palauttaa { pattern, changed }. */
export function applyCells(pattern, cellList, fallbackColor) {
  if (pattern.type === "saved") return { pattern, changed: 0 };
  let cells = null;
  let changed = 0;
  for (const [row, col, color = fallbackColor] of cellList) {
    if (row < 0 || col < 0 || row >= pattern.rows || col >= pattern.cols) continue;
    if (!pattern.colors.includes(color)) continue;
    if ((cells ?? pattern.cells)[row][col] === color) continue;
    cells ??= pattern.cells.map((r) => r.slice());
    cells[row][col] = color;
    changed += 1;
  }
  return changed === 0 ? { pattern, changed: 0 } : { pattern: { ...pattern, cells }, changed };
}

export function countColors(pattern) {
  const counts = Object.fromEntries(pattern.colors.map((id) => [id, 0]));
  for (const row of pattern.cells) for (const id of row) counts[id] = (counts[id] ?? 0) + 1;
  return counts;
}
