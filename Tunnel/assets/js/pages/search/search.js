import { musics } from "./musics.js";
import { convertType } from "../../global/convert.js";
import { storage } from "../index/memory.js";

/// Banco de Dados Temporário
const titleMusics = musics.map((item) => {
  return item.details.title;
});

/* PESQUISA
-----------------------------------------------------------------------------------------------------------------------------*/
function search(value) {
  /// Caso não digite nada
  const term = value.trim();
  if (term === "") return false;

  /// Retirando o acento das palavras e tornando minúsculas
  const normalizeTerm = term
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  /// Separando a frase em palvras maiores do que 0
  const normalizedWords = normalizeTerm
    .split(" ")
    .filter((word) => word.length > 0);

  /// Conferir palavra por palavra usando o termo com o base de dados
  const searchFilter = titleMusics.reduce((accumulator, title, index) => {
    /// Normalizando cada um dos títulos
    const normalizeTitle = title
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    /// Retorna somente os itens com todas as caracteristicas
    if (normalizedWords.every((item) => normalizeTitle.includes(item))) {
      accumulator.push(musics[index]);
    }

    return accumulator;
  }, []);

  // searchFilter.forEach((item) => {
  //   console.log(item);
  // });
  renderCards(searchFilter);
}

/* RESULTADO DA PESQUISA
-----------------------------------------------------------------------------------------------------------------------------*/
function renderCards(searchData) {
  /// Elemento para receber o resultado da pesquisa
  const resultsList = document.getElementById("search-results");
  resultsList.classList.add("searchResults-show");

  /// Escrever na tela uma lista com itens
  resultsList.innerHTML = "";
  searchData.forEach((result) => {
    /// Detalhes do item encontrado
    const id = result.id;
    const title = result.details.title;
    const type = result.details.type;

    resultsList.innerHTML += `
      <li id="search-${id}" class="search-item flex" data-id="${id}">
        <div class="details-search flex-column">
          <h3 class="title-music-search">${title}</h3>

          <p class="description-search">${convertType(type)}</p>
        </div>
      </li>
    `;
  });

  /// Sem resultado
  if (searchData.length === 0 && Array.isArray(searchData)) {
    resultsList.innerHTML = `
      <h4>Nada encontrado</h4>
    `;
  }

  /// Ouvir item da pesquisa
  const tapSearch = document.getElementsByClassName("search-item");
  for (const item of tapSearch) {
    item.addEventListener("click", function () {
      const musicId = item.getAttribute("data-id");
      storage(musicId);
    });
  }
}

export { search };
