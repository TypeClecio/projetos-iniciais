import { filteredStores } from "./filter.js";
import { noStore, renderAll } from "./render.js";

window.addEventListener("load", async () => {
  const stores = await filteredStores();
  if (!stores) return noStore();

  renderAll(stores);
});
