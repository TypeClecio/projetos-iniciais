import { formationWithLeadingZero } from "./formatting.js";

//*  Obter elementos por Consulta de Seletor
function getElement({ cssSelector, all }) {
  return all
    ? document.querySelectorAll(cssSelector)
    : document.querySelector(cssSelector);
}

const manipulateBySelector = (selector, options = {}) => {
  //*  Métodos para manipular o Elemento
  const {
    all = false,
    event = null,
    callback = null,
    content = null,
    attribute = null,
    attributeValue = null,
    abortController = null,
  } = options;

  const elements = all
    ? Array.from(document.querySelectorAll(selector))
    : document.querySelector(selector);

  if (!elements || (all && elements.length === 0)) {
    console.error(
      `Elemento${all ? "s" : ""} não encontrado${
        all ? "s" : ""
      } para o seletor: ${selector}`
    );

    return all ? [] : null;
  }

  const applyAction = (element) => {
    if (event && callback) {
      element.removeEventListener(event, callback);

      //*  Controle de Adição e Remoção de evento
      const options = abortController
        ? { signal: abortController.signal }
        : undefined;
      element.addEventListener(event, callback, options);
    }

    if (content !== null) {
      element.innerHTML = content;
    }

    if (attribute && attributeValue !== null) {
      element.setAttribute(attribute, attributeValue);
    }
  };

  if (Array.isArray(elements)) {
    elements.forEach(applyAction);
  } else {
    applyAction(elements);
  }

  return elements;
};

// ! Precisa ser APRIMORADO e MUITO ( ajustar atributos )
function loopToCreateElements(arrayData = [], elements = []) {
  if (elements === undefined) return "";

  return arrayData
    .map(
      (item) => `
        <${elements[0]} class="bilhete-restante" data-index=${item}>
          <${elements[1]}>
            ${formationWithLeadingZero(item)}
          </${elements[1]}>
        </${elements[0]}>
      `
    )
    .join("");
}

export { getElement, manipulateBySelector, loopToCreateElements };
