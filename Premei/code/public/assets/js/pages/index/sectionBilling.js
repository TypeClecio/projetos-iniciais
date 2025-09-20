import { getLocalData } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { formatToCurrency } from "../../global/formatting.js";
import { settings } from "../../global/standards.js";

const sectionBilling = () => {
  return render();
};

function render() {
  const sales = getLocalData("point-of-sale") ?? [];
  if (!Array.isArray(sales)) return; // Garante que Sales é um Array válido

  const ticketPrice = Number(settings?.ticketPrice) ?? 0; // Evita erro caso 'Settings' esteja indefinido

  const totalSold = sales
    .filter(({ payment }) => payment) // Filtra apenas vendas salvas
    .reduceRight((total, { numbers }) => total + numbers.length, 0); // Soma a quantidade de Bilhetes vendidos

  const totalRevenue = formatToCurrency(totalSold * ticketPrice); // Converte para moeda

  manipulateBySelector("#billing .value", {
    content: totalRevenue,
  });
}

export default sectionBilling;
