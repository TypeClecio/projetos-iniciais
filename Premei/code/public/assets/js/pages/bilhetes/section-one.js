import { totalTicketsSold } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { settings } from "../../global/standards.js";
import { formationWithLeadingZero } from "../../global/formatting.js";

const { numberOfTickets } = settings;

function sectionOne() {
  renderPageSummary();
}

//*  Função para renderizar o painel com o resumo da página
function renderPageSummary() {
  const remaining = formationWithLeadingZero(
    numberOfTickets - totalTicketsSold.length
  );
  const sold = formationWithLeadingZero(totalTicketsSold.length);

  //*  Atribuição de valores a elementos
  manipulateBySelector("#total-bilhetes", {
    content: formationWithLeadingZero(numberOfTickets),
  });

  manipulateBySelector("#restantes-bilhetes", {
    content: remaining,
  });

  manipulateBySelector("#vendidos-bilhetes", {
    content: sold,
  });
}

export default sectionOne;
