import headerRoot from "../../global/components/header-root.js";

const header = () => {
  const information = {
    link: "/",
    breadcrumb: "Início > Bilhetes",
  };

  headerRoot(information);
};

export default header;
