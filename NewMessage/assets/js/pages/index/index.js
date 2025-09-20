import {
  convertToObject,
  convertToString,
  deleteLocalStorage,
  getDataBase,
} from "../../global/global.js";

onload = () => {
  const check = convertToObject("check-user") ?? {};

  checkInside(check);
  searchUser();
};

function checkInside(check) {
  if (check?.log !== "ok") {
    return (location.href = "login.html");
  }

  fillInFields(check);

  check.connected = undefined;
  convertToString("check-user", check);
}

function fillInFields(check) {
  const nameUser = document.getElementById("user-connected");
  const logOut = document.getElementById("log-out");

  nameUser.textContent = check.user ?? "undefined";
  logOut.addEventListener("click", function () {
    deleteLocalStorage("check-user");

    location.href = "login.html";
  });
}

async function searchUser() {
  const response = await getDataBase();
  const researchField = document.getElementById("name-outher-user");
  researchField.addEventListener("input", function () {
    const typing = researchField.value.toLowerCase();

    const listAllUsersFound = document.getElementById("list-outher-users");

    const find = response[0].indexOf(typing);

    if (find >= 0) {
      listAllUsersFound.innerHTML += `
      <li class="item-list-user">
        <span class="number-user">${find + 1}</span>
        <p class="user-name">${response[0][find]}</p>
      </li>
    `;

      createEventItem(response[0][find]);
    } else {
      listAllUsersFound.innerHTML = "<h2>Resultado da busca:</h2>";
    }
  });
}

function createEventItem(people) {
  const allItemsList = Array.from(
    document.getElementsByClassName("item-list-user")
  );

  allItemsList.forEach((item) => {
    item.addEventListener("click", function () {
      const checkUser = convertToObject("check-user");
      checkUser.connected = people;
      convertToString("check-user", checkUser);

      location.href = "chat.html";
    });
  });
}
