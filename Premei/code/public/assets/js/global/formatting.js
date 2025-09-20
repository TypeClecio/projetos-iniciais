//*  Formata o número informado por parâmetro com um zero à esquerda, se necessário.
const formationWithLeadingZero = (value) => {
  return value >= 0 && value <= 9 ? "0" + value : value;
};

//*  Formata o número informado por parâmetro a converte-lo ao modelo moeda
const formatToCurrency = (value = 0, region = "pt-BR", currency = "BRL") => {
  return new Intl.NumberFormat(region, {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
  })
    .format(value)
    // .replace(/[^\d.,]/g, ""); // Está substituindo o cifrão por nada
};

export { formationWithLeadingZero, formatToCurrency };
