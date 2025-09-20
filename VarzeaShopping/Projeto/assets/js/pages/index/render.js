import { convertCategory } from "./convert.js";

function renderAll(stores) {
  renderSectores(stores);
  renderStores(stores);

  descriptionCity();
}

function descriptionCity() {
  const open = document.querySelector("#description-city");
  const modal = document.querySelector("#mapa-city");
  const close = document.querySelector("#close-mapa-city");

  open.onclick = function () {
    modal.showModal();
    document.body.style.overflow = "hidden";
  }

  close.onclick = function () {
    modal.close();
    document.body.style.overflow = "auto";
  }
}

function noStore() {
  const sectionDescription = document.querySelector("#section-description");
  const sectionForm = document.querySelector("#form");
  const sectorElement = document.querySelector("#sectors");

  sectionForm.classList.toggle("no-view");
  sectionDescription.classList.toggle("no-view");

  sectorElement.innerHTML = `
    <li class="item-no-store">
      <i class="fa-solid fa-magnifying-glass"></i>
      <p id="no-store">Ops! Não encontramos nenhuma loja disponível no momento.<p>
    <li>
  `;
}

function renderSectores(data) {
  const sectorElement = document.querySelector("#sectors");

  if (!sectorElement) {
    console.warn("Elemento #sectors não encontrado.");
    return;
  }

  if (!data || typeof data !== "object") {
    console.warn("Dados inválidos fornecidos para renderSectores.");
    sectorElement.innerHTML = "<p>Nenhum setor disponível.</p>";
    return;
  }

  const categories = Object.keys(data);

  sectorElement.innerHTML =
    categories
      .map(
        (category) =>
          `
            <li id="${category}" class="sectors">
              <h3 class="sector-title">${convertCategory(category)}</h3>
              <ul id="${category}Stores" class="store-grid"></ul>
            </li>
          `
      )
      .join("") || "<p>Nenhum setor disponível.</p>";
}

function renderStores(data) {
  if (!data || typeof data !== "object") return;

  const categories = Object.keys(data);

  categories.forEach((category) => {
    const elementList = document.querySelector(`#${category}Stores`);

    if (!elementList) return; // Evita erros se o elemento não for encontrado

    const storeCards = (data[category] ?? [])
      .map(
        ({ storeId, logoUrl, name, description }) =>
          `
            <li class="store-card">
              <img 
                src="${
                  logoUrl || `https://via.placeholder.com/200x150?text=${name}`
                }"
                alt="${name || "Loja sem nome"}"
                onerror="this.src='https://via.placeholder.com/200x150?text=${name}'"
              />

              <div class="store-content">
                <h2 class="store-title">${name || "Nome não disponível"}</h2>
                <p class="store-description">${
                  description || "Descrição não fornecida."
                }</p>
              </div>

              <div class="store-footer">
                <span>Várzea Alegre - CE</span>
                <a href="/loja.html?id=${storeId || ""}"
                ${storeId ? "" : 'onclick="event.preventDefault()"'}>
                  Visitar
                </a>
              </div>
            </li>
          `
      )
      .join("");

    elementList.innerHTML = storeCards || "";
  });
}

export { renderAll, noStore };
