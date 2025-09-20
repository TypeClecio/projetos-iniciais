import { manipulateBySelector } from "../../global/elements.js";
import { settings } from "../../global/standards.js";

const header = () => {
  return render();
};

const render = () => {
  const raffleName = settings?.raffleName || "Título da rifa";

  manipulateBySelector("#information-raffle p", {
    content: raffleName,
  });
};

export default header;
