# src/

| Kansio | Vastuu |
|-|-|
| `components/` | Uudelleenkäytettävät peruskomponentit ilman liiketoimintalogiikkaa |
| `features/` | Käyttäjäpolun kokonaisuudet, esim. ruudukkoeditori ja mitoituslomake |
| `services/` | Tallennus- ja API-kutsut sekä mock-palvelu; muuntaa datan frontendin muotoon |
| `state/` | Jaettu tila vain tarpeen mukaan |
| `styles/` | `tokens.css` (Material-teeman värit ja mitat) ja `base.css` (asettelu) |
| `tests/` | Yksikkö-, komponentti- ja polkutestit (`*.test.mjs`) |

Kansio luodaan, kun siihen tulee ensimmäinen tiedosto. `main.mjs` käynnistää sovelluksen.
