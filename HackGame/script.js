let fases = [

    {
        pergunta: "Decifre: KHOOR",
        resposta: "HELLO"
    },

    {
        pergunta: "Quanto é 20% de 300?",
        resposta: "60"
    },

    {
        pergunta: "Qual é a raiz quadrada de 144?",
        resposta: "12"
    }

]

let faseAtual = 0

mostrarFase()

function mostrarFase(){

    document.getElementById("pergunta")
    .innerHTML = fases[faseAtual].pergunta

    document.getElementById("fase")
    .innerHTML = "FASE " + (faseAtual + 1)

}

function verificar(){

    let respostaJogador =
    document.getElementById("resposta").value

    respostaJogador =
    respostaJogador.toUpperCase()

    let respostaCorreta =
    fases[faseAtual].resposta

    if(respostaJogador == respostaCorreta){

        document.getElementById("resultado")
        .innerHTML = "ACESSO LIBERADO"

        faseAtual++

        if(faseAtual < fases.length){

            mostrarFase()

            document.getElementById("resposta").value = ""

        }

else{

    window.location.href = "vitoria.html"

}

        

    }

    else  {

        document.getElementById("resultado")
        .innerHTML = "ACESSO NEGADO"

    }
}


