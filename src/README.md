# src/

| Kansio | Vastuu |
|-|-|
| `components/` | Uudelleenkäytettävät peruskomponentit ilman liiketoimintalogiikkaa |
| `features/` | Käyttäjäpolun kokonaisuudet, esim. ruudukkoeditori ja mitoituslomake |
| `services/` | Tallennus- ja API-kutsut sekä mock-palvelu; muuntaa datan frontendin muotoon |
| `state/` | Jaettu tila vain tarpeen mukaan |
| `styles/` | `tokens.css` (Material-teeman värit ja mitat) ja `base.css` (asettelu) |
| `tests/` | Yksikkö-, komponentti- ja polkutestit (`*.test.mjs`) |

`main.mjs` käynnistää sovelluksen, vaihtaa näkymää osoitteen mukaan (`#/` lista, `#/malli` editori, `#/esikatselu` esikatselu) ja tallentaa luonnoksen automaattisesti.

## Tila ja palvelut (ADR-004)

| Tiedosto | Tehtävä |
|-|-|
| `state/pattern.mjs` | Mallin luonti, mitat, ruutujen muutos (puhtaita funktioita) |
| `state/motifs.mjs` | Valmiit motiivit datana |
| `state/placement.mjs` | Motiivin sijoittelu ja toistot |
| `state/history.mjs` | Kumoa ja tee uudelleen |
| `state/library.mjs` | Omat suunnitelmat ja vain luettavat ohjeet |
| `services/storage.mjs` | localStorage-tallennus ja virhetilat; taustajärjestelmä vaihdettavissa |

## Käyttöliittymä

| Tiedosto | Tehtävä |
|-|-|
| `components/dom.mjs` | Elementtien luonti; teksti aina `textContent`illa |
| `components/patternGrid.mjs` | Ruudukko painikkeina, nuolinäppäimet, veto hiirellä |
| `components/statusMessage.mjs` | Ruudunlukijalle välittyvä tilaviesti |
| `features/library.mjs` | Mallilista, keskeneräinen luonnos, tietosuojamaininta |
| `features/editor.mjs` | Työkalut, motiivien sijoitus, ruututaso, kumoa ja tallenna |
| `features/preview.mjs` | Esikatselu 2 × 2 SVG-kuvana, mitat ja värit tekstinä |
| `state/preview.mjs` | Esikatselun mitat, värien osuudet ja SVG-polut (testattava laskenta) |
| `styles/editor.css` | Listan, työkalujen ja ruudukon tyylit, lankojen värit |
