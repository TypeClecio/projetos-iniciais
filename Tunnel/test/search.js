import { m } from "./musics.js";

const term = document.getElementById("term");
term.oninput = function() {
  search(term.value);
}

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

  /// Separando a frase em palavras maiores do que 0
  const normalizedWords = normalizeTerm
    .split(" ")
    .filter((word) => word.length > 0);

  /// Conferir palavra por palavra usando o termo com o base de dados
  const searchFilter = m.reduce((accumulator, item, index) => {
    /// Normalizando cada um dos títulos
    const title = item.details.title;
    const normalizeTitle = title
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase();

    /// Retorna somente os itens com todas as caracteristicas
    if (normalizedWords.every((item) => normalizeTitle.includes(item))) {
      accumulator.push(m[index]);
    }

    return accumulator;
  }, []);

  renderCards(searchFilter);
}

/* RESULTADO DA PESQUISA
-----------------------------------------------------------------------------------------------------------------------------*/
function renderCards(searchData) {
  /// Elemento para receber o resultado da pesquisa
  const resultsList = document.getElementById("result");

  /// Escrever na tela uma lista com itens
  resultsList.innerHTML = "";
  searchData.forEach((result) => {
    /// Detalhes do item encontrado
    const id = result.id;
    const title = result.details.title;
    const type = result.details.type;

    resultsList.innerHTML += `
      <li>
        <img src="${result.details.thumbnail}" />
        <h3 class="title-music-search">${title} | ${type}</h3>
      </li>
    `;
  });

  /// Sem resultado
  if (searchData.length === 0 && Array.isArray(searchData)) {
    resultsList.innerHTML = `
      <h4>Nada encontrado</h4>
    `;
  }
}
