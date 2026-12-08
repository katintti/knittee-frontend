/* Sovelluksen käynnistys ja näkymien vaihto. Pitää mallilistan ja avoimen mallin,
   tallentaa luonnoksen automaattisesti ja käsittelee tallennusvirheet (ADR-004).
   Näkymä luetaan osoitteesta (#/, #/malli tai #/esikatselu), jotta selaimen Takaisin-painike toimii. */
import { el } from "./components/dom.mjs";
import { createStatusMessage } from "./components/statusMessage.mjs";
import { createEditor, createSession, createToolSettings } from "./features/editor.mjs";
import { renderLibrary } from "./features/library.mjs";
import { renderPreview } from "./features/preview.mjs";
import { createStorage } from "./services/storage.mjs";
import { upsertModel } from "./state/library.mjs";
import { createPattern } from "./state/pattern.mjs";

const DRAFT_DELAY_MS = 600;

const view = document.querySelector("#view");
const status = createStatusMessage(document.querySelector("#status"));
const storage = createStorage(safeLocalStorage());
const tools = createToolSettings();

let { models, corrupted } = storage.loadModels();
let draft = storage.loadDraft();
let current = null; // avoin malli
let session = createSession(); // avoimen mallin kumoa-historia
let dirty = false; // avoimessa mallissa on tallentamattomia muutoksia
let editor = null;
let draftTimer = null;

function safeLocalStorage() {
  try {
    return window.localStorage;
  } catch {
    // Selain estää tallennuksen kokonaan: toimitaan, mutta jokainen tallennus palauttaa virheen.
    return { getItem: () => null, setItem: () => { throw new Error("unavailable"); }, removeItem() {} };
  }
}

function showLibrary() {
  editor?.destroy();
  editor = null;
  current = null;
  renderLibrary(view, {
    models,
    draft,
    onNew: () => openModel(newDefaultPattern()),
    onOpen: (id) => openModel(models.find((m) => m.id === id)),
    onOpenDraft: () => openModel(draft)
  });
}

/* Väliaikainen oletusmalli, kunnes mitoituslomake tehdään (feat/mitoitus). */
function newDefaultPattern() {
  return createPattern({
    name: "Uusi malli",
    cols: 20,
    rows: 20,
    stitches: 36,
    rowsPer10: 52,
    colors: ["valkoinen", "punainen", "sininen", "keltainen"]
  });
}

function openModel(model) {
  if (!model) {
    status.show("Mallia ei löytynyt.");
    return;
  }
  current = model;
  session = createSession();
  dirty = model === draft;
  if (location.hash !== "#/malli") location.hash = "#/malli";
  else renderEditor();
}

function renderEditor() {
  editor?.destroy();
  editor = createEditor(view, {
    model: current,
    tools,
    session,
    announce: (text) => status.show(text),
    onChange: (pattern) => {
      current = pattern;
      dirty = true;
      scheduleDraft();
    },
    onSave: save,
    onBack: () => { location.hash = "#/"; },
    onPreview: () => { location.hash = "#/esikatselu"; }
  });
  document.querySelector("#editor-title")?.focus();
}

function showPreview() {
  editor?.destroy();
  editor = null;
  renderPreview(view, { pattern: current, dirty, onBack: () => { location.hash = "#/malli"; } });
}

function scheduleDraft() {
  clearTimeout(draftTimer);
  draftTimer = setTimeout(() => {
    draft = current;
    const result = storage.saveDraft(current);
    if (!result.ok) showSaveError(result.reason, "Luonnoksen automaattinen tallennus ei onnistunut.");
  }, DRAFT_DELAY_MS);
}

function save(pattern) {
  clearTimeout(draftTimer);
  const next = upsertModel(models, pattern);
  const result = storage.saveModels(next);
  if (!result.ok) {
    showSaveError(result.reason, "Mallia ei tallennettu.");
    return;
  }
  models = next;
  dirty = false;
  draft = null;
  storage.clearDraft();
  status.show(`Malli "${pattern.name}" tallennettu tähän selaimeen.`);
}

/* Virheilmoitus: mitä tapahtui, miksi ja mitä käyttäjä voi tehdä. Malli säilyy avoinna. */
function showSaveError(reason, what) {
  const why = reason === "quota"
    ? "Selaimen tallennustila on täynnä."
    : "Selain ei salli tallennusta (esimerkiksi yksityinen selaus).";
  status.show(`${what} ${why} Voit ladata mallin tiedostona, ettei työ häviä.`);
  const existing = document.querySelector("#download");
  existing?.remove();
  document.querySelector("#status").after(
    el("button", { id: "download", type: "button", className: "button tonal", text: "Lataa malli tiedostona", onClick: download })
  );
}

function download() {
  const blob = new Blob([JSON.stringify(current, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  el("a", { href: url, download: `${current.name.replace(/[^\p{L}\p{N} _-]/gu, "") || "malli"}.json` }).click();
  URL.revokeObjectURL(url);
}

function route() {
  document.querySelector("#download")?.remove();
  if (location.hash === "#/malli" && current) renderEditor();
  else if (location.hash === "#/esikatselu" && current) showPreview();
  else {
    if (location.hash !== "#/" && location.hash !== "") history.replaceState(null, "", "#/");
    showLibrary();
  }
}

window.addEventListener("hashchange", route);

// Ohituslinkki siirtää kohdistuksen sisältöön muuttamatta osoitetta, koska osoite kertoo näkymän.
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  document.querySelector("#main").focus();
});

// Sivu päivitettiin kesken muokkauksen: jatketaan luonnoksesta.
if (["#/malli", "#/esikatselu"].includes(location.hash) && draft) {
  current = draft;
  dirty = true;
}

if (corrupted) status.show("Osa tallennetuista malleista oli vioittunut eikä niitä voitu avata.");
if (draft && !location.hash.startsWith("#/malli")) {
  status.show(`Keskeneräinen malli "${draft.name}" löytyi. Voit jatkaa sitä listasta.`);
}
route();
