//*  Buscar informações no Armazenamento Local
function getLocalData(key) {
  return JSON.parse(localStorage.getItem(key)) ?? null;
}

//*  Guardar informações no Armazenamento Local
const setLocalData = (key, data) => {
  return localStorage.setItem(key, JSON.stringify(data));
};

//*  Obter dados dos clientes compradores de bilhetes
const data = getLocalData("point-of-sale");
const totalTicketsSold = Array.isArray(data)
  ? data.flatMap(({ numbers }) => numbers ?? [])
  : [];

//*  Bilhetes em que foram escolhidos pelo cliente [ page: bilhetes ]
const ticketsChosenByTheCustomer = {
  readTicket: [],
  addTicket: (element) => {
    ticketsChosenByTheCustomer.readTicket.push(element);
    ticketsChosenByTheCustomer.readTicket.sort((x, y) => x - y);
  },
  removeTicket: (element) => {
    ticketsChosenByTheCustomer.readTicket =
      ticketsChosenByTheCustomer.readTicket.filter((item) => item !== element);
  },
};

// Exportar Funções
export { setLocalData, getLocalData };

// Exportar Constantes
export { totalTicketsSold, ticketsChosenByTheCustomer };
