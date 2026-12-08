/* Kumoa ja tee uudelleen. Historia säilyttää vain ruudukon otoksia ja alkaa alusta
   sivun avauksessa (ADR-004). Kaikki funktiot palauttavat uuden historian. */

export function createHistory(limit = 50) {
  return { past: [], future: [], limit };
}

const copy = (cells) => cells.map((row) => row.slice());

export function record(history, cells) {
  const past = [...history.past, copy(cells)].slice(-history.limit);
  return { ...history, past, future: [] };
}

export function undo(history, current) {
  if (history.past.length === 0) return null;
  const cells = history.past[history.past.length - 1];
  return {
    cells: copy(cells),
    history: { ...history, past: history.past.slice(0, -1), future: [...history.future, copy(current)] }
  };
}

export function redo(history, current) {
  if (history.future.length === 0) return null;
  const cells = history.future[history.future.length - 1];
  return {
    cells: copy(cells),
    history: { ...history, past: [...history.past, copy(current)], future: history.future.slice(0, -1) }
  };
}

export const canUndo = (history) => history.past.length > 0;
export const canRedo = (history) => history.future.length > 0;
