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

function renderAll({ productId, page, features, images, specifications, contact }) {
  renderPageInfo(page, productId);
  renderImages(images);
  renderFeatures(features);
  renderWhatsappLink(contact, page);
  renderSpecifications(specifications);
}

function renderPageInfo({ visitors, interested }, productId) {
  // Renderizar o número depois de somar com a visualização atual
  document.querySelector("#visitors").innerText = `Visitas ${(visitors =
    (visitors ?? 0) + 1).toLocaleString("pt-BR")}`;
  document.querySelector("#interested").innerText = `Interessados ${
    interested?.toLocaleString("pt-BR") ?? 0
  }`;
  document.querySelector("#product-id span").innerText = `#${productId ?? ""}`;
}

function renderImages({ main, others = [] }) {
  const mainImage = document.querySelector("#main-image img");
  mainImage.src = main ?? "";

  const otherImagesContainer = document.querySelector("#other-images");
  otherImagesContainer.innerHTML = others
    .map(
      (others, index) =>
        `
          <li class="item-images" data-item="${index}">
            <img src="${others ?? ""}" alt="Imagem Adicional ${index + 1}" />
          </li>
        `
    )
    .join("");

  const elementsImages = document.querySelectorAll(".item-images");
  elementsImages.forEach((item) => {
    item.onclick = () => {
      const select = item.getAttribute("data-item");
      mainImage.src = others[select];
    };
  });
}

function renderFeatures({
  title,
  price,
  conditions,
  category,
  in_stock,
  location,
}) {
  document.title = `${title ?? ""} | VarzeaShopping`;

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
  const fullMessage = `${message ?? ""}${productURL}`;
  const whatsappLink = `https://wa.me/${
    whatsapp_number ?? 55
  }?text=${encodeURIComponent(fullMessage)}`;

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
    return (document.querySelector("#specifications").style.display = "none");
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
