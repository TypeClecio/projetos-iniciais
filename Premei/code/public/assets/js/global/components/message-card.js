import { manipulateBySelector } from "../elements.js";

//*  Renderizar um elemento ( card ) com um dialogo ( alerta )
export function messageCard(content, reload = false, warn) {
  let cardCreated = document.querySelector("#message-card");

  if (cardCreated) {
    cardCreated.remove();
  }

  const card = `<div id="message-card">${content}</div>`;
  document.body.insertAdjacentHTML("beforeend", card);
  cardCreated = manipulateBySelector("#message-card");

  if (warn === "warn") {
    cardCreated.classList.add("warn");
  }

  cardCreated.onanimationend = () => {
    cardCreated.remove();

    if (reload) {
      window.location.reload();
    }
  };
}
