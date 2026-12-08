/* Motiivin sijoittelu ja toistot. Puhdas laskenta: palauttaa ruutujen sijainnit,
   ei koske ruudukkoon eikä DOMiin, joten sen voi testata ilman selainta. */

export const MAX_REPEAT = 10;
export const MAX_GAP = 10;

function clamp(value, min, max, fallback) {
  const n = Number.parseInt(value, 10);
  return Number.isNaN(n) ? fallback : Math.max(min, Math.min(max, n));
}

/* Palauttaa taulukon [rivi, sarake]. Kohdan (row, col) on motiivin keskikohta.
   Koko leveyden motiivi (reunus) alkaa sarakkeesta 0 eikä toistu vaakasuunnassa. */
export function motifCells(motif, { row, col, gridCols, repeatX = 1, repeatY = 1, gap = 1 }) {
  const height = motif.rows.length;
  const width = motif.fullWidth ? gridCols : motif.rows[0].length;
  const tx = motif.fullWidth ? 1 : clamp(repeatX, 1, MAX_REPEAT, 1);
  const ty = clamp(repeatY, 1, MAX_REPEAT, 1);
  const g = clamp(gap, 0, MAX_GAP, 1);
  const top = row - Math.floor(height / 2);
  const left = motif.fullWidth ? 0 : col - Math.floor(width / 2);

  const cells = [];
  for (let i = 0; i < ty; i += 1) {
    for (let j = 0; j < tx; j += 1) {
      for (let y = 0; y < height; y += 1) {
        for (let x = 0; x < width; x += 1) {
          if (motif.fullWidth || motif.rows[y][x] === "#") {
            cells.push([top + i * (height + g) + y, left + j * (width + g) + x]);
          }
        }
      }
    }
  }
  return cells;
}
