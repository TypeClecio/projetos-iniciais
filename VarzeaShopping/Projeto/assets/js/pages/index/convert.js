const categories = {
  computing: "informática",
  fashion: "moda",
  construction: "construção",
};

const convertCategory = (item) => categories[item] ?? "";

export { convertCategory };
