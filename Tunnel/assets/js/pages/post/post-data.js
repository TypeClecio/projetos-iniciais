/* Subir novas músicas para o JSON no banco
-----------------------------------------------------------------------------------------------------------------------------*/

import { convertString } from "../../global/global.js";

async function upload(token, endpoint, jsonData) {
  try {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");
    myHeaders.append("x-collection-access-token", token);

    var urlencoded = new URLSearchParams();
    urlencoded.append("jsonData", convertString(jsonData));

    var requestOptions = {
      method: "PUT",
      headers: myHeaders,
      body: urlencoded,
      redirect: "follow",
    };

    const response = await fetch(endpoint, requestOptions);
    return await response.json();
  } catch (error) {
    console.log("error", error);
  }
}

export { upload };