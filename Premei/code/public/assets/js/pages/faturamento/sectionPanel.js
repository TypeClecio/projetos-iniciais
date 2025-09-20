import { getLocalData, totalTicketsSold } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { formatToCurrency } from "../../global/formatting.js";
import { settings } from "../../global/standards.js";

const sectionPanel = () => {
  return render();
};

//* Escrever os valores no painel principal, valores puxado da base de dados
const render = () => {
  //*  Função para atualizar um elemento com valor formatado
  const writeValue = (id, value) => {
    manipulateBySelector(id, {
      content: formatToCurrency(value),
    });
  };

  //*  Coleta de valores
  const { revenue, received, due } = data();

  //*  Mapeando os elementos e valores
  const elements = {
    "#total-revenue": revenue,
    "#total-received": received,
    "#total-due": due,
  };

  //*  Iterando e atualizando os valores
  Object.entries(elements).map(([id, value]) => writeValue(id, value));
};

function data() {
  const sales = getLocalData("point-of-sale") ?? [];
  const { ticketPrice } = settings;

  const tickets = (decision) =>
    sales.flatMap(({ numbers, payment }) =>
      payment === decision ? numbers : []
    );

  const revenue = totalTicketsSold?.length * ticketPrice || 0;
  const received = tickets(true)?.length * ticketPrice || 0;
  const due = tickets(false)?.length * ticketPrice || 0;

  return { revenue, received, due };
}

export default sectionPanel;
