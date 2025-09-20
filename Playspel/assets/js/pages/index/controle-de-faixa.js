/* ==> BARRA DE FERRAMENTAS PARA O CONTROLE DA FAIXA ATUAL
---------------------------------------------------------------------------------------------------------------------------- */

const video = (() => {
  const midia = document.querySelector("#midia-atual");

  return midia;
})();

export function controleDeFaixa() {
  // Captura de elementos
  const tocar = document.querySelector("#toca-faixa");
  const pausar = document.querySelector("#pausa-faixa");
  const reiniciar = document.querySelector("#reinicia-faixa");
  const proxima = document.querySelector("#proxima-faixa");

  const mostruarioDoTempo = document.querySelector("#tempo-de-execucao");

  const elemento = { tocar, pausar, reiniciar, proxima };

  minutosDeExecucao(mostruarioDoTempo);
  eventos(elemento);
}

function eventos(elemento) {
  // Ouvinte de elementos
  elemento.tocar.addEventListener("click", tocar);

  elemento.pausar.addEventListener("click", pausar);

  elemento.reiniciar.addEventListener("click", reiniciar);

  elemento.proxima.addEventListener("click", proxima);

  //video.addEventListener("timeupdate", midiaAtualizada); Próxima etapa
}

function minutosDeExecucao(mostruarioDoTempo) {
  // Mostra no visor o tempo total do vídeo
  const duracaoDoVideo = video.duration;
  const horasEmSegundos = 3600;
  const minutoEmSegundos = 60;

  // Repartição
  let horas = parseInt(duracaoDoVideo / horasEmSegundos);
  let minutos = parseInt((duracaoDoVideo % horasEmSegundos) / minutoEmSegundos);
  let segundos = parseInt(duracaoDoVideo % minutoEmSegundos);

  // Mascara
  minutos = minutos < 10 ? "0" + minutos : minutos;
  segundos = segundos < 10 ? "0" + segundos : segundos;

  const visor = horas + ":" + minutos + ":" + segundos;

  mostruarioDoTempo.textContent = visor;
}

function tocar() {
  // Despausar
  video.play();
}

function pausar() {
  // Pausar
  video.pause();
}

function reiniciar() {
  // Reiniciar
  video.currentTime = 0;
}

function proxima() {
  // Próxima música
  video.muted;
}

function midiaAtualizada() {
  
}

// Obter a referência do elemento vídeo e da barra de progresso
var meuVideo = document.getElementById("midia-atual");
var barraDeProgresso = document.getElementById("linha-do-tempo");
var barraDoFundo = document.getElementById("linha-de-fundo");

// Adiciona um ouvinte de evento para o clique na barra de progresso
barraDoFundo.addEventListener("click", (e) => {
  // Otem a largura total da barra de progresso
  var larguraTotal = barraDoFundo.offsetWidth;

  // Calcula a posição do clique em relação à  barra de progresso
  var posicaoClique = e.clientX - barraDeProgresso.getBoundingClientRect().left;

  // Calcula a porcentagem clicada
  var porcentagemClique = (posicaoClique / larguraTotal) * 100;

  // Calcula o tempo correspondente no video
  var duracaoTotal = meuVideo.duration;
  var tempoClicado = (porcentagemClique * duracaoTotal) / 100;

  // Define o tempo do video para a posição clicada
  meuVideo.currentTime = tempoClicado;
});

// Adiciona um ouvinte de evento para atualizar a barra de progresso durante a reprodução
meuVideo.addEventListener("timeupdate", function () {
  // Calcula a porcentagem de progresso
  var porcentagemProgresso = (meuVideo.currentTime / meuVideo.duration) * 100;

  // Atualiza a largura da barra de progresso
  barraDeProgresso.style.width = porcentagemProgresso + "%";
});
