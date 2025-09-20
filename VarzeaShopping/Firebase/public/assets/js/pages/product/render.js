import { page } from "./product.js";
import { getProductId } from "./request.js";

function noProduct() {
  document.title = `Produto não encontrado | Varzea Shopping`;

  const productArticle = document.querySelector("#product-article");
  productArticle.innerHTML = `
    <div id="no-product">
      <span>Produto não encontrado</span>
      <a href="/">voltar ao início</a>
    </div>
  `;
}

function renderAll({ id, page, features, images, specifications, contact }) {
  renderPageInfo(page, id);
  renderImages(images);
  renderFeatures(features);
  renderWhatsappLink(contact, page);
  renderSpecifications(specifications);
}

function renderPageInfo({ visitors, interested }, id) {
  // Renderizar o número depois de somar com a visualização atual
  document.querySelector("#visitors").innerText = `Visitas ${(visitors =
    (visitors ?? 0) + 1).toLocaleString("pt-BR")}`;
  document.querySelector("#interested").innerText = `Interessados ${
    interested?.toLocaleString("pt-BR") ?? 0
  }`;
  document.querySelector("#product-id span").innerText = `#${id ?? ""}`;
}

function renderImages({ main, others = [] }) {
  document.querySelector("#main-image img").src = main ?? "";

  const otherImagesContainer = document.querySelector("#other-images");

  if (others == "") {
    return (otherImagesContainer.innerHTML = `
      <li><img alt="Imagem 1" /></li>
      <li><img alt="Imagem 2" /></li>
    `);
  }

  otherImagesContainer.innerHTML = others
    .map(
      (others, index) =>
        `
          <li>
            <img src="${others ?? ""}" alt="Imagem Adicional ${index + 1}" />
          </li>
        `
    )
    .join("");
}

function renderFeatures({
  title,
  price,
  conditions,
  category,
  in_stock,
  location,
}) {
  document.title = `${title ?? ""} | Varzea Shopping`;

  document.querySelector("#product-name").innerText =
    title ?? "Nome do produto";
  document.querySelector("#product-price").innerText =
    price?.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) ??
    "0";
  document.querySelector("#product-condition").innerText = conditions ?? "";
  document.querySelector("#product-category").innerText = category ?? "";
  document.querySelector("#product-stock").innerText = in_stock ? "sim" : "não";
  document.querySelector("#product-location").innerText = `${
    location?.city ?? ""
  } - ${location?.fu ?? ""}`;
}

function renderWhatsappLink({ whatsapp_number, message }, { interested }) {
  const interestButton = document.querySelector("#interest-link");
  const productURL = window.location.href;
  const fullMessage = `${message ?? ""} ${productURL}`;
  const whatsappLink = `https://wa.me/${
    whatsapp_number ?? 55
  }?text=${encodeURIComponent(fullMessage)}`;

  // Encontrar uma outra solução ( interessado em todos os produtos )
  interestButton.onclick = () => {
    const productId = getProductId();

    const listOfInterests =
      JSON.parse(localStorage.getItem("listOfInterests")) ?? [];
    const iamInterested = listOfInterests.find((id) => {
      return id === productId;
    });

    if (iamInterested) return;

    localStorage.setItem(
      "listOfInterests",
      JSON.stringify([...listOfInterests, productId])
    );
    page.interested += 1;
    renderPageInfo(page, getProductId());
  };

  interestButton.setAttribute("href", whatsappLink);
  interestButton.setAttribute("target", "_blank");
  interestButton.setAttribute(
    "title",
    `${interested.toLocaleString("pt-BR")} pessoas interessadas`
  );
}

function renderSpecifications(specification = []) {
  const specificationList = document.querySelector("#specification-list");

  if (specification == "") {
    return (specificationList.innerHTML = `
      <li>
        <span>Especificação 1</span>
        <span>valor</span>
      </li>
    `);
  }

  specificationList.innerHTML = specification
    .map(
      ({ attribute, value }) =>
        `
          <li>
            <span>${attribute}</span>
            <span>${value}</span>
          </li>
        `
    )
    .join("");
}

export { noProduct, renderAll };
