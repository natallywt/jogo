import { perguntas } from "./perguntas.js";
import { aleatorio, embaralhar } from "./aleatorio.js";
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const rotuloQuadro = document.querySelector(".rotulo-quadro");
const textoPergunta = document.querySelector(".texto-pergunta");
const marcadorPontos = document.querySelector(".marcador-pontos");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");
const tituloResultado = document.querySelector(".titulo-resultado");
const telaInicial = document.querySelector(".tela-inicial");
const botaoCaminhoA = document.querySelector(".caminho-a-btn");
const botaoCaminhoB = document.querySelector(".caminho-b-btn");
const botaoJogarNovamente = document.querySelector(".novamente-btn");
const botaoCreditos = document.querySelector(".creditos-btn");
const telaCreditos = document.querySelector(".tela-creditos");
const botaoVoltarInicio = document.querySelector(".voltar-inicio-btn");
let atual = 0;
let historiaFinal = "";
let pontuacao = 0;
const perguntasPontuadas = new Set();
const historicoPerguntas = [];
let faseDaPartida = "inicio";

botaoCaminhoA.addEventListener("click", () => iniciaJogo(0));
botaoCaminhoB.addEventListener("click", () => iniciaJogo(1));
botaoJogarNovamente.addEventListener("click", reiniciaJogo);
botaoCreditos.addEventListener("click", mostraCreditos);
botaoVoltarInicio.addEventListener("click", reiniciaJogo);

function iniciaJogo(indiceInicial) {
  reiniciaJogo();
  atual = indiceInicial;
  faseDaPartida = "jogando";
  historicoPerguntas.push(atual);

  telaInicial.style.display = "none";
  caixaPerguntas.style.display = "block";
  caixaAlternativas.style.display = "flex";
  mostraPergunta();
}

function reiniciaJogo() {
  atual = 0;
  historiaFinal = "";
  pontuacao = 0;
  perguntasPontuadas.clear();
  historicoPerguntas.length = 0;
  faseDaPartida = "inicio";

  rotuloQuadro.textContent = "";
  textoPergunta.textContent = "";
  marcadorPontos.textContent = "";
  caixaAlternativas.replaceChildren();
  tituloResultado.textContent = "";
  textoResultado.textContent = "";

  telaInicial.style.display = "grid";
  caixaPerguntas.style.display = "none";
  caixaAlternativas.style.display = "none";
  caixaResultado.style.display = "none";
  telaCreditos.style.display = "none";
  botaoCreditos.style.display = "none";
  botaoJogarNovamente.style.display = "inline-block";
}

function mostraPergunta() {
  const perguntaAtual = perguntas[atual];

  if (perguntaAtual.final === "conclusao") {
    mostraDesfecho(perguntaAtual.enunciado);
    return;
  }

  rotuloQuadro.textContent = `QUADRO ${String(historicoPerguntas.length).padStart(2, "0")}`;
  textoPergunta.textContent = perguntaAtual.enunciado;
  marcadorPontos.textContent = `PONTOS ${pontuacao}`;
  caixaAlternativas.replaceChildren();

  for (const alternativa of embaralhar(perguntaAtual.alternativas)) {
    const botao = document.createElement("button");
    botao.textContent = alternativa.texto;
    botao.disabled = alternativa.disponivel === false;
    botao.addEventListener("click", function () {
      respostaSelecionada(alternativa);
    });
    caixaAlternativas.appendChild(botao);
  }
}

function respostaSelecionada(opcaoSelecionada) {
  if (faseDaPartida !== "jogando") {
    return;
  }

  if (opcaoSelecionada.disponivel === false) {
    return;
  }

  if (opcaoSelecionada.tipo === "gameover") {
    registraEscolha(opcaoSelecionada);
    mostraGameOver(opcaoSelecionada.mensagem);
    return;
  }

  const destino = opcaoSelecionada.proxima;

  if (!Number.isInteger(destino) || perguntas[destino] === undefined) {
    console.error("Destino inválido:", destino);
    return;
  }

  const origem = perguntas[atual];
  const chegada = perguntas[destino];
  const mudouDeCaminho = origem.caminho !== chegada.caminho;

  if (
    mudouDeCaminho &&
    !["trocar", "voltar"].includes(opcaoSelecionada.tipo)
  ) {
    console.error("Mudança de caminho sem uma escolha de troca ou retorno.");
    return;
  }

  if (
    opcaoSelecionada.tipo === "trocar" &&
    (destino === atual ||
      !mudouDeCaminho ||
      chegada.final === "conclusao")
  ) {
    console.error("A troca deve levar a uma pergunta diferente no outro caminho.");
    return;
  }

  if (
    opcaoSelecionada.tipo === "voltar" &&
    (historicoPerguntas.length < 2 ||
      destino !== historicoPerguntas[historicoPerguntas.length - 2])
  ) {
    console.error("O retorno deve levar ao quadro anterior.");
    return;
  }

  registraEscolha(opcaoSelecionada);

  if (opcaoSelecionada.tipo === "voltar") {
    historicoPerguntas.pop();
  } else {
    historicoPerguntas.push(destino);
  }

  atual = destino;
  mostraPergunta();
}

function registraEscolha(opcaoSelecionada) {
  if (!perguntasPontuadas.has(atual)) {
    pontuacao += opcaoSelecionada.pontos;
    perguntasPontuadas.add(atual);
  }

  const afirmacao = aleatorio(opcaoSelecionada.afirmacao);
  historiaFinal += afirmacao + " ";
}

function mostraGameOver(mensagem) {
  faseDaPartida = "gameover";
  caixaPerguntas.style.display = "none";
  caixaAlternativas.replaceChildren();
  caixaAlternativas.style.display = "none";
  caixaResultado.style.display = "block";
  tituloResultado.textContent = "NÃO CONTRATADO(A)";
  textoResultado.textContent =
    "A entrevista termina antes do esperado. Desta vez, você não foi contratado(a).\n\n" +
    mensagem +
    `\n\nPontuação: ${pontuacao}/${perguntasPontuadas.size * 2}\n\nSuas escolhas nesta tentativa:\n` +
    historiaFinal;
  botaoJogarNovamente.textContent = "Refazer entrevista";
  botaoJogarNovamente.style.display = "inline-block";
  botaoCreditos.style.display = "none";
  telaCreditos.style.display = "none";
}

function mostraDesfecho(mensagem) {
  if (faseDaPartida !== "jogando" || perguntas[atual].final !== "conclusao") {
    return;
  }

  faseDaPartida = "resultado";
  caixaPerguntas.style.display = "none";
  caixaAlternativas.replaceChildren();
  caixaAlternativas.style.display = "none";
  caixaResultado.style.display = "block";
  const pontuacaoMaxima = perguntasPontuadas.size * 2;
  const pontuacaoMinima = Math.ceil(pontuacaoMaxima * 0.6);
  const contratada = pontuacao >= pontuacaoMinima;
  tituloResultado.textContent = contratada ? "VOCÊ FOI CONTRATADO(A)!" : "VOCÊ NÃO FOI CONTRATADO(A)";
  textoResultado.textContent =
    mensagem +
    "\n\n" +
    (contratada
      ? "A recrutadora sorri e estende a mão: “Queremos você na equipe! Você foi contratado(a).”"
      : `Você não foi contratado(a) porque não atingiu a pontuação mínima de 60%: precisava de ${pontuacaoMinima} pontos e fez ${pontuacao}. A recrutadora agradece pela conversa: “Desta vez, seguiremos com outra pessoa.”`) +
    `\n\nPontuação: ${pontuacao}/${pontuacaoMaxima}\n\nResumo da sua entrevista:\n` +
    historiaFinal;
  botaoJogarNovamente.textContent = "Refazer entrevista";
  botaoJogarNovamente.style.display = "inline-block";
  botaoCreditos.style.display = "inline-block";
  telaCreditos.style.display = "none";
}

function mostraCreditos() {
  if (faseDaPartida !== "resultado") {
    return;
  }

  faseDaPartida = "creditos";
  telaInicial.style.display = "none";
  caixaPerguntas.style.display = "none";
  caixaAlternativas.style.display = "none";
  caixaResultado.style.display = "none";
  telaCreditos.style.display = "block";
}

reiniciaJogo();