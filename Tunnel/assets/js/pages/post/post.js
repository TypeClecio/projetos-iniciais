import { allSongs } from "../../global/in-memory-database.js";
import { linkToID } from "./convert-link.js";
import { keyToAllSongs } from "../../global/access-keys.js";
import { upload } from "./post-data.js";

/* Check-in rápido
-----------------------------------------------------------------------------------------------------------------------------*/

const link = document.getElementById("link");
link.addEventListener("input", function () {
  /// Elementos
  const value = link.value;
  const check = linkToID(value);
  const element = document.getElementsByClassName("text-labels")[0];

  /// Corretor
  if (check || value === "") {
    link.classList.remove("border-error");
  } else {
    link.classList.add("border-error");
  }

  /// Efeito
  if (value) {
    element.style.transform = "translateY(0)";
  } else {
    element.style.transform = "";
  }
});

/* Captura de dados
-----------------------------------------------------------------------------------------------------------------------------*/

const submit = document.getElementById("input-fields");
submit.addEventListener("submit", function (event) {
  /// Bloqueia o evento padrão
  event.preventDefault();

  /// Captura do valor dos campos
  const link = document.getElementById("link").value.trim();
  const title = document.getElementById("title").value.trim().toLowerCase();
  const type = document.getElementById("type").value;
  const department = document.getElementById("department").value;

  /// Conversões
  const id = linkToID(link);
  const date = new Date().getTime();

  /// CONFERIR SE TODOS OS CAMPOS ESTÃO PREENCHIDOS
  if (
    link === "" ||
    title === "" ||
    type === "undefined" ||
    department === "undefined"
  ) {
    return alert("Preencha todos os campos!");
  }

  /// Montagem do objeto
  const data = {
    id: id,
    dates: {
      datePosted: date,
    },
    details: {
      type: type,
      title: title,
      thumbnail: `https://i.ytimg.com/vi/${id}/mqdefault.jpg`,
      department: department,
    },
  };

  /// Subir para a nuvem
  cloud(data);
});

/* Subir para MYJSON.COM
-----------------------------------------------------------------------------------------------------------------------------*/

async function cloud(data) {
  /// Todas as musicas
  const musics = await allSongs();

  /// Conferir a existência de mesmo UID
  const condition = musics.some((item) => {
    return data.id === item.id;
  });

  /// Se existir mesmo UID exibir alerta
  if (condition) {
    return alert("Musica já existe no banco de dados");
  }

  /// Incluir a lista e subir ao banco
  const newSongs = [...musics, data];
  upload(keyToAllSongs.token, keyToAllSongs.endpoint, newSongs);
}
