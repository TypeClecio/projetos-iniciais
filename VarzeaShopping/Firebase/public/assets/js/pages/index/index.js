function login() {
  const form = document.querySelector("#loginForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Definindo o objeto JSON que será enviado
    const data = {
      nomeusuario: username.value,
      senha: password.value,
    };

    // Função para fazer a requisição POST com o JSON
    async function postData(url = "", data = {}) {
      try {
        const response = await fetch(url, {
          method: "POST", // Método de requisição
          headers: {
            "Content-Type": "application/json", // Tipo de conteúdo enviado (JSON)
          },
          body: JSON.stringify(data), // Convertendo o objeto JavaScript para JSON
        });

        // Verifica se a resposta foi bem sucedida
        if (!response.ok) {
          throw new Error(`Erro: ${response.status}`);
        }

        const jsonResponse = await response.json(); // Converte a resposta para JSON
        console.log("Resposta do servidor:", jsonResponse);
        return jsonResponse;
      } catch (error) {
        console.error("Erro ao enviar a requisição:", error);
      }
    }

    // Exemplo de uso da função
    postData("http://localhost:3000/users", data);
  });
}

onload = login;
