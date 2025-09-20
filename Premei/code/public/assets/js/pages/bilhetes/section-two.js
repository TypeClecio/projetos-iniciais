import {
  ticketsChosenByTheCustomer,
  totalTicketsSold,
} from "../../global/data.js";
import {
  loopToCreateElements,
  manipulateBySelector,
} from "../../global/elements.js";
import { settings } from "../../global/standards.js";
import { renderListOfChosenTickets } from "./sectionThree.js";

// * Atributos de configurações
const { numberOfTickets } = settings;

//*
const quantidadeMaximaDeBilhetesDisponiveis = Array.from({
  length: numberOfTickets,
}).map((item, index) => (item = index + 1));
const { addTicket, removeTicket } = ticketsChosenByTheCustomer;

//*  Montagem da interface do usuário
//*  Renderizar & Gerenciar eventos
function sectionTwo() {
  renderTicketList();
}

//*  Renderizar a lista de bilhetes que restam a venda
function renderTicketList() {
  const bilhetesDisponiveisParaVenda =
    quantidadeMaximaDeBilhetesDisponiveis.filter(
      (item) => !totalTicketsSold.includes(item)
    );

  if (bilhetesDisponiveisParaVenda.length === 0) {
    return manipulateBySelector("#resumo-bilhetes h2", {
      content: `
        Nenhum bilhete restante.
        <i class="fa-solid fa-circle-exclamation"></i>
      `,
    });
  }

  manipulateBySelector("#lista-de-bilhetes-restantes", {
    content: loopToCreateElements(bilhetesDisponiveisParaVenda, [
      "li",
      "button",
    ]),
  });

  listItemEvents();
}

//*  Adicionar evento a cada item da lista de bilhetes
function listItemEvents() {
  const listItem = manipulateBySelector(".bilhete-restante", { all: true });

  listItem.forEach((item) => {
    item.onclick = () => {
      const { readTicket } = ticketsChosenByTheCustomer;
      const selected = Number(item.getAttribute("data-index"));

      if (readTicket.includes(selected)) {
        removeTicket(selected);
        item.removeAttribute("selected");
      } else {
        addTicket(selected);
        item.setAttribute("selected", "");
      }

      renderListOfChosenTickets();
    };
  });
}

export default sectionTwo;
