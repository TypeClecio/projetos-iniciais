import { fetchProductData, getProductId } from "./request.js";
import { noProduct, renderAll } from "./render.js";
import { unload } from "./unload.js";

const productData = fetchProductData();
let page; // Arranjar uma forma de melhorar isso

window.addEventListener("load", async () => {
  const data = await productData;
  if (!data) return noProduct();
  
  page = data.page;
  renderAll(data);
});

window.addEventListener("beforeunload", () => { unload(page) });

export { page };
