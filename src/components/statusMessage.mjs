/* Peruskomponentti: ruudunlukijalle välittyvä tilaviesti (role="status").
   Ei liiketoimintalogiikkaa, vain viestin näyttäminen. */
export function createStatusMessage(element) {
  element.setAttribute("role", "status");
  element.classList.add("status");

  return {
    show(text) {
      element.textContent = text;
    },
    clear() {
      element.textContent = "";
    }
  };
}
