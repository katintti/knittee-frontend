# Knittee-frontend

Kirjoneulemallien suunnittelutyökalu (Full Stack -sovelluskehitys: Frontend, henkilökohtainen projekti). Pohjana kurssin riippuvuuksista vapaa lähtöprojekti; käyttöliittymä on tehty ilman frameworkia selaimen omilla rajapinnoilla.

## Ympäristö

- moderni selain
- Node.js 24 tai uudempi

## Käynnistys

```sh
npm start          # kehitys: http://localhost:8080
npm run preview    # koonti dist/-kansioon ja sen esikatselu
```

## Tarkistus

```sh
npm run lint
npm test
npm run build
```

Samat tarkistukset ajetaan GitHub Actionsissa jokaiselle pull requestille (`.github/workflows/ci.yml`). Main-haaraan ei voi yhdistää, jos tarkistus epäonnistuu.

## Rakenne

```
index.html            sivupohja
src/main.mjs          käynnistys
src/components/       peruskomponentit
src/styles/           Material-teeman muuttujat ja asettelu
src/tests/            testit
docs/adr/             arkkitehtuuripäätökset
docs/design/          Material Theme Builder -vienti
```

Tarkempi kuvaus: [src/README.md](src/README.md).

## Tietosuoja

Repositorioon ei tallenneta salasanoja, tokeneita tai henkilötietoja. Vain synteettistä testidataa.

Lähtöprojektin lisenssi: Apache-2.0.
