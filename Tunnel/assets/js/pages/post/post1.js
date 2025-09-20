import { getDatabase, linkToID, postDataBase } from "../../global/global.js";

/// Chaves de acesso de todas as músicas
const keysToAllSongsGet = (function () {
  const token = "b51464d5-df4a-4704-a9cc-4b0786549ef3";
  const endpoint =
    "https://api.myjson.online/v1/records/38addb32-cb40-4b39-a570-7e39cef9dbf6";

  return { token, endpoint };
})();

const keysToAllSongsPost = (function () {
  const token = "b51464d5-df4a-4704-a9cc-4b0786549ef3";
  const endpoint =
    "https://api.myjson.online/v1/records/38addb32-cb40-4b39-a570-7e39cef9dbf6";

  return { token, endpoint };
})();

const link = document.getElementById("link-media");
const form = document.getElementById("submit-form");

link.addEventListener("input", function () {
  const written = link.value;

  if (linkToID(written)) {
    link.classList.remove("border-error");
  } else {
    link.classList.add("border-error");
  }
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  // Captura de valor dos campos no formulário
  const titleMedia = document.getElementById("title-media").value;
  const type = document.getElementById("type-media").value;
  const department = document.getElementById("department").value;
  const datePosted = new Date().getTime();
  
  // Algumas conversões
  const id = linkToID(link.value);
  const title = titleMedia.trim().toLowerCase();
  const thumbnail = `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;

  if (!id) {
    return alert("Link inválido!"); // Trocar por um modal mais bonito
  }

  const readyMedia = {
    id,
    details: {
      title,
      type,
      department,
      thumbnail,
    },
    dates: {
      datePosted,
    },
  };

  getDatabase(keysToAllSongsGet.token, keysToAllSongsGet.endpoint).then((response) => {
    const integrateNewData = [...response, readyMedia];
    postDataBase(keysToAllSongsPost.token, keysToAllSongsPost.endpoint, integrateNewData);
  });

  // Tudo certo prosseguir
  form.reset();

  alert("Enviado com sucesso!"); // Trocar por um modal mais bonito
  assemblyCart(readyMedia);
});

function assemblyCart(object) {
  const list = document.getElementById("list-links-posted");

  // const posted = new Date(object.dates.datePosted).toLocaleTimeString();
  // const now = new Date().toLocaleTimeString();

  list.innerHTML = `
    <h5>Último enviado</h5>

    <li>
      <span class="time">Há ? ?</span>

      <h3>
        <strong class="name-music">${object.details?.title ?? "---"}</strong>
        <span class="type-media">| ${object.details?.type ?? "---"}</span>
      </h3>

      <div class="details">
        <strong>
          <i class="fa-solid fa-tag"></i>
          ${object.details?.department ?? "---"}
        </strong>

        <span>
          <i class="fa-regular fa-calendar"></i>
          Prox. Quarta
        </span>
      </div>
    </li>
  `;
}

/* Captura quanto tempo faz
-----------------------------------------------------------------------------------------------------------------------------*/

function quantoTempoFaz() {
  j = undefined;
  for (const item in x) {
    const vez = x[item] !== y[item];
    if (vez) {
      switch (item) {
        case 0:
          j = y[item] - x[item] + " horas";
          break;
        case 1:
          j = y[item] - x[item] + " Minutos";
          break;
        case 2:
          j = y[item] - x[item] + " Segundos";
          console.log(item);
          break;
      }
    }
  }
}
