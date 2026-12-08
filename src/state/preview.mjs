/* Esikatselun laskenta: mitat, värien osuudet ja SVG-polut. Puhtaita funktioita,
   jotta luvut voidaan testata ilman selainta. Näkymä on features/preview.mjs. */
import { COLORS, countColors, sizeInCm } from "./pattern.mjs";

export const PREVIEW_TILES = 2; // kuvio toistetaan 2 × 2 kertaa, kuten P2-prototyypissä

export function previewSummary(pattern, tiles = PREVIEW_TILES) {
  const counts = countColors(pattern);
  const total = pattern.cols * pattern.rows;
  return {
    single: { cols: pattern.cols, rows: pattern.rows, ...sizeInCm(pattern) },
    tiled: {
      cols: pattern.cols * tiles,
      rows: pattern.rows * tiles,
      ...sizeInCm({ ...pattern, cols: pattern.cols * tiles, rows: pattern.rows * tiles })
    },
    colors: pattern.colors.map((id) => {
      const color = COLORS.find((c) => c.id === id);
      return { id, name: color.name, symbol: color.symbol, count: counts[id], percent: Math.round((counts[id] / total) * 100) };
    })
  };
}

/* Yksi SVG-polku väriä kohden. Ruudun mittasuhde tulee tiheyksistä:
   leveys 10/silmukkatiheys, korkeus 10/kerrostiheys (silmukka on leveämpi kuin korkea). */
export function colorPaths(pattern) {
  const cellW = pattern.rowsPer10;
  const cellH = pattern.stitches;
  const paths = {};
  for (let r = 0; r < pattern.rows; r += 1) {
    for (let c = 0; c < pattern.cols; c += 1) {
      const id = pattern.cells[r][c];
      paths[id] = (paths[id] ?? "") + `M${c * cellW} ${r * cellH}h${cellW}v${cellH}h-${cellW}z`;
    }
  }
  return { paths, width: pattern.cols * cellW, height: pattern.rows * cellH };
}

/* Värimerkit ruutujen keskelle, jotta esikatselukaan ei kerro väriä pelkällä värillä
   (WCAG 1.4.1). Taustaväriin ei piirretä merkkiä, kuten ei editorissakaan. */
export function symbolMarks(pattern) {
  const cellW = pattern.rowsPer10;
  const cellH = pattern.stitches;
  const marks = [];
  for (let r = 0; r < pattern.rows; r += 1) {
    for (let c = 0; c < pattern.cols; c += 1) {
      const id = pattern.cells[r][c];
      if (id === pattern.bg) continue;
      const symbol = COLORS.find((color) => color.id === id)?.symbol ?? "";
      marks.push({ id, symbol, x: c * cellW + cellW / 2, y: r * cellH + cellH / 2 });
    }
  }
  return { marks, fontSize: cellH * 0.6 };
}
