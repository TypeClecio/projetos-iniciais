import { fetchStoreData } from "./request.js";

// const storeData = ;

async function filteredStores() {
  const stores = await fetchStoreData();
  if (!stores) return;

  const categories = [...new Set(stores.map(({ category }) => category))];
  const storesByCategory = {};

  categories.forEach((category) => {
    storesByCategory[category] = stores.filter((item) => {
      return item.category === category;
    });
  });

  return storesByCategory;
}

export { filteredStores };
