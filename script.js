
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");

const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const telaInicial = document.querySelector(".tela-inicial");

const iniciarBtn = document.querySelector(".iniciar-btn");

const novamenteBtn = document.querySelector(".novamente-btn");

const perguntas = [

    {
        enunciado:
        "Assim que saiu da escola você se depara com uma nova tecnologia de IA. Qual o primeiro pensamento?",

        alternativas: [

            {
                texto: "Isso é assustador!",
                afirmacao: "No início ficou com medo do que essa tecnologia pode fazer."
            },

            {
                texto: "Isso é maravilhoso!",
                afirmacao: "Quis saber como usar IA no seu dia a dia."
            }

        ]
    },

    {
        enunciado:
        "A professora pede um trabalho sobre IA. O que você faz?",

        alternativas: [

            {
                texto: "Usar IA para pesquisar.",
                afirmacao: "Conseguiu utilizar IA para aprender mais rápido."
            },

            {
                texto: "Pesquisar sozinho.",
                afirmacao: "Preferiu confiar no próprio conhecimento."
            }

        ]
    },

    {
        enunciado:
        "No debate sobre IA e empregos, como você se posiciona?",

        alternativas: [

            {
                texto: "Tenho medo da perda de empregos.",
                afirmacao: "Passou a defender os trabalhadores."
            },

            {
                texto: "A IA cria novas oportunidades.",
                afirmacao: "Acredita na evolução junto da tecnologia."
            }

        ]
    }

];

let atual = 0;

let perguntaAtual;

let historiaFinal = "";

iniciarBtn.addEventListener("click", iniciaJogo);

novamenteBtn.addEventListener("click", reiniciaJogo);

function iniciaJogo(){

    telaInicial.style.display = "none";

    mostraPergunta();

}

function mostraPergunta(){

    if(atual >= perguntas.length){

        mostraResultado();

        return;
    }

    perguntaAtual = perguntas[atual];

    caixaPerguntas.textContent =
        perguntaAtual.enunciado;

    caixaAlternativas.textContent = "";

    mostraAlternativas();

}

function mostraAlternativas(){

    for(const alternativa of perguntaAtual.alternativas){

        const botaoAlternativas =
            document.createElement("button");

        botaoAlternativas.textContent =
            alternativa.texto;

        botaoAlternativas.addEventListener(
            "click",
            () => respostaSelecionada(alternativa)
        );

        caixaAlternativas.appendChild(
            botaoAlternativas
        );

    }

}

function respostaSelecionada(opcaoSelecionada){

    historiaFinal +=
        opcaoSelecionada.afirmacao + " ";

    atual++;

    mostraPergunta();

}

function mostraResultado(){

    caixaPerguntas.textContent = "Em 2049...";

    textoResultado.textContent = historiaFinal;

    caixaAlternativas.textContent = "";

    caixaResultado.classList.add("mostrar");

}

function reiniciaJogo(){

    atual = 0;

    historiaFinal = "";

    caixaResultado.classList.remove("mostrar");

    mostraPergunta();

}