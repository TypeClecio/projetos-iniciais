import { messageCard } from "../../global/components/message-card.js";
import { getLocalData, setLocalData } from "../../global/data.js";
import { manipulateBySelector } from "../../global/elements.js";
import { selectedSale } from "./sectionSales.js";

const dialog = () => {
  return render();
};

const render = () => {
  const allSales = getLocalData("point-of-sale") ?? [];
  const indexSale = allSales.findIndex(({ id }) => id === selectedSale);
  const sale = allSales[indexSale];

  if (!sale) return messageCard("Venda não encontrada.", false, "warn");

  //*  Controle de Eventos (remove-los quando necessário)
  const controller = new AbortController();

  //*  Simplificação para a atualização do Status de pagamento
  const updatePaymentStatus = (paidStatus) => {
    manipulateBySelector("#paid", {
      attribute: "class",
      attributeValue: paidStatus ? "paid" : "",
    });

    manipulateBySelector("#owing", {
      attribute: "class",
      attributeValue: !paidStatus ? "owing" : "",
    });

    allSales[indexSale] = { ...allSales[indexSale], payment: paidStatus };
  };

  manipulateBySelector("#dialog-changes", {
    attribute: "open",
    attributeValue: "",
  });

  manipulateBySelector("#close-dialog", {
    event: "click",
    callback: () => {
      controller.abort();
      manipulateBySelector("#dialog-changes").removeAttribute("open");
    },
  });

  manipulateBySelector("#name", {
    attribute: "value",
    attributeValue: sale.name,
    event: "input",
    callback: ({ target }) => {
      allSales[indexSale] = {
        ...allSales[indexSale],
        name: target.value,
      };
    },
    abortController: controller,
  });

  manipulateBySelector("#tickets-list", {
    content: sale.numbers.map((item) => `<li>${item}</li>`).join(""),
  });

  manipulateBySelector("#paid", {
    attribute: "class",
    attributeValue: sale.payment ? "paid" : "",
    event: "click",
    callback: () => updatePaymentStatus(true),
    abortController: controller,
  });

  manipulateBySelector("#owing", {
    attribute: "class",
    attributeValue: !sale.payment ? "owing" : "",
    event: "click",
    callback: () => updatePaymentStatus(false),
    abortController: controller,
  });

  manipulateBySelector("#button-delete", {
    attribute: "class",
    attributeValue: "",
    event: "click",
    callback: ({ target }) => {
      target.classList.toggle("delete-selected");
    },
    abortController: controller,
  });

  manipulateBySelector("#complete-changes", {
    event: "click",
    callback: () => {
      const buttonDelete = manipulateBySelector("#button-delete");
      if (buttonDelete.classList.contains("delete-selected")) {
        const newArray = allSales.filter(({ id }) => id !== selectedSale);

        setLocalData("point-of-sale", newArray);
        return messageCard("Venda excluida.", true);
      }

      setLocalData("point-of-sale", allSales);
      return messageCard("Alterações realizadas.", true);
    },
    abortController: controller,
  });
};

export default dialog;
