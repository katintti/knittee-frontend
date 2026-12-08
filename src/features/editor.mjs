/* Ominaisuuskokonaisuus: mallieditori (konsepti B, ADR-002).
   Hallitsee työkaluja, kumoa-historiaa ja ruudukkoa. Ei tallenna itse, vaan kertoo
   muutoksista sovellukselle (onChange) ja tallennuspyynnöstä (onSave). */
import { el } from "../components/dom.mjs";
import { createPatternGrid } from "../components/patternGrid.mjs";
import { canRedo, canUndo, createHistory, record, redo, undo } from "../state/history.mjs";
import { isEditable } from "../state/library.mjs";
import { MOTIFS, getMotif } from "../state/motifs.mjs";
import { COLORS, applyCells, sizeInCm } from "../state/pattern.mjs";
import { MAX_GAP, MAX_REPEAT, motifCells } from "../state/placement.mjs";

const colorName = (id) => (COLORS.find((c) => c.id === id)?.name ?? id).toLowerCase();
const cm = (n) => n.toFixed(1).replace(".", ",");

/* Työkaluasetukset annetaan ulkopuolelta, jotta ne säilyvät, kun editori rakennetaan
   uudelleen (P2-testin havainto, korjaus B 1.1). */
export function createToolSettings() {
  return { mode: "moduuli", motif: "tahti", color: null, repeatX: "1", repeatY: "1", gap: "1" };
}

/* Kumoa-historia elää istunnossa eikä editorissa, jotta se säilyy esikatselussa käynnin yli.
   Uusi istunto luodaan, kun avataan toinen malli (ADR-004: historia ei säily sivun päivityksessä). */
export function createSession() {
  return { history: createHistory() };
}

export function createEditor(host, { model, tools, session, announce, onChange, onSave, onBack, onPreview }) {
  let pattern = model;
  let history = session.history;
  let strokeActive = false; // osoitin painettuna ruututasolla
  let strokeRecorded = false; // vedon alkutila on jo historiassa, joten koko veto kumotaan kerralla
  const editable = isEditable(pattern);
  if (!pattern.colors.includes(tools.color) || tools.color === pattern.bg) {
    tools.color = pattern.colors.find((id) => id !== pattern.bg) ?? pattern.colors[0];
  }

  const size = sizeInCm(pattern);
  const title = el("h2", { id: "editor-title", tabindex: "-1", text: pattern.name });
  const meta = el("p", {
    className: "meta",
    text: `${pattern.cols} × ${pattern.rows} silmukkaa, noin ${cm(size.width)} × ${cm(size.height)} cm`
  });
  const gridHost = el("div", { className: "grid-scroll" });
  const undoButton = el("button", { type: "button", className: "button tonal", text: "Kumoa", onClick: doUndo });
  const redoButton = el("button", { type: "button", className: "button tonal", text: "Tee uudelleen", onClick: doRedo });
  const saveButton = el("button", { type: "button", className: "button", text: "Tallenna", onClick: () => onSave(pattern) });
  const previewButton = el("button", { type: "button", className: "button tonal", text: "Esikatselu", onClick: onPreview });
  const backButton = el("button", { type: "button", className: "button text", text: "← Mallit", onClick: onBack });

  function setPattern(next, message) {
    if (!strokeRecorded) history = record(history, pattern.cells);
    if (strokeActive) strokeRecorded = true;
    pattern = next;
    grid.refresh();
    updateButtons();
    onChange(pattern);
    if (message) announce(message);
  }

  function place(row, col) {
    const motif = getMotif(tools.motif);
    const cells = motifCells(motif, { row, col, gridCols: pattern.cols, repeatX: tools.repeatX, repeatY: tools.repeatY, gap: tools.gap });
    const { pattern: next, changed } = applyCells(pattern, cells, tools.color);
    if (!changed) {
      announce("Ruutuja ei muuttunut: motiivi jäi ruudukon ulkopuolelle tai ruuduissa oli jo valittu väri.");
      return;
    }
    setPattern(next, `${motif.name} sijoitettu: ${changed} ruutua muuttui.`);
  }

  function paint(row, col, via) {
    const { pattern: next, changed } = applyCells(pattern, [[row, col]], tools.color);
    if (changed) setPattern(next, via === "key" ? `Rivi ${row + 1}, sarake ${col + 1}: ${colorName(tools.color)}.` : "");
  }

  function doUndo() {
    const result = undo(history, pattern.cells);
    if (!result) return;
    history = result.history;
    pattern = { ...pattern, cells: result.cells };
    grid.refresh();
    updateButtons();
    onChange(pattern);
    announce("Muutos kumottu.");
  }

  function doRedo() {
    const result = redo(history, pattern.cells);
    if (!result) return;
    history = result.history;
    pattern = { ...pattern, cells: result.cells };
    grid.refresh();
    updateButtons();
    onChange(pattern);
    announce("Muutos tehty uudelleen.");
  }

  function updateButtons() {
    session.history = history;
    undoButton.disabled = !canUndo(history);
    redoButton.disabled = !canRedo(history);
  }

  const grid = createPatternGrid(gridHost, {
    getPattern: () => pattern,
    readOnly: !editable,
    onActivate(row, col, via) {
      if (tools.mode === "moduuli") place(row, col);
      else paint(row, col, via);
    },
    onPaint(row, col) {
      if (tools.mode !== "ruutu") return;
      strokeActive = true;
      paint(row, col, "pointer");
    },
    onStrokeEnd() {
      strokeActive = false;
      strokeRecorded = false;
    }
  });

  const children = [backButton, title, meta];
  if (editable) {
    children.push(renderTools(), el("div", { className: "actions" }, [undoButton, redoButton, previewButton, saveButton]));
  } else {
    children.push(
      el("p", { className: "source", text: `Tallennettu ohje, vain luettava. Lähde: ${pattern.source}` }),
      el("div", { className: "actions" }, [previewButton])
    );
  }
  children.push(gridHost);
  host.replaceChildren(el("section", { className: "editor card", "aria-labelledby": "editor-title" }, children));
  updateButtons();

  function renderTools() {
    const radio = (name, value, label, checked, extra = []) =>
      el("label", { className: "chip" }, [
        el("input", { type: "radio", name, value, checked }),
        el("span", {}, [...extra, label])
      ]);
    const number = (id, label, value, min, max) =>
      el("div", { className: "field" }, [
        el("label", { for: id, text: label }),
        el("input", { id, name: id, type: "number", inputmode: "numeric", min: String(min), max: String(max), value })
      ]);

    const motifPanel = el("div", { hidden: tools.mode !== "moduuli" }, [
      el("fieldset", {}, [
        el("legend", { text: "Motiivi" }),
        el("div", { className: "chips" }, MOTIFS.map((m) => radio("motif", m.id, m.name, m.id === tools.motif)))
      ]),
      el("fieldset", {}, [
        el("legend", { text: "Toistot" }),
        el("div", { className: "fields" }, [
          number("repeatX", "Vaakasuunnassa (kpl)", tools.repeatX, 1, MAX_REPEAT),
          number("repeatY", "Pystysuunnassa (kpl)", tools.repeatY, 1, MAX_REPEAT),
          number("gap", "Väli (ruutua)", tools.gap, 0, MAX_GAP)
        ])
      ])
    ]);

    const panel = el("form", { className: "tools", "aria-label": "Työkalut", onSubmit: (e) => e.preventDefault() }, [
      el("fieldset", {}, [
        el("legend", { text: "Tila" }),
        el("div", { className: "chips" }, [
          radio("mode", "moduuli", "Moduulit", tools.mode === "moduuli"),
          radio("mode", "ruutu", "Ruututaso", tools.mode === "ruutu")
        ])
      ]),
      motifPanel,
      el("fieldset", {}, [
        el("legend", { text: "Väri" }),
        el("div", { className: "chips" }, pattern.colors.map((id) => {
          const color = COLORS.find((c) => c.id === id);
          const swatch = el("span", { className: "swatch", "data-color": id, "aria-hidden": "true", text: color.symbol });
          return radio("color", id, color.name, id === tools.color, [swatch]);
        }))
      ])
    ]);

    panel.addEventListener("change", (event) => {
      const { name, value } = event.target;
      if (name === "mode") {
        tools.mode = value;
        motifPanel.hidden = value !== "moduuli";
        announce(value === "moduuli" ? "Tila: moduulit. Valitse kohta, johon motiivin keskikohta sijoitetaan." : "Tila: ruututaso.");
      }
      if (name === "motif") tools.motif = value;
      if (name === "color") tools.color = value;
    });
    panel.addEventListener("input", (event) => {
      if (["repeatX", "repeatY", "gap"].includes(event.target.name)) tools[event.target.name] = event.target.value;
    });
    return panel;
  }

  return {
    getPattern: () => pattern,
    destroy: () => grid.destroy()
  };
}
