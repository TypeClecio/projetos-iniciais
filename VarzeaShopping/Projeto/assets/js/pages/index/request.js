import { getData } from "../../global/getData.js";

const getStoreLevel = () =>
  new URLSearchParams(location.search).get("level") ?? 0;

async function fetchStoreData() {
  try {
    const stores = await getData("http://192.168.1.6:3000/stores"); // Mudar
    return stores.filter(
      ({ level }) => Number(level) === Number(getStoreLevel())
    );
  } catch (error) {
    console.error("Erro ao buscar dados da loja:", error);
  }
}

export { fetchStoreData };
