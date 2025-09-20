import { getLocalData, ticketsChosenByTheCustomer } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { formatToCurrency } from "../../global/formatting.js";
import { messageCard } from "../../global/components/message-card.js";
import { settings } from "../../global/standards.js";

//*  Valores da rifa
//*  Total de Bilhetes e valor de cada Bilhete
const { ticketPrice } = settings;

const dialog = () => {
  renderDialog();
  dialogueEvents();
};

const renderDialog = () => {
  //*  Sempre trazendo a lista atualizado de Bilhetes selecionados
  const { readTicket } = ticketsChosenByTheCustomer;

  //*  Mostrar a lista de Bilhetes
  manipulateBySelector("#selected-tickets", {
    content: readTicket
      .map(
        (item) => `
          <li class="selected-number">${item}</li>
        `
      )
      .join(""),
  });

  //*  Mostrar o valor total
  manipulateBySelector("#total-value", {
    content: formatToCurrency(readTicket.length * ticketPrice),
  });
};

const dialogueEvents = () => {
  //*  Remover o efeito de recarregar a página quando o formulário é submetido
  manipulateBySelector("#form", {
    event: "submit",
    callback: (event) => event.preventDefault(),
  });

  //*  Fechar a caixa de Dialogo
  manipulateBySelector("#fechar", {
    event: "click",
    callback: () =>
      manipulateBySelector("#sell-dialogue").removeAttribute("open"),
  });

  //*  Persistir a informação no Armazenamento Local
  manipulateBySelector("#complete-sale", {
    event: "click",
    callback: () => {
      const name = manipulateBySelector("#buyer-is-name").value.toLowerCase();

      if (name === "")
        return messageCard("Preencha o campo nome.", undefined, "warn");

      const data = getLocalData("point-of-sale") || [];
      const { readTicket } = ticketsChosenByTheCustomer;

      const date = new Date().getTime();
      const sale = {
        id: date,
        name,
        numbers: readTicket,
        payment: false,
        date,
      };

      const pointOfSale = [...data, sale];
      localStorage.setItem("point-of-sale", JSON.stringify(pointOfSale));
      messageCard(
        `${readTicket.length < 2 ? "Bilhete marcado." : "Bilhetes marcados."}`,
        true
      );
    },
  });
};

export default dialog;
export { renderDialog };
