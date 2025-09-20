import { getLocalStorage } from "../../global/global.js";
import { allSongs } from "../../global/in-memory-database.js";

/* RECENTES
-----------------------------------------------------------------------------------------------------------------------------*/

function assemblyRecent() {
  /// Musicas anteriores
  const fourMusic = getLocalStorage("structure") ?? [];
  const listMusic = document.getElementById("seen-before");

  /// Nenhum histórico
  if (fourMusic.length === 0 && Array.isArray(fourMusic)) {
    listMusic.innerHTML = `
      <li class="music-heard-undefined flex-column">
        <p>
          <img src="./assets/img/global/svg/icons/music.svg" alt="faixa de musica">
        </p>

        <button id="discover">
          <i class="fa-solid fa-play"></i>
        
          DESCOBRIR
        </button>
      </li>
    `;

    /// Sorteio entre as musicas
    const discover = document.getElementById("discover");
    discover.addEventListener("click", async function () {
      let musics = await allSongs();
      musics = musics.filter((item) => {
        const chosen = item.details.type;
        return chosen === "music";
      });

      const numberOfSongs = musics.length;
      const index = Math.floor(Math.random() * numberOfSongs);
      const music = musics[index];

      location.href = `player.html?${music.id}`;
    });
  }

  /// Renderizar histórico
  fourMusic.forEach((item) => {
    const id = item?.id;
    const cover = item?.details.thumbnail;
    const title = item?.details.title;

    listMusic.innerHTML += `
      <a href="player.html?${id}" class="access-links">
        <li data-id="${id}" class="music-heard flex-column">
          <div class="thumbnail">
            <i class="fa-regular fa-circle-play click-play"></i>

            <img src="${cover}" alt="${title}" />
          </div>
        
          <h3 class="title-music">${title}</h3>
        </li>
      </a>
    `;
  });
}

export { assemblyRecent };
