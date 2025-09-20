async function postData(method = "PATCH", endpoint, data = {}) {
  if (!endpoint) return console.log(method, endpoint, data);

  const requestOptions = {
    method: method,
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  };

  try {
    const response = await fetch(endpoint, requestOptions);
    if (!response.ok) {
      throw new Error(`Erro HTTP: ${response.status} - ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Não saiu como esperado: ", error);
  }
}

export { postData };
