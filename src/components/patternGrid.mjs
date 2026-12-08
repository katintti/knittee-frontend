/* Koostekomponentti: kuvioruudukko (ADR-001: DOM-painikkeet, ADR-003: ruutu vähintään 24 px).
   Ei tiedä motiiveista eikä tallennuksesta: kertoo vain, mitä ruutua käyttäjä käytti.
   Näppäimistö: nuolet siirtävät, Home/End rivin alkuun/loppuun, välilyönti tai Enter käyttää ruutua.
   Vain yksi ruutu kerrallaan on sarkainjärjestyksessä (roving tabindex), jotta 400 ruudun
   ruudukon ohi pääsee yhdellä sarkaimen painalluksella. */
import { el } from "./dom.mjs";
import { COLORS } from "../state/pattern.mjs";

const COLOR_BY_ID = Object.fromEntries(COLORS.map((color) => [color.id, color]));

/* Puhdas funktio: seuraava kohdistettava ruutu näppäimen perusteella, tai null. */
export function nextFocus(row, col, key, rows, cols) {
  switch (key) {
    case "ArrowUp": return [Math.max(0, row - 1), col];
    case "ArrowDown": return [Math.min(rows - 1, row + 1), col];
    case "ArrowLeft": return [row, Math.max(0, col - 1)];
    case "ArrowRight": return [row, Math.min(cols - 1, col + 1)];
    case "Home": return [row, 0];
    case "End": return [row, cols - 1];
    default: return null;
  }
}

export function cellLabel(row, col, colorId) {
  return `Rivi ${row + 1}, sarake ${col + 1}: ${(COLOR_BY_ID[colorId]?.name ?? colorId).toLowerCase()}`;
}

export function createPatternGrid(host, { getPattern, readOnly = false, onActivate, onPaint, onStrokeEnd }) {
  let pattern = getPattern();
  let focus = [0, 0];
  let painting = false;
  const buttons = [];

  const grid = el("div", {
    className: "pattern-grid",
    role: "group",
    "aria-label": `Kuvioruudukko ${pattern.cols} × ${pattern.rows}`,
    style: `--cols:${pattern.cols}; --cell-ratio:${pattern.rowsPer10 / pattern.stitches}`
  });

  for (let r = 0; r < pattern.rows; r += 1) {
    const row = [];
    for (let c = 0; c < pattern.cols; c += 1) {
      const button = el("button", {
        type: "button",
        className: "cell",
        tabindex: r === 0 && c === 0 ? "0" : "-1",
        "data-row": String(r),
        "data-col": String(c)
      });
      if (readOnly) button.setAttribute("aria-disabled", "true");
      row.push(button);
      grid.append(button);
    }
    buttons.push(row);
  }

  function paintCell(button, colorId) {
    if (button.dataset.color === colorId) return;
    button.dataset.color = colorId;
    button.textContent = colorId === pattern.bg ? "" : COLOR_BY_ID[colorId]?.symbol ?? "";
    button.setAttribute("aria-label", cellLabel(Number(button.dataset.row), Number(button.dataset.col), colorId));
  }

  function refresh() {
    pattern = getPattern();
    for (let r = 0; r < pattern.rows; r += 1) {
      for (let c = 0; c < pattern.cols; c += 1) paintCell(buttons[r][c], pattern.cells[r][c]);
    }
  }

  function moveFocus(r, c) {
    buttons[focus[0]][focus[1]].tabIndex = -1;
    focus = [r, c];
    buttons[r][c].tabIndex = 0;
    buttons[r][c].focus();
  }

  const position = (target) => {
    const cell = target.closest?.(".cell");
    return cell ? [Number(cell.dataset.row), Number(cell.dataset.col)] : null;
  };

  grid.addEventListener("keydown", (event) => {
    const pos = position(event.target);
    if (!pos) return;
    const next = nextFocus(pos[0], pos[1], event.key, pattern.rows, pattern.cols);
    if (next) {
      event.preventDefault();
      moveFocus(next[0], next[1]);
    }
  });

  grid.addEventListener("click", (event) => {
    const pos = position(event.target);
    if (!pos || readOnly) return;
    moveFocus(pos[0], pos[1]);
    // detail 0 = näppäimistöllä (välilyönti/Enter) aktivoitu painike
    onActivate?.(pos[0], pos[1], event.detail === 0 ? "key" : "pointer");
  });

  const end = () => {
    if (!painting) return;
    painting = false;
    onStrokeEnd?.();
  };

  if (!readOnly) {
    grid.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      const pos = position(event.target);
      painting = pos !== null;
      if (pos) onPaint?.(pos[0], pos[1]);
    });
    grid.addEventListener("pointerover", (event) => {
      if (!painting || event.buttons === 0) return;
      const pos = position(event.target);
      if (pos) onPaint?.(pos[0], pos[1]);
    });
    window.addEventListener("pointerup", end);
    window.addEventListener("pointercancel", end);
  }

  host.replaceChildren(grid);
  refresh();

  return {
    refresh,
    destroy() {
      window.removeEventListener("pointerup", end);
      window.removeEventListener("pointercancel", end);
      host.replaceChildren();
    }
  };
}
