import {
  convertToObject,
  getDataBase,
  postDataBase,
} from "../../global/global.js";

onload = () => {
  const check = convertToObject("check-user");

  connection(check?.connected);
  sendMessagePeople(check.user, check.connected);
};

function connection(people) {
  if (!people) {
    return (location.href = "index.html");
  }

  const connectedWidth = document.getElementById("connected-width");
  const messageReceived = document.getElementById("message-received");
  getDataBase().then((response) => {
    const message = response[1][people]?.message ?? response[1].default.message;
    connectedWidth.textContent = people;
    messageReceived.textContent = message;
  });
}

function sendMessagePeople(people, me) {
  const formMessage = document.getElementById("form-message");
  // const sendMessage = document.getElementById("send-message-text");
  formMessage.addEventListener("submit", function (event) {
    event.preventDefault();
    const myMessage = document.getElementById("my-message");

    getDataBase().then((response) => {
      if (myMessage.value !== "") {
        response[1][people] = {
          message: myMessage.value,
        };

        postDataBase(JSON.stringify(response));

        myMessage.value = "";
        connection(me);
      }
    });
  });
}
