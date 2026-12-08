# Tekoälyn käytön ja validoinnin loki

|Päivä|Työkalu / malli|Käyttötarkoitus|Syötteen tietoluokka|Tuotos|Validointitapa|Päätös|
|-|-|-|-|-|-|-|
||||julkinen / sisäinen / kielletty|||käytetty / muokattu / hylätty|
|15.11.2026|Claude / Sonnet 5.5|P1-konseptipaketin luonnos, konsepti C, riskien luonnostelu|julkinen|Dokumenttiluonnos ja tekoälyn ehdotus konseptista C|Vertailu P0:aan ja tehtävänantoon, arvioin konseptit omaa tarvettani ajatellen|muokattu: A ja B omia, C otettu vertailuun|
|15.11.2026|Claude / Sonnet 5.5|Konsepti C: ohjattu polku, mitoitus, värit, pohja, hienosäätö, kuvanmuunnos|julkinen|Vastaehdotus ja riskit|Arvioin työmäärän (n. 45 h), kuvanmuunnoksen laadun ja tekijänoikeudet|muokattu: mitoitusvaihe liitetty A:han ja B:hen, kuvanmuunnos hylätty prototyypistä|
|15.11.2026|Claude / Sonnet 5.5|Saavutettavuusriskit (WCAG 2.2: 1.4.1, 2.5.7, 2.5.8) ja kontrastilaskelmat|julkinen|Riskilista ja kontrastisuhteet|WCAG-kriteerit tarkistettu W3C:n sivuilta.|käytetty|
|15.11.2026|Claude / Sonnet 5.5|Rautalankamallien esimerkkiluonnokset|julkinen|Esimerkkikuvat konsepteista A–C|Vertasin omiin Figma-piirroksiini|hylätty: tein A:n, B:n ja yhteiset näkymät itse Figmalla. käytetty: C:n luonnos pidetty merkittynä tekoälyn tuotoksena|
|3.12.2026|Claude / Sonnet 5.5|A- ja B-prototyyppien koodipohjan luonti P1-konsepteista|julkinen|HTML/CSS/JS-prototyypit, kuvitteellinen data|Testasin puhelimella ja vertasin P1-konsepteihin; tein repon, tagin ja Pagesin itse|käytetty|
|3.12.2026|Claude / Sonnet 5.5|P2-dokumentin luonnostelu ja taulukot|julkinen|Dokumenttiluonnos|Vertasin tehtävänantoon ja kriteereihin; poistin tarpeettomat osat|muokattu: poistettu toistuvia ja tarpeettomia osioita|
|8.12.2026|Claude / Sonnet 5.5|ADR-002 täydentäminen, osiot: ylläpito ja kompromissit|julkinen|Tekstiluonnos P2-dokumentin ja B-prototyypin koodin pohjalta|Vertasin P2-testituloksiin ja B-prototyypin toimintaan|muokattu: ehdotus lyhennetty ja tiivistetty vain oleellisiin asioihin|
|8.12.2026|Claude / Sonnet 5.5|GitHub Actions: lint, testit, build|julkinen|.gitignore ja ci.yml -tiedostojen sisältö|Luettu ja tarkistettu tiedostojen sisältö|käytetty|
|8.12.2026|Claude / Opus 5.5|Projektirakenne ja teema|julkinen|src/-rakenne, tokens.css teemasta, lint/build/server-päivitykset, kontrastitesti|Ajettu testit paikallisesti, avattu sivu selaimessa ja kokeiltu manuaalisesti toimintaa|käytetty|
|8.12.2026|Claude / Sonnet 5.5|ADR-004 luonnos omien päätösten pohjalta|julkinen|ADR-004 luonnos|Kirjattu luonnokseen omat päätökset|muokattu: päätökset ja niiden perustelut lisätty |
|8.12.2026|Claude / Opus 5.5|Editorin koodi|julkinen|Tila- ja laskentafunktiot, tallennuspalvelu, käyttöliittymä, esikatselu ja testit|Ajettu testit paikallisesti, avattu sivu selaimessa ja kokeiltu manuaalisesti toimintaa|muokattu: ensimmäisestä versiosta esikatselu puuttui, seuraavasta värimerkinnät esikatselusivulla puuttuivat: korjattu|

## Rajat

* Älä syötä henkilötietoja, asiakastietoja, salasanoja, avaimia, suljettua lähdekoodia tai toimeksiantajan luottamuksellista aineistoa ulkoiseen palveluun.
* Tarkista koodi, teksti, saavutettavuus, lisenssit ja turvallisuus ennen käyttöä.
* Kirjaa myös merkittävät tilanteet, joissa päätit olla käyttämättä tekoälyä.

