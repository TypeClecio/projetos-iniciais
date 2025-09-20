import { getLocalData } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { formatToCurrency } from "../../global/formatting.js";
import { settings } from "../../global/standards.js";
import dialog from "./dialog.js";

const sectionSales = () => {
  return render();
};

const render = () => {
  //*  Informações sobre as vendas e dados sobre o comprador
  const sales = getLocalData("point-of-sale") ?? [];
  const { ticketPrice } = settings;

  //*  Mostrar mensagem caso a lista de compradores estiver vazia
  if (sales.length === 0) {
    return manipulateBySelector("#sales-summary h2", {
      content: `
        Nenhuma venda encontrada.
        <i class="fa-solid fa-circle-exclamation"></i>
      `,
    });
  }

  //*  Renderizar a lista de compradores e informações de cada venda
  manipulateBySelector("#sales-list", {
    content: sales
      .map(
        ({ id, name, payment, numbers }) => `
          <li class="sale ${payment ? "paid" : "owing"}" data-index="${id}">
            <h3 class="buyer">${name}</h3>

            <p class="sales-information">
              <span class="quantidade-bilhetes">
                ${numbers.length}
                ${numbers.length > 1 ? "Bilhetes" : "Bilhete"}
              </span>
              <span class="valor-total">
                ${formatToCurrency(numbers.length * ticketPrice)}
              </span>
            </p>

            <ul class="tickets-sold">
              ${numbers
                .map(
                  (item) => `
                    <li>${item <= 9 ? "0" + item : item}</li>
                  `
                )
                .join("")}
            </ul>
          </li>
        `
      )
      .join(""),
  });

  //*  Evento de clique para mostrar o dialogo
  manipulateBySelector(".sale", {
    all: true,
    event: "click",
    callback: (element) => {
      selectedSale = Number(element.target.getAttribute("data-index"));
      dialog();
    },
  });
};

let selectedSale = undefined;

export { selectedSale };
export default sectionSales;
