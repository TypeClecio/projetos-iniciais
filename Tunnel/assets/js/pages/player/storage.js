import { convertObject, convertString, getLocalStorage, identifyDay, setLocalStorage } from "../../global/global.js";
import { allSchedule, allSongs } from "../../global/in-memory-database.js";

/* Local
-----------------------------------------------------------------------------------------------------------------------------*/

function local() {
  /// Storage
  let structure = getLocalStorage("structure") ?? [];
  const player = convertObject(sessionStorage.getItem("player"));

  /// Retornar se o ID da Url for invalido
  if (player === null) return;

  /// Deixar a lista sem o objeto do player
  structure = structure.filter((item) => {
    return player?.id !== item?.id;
  });

  /// Salvar no Storage
  let save = [player, ...structure];
  structure = save.slice(0, 4); /// Limitando a 4 itens
  setLocalStorage("structure", structure);
}

/* Secção
-----------------------------------------------------------------------------------------------------------------------------*/

async function session() {
  /// Extrair o ID
  const urlID = location.search.replace("?", "");
  if (urlID === undefined || urlID === null || urlID === "") {
    return;
  }

  /// Uso global do OBJETO musics
  let musics = undefined;

  /// Identificar compatibilidade
  const player = convertObject(sessionStorage.getItem("player"));
  const playerID = player?.id;

  /// Se não existir Storage Player
  if (player === null || urlID !== playerID) {
    /// Buscar no MYJSON
    musics = await allSongs();

    /// Montar Objeto Player
    const data = musics.find((item) => {
      return urlID === item?.id;
    });

    /// Salvar no Storage
    if (data !== undefined) {
      sessionStorage.setItem("player", convertString(data));
    } else {
      sessionStorage.removeItem("player");
    }
  }

  /// Identificar compatibilidade
  const scheduled = convertObject(sessionStorage.getItem("scheduled"));
  const scheduledID = scheduled?.id;

  /// Se não existir Storage Scheduled
  if (scheduled === null || urlID === scheduledID) {
    /// Buscar no MYJSON
    if (musics === undefined) musics = await allSongs();
    const calendarID = await showCalendarID(convertObject(sessionStorage.getItem("player")));

    /// Montar OBJETO Scheduled
    const data = musics.find((item) => {
      return calendarID === item?.id;
    });

    /// Salvar no Storage
    if (data !== undefined) {
      sessionStorage.setItem("scheduled", convertString(data));
    } else {
      sessionStorage.removeItem("scheduled");
    }
  }
}

/* UID Na Agenda
-----------------------------------------------------------------------------------------------------------------------------*/

async function showCalendarID(music) {
  /// Dia
  const day = identifyDay();

  /// Departamento
  let department = music?.details.department;
  switch (department) {
    case "child":
      department = "young";
      break;
    case "young":
      department = "madam";
      break;
    case "madam":
      department = "child";
      break;
    default:
      console.log("Departamento não encontrado na agenda");
  }

  /// Retorna somente o UID | Exemplo: PA_9wv_SpDA
  const schedule = await allSchedule();
  return schedule?.[day]?.[department];
}

export { local, session };
