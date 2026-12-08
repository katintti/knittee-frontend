# Henkilökohtainen frontend-näyttöviiteluettelo

|Osaamistavoite|Oma päätös tai työvaihe|Pysyvä näyttöviite|Mitä näyttö osoittaa|Ryhmän ja oma osuus|
|-|-|-|-|-|
|UI/UX ja käyttäjälähtöisyys|P1: käyttäjäongelma, onnistumiskriteerit, kolme erilaista konseptia, käyttäjäpolku ja omat rautalankamallit Figmalla. Valitsin A:n ja B:n prototypoitaviksi.|docs/p1/wireframes/ (commit \[6157f7b52cfaedec8992267ab7fac1de72fe5f10], tagi p1-paketti)|Käyttäjän tehtävä ja polku on jäsennetty ennen toteutusta, ja konseptit eroavat toisistaan.|Itsenäinen projekti|
||P2: kahden prototyypin käyttäjätesti (3 testaajaa) ja valinta A vai B|Tagi p2-testiversio-v1.0 (commit 16fdfd2), ADR-002|Valinta perustuu havaintoihin ja etukäteen sovittuun päätösrajaan|Itsenäinen projekti|
|Frontend-toteutus|P2: Kaksi toimivaa prototyyppiä|Repo https://github.com/katintti/knittee-p2-prototypes, tagit p2-testiversio-v1.0 ja p2-iteroitu-v1.1|Mobiilisti testattavat, versioidut prototyypit|Itsenäinen projekti|
||Projektirakenne ja material-teema|PR #6, merge 188d15a|Toteutukselle on ymmärrettävä ja jatkokehitettävä pohja: jaettu kansioihin kurssin mallin mukaan, ulkoasu erotettu komponenteista, saavutettavuus huomioitu jo pohjassa|Itsenäinen projekti|
||Editori|PR #8, merge b09a33a|Toimiva päästä päähän -käyttäjäpolku, arkkitehtuuripäätökset näkyvät koodissa, saavutettavuus|Itsenäinen projekti|
|Responsiivisuus ja saavutettavuus|Mobiili- ja työpöytänäkymät rautalangoissa, saavutettavuusriskit, ADR-003 mobiilimuokkauksen laajuudesta.|docs/p1/wireframes/ ja docs/adr/ADR-003-mobiilimuokkauksen-laajuus.md (commit \[6157f7b52cfaedec8992267ab7fac1de72fe5f10])|Näytön koko ja kosketuskohteet on huomioitu jo suunnittelussa, ja rajaukset on perusteltu.|Itsenäinen projekti|
||Axe-tarkistus, näppäimistö- ja ruudunlukijatestit, näyttökoot|P2-dokumentin osio 7|Saavutettavuuden vähimmäisvaatimukset on tarkistettu ja kirjattu|Itsenäinen projekti|
|Arkkitehtuuri ja koodin laatu|ADR-001: ruudukon toteutus (DOM vs. canvas), ehdotus DOM, päätös varmistetaan suorituskykymittauksella.|docs/adr/ADR-001-ruudukon-toteutus.md (commit \[6157f7b52cfaedec8992267ab7fac1de72fe5f10])|Arkkitehtuuripäätös on tehty vaihtoehtoja ja kriteerejä vertaillen ja kirjattu uudelleenarviointiehtoineen.|Itsenäinen projekti|
||ADR-002 täydennetty testitulosten pohjalta (valittiin B)|PR #3, merge d0a08f5|Toteutettava konsepti valittiin käyttäjätestin tulosten ja sovitun päätösrajan perusteella. |Itsenäinen projekti|
||ADR-004: editorin tila ja tallennus: luonnos, ohjeet vain luettavia, historia ei säily|PR #7, merge 56b49ca|Editorin tila ja tallennus suunniteltiin käyttäjälähtöisesti ja päätös tehtiin ennen toteutusta. |Itsenäinen projekti|
|Testaus ja CI/CD|Käyttäjätestin havaintotaulukko ja loki|P2-dokumentin osio 3|Testaus on suunniteltu ja dokumentoitu|Itsenäinen projekti|
||CI-putki|PR #4, merge 7f2520e, https://github.com/katintti/knittee-frontend/actions/runs/48138463133|Laadunvarmistus on automaattista ja toistettavaa, ei riipu omasta koneesta|Itsenäinen projekti|
||Tarkoituksella epäonnistuva laatuehto: merge estetty sääntöjoukolla main-suojaus|PR #5 (suljettu), haara test/ci-portti|Laatuportti estää rikkinäisen muutoksen, eikä vain varoita siitä|Itsenäinen projekti|
|Tietoturva ja vastuullinen AI|Tekoälyn käytön loki, tietoluokat ja tekoälyn tuotosten kriittinen arviointi. Tietosuoja: ei tiliä, synteettinen testidata, anonyymit testaajat.|ai-use-log.md (tagi p1-paketti)|Tekoälyn käyttö on avointa, ja se on rajattu: ei henkilötietoja eikä salaisuuksia, tuotokset tarkistettu ennen käyttöä.|Itsenäinen projekti|

Käytä commit-SHA:ta, pull requestia, design-version nimeä, testiajon tunnistetta, katselmuspöytäkirjaa tai muuta pysyvää viitettä. Pelkkä repositorion etusivulinkki ei yksilöi näyttöä.

