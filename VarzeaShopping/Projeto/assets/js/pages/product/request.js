import { getData } from "../../global/getData.js";

const getProductId = () => new URLSearchParams(location.search).get("id");

async function fetchProductData() {
  try {
    const products = await getData("http://192.168.1.6:3000/products"); // Alterar URL antes de fazer deploy
    return products.find(({ productId }) => productId === getProductId());
  } catch (error) {
    console.error("Erro ao buscar dados do produto:", error);
  }
}

export { getProductId, fetchProductData };
