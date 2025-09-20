import {
  convertObject,
  convertString,
  identifyDay,
} from "../../global/global.js";
import { allSchedule, allSongs } from "../../global/in-memory-database.js";
import { assemblyRecent } from "./recent.js";
import { assemblySchedule } from "./schedule.js";

/* MONTAGEM DO INDEX
-----------------------------------------------------------------------------------------------------------------------------*/

async function pageData() {
  /// Se não existir Storage
  if (sessionStorage.getItem("schedule") === null) {
    /// Busca no MY JSON
    const scheduled = await allSchedule();
    const musics = await allSongs();

    /// Extrai os ID´s
    const day = identifyDay();
    const listMusic = Object.values(scheduled[day]).filter((item) => {
      return item !== "";
    });

    /// Monta um vetor com objetos da musica
    const data = listMusic.map((UID) => {
      return musics.find((item) => {
        return UID === item.id;
      });
    });

    /// Salva no Storage
    sessionStorage.setItem("schedule", convertString(data));
  }

  /// Renderiza
  const scheduled = convertObject(sessionStorage.getItem("schedule"));
  assemblySchedule(scheduled);
}

assemblyRecent();
pageData();