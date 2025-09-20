import { totalTicketsSold } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { formationWithLeadingZero } from "../../global/formatting.js";
import { settings } from "../../global/standards.js";

const sectionTicket = () => {
  return render();
};

function render() {
  const numberOfTickets = settings?.numberOfTickets ?? 0; // Evita erro caso `settings` esteja indefinido
  const soldTickets = totalTicketsSold?.length ?? 0; // Garante que `totalDeBilhetesVendidos` seja tratado corretamente

  const remaining = formationWithLeadingZero(numberOfTickets - soldTickets);
  const totalFormatted = formationWithLeadingZero(numberOfTickets);

  const template = `${remaining}/${totalFormatted}`;

  manipulateBySelector("#ticket .value", {
    content: template,
  });
}

export default sectionTicket;
