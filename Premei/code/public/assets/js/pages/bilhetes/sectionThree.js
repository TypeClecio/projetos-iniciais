import { ticketsChosenByTheCustomer } from "../../global/data.js";
import { getElement } from "../../global/elements.js";
import { formationWithLeadingZero } from "../../global/formatting.js";
import { renderDialog } from "./dialog.js";

//*  Montagem da interface do usuário
//*  Renderizar & Gerenciar eventos
const sectionThree = () => {
  renderListOfChosenTickets();
};

const renderListOfChosenTickets = () => {
  const { readTicket } = ticketsChosenByTheCustomer;

  getElement({ cssSelector: "#bilhetes-escolhidos" }).innerHTML = readTicket
    .map(
      (item) => `
        <li>
          ${formationWithLeadingZero(item)}
        </li>
      `
    )
    .join("");

  ticketListEvents(readTicket);
};

const ticketListEvents = (readTicket) => {
  const summaryChoice = getElement({ cssSelector: "#resumo-escolha" });

  readTicket.length === 0
    ? summaryChoice.removeAttribute("open")
    : summaryChoice.setAttribute("open", "");

  getElement({ cssSelector: "#book-tickets" }).onclick = () => {
    getElement({ cssSelector: "#sell-dialogue" }).setAttribute("open", "");
    renderDialog();
  };
};

export default sectionThree;
export { renderListOfChosenTickets };
