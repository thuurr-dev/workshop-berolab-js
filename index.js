console.log("Hello, World!");

//variaveis: guarda valores na memoria RAM
//const -> padrão de mercado
//let
//var

//numerico -> number
//textual -> string ""
//booleano -> boolean

const HP = 100; 
const username = "thur";
const isUserAlive = true;

console.log(HP, username, isUserAlive);

//arrays e objetos -> estrutura de dados

//array = lista de valores -> []
const armas = [ "espada", "arco", "lança" ];

console.log(armas);

//objeto 
//const thur = {
//    username: "thur-dev",
//    armas: armas
//}

//outra maneira pegando variaveis ja criadas
const thur = {
    username,
    HP,
    isUserAlive,
    armas
}

console.log(thur);

//para acessar um valor dentro do objeto, usamos a notação de ponto
console.log(thur.username);

//e posso atribuir novos valores
thur.username = "arthur-dev";

//e posso dar um delete em alguma variavel
delete thur.armas;

//funções -> bloco de código que pode ser reutilizado

//factory
function fazerBolo(velas) {
    const leite = "01";
    const farinha = "02";
    const ovos = "03";
    const ingredientes = [leite, farinha, ovos];

    const bolo = {
        ingredientes,
        tempoParaAssar: 60,
        velas
    }

    return bolo;
}

//e para executar a função, basta chamar ela pelo nome
fazerBolo();

//posso guardar o resultado da função em uma variavel
const boloPronto = fazerBolo();

//injetar dados na função
//function fazerBolo2(velas) {}

//e injeta assim:
const boloPronto2 = fazerBolo(5); //5 velas

console.log(boloPronto);
console.log(boloPronto2);

//funções callback -> função passada como argumento para outra função
function fazerBolo2(velas, assarBolo) {
    const leite = "01";
    const farinha = "02";
    const ovos = "03";
    const ingredientes = [leite, farinha, ovos];

    const bolo = {
        ingredientes,
        tempoParaAssar: 60,
        velas
    }

    assarBolo(bolo);

    return bolo;
}

const boloPronto3 = fazerBolo2(5, function(bolo) {
    console.log("Assando o bolo...", bolo);
});

//condicionais
//fazer ou nao fazer algo baseado em uma proposição booleana
const estouComFome = false;

if (estouComFome) { //se estou com fome
    console.log("Vou comer");
} else {
    console.log("Não vou comer");
}

//laços de repetição -> repetir um bloco de código enquanto uma condição for verdadeira
for (qtdBolos = 0; qtdBolos < 5; qtdBolos++) {
    const boloTipoDois = fazerBolo(2);

    console.log("Agora eu tenho " + qtdBolos + " bolos");
    console.log(boloTipoDois);
}