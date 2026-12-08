/* Ominaisuuskokonaisuus: mallilista. Omat suunnitelmat ja tallennetut ohjeet
   erikseen; keskeneräinen luonnos näytetään ensimmäisenä, jotta käyttäjä löytää sen (ADR-004). */
import { el } from "../components/dom.mjs";

export function renderLibrary(host, { models, draft, onOpen, onOpenDraft, onNew }) {
  const own = models.filter((m) => m.type === "own");
  const saved = models.filter((m) => m.type === "saved");

  const item = (model, label, onClick) =>
    el("li", {}, [
      el("button", { type: "button", className: "list-item", onClick }, [
        el("span", { className: "list-title", text: model.name }),
        el("span", { className: "list-meta", text: label })
      ])
    ]);

  const list = (heading, id, items, empty) => [
    el("h3", { id, text: heading }),
    items.length
      ? el("ul", { className: "list", "aria-labelledby": id }, items)
      : el("p", { className: "empty", text: empty })
  ];

  host.replaceChildren(
    el("section", { className: "card library", "aria-labelledby": "library-title" }, [
      el("div", { className: "library-head" }, [
        el("h2", { id: "library-title", text: "Mallit" }),
        el("button", { type: "button", className: "button", text: "Uusi malli", onClick: onNew })
      ]),
      draft
        ? el("div", { className: "draft-note" }, [
            el("p", { text: "Sinulla on tallentamaton keskeneräinen malli." }),
            el("button", { type: "button", className: "button tonal", text: `Jatka: ${draft.name}`, onClick: onOpenDraft })
          ])
        : null,
      ...list("Omat suunnitelmat", "own-title", own.map((m) => item(m, `${m.cols} × ${m.rows}`, () => onOpen(m.id))), "Ei vielä omia malleja."),
      ...list("Tallennetut ohjeet", "saved-title", saved.map((m) => item(m, `Lähde: ${m.source}`, () => onOpen(m.id))), "Ei tallennettuja ohjeita."),
      el("p", {
        className: "privacy",
        text: "Mallit tallentuvat vain tähän selaimeen. Älä kirjoita mallien nimiin henkilötietoja."
      })
    ])
  );
}
