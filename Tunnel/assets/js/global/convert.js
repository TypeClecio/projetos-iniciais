/* Converte o dia
-----------------------------------------------------------------------------------------------------------------------------*/

function convertDay(day) {
  let chosen = "--";

  switch (day) {
    case "wednesday":
      chosen = "quarta";
      break;
    case "friday":
      chosen = "sexta";
      break;
    case "sunday":
      chosen = "domingo";
      break;
    default:
      chosen = "--";
      break;
  }

  return chosen;
}

/* Converte o departamento
-----------------------------------------------------------------------------------------------------------------------------*/

function convertDepartment(category) {
  let chosen = "--";

  switch (category) {
    case "child":
      chosen = "crianças";
      break;
    case "young":
      chosen = "jovens";
      break;
    case "madam":
      chosen = "senhoras";
      break;
    default:
      chosen = "--";
      break;
  }

  return chosen;
}

/* Converte o tipo
-----------------------------------------------------------------------------------------------------------------------------*/

function convertType(type) {
  let chosen = "--";

  switch (type) {
    case "music":
      chosen = "música";
      break;
    case "playback":
      chosen = "playback";
      break;
    default:
      chosen = "--";
      break;
  }

  return chosen;
}

export { convertDay, convertDepartment, convertType };
