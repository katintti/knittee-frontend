/* Sovelluksen käynnistys: kokoaa näkymän ja kytkee komponentit.
   Editori (src/features/), tallennuspalvelu (src/services/) ja jaettu tila (src/state/)
   lisätään omissa haaroissaan. */
import { createStatusMessage } from "./components/statusMessage.mjs";

const status = createStatusMessage(document.querySelector("#status"));
status.show("Knittee on käynnissä. Editori lisätään seuraavassa vaiheessa.");
