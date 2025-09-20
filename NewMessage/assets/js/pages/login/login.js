import {
  convertToObject,
  convertToString,
  getDataBase,
} from "../../global/global.js";

onload = () => {
  let check = convertToObject("check-user") ?? {};
  const formLogin = document.getElementById("get-name-user");

  if (check.log === "ok") {
    check.connected = undefined;

    convertToString("check-user", check);

    return (location.href = "index.html");
  }

  formLogin.addEventListener("submit", function (event) {
    event.preventDefault();

    const userName = document.getElementById("user-name").value;

    if (userName !== "") {
      getDataBase().then((response) => {
        const findUser = response[0].includes(userName);

        if (findUser) {
          check = {
            log: "ok",
            user: userName,
            connected: undefined,
          };

          convertToString("check-user", check);

          location.href = "index.html";
        } else {
          // const createUser
          confirm(`'${userName}' não encontrado! \nDeseja criar o usuario?`);
        }
      });
    }
  });
};
