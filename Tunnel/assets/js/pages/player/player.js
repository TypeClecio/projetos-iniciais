import { convertDepartment, convertType } from "../../global/convert.js";
import { session, local } from "./storage.js";
import { convertObject } from "../../global/global.js";

onload = async function () {
  /// Carregar os dados
  await session();

  /// Renderizar os dados
  await player();
  
  /// Próximo departamento
  next();

  /// Salvar nos recentes
  local();
};

/// Montagem da estrutura do video
async function player() {
  /// Objeto do Player
  const player = convertObject(sessionStorage.getItem("player"));
  if (player === null) {
    return alert("Está música não está disponível");
  };

  /// Atributos
  const link = `https://www.youtube.com/embed/${player.id}`;
  const title = player.details.title;
  const department = convertDepartment(player.details.department);
  const type = convertType(player.details.type);
  const date = new Date(player.dates.datePosted).toLocaleDateString().slice(3);

  /// Renderizar
  const video = document.getElementById("video");
  video.innerHTML = `
    <iframe 
      src="${link}"
      id="player"
      frameborder="0"
      allowfullscreen
    ></iframe>
        
    <h2 id="title-media">${title}</h2>

    <p id="description-media">
      <span>${department}</span>
      <span>${type}</span>
      <span>${date}</span>
    </p>
  `;
}

/// Próximo departamento
async function next() {
  /// Objeto da Agenda
  const scheduled = convertObject(sessionStorage.getItem("scheduled"));
  if (scheduled === null) return;

  /// Atributos
  const id = scheduled.id;
  const department = convertDepartment(scheduled.details.department);
  const cover = scheduled.details.thumbnail;
  const title = scheduled.details.title;
  const type = convertType(scheduled.details.type);

  /// Renderizar
  const containerNextDepartment = document.getElementById("next-department");
  containerNextDepartment.innerHTML = `
    <a href="player.html?${id}" class="access-link">
      <p id="department">${department}</p>

      <div id="songs-information">
        <img
          id="music-cover"
          src="${cover}"
          alt="${title}"
        />

        <div id="information">
          <h3>${title}</h3>

          <span>${type}</span>
        </div>
      </div>
    </a>
  `;
}
