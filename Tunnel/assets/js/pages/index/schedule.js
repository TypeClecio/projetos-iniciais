import { identifyDay } from "../../global/global.js";
import {
  convertDay,
  convertDepartment,
  convertType,
} from "../../global/convert.js";

/* AGENDA
-----------------------------------------------------------------------------------------------------------------------------*/

async function assemblySchedule(listMusic) {
  /// Qual dia na agenda está sendo mostrado
  const day = identifyDay();
  const dayName = document.getElementById("nameOfTheWeek");
  dayName.textContent = convertDay(day);

  /// Escrever na tela caso a agenda esteja livre
  const listWeek = document.getElementById("playback-week");
  if (listMusic.length === 0 && Array.isArray(listMusic)) {
    listWeek.innerHTML += `
    <li class="play-item-undefined flex">
      <div class="details-play flex-column">
        <p class="description">Nada agendado!</p>

        <a href="post.html" class="access">
          <button class="create">AGENDAR</button>
        </a>
      </div>
    </li>
  `;
  }

  /// Renderizar agenda
  listMusic.forEach((music) => {
    const id = music.id;
    const department = convertDepartment(music.details.department);
    const title = music.details.title;
    const type = convertType(music.details.type);

    listWeek.innerHTML += `
      <a href="player.html?${id}" class="access-links ${music.details.department}">
        <li data-id="${id}" class="play-item flex">
          <div class="details-play flex-column">
            <h3 class="title-music">${title}</h3>

            <p class="description">
              <span>${department}</span> | <span>${type}</span>
            </p>
          </div>

          <div class="button-rotate">
            <button class="rotate">Tocar</button>
          </div>
        </li>
      </a>
    `;
  });
}

export { assemblySchedule };
