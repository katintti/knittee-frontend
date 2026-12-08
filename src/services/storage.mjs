/* Tallennuspalvelu (ADR-004): mallit ja luonnos selaimen localStorageen.
   Taustajärjestelmä annetaan parametrina, joten testeissä käytetään muistia
   ja myöhemmin sen voi vaihtaa backendiin ilman käyttöliittymän muutoksia. */
import { isValidModel } from "../state/library.mjs";

const MODELS_KEY = "knittee:models";
const DRAFT_KEY = "knittee:draft";

export function createMemoryBackend(limitBytes = Infinity) {
  const data = new Map();
  return {
    getItem: (key) => (data.has(key) ? data.get(key) : null),
    setItem(key, value) {
      if (value.length > limitBytes) {
        throw new DOMException("quota", "QuotaExceededError");
      }
      data.set(key, value);
    },
    removeItem: (key) => data.delete(key)
  };
}

export function createStorage(backend) {
  function write(key, value) {
    try {
      backend.setItem(key, JSON.stringify(value));
      return { ok: true };
    } catch (error) {
      const quota = error?.name === "QuotaExceededError";
      return { ok: false, reason: quota ? "quota" : "unavailable" };
    }
  }

  function read(key) {
    try {
      const raw = backend.getItem(key);
      return raw === null ? { value: null } : { value: JSON.parse(raw) };
    } catch {
      return { value: null, corrupted: true };
    }
  }

  return {
    saveModels: (models) => write(MODELS_KEY, models),
    loadModels() {
      const { value, corrupted } = read(MODELS_KEY);
      if (!Array.isArray(value)) return { models: [], corrupted: Boolean(corrupted) || value !== null };
      const models = value.filter(isValidModel);
      return { models, corrupted: models.length !== value.length };
    },
    saveDraft: (model) => write(DRAFT_KEY, { model, savedAt: Date.now() }),
    loadDraft() {
      const { value } = read(DRAFT_KEY);
      return value && isValidModel(value.model) ? value.model : null;
    },
    clearDraft() {
      try {
        backend.removeItem(DRAFT_KEY);
      } catch {
        /* ei tallennusta saatavilla */
      }
    }
  };
}
