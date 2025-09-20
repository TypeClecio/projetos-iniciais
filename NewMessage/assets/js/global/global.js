export async function getDataBase() {
  try {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/json");
    myHeaders.append(
      "x-collection-access-token",
      "e414f790-11a3-4fe7-982d-ae3440a52021"
    );
    var requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };
    const response = await fetch(
      // "https://api.myjson.online/v1/records/8677b5b2-8b62-461c-96ae-3b5260f91ea7",
      requestOptions
    );
    const result = await response.json();
    return result.data;
  } catch (error) {
    console.log("Não saiu como esperado!");
  }
}

export async function postDataBase(jsonData) {
  try {
    var myHeaders = new Headers();
    myHeaders.append("Content-Type", "application/x-www-form-urlencoded");
    myHeaders.append(
      "x-collection-access-token",
      "e414f790-11a3-4fe7-982d-ae3440a52021"
    );

    var urlencoded = new URLSearchParams();
    urlencoded.append("jsonData", jsonData);

    var requestOptions = {
      method: "PUT",
      headers: myHeaders,
      body: urlencoded,
      redirect: "follow",
    };

    const response = await fetch(
      // "https://api.myjson.online/v1/records/8677b5b2-8b62-461c-96ae-3b5260f91ea7",
      requestOptions
    );
    return await response.json();
  } catch (error) {
    console.log("error", error);
  }
}

/////////////////////////////////////////////////////////////////////////
export function convertToObject(data) {
  return JSON.parse(localStorage.getItem(data));
}

export function convertToString(key, data) {
  return localStorage.setItem(key, JSON.stringify(data));
}

export function deleteLocalStorage(key) {
  return localStorage.removeItem(key);
}
