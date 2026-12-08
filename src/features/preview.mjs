/* Ominaisuuskokonaisuus: esikatselu. Näyttää kuvion toistettuna 2 × 2 kertaa oikeissa
   mittasuhteissa sekä mitat ja värien osuudet tekstinä (kuva ei ole ainoa tieto). */
import { el } from "../components/dom.mjs";
import { PREVIEW_TILES, colorPaths, previewSummary, symbolMarks } from "../state/preview.mjs";

const SVG = "http://www.w3.org/2000/svg";
const cm = (n) => n.toFixed(1).replace(".", ",");

function svg(tag, attrs = {}) {
  const node = document.createElementNS(SVG, tag);
  for (const [key, value] of Object.entries(attrs)) node.setAttribute(key, value);
  return node;
}

function renderSvg(pattern, tiles) {
  const { paths, width, height } = colorPaths(pattern);
  const root = svg("svg", {
    viewBox: `0 0 ${width * tiles} ${height * tiles}`,
    role: "img",
    "aria-labelledby": "preview-svg-title",
    "shape-rendering": "crispEdges"
  });
  const title = svg("title", { id: "preview-svg-title" });
  title.textContent = `Kuvion esikatselu toistettuna ${tiles} × ${tiles} kertaa. Mitat ja värit ovat tekstinä kuvan alla.`;
  root.append(title);

  // Yksi kuvio piirretään kerran ja toistetaan <use>-viittauksilla, jotta suurikaan
  // malli ei nelinkertaista elementtien määrää.
  const tile = svg("g", { id: "preview-tile" });
  for (const [id, d] of Object.entries(paths)) tile.append(svg("path", { d, class: "yarn", "data-color": id }));
  const { marks, fontSize } = symbolMarks(pattern);
  const symbols = svg("g", { class: "yarn-symbols", "font-size": String(fontSize), "aria-hidden": "true" });
  for (const mark of marks) {
    const text = svg("text", { x: String(mark.x), y: String(mark.y), "data-color": mark.id });
    text.textContent = mark.symbol;
    symbols.append(text);
  }
  tile.append(symbols);
  const defs = svg("defs");
  defs.append(tile);
  root.append(defs);

  for (let ty = 0; ty < tiles; ty += 1) {
    for (let tx = 0; tx < tiles; tx += 1) {
      root.append(svg("use", { href: "#preview-tile", x: String(tx * width), y: String(ty * height) }));
      root.append(svg("rect", { x: String(tx * width), y: String(ty * height), width: String(width), height: String(height), class: "tile-frame", "vector-effect": "non-scaling-stroke" }));
    }
  }
  return root;
}

export function renderPreview(host, { pattern, dirty, onBack }) {
  const tiles = PREVIEW_TILES;
  const summary = previewSummary(pattern, tiles);

  host.replaceChildren(
    el("section", { className: "card preview", "aria-labelledby": "preview-title" }, [
      el("button", { type: "button", className: "button text", text: "← Muokkaus", onClick: onBack }),
      el("h2", { id: "preview-title", tabindex: "-1", text: "Esikatselu" }),
      el("p", { className: "meta", text: dirty ? `${pattern.name} · sisältää tallentamattomia muutoksia` : pattern.name }),
      el("figure", { className: "preview-figure" }, [
        renderSvg(pattern, tiles),
        el("figcaption", {
          text: `Kuvio toistuu ${tiles} × ${tiles} kertaa. Katkoviiva rajaa yhden kuvion. Ruudut ovat leveämpiä kuin korkeita, koska silmukka on leveämpi kuin korkea.`
        })
      ]),
      el("h3", { text: "Mitat" }),
      el("ul", { className: "facts" }, [
        el("li", { text: `Yksi kuvio: ${summary.single.cols} silmukkaa × ${summary.single.rows} kerrosta, noin ${cm(summary.single.width)} × ${cm(summary.single.height)} cm.` }),
        el("li", { text: `Toisto ${tiles} × ${tiles}: noin ${cm(summary.tiled.width)} × ${cm(summary.tiled.height)} cm.` }),
        el("li", { text: `Mitoitus: 10 cm = ${pattern.stitches} silmukkaa ja ${pattern.rowsPer10} kerrosta.` })
      ]),
      el("h3", { text: "Värit" }),
      el("ul", { className: "facts" }, summary.colors.map((c) =>
        el("li", {}, [
          el("span", { className: "swatch", "data-color": c.id, "aria-hidden": "true", text: c.symbol }),
          ` ${c.name}: ${c.count} ruutua (${c.percent} %)`
        ])
      ))
    ])
  );
  host.querySelector("#preview-title").focus();
}
