import { messageCard } from "../../global/components/message-card.js";
import { settings } from "../../global/standards.js";

function mostrarValores() {
  const nomeDaRifa = document.querySelector("#raffle-name");
  const valor = document.querySelector("#valor-bilhete");
  const quantidade = document.querySelector("#quantidade-bilhete");
  const { raffleName, ticketPrice, numberOfTickets } = settings;

  nomeDaRifa.value = raffleName;
  valor.value = ticketPrice;
  quantidade.value = numberOfTickets;
}

function capturaDeDados() {
  const botaoModificar = document.querySelector("#definir-configuracoes");

  document.forms[0].onsubmit = (event) => event.preventDefault();

  botaoModificar.onclick = () => {
    const nomeDaRifa = document.querySelector("#raffle-name").value;
    const valor = document.querySelector("#valor-bilhete").value;
    const quantidade = document.querySelector("#quantidade-bilhete").value;

    if (!valor || !quantidade) return;

    modificarPadrao({ nomeDaRifa, valor, quantidade });
  };
}

function modificarPadrao({ nomeDaRifa, valor, quantidade }) {
  const alteracao = {
    raffleName: nomeDaRifa.toLowerCase(),
    ticketPrice: valor,
    numberOfTickets: quantidade,
  };

  localStorage.setItem("settings", JSON.stringify(alteracao));
  messageCard("Valores alterados.", true); // Mostrar alteração
}

function excluirDados() {
  const dialogo = document.querySelector("#confirme-exclusao");
  const botaoAbrirDialogo = document.querySelector("#limpar-local-storage");

  const excluir = document.querySelector("#excluir-dados");
  const sair = document.querySelector("#fazer-nada");

  botaoAbrirDialogo.onclick = () => {
    dialogo.classList.replace("not-visible", "visible");
  };

  sair.onclick = () => {
    dialogo.classList.replace("visible", "not-visible");
  };

  excluir.onclick = () => {
    localStorage.clear();
    dialogo.classList.replace("visible", "not-visible");
    messageCard("Dados excluidos.", true); // Mostrar alteração
  };
}

export { mostrarValores, capturaDeDados, excluirDados };
