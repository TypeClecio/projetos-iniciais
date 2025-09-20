import { capturaDeDados, excluirDados, mostrarValores } from "./modificar.js";
import header from "./header.js";

window.addEventListener("DOMContentLoaded", () => {
  header();
  mostrarValores();
  capturaDeDados();
  excluirDados();
});
