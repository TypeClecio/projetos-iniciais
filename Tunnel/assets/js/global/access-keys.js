/* Chave de acesso a Agenda
-----------------------------------------------------------------------------------------------------------------------------*/

const calendarKey = (function () {
  const token = "84413ad5-b1d3-436f-b7f2-f22d7cb79555";
  const endpoint =
    "https://api.myjson.online/v1/records/0c10fc12-df36-4fa9-8832-103d6186b797";

  return { token, endpoint };
})();

/* Chave de acesso as Músicas
-----------------------------------------------------------------------------------------------------------------------------*/

const keyToAllSongs = (function () {
  const token = "84413ad5-b1d3-436f-b7f2-f22d7cb79555";
  const endpoint =
    "https://api.myjson.online/v1/records/2d60b7dc-eae2-4c7a-95f5-7ccba860c015";

  return { token, endpoint };
})();

export { calendarKey, keyToAllSongs };
