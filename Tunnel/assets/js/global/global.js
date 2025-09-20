/* Receber do MYJSON.ONLINE
-----------------------------------------------------------------------------------------------------------------------------*/

export async function getDatabase(token, endpoint) {
  try {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append("x-collection-access-token", token);

    var requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(endpoint, requestOptions);
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.log("error", error);
  }
}

/* Área de conversão
-----------------------------------------------------------------------------------------------------------------------------*/

export function convertString(object) {
  return JSON.stringify(object);
}

export function convertObject(string) {
  return JSON.parse(string);
}

/* Memória local
-----------------------------------------------------------------------------------------------------------------------------*/

export function getLocalStorage(key) {
  return convertObject(localStorage.getItem(key));
}

export function setLocalStorage(key, data) {
  return localStorage.setItem(key, convertString(data));
}

/* Identificar dia
-----------------------------------------------------------------------------------------------------------------------------*/

export function identifyDay() {
  const today = new Date().getDay();
  let day = undefined;

  if (today >= 1 && today <= 3) {
    day = "wednesday";
  } else if (today >= 4 && today <= 5) {
    day = "friday";
  } else {
    day = "sunday";
  }

  return day;
}
