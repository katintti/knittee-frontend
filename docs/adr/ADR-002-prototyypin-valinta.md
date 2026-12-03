ADR: frontend-ratkaisu

Tunniste ja päivämäärä: ADR-002, ______ 
Päätös: ______
Ratkaistava ongelma: Kirjoneulemallin suunnittelutyökalu tarvitsee tavan täyttää ruudukko. P1:ssä päätettiin prototypoida kaksi konseptia, A "Ruutu ruudulta" (piirto ruutu kerrallaan ja täyttötyökalu) ja B "Moduulit ja toistot" (valmiit motiivit sijoitetaan ja toistetaan, hienosäätö ruututasolla). Pitää päättää, kumpi viedään toteutukseen. Valinta vaikuttaa käyttökokemukseen puhelimella, saavutettavuuteen ja työmäärään 135 tunnin budjetissa. 
Vaihtoehdot: A "Ruutu ruudulta", B "Moduulit ja toistot" ja niiden yhdistelmä. C "Mitoitus ja kuva edellä" hylättiin P1:ssä, mutta sen mitoitusvaihe on mukana molemmissa. 
Valintakriteerit: B valitaan, jos vähintään 2/3 testaajista on nopeampia B:llä, B:n helppous (1–5) on enintään 0,5 pistettä A:ta heikompi eikä kukaan jää jumiin toistoihin yli 2 minuutiksi. Muuten valitaan A. Jos B on nopeampi mutta ruututason hallintaa kaivataan, yhdistelmä kirjataan tähän. Lisäksi tarkastellaan saavutettavuutta, toteutuksen työmäärää ja ylläpidettävyyttä. 
Päätöksen perustelu: _______. Testi: 3 neuleharrastajaa (T1–T3), prototyypit p2-A-v1.0 ja p2-B-v1.0, tagi p2-testiversio-v1.0, commit 16fdfd2. 
Saavutettavuus-, tietoturva-, suorituskyky- ja ylläpitovaikutukset: Saavutettavuus: ruudukko ja työkalut toimivat näppäimistöllä ja ruudunlukijalla molemmissa. Tietoturva: ei erityistä vaikutusta, data on selaimessa eikä sisällä henkilötietoja. Suorituskyky: ADR-001:n mittaus 20/40/60. Ylläpito: 
Hyväksytyt kompromissit: 
Milloin päätös arvioidaan uudelleen: 