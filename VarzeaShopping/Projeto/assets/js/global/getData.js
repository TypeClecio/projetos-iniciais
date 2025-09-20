async function getData(endpoint) {
  if (!endpoint) return;

  const requestOptions = {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  };

  try {
    const response = await fetch(endpoint, requestOptions);
    if (!response.ok) throw new Error("Erro de requisição");

    return await response.json();
  } catch (error) {
    console.error("Error ao obter dados: ", error);
  }
}

export { getData };
