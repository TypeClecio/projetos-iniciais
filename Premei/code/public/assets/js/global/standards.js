import { getLocalData } from "./data.js";

const standard = {
  ticketPrice: 5,
  numberOfTickets: 100,
  raffleName: "Título da rifa",
};

const settings = getLocalData("settings") || standard;

export { settings };
