// ============================
// VARIÁVEIS GERAIS
// ============================


let cena = 1;


// pontuação das dicas do caso 1
let dicasUsadas = 0;
let dicasAbertas = [];


// controle de qual caso abrir
let proximoCasoAtual = 2;




// ============================
// NOVA INVESTIGAÇÃO
// BOTÃO INICIAL
// ============================


function novaInvestigacao(){


// tira qualquer janela perdida

let caixa=document.getElementById("janelaJogo");


if(caixa){

caixa.remove();

}



// fecha tela inicial

document.getElementById("telaInicial").style.display="none";



// abre cadastro da equipe

document.getElementById("cadastro").style.display="flex";



}

// ============================
// CADASTRAR EQUIPE
// ============================


function liberarArquivos(){


let nome = document.getElementById("nomeEquipe").value;


let turma = document.getElementById("turma").value;



let equipe={


nome:nome,


turma:turma,


pontos:0


};



localStorage.setItem(

"equipeAtual",

JSON.stringify(equipe)

);



document.getElementById("cadastro").style.display="none";


iniciarHistoria();



}









// ============================
// HISTÓRIA ANIMADA
// ============================


function iniciarHistoria(){



document.getElementById("historia").style.display="block";



let tela = document.getElementById("historia");



tela.style.backgroundImage="url('imagem1.png')";



setTimeout(()=>{


cena=2;


trocarCena();



},12000);



}







function trocarCena(){



let tela=document.getElementById("historia");



tela.style.opacity=0;




setTimeout(()=>{



if(cena==2){


tela.style.backgroundImage="url('imagem2.png')";


}



if(cena==3){


tela.style.backgroundImage="url('imagem3.png')";


document.getElementById("botaoInvisivel").style.display="block";


}




tela.style.opacity=1;




if(cena<3){



setTimeout(()=>{


cena++;


trocarCena();



},12000);



}



},1500);



}









// ============================
// FINAL DA HISTÓRIA
// ============================


function escolherCaso(){



let equipe = JSON.parse(

localStorage.getItem("equipeAtual")

);



document.getElementById("textoEquipe").innerHTML=


"🕵️ Estão preparados, equipe <b>" +

equipe.nome +

"</b>?<br><br>Vamos aos casos!";




document.getElementById("avisoEquipe").style.display="block";



}








// ============================
// ABRIR CASO 1
// ============================


function abrirCaso1(){



document.getElementById("avisoEquipe").style.display="none";


document.getElementById("historia").style.display="none";


document.getElementById("caso1").style.display="block";



}








// ============================
// ABRIR FOLHA 1
// ============================


function abrirFolha1(){



document.getElementById("caso1").style.display="none";


document.getElementById("folha1").style.display="block";



}










// ============================
// DICAS DO CASO 1
// ============================


let dicas=[


"O primeiro registro encontrado possui 1 elemento.",


"Os primeiros valores encontrados foram:<br><br>1, 4, 9, 16, 25...",


"Está relacionado com uma figura geométrica.",


"Pode representar uma medida de área.",


"Os registros podem ser organizados formando quadrados.<br><img src='quadrados.jpg' class='imagemDica'>",


"Para passar de uma figura para a próxima, novos elementos são acrescentados ao redor da figura anterior.",


"A quantidade acrescentada segue uma sequência de números ímpares.",


"A quantidade acrescentada na etapa n pode ser representada por:<br><br>2n + 1",


"Cada termo pode ser escrito como uma potência.",


"A expressão geral depende apenas da posição n."


];



function abrirDica(numero){



// não deixa repetir dica

if(dicasAbertas.includes(numero)){


return;


}





dicasAbertas.push(numero);




document.getElementById("listaDicas").innerHTML +=


"<li>"+ dicas[numero] +"</li>";





dicasUsadas++;





document.getElementById("pontuacao").innerHTML =


"Pontuação: " + (11-dicasUsadas);






let botoes = document.querySelectorAll(

"#menuDicas button"

);




botoes[numero].style.background="black";


botoes[numero].style.color="white";


botoes[numero].disabled=true;


if(dicasUsadas==10){


setTimeout(()=>{


mostrarPerguntaFinal();


},800);


}

}










// ============================
// VERIFICAR RESPOSTA
// ============================


function verificarResposta(){



let resp =

document.getElementById("resposta").value;



resp = resp.replace(/\s/g,"").toLowerCase();





// ACERTOU

if(

resp=="n^2" ||

resp=="n²" ||

resp=="nxn" ||

resp=="n.n" ||

resp=="an=n^2" ||

resp=="a_n=n^2"

){



let equipe = JSON.parse(

localStorage.getItem("equipeAtual")

);



let pontosCaso = 11-dicasUsadas;



equipe.pontos += pontosCaso;



localStorage.setItem(

"equipeAtual",

JSON.stringify(equipe)

);




mostrarMensagem(

"🎉 Parabéns, investigadores!",

"Temos um padrão!<br><br>"+

"Equipe <b>"+equipe.nome+"</b><br>"+
"ganhou <b>"+pontosCaso+"</b> pontos neste caso.",

"VALIDAR PRIMEIRA EVIDÊNCIA",

"clicarMensagem()"

);


}





// ERROU MAS TEM DICAS

else if(dicasUsadas<10){



mostrarMensagem(


"🕵️ Continue investigando",

"O padrão ainda não foi encontrado.<br><br>"+
"Pegue outra evidência!",

"OK",

"this.parentElement.remove()"


);



}





// ERROU NO FINAL

else{



mostrarMensagem(


"📂 Caso encerrado",


"Não existem mais evidências disponíveis.<br><br>"+


"O padrão correto era:<br><br>"+


"<b>aₙ = n²</b><br><br>"+


"Pois cada termo representa um número multiplicado por ele mesmo:<br>"+


"1²=1, 2²=4, 3²=9, 4²=16...",



"VALIDAR PRIMEIRA EVIDÊNCIA",

"acaoMensagem()"

);



}

}

// ============================
// BOTÃO VALIDAR PRIMEIRA EVIDÊNCIA
// ABRE O CASO BASE
// ============================


function acaoMensagem(){


// remove a janela da mensagem

let caixa = document.getElementById("janelaJogo");


if(caixa){

caixa.remove();

}



// fecha folha das pistas

document.getElementById("folha1").style.display="none";



// abre validação do caso base

document.getElementById("casoBase").style.display="block";


}

function abrirCasoBase(){


document.getElementById("folha1").style.display="none";


document.getElementById("casoBase").style.display="block";


}
function responderCasoBase(resposta){


if(resposta){


let caixa = document.createElement("div");

caixa.id="janelaJogo";

caixa.innerHTML=

"<h1>🔎 Evidência confirmada!</h1>"+

"<p>"+
"Parabéns, investigadores!<br><br>"+
"O caso base foi validado.<br>"+
"A fórmula funciona para n = 1.<br><br>"+
"Agora vamos para o desafio final:<br>"+
"<b>Passo Indutivo</b>"+
"</p>"+

"<button onclick='abrirPassoIndutivo()'>"+
"CONTINUAR INVESTIGAÇÃO"+
"</button>";


document.body.appendChild(caixa);


}


else{


let caixa = document.createElement("div");

caixa.id="janelaJogo";

caixa.innerHTML=

"<h1>⚠️ Revise sua análise</h1>"+

"<p>"+
"Observe:<br><br>"+
"aₙ = n²<br>"+
"a₁ = 1²<br>"+
"a₁ = 1<br><br>"+
"Como o primeiro registro possui 1 elemento,<br>"+
"o Caso Base foi confirmado."+
"</p>"+

"<button onclick='abrirPassoIndutivo()'>"+
"ENTENDI"+
"</button>";


document.body.appendChild(caixa);


}


}function clicarMensagem(){

let caixa = document.getElementById("janelaJogo");

if(caixa){
caixa.remove();
}


document.getElementById("folha1").style.display="none";

document.getElementById("casoBase").style.display="block";


}
let dicaInducaoUsada=false;


function mostrarDicaInducao(){


if(dicaInducaoUsada){
return;
}


dicaInducaoUsada=true;


// tira 1 ponto da equipe

let equipe = JSON.parse(
localStorage.getItem("equipeAtual")
);


equipe.pontos = equipe.pontos - 1;


localStorage.setItem(
"equipeAtual",
JSON.stringify(equipe)
);



// cria janela da dica

let caixa = document.createElement("div");


caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>🔍 Dica do Investigador</h1>"+

"<p>"+

"Para achar o próximo termo basta somar "+
"<b>2n + 1</b> ao termo anterior.<br><br>"+

"Ou seja:<br><br>"+

"<b>aₙ₊₁ = aₙ + 2n + 1</b><br><br>"+

"E você já sabe quem é:<br><br>"+

"<b>aₙ</b> 😉<br><br>"+

"⚠️ A equipe perdeu 1 ponto.<br>"+

"Pontuação atual: "+equipe.pontos+

"</p>"+


"<button onclick='this.parentElement.remove()'>"+
"CONTINUAR INVESTIGAÇÃO"+
"</button>";


document.body.appendChild(caixa);



document.getElementById("btnDicaInducao").innerHTML=
"🔒 Dica usada";


document.getElementById("btnDicaInducao").disabled=true;


}
// ============================
// ABRIR PASSO INDUTIVO CASO 1
// ============================


function abrirPassoIndutivo(){


let caixa = document.getElementById("janelaJogo");


if(caixa){

caixa.remove();

}


document.getElementById("casoBase").style.display="none";


document.getElementById("passoIndutivo").style.display="block";


}







// ============================
// FINALIZAR CASO 1
// ABRE PISTA SECRETA
// ============================


function finalizarCaso(){


document.getElementById("passoIndutivo").style.display="none";


abrirBonus();


}


function encerrarJogo(){


let equipe = JSON.parse(
localStorage.getItem("equipeAtual")
);


let caixa=document.createElement("div");


caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>🏆 Investigação encerrada!</h1>"+

"<p>"+

"Equipe: <b>"+equipe.nome+"</b><br><br>"+

"Pontuação final:<br><br>"+

"<b>"+equipe.pontos+" pontos</b><br><br>"+

"Informe sua pontuação ao professor para o ranking."

+"</p>"+


"<button onclick='fecharJogo()'>"+
"FECHAR"+
"</button>";


document.body.appendChild(caixa);


}



function fecharJogo(){


// fecha mensagem final

let caixa = document.getElementById("janelaJogo");


if(caixa){
caixa.remove();
}


// limpa dados salvos da equipe

localStorage.removeItem("equipeAtual");


// zera variáveis do jogo

cena = 1;

dicasUsadas = 0;

dicasAbertas = [];

dicaInducaoUsada = false;


// limpa campos

document.getElementById("nomeEquipe").value="";

document.getElementById("turma").value="";

document.getElementById("resposta").value="";


// esconde todas as telas

document.getElementById("fimCaso").style.display="none";

document.getElementById("cadastro").style.display="none";

document.getElementById("historia").style.display="none";

document.getElementById("caso1").style.display="none";

document.getElementById("folha1").style.display="none";

document.getElementById("casoBase").style.display="none";

document.getElementById("passoIndutivo").style.display="none";


// volta capa inicial

document.getElementById("telaInicial").style.display="block";


}
// ============================
// DICAS DO CASO 2
// ============================


let dicasCaso2=[

"Os termos começam no número <b>3</b>.",

"A sequência crescente. O terceiro termo é 9.",

"A diferença entre um termo e o próximo é sempre igual.",

"A diferença entre dois termos consecutivos é 3;"
,

"Todos os termos encontrados são divisíveis por 3.",

"A sequência é formada pelos múltiplos de um mesmo número.",

"Os primeiros registros encontrados foram:<br><br><b>3, 6, 9, 12, 15...</b>",

"Esse tipo de sequência é uma <b>progressão aritmética</b>.",

"O termo geral é um múltiplo de 3.",

"A expressão geral envolve multiplicar a posição <b>n</b> por um número fixo."

];


let dicasUsadas2=0;
let dicasAbertas2=[];


function abrirDicaCaso2(numero){


if(dicasAbertas2.includes(numero)){
return;
}


dicasAbertas2.push(numero);


document.getElementById("listaDicas2").innerHTML +=

"<li>"+dicasCaso2[numero]+"</li>";


dicasUsadas2++;


document.getElementById("pontuacao2").innerHTML =

"Pontuação: "+(11-dicasUsadas2);



let botoes=document.querySelectorAll("#menuDicas2 button");


botoes[numero].style.background="black";
botoes[numero].style.color="white";
botoes[numero].disabled=true;


}



// ============================
// RESPOSTA CASO 2
// ============================


function verificarRespostaCaso2(){


let resp=document.getElementById("resposta2").value;


resp=resp.replace(/\s/g,"").toLowerCase();



if(
resp=="3n" ||
resp=="3*n" ||
resp=="3.n" ||
resp=="an=3n" ||
resp=="a_n=3n"
){


let equipe=JSON.parse(
localStorage.getItem("equipeAtual")
);


let pontosCaso=11-dicasUsadas2;


equipe.pontos += pontosCaso;


localStorage.setItem(
"equipeAtual",
JSON.stringify(equipe)
);



mostrarMensagem(

"🎉 Parabéns, investigadores!",

"Temos outro padrão!<br><br>"+
"Vocês descobriram:<br><br>"+
"<b>aₙ = 3n</b><br><br>"+
"Ganharam "+pontosCaso+" pontos.",

"VALIDAR PRIMEIRA EVIDÊNCIA",

"abrirCasoBase2()"

);


}


else if(dicasUsadas2 < 10){


mostrarMensagem(


"🕵️ Continue investigando",


"O padrão ainda não foi encontrado.<br><br>"+
"Pegue outra evidência!",


"OK",


"this.parentElement.remove()"


);


}


// ERROU NO FINAL

else{


mostrarMensagem(


"📂 Caso encerrado",


"Não existem mais evidências disponíveis.<br><br>"+


"O padrão correto era:<br><br>"+


"<b>aₙ = 3n</b><br><br>"+


"Cada termo corresponde ao triplo da posição:<br>"+


"1 → 3<br>"+
"2 → 6<br>"+
"3 → 9<br>"+
"4 → 12...",


"VALIDAR PRIMEIRA EVIDÊNCIA",


"abrirCasoBase2()"


);


}

}




function mostrarMensagem(titulo,texto,botao,acao){


let caixa = document.createElement("div");

caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>"+titulo+"</h1>"+

"<p>"+texto+"</p>"+

"<button onclick='"+acao+"'>"+
botao+
"</button>";


document.body.appendChild(caixa);


}




function abrirCasoBase2(){


let caixa=document.getElementById("janelaJogo");


if(caixa){
caixa.remove();
}


document.getElementById("folha2").style.display="none";


document.getElementById("casoBase2").style.display="block";


}

// ============================
// ABRIR FOLHA CASO 2
// ============================

function abrirFolha2(){


document.getElementById("caso2").style.display="none";


document.getElementById("folha2").style.display="block";


}


// ============================
// CASO BASE 2
// ============================


function responderCasoBase2(resposta){


let caixa=document.createElement("div");


caixa.id="janelaJogo";



if(resposta){


caixa.innerHTML=

"<h1>🔎 Evidência confirmada!</h1>"+

"<p>"+
"Para n=1:<br><br>"+
"a₁ = 3·1<br>"+
"a₁ = 3<br><br>"+
"O caso base foi confirmado!"
+"</p>"+

"<button onclick='abrirPassoIndutivo2()'>CONTINUAR</button>";



}else{


caixa.innerHTML=

"<h1>⚠️ Investigação corrigida</h1>"+

"<p>"+
"A primeira evidencia mostra 3 elementos.<br><br>"+
"Como a1 = 3 * 1 = 3,<br>"+
"o caso base era verdadeiro."
+"</p>"+

"<button onclick='abrirPassoIndutivo2()'>ENTENDI</button>";


}


document.body.appendChild(caixa);


}// ============================
// DICA PASSO INDUTIVO CASO 2
// ============================


let dicaInducao2Usada=false;


function mostrarDicaInducao2(){


if(dicaInducao2Usada){
return;
}


dicaInducao2Usada=true;


// pega equipe

let equipe = JSON.parse(
localStorage.getItem("equipeAtual")
);


// perde 1 ponto

equipe.pontos -= 1;


localStorage.setItem(
"equipeAtual",
JSON.stringify(equipe)
);


// abre janela

let caixa=document.createElement("div");


caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>🔍 Dica do Investigador</h1>"+

"<p>"+

"Para achar o próximo termo é só somar <b>3</b>.<br><br>"+

"Tente colocar o <b>3</b> em evidência e veja o que acontece!<br><br>"+

"⚠️ A equipe perdeu 1 ponto.<br><br>"+

"Pontuação atual: <b>"+equipe.pontos+"</b>"

+"</p>"+


"<button onclick='this.parentElement.remove()'>"+
"CONTINUAR INVESTIGAÇÃO"+
"</button>";


document.body.appendChild(caixa);


// trava botão

document.getElementById("btnDicaInducao2").innerHTML=
"🔒 Dica usada";


document.getElementById("btnDicaInducao2").disabled=true;


}



function abrirPassoIndutivo2(){


let caixa=document.getElementById("janelaJogo");


if(caixa){
caixa.remove();
}


document.getElementById("casoBase2").style.display="none";


document.getElementById("passoIndutivo2").style.display="block";


}
// ============================
// FINALIZAR CASO 2
// ============================


function finalizarCaso2(){


document.getElementById("passoIndutivo2").style.display="none";


document.getElementById("relatorio2").style.display="block";


}
// ============================
// ABRIR CASO 3
// ============================


function abrirCaso3(){


document.getElementById("fimCaso").style.display="none";


document.getElementById("caso3").style.display="block";


}



function abrirFolha3(){


document.getElementById("caso3").style.display="none";


document.getElementById("folha3").style.display="block";


}



// ============================
// DICAS DO CASO 3
// ============================


let dicasCaso3=[

"Termos encontrados:<br><br><b>2, 4, 8, 16...</b>",

"A sequência apresenta um crescimento rápido.",

"Cada termo é o dobro do termo anterior.",

"O próximo termo não é encontrado usando soma.",

"O padrão envolve uma multiplicação repetida.",

"Esse tipo de sequência forma uma progressão geométrica.",

"A razão dessa sequência é <b>2</b>.",

"O termo pode ser escrito como uma potência.",

"A base da potência permanece fixa.",

"O expoente depende da posição <b>n</b>."

];


let dicasUsadas3=0;

let dicasAbertas3=[];



function abrirDicaCaso3(numero){


if(dicasAbertas3.includes(numero)){
return;
}


dicasAbertas3.push(numero);


document.getElementById("listaDicas3").innerHTML +=

"<li>"+dicasCaso3[numero]+"</li>";



dicasUsadas3++;


document.getElementById("pontuacao3").innerHTML=

"Pontuação: "+(11-dicasUsadas3);



let botoes=document.querySelectorAll(

"#menuDicas3 button"

);


botoes[numero].style.background="black";

botoes[numero].style.color="white";

botoes[numero].disabled=true;


}



// ============================
// VERIFICAR RESPOSTA CASO 3
// ============================


function verificarRespostaCaso3(){


let resp=document.getElementById("resposta3").value;


resp=resp.replace(/\s/g,"").toLowerCase();



if(

resp=="2^n" ||

resp=="2ⁿ" ||

resp=="2**n" ||

resp=="an=2^n" ||

resp=="a_n=2^n"

){



let equipe=JSON.parse(

localStorage.getItem("equipeAtual")

);



let pontosCaso=11-dicasUsadas3;



equipe.pontos += pontosCaso;



localStorage.setItem(

"equipeAtual",

JSON.stringify(equipe)

);



mensagemCaso3(

"🎉 Parabéns, investigadores!",

"Vocês descobriram:<br><br>"+

"<b>aₙ = 2ⁿ</b><br><br>"+

"Ganharam "+pontosCaso+" pontos.",

"VALIDAR CASO BASE"

);



}



else if(dicasUsadas3<10){


mensagemErroCaso3();


}



else{


mensagemCaso3(

"📂 Caso encerrado",

"A resposta correta era:<br><br>"+

"<b>aₙ = 2ⁿ</b><br><br>"+

"Cada termo é uma potência de base 2.",

"VALIDAR CASO BASE"

);


}


}





function mensagemErroCaso3(){


let caixa=document.createElement("div");


caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>🕵️ Continue investigando</h1>"+

"<p>O padrão ainda não apareceu.<br><br>"+
"Pegue outra evidência.</p>"+


"<button onclick='this.parentElement.remove()'>OK</button>";



document.body.appendChild(caixa);


}





function mensagemCaso3(titulo,texto,botao){


let caixa=document.createElement("div");


caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>"+titulo+"</h1>"+

"<p>"+texto+"</p>"+


"<button onclick='abrirCasoBase3()'>"+

botao+

"</button>";



document.body.appendChild(caixa);


}





// ============================
// CASO BASE + PASSO INDUTIVO 3
// ============================


function abrirCasoBase3(){


let caixa=document.getElementById("janelaJogo");


if(caixa){
caixa.remove();
}


document.getElementById("folha3").style.display="none";


document.getElementById("casoBase3").style.display="block";


}



// dica final


let dicaInducao3Usada=false;



function mostrarDicaInducao3(){


if(dicaInducao3Usada){
return;
}


dicaInducao3Usada=true;



let equipe=JSON.parse(

localStorage.getItem("equipeAtual")

);


equipe.pontos--;



localStorage.setItem(

"equipeAtual",

JSON.stringify(equipe)

);



let caixa=document.createElement("div");


caixa.id="janelaJogo";


caixa.innerHTML=

"<h1>🔍 Dica do investigador</h1>"+

"<p>"+

"Para achar o termo aₙ₊₁ é só pegar o termo aₙ "+
"e multiplicar por <b>2</b>.<br><br>"+

"Vocês perderam 1 ponto.<br><br>"+

"Pontuação atual: "+equipe.pontos+

"</p>"+


"<button onclick='this.parentElement.remove()'>CONTINUAR</button>";



document.body.appendChild(caixa);



document.getElementById("btnDicaInducao3").innerHTML=

"🔒 Dica usada";


document.getElementById("btnDicaInducao3").disabled=true;


}




// ============================
// FINALIZAR CASO 3
// ============================


function finalizarCaso3(){


proximoCasoAtual=4;


document.getElementById("casoBase3").style.display="none";


document.getElementById("fimCaso").style.display="flex";


}// ============================
// CONTROLE PRÓXIMO CASO
// ============================


function abrirProximoCaso(){


if(proximoCasoAtual==2){

abrirCaso2();

}


if(proximoCasoAtual==3){

abrirCaso3();

}


if(proximoCasoAtual==4){

abrirCaso4();

}


}
// ============================
// VIDEO PISTA SECRETA
// ============================


let cenaBonus = 1;


function abrirBonus(){


let bonus = document.getElementById("bonus");


// abre a tela do vídeo

bonus.style.display = "block";


// garante que os botões começam escondidos

document.getElementById("botoesBonus").style.display = "none";


// sempre começa pela primeira imagem

cenaBonus = 1;


// inicia animação

trocarCenaBonus();


}





function trocarCenaBonus(){


let bonus = document.getElementById("bonus");


// efeito de troca de imagem

bonus.classList.remove("fadeBonus");


void bonus.offsetWidth;


bonus.classList.add("fadeBonus");



// coloca a imagem atual

bonus.style.backgroundImage =

"url('bonus" + cenaBonus + ".png')";




// enquanto não chegou na última imagem

if(cenaBonus < 3){


cenaBonus++;



setTimeout(()=>{


trocarCenaBonus();


},3000);



}



// chegou no bonus3

else{



setTimeout(()=>{


// libera os botões somente agora

document.getElementById("botoesBonus").style.display = "flex";



},800);



}


}


// ============================
// BOTÃO INVESTIGAR BONUS
// ABRE DESAFIO BONUS 4
// ============================


function investigarBonus(){


// fecha tela da pista secreta

document.getElementById("bonus").style.display="none";


// esconde botões

document.getElementById("botoesBonus").style.display="none";


// abre próxima página bonus4

let bonus4=document.getElementById("bonus4");


bonus4.style.display="block";


bonus4.style.backgroundImage="url('bonus4.png')";


}





// ============================
// BOTÃO ARQUIVAR BONUS
// VAI PARA ESCOLHA FINAL
// ============================


function arquivarBonus(){


document.getElementById("bonus").style.display="none";


document.getElementById("botoesBonus").style.display="none";


let relatorio = document.getElementById("relatorio1a");


relatorio.style.display="block";


}
// ============================
// ABRIR BONUS 5
// ABRE AS PERGUNTAS SECRETAS
// ============================


function abrirBonus5(){


// fecha o documento secreto

document.getElementById("bonus4").style.display="none";


// abre a página das perguntas

let tela=document.getElementById("bonus5");


tela.style.display="block";


tela.style.backgroundImage="url('bonus5.png')";


}
// ============================
// BONUS 5 - PERGUNTAS SECRETAS
// ============================


let perguntasRespondidas=0;



function responderBonus(numero,correto){


let equipe=JSON.parse(
localStorage.getItem("equipeAtual")
);



if(correto){


equipe.pontos +=1;


localStorage.setItem(
"equipeAtual",
JSON.stringify(equipe)
);


document.getElementById("retorno"+numero).innerHTML=
"✅ Evidência confirmada! +1 ponto";


}else{


let respostas=[

"",
"A resposta correta era: Número de diagonais do polígono.",

"A resposta correta era n = 3, pois um polígono começa com 3 lados.",

"A indução mostra que se vale para n, também vale para n+1."

];


document.getElementById("retorno"+numero).innerHTML=

"❌ Investigação corrigida<br>"+respostas[numero];


}




let botoes=document.querySelectorAll(

"#questao"+numero+" button"

);


botoes.forEach(botao=>{

botao.disabled=true;

});



perguntasRespondidas++;



if(perguntasRespondidas==3){


document.getElementById("finalBonus").style.display="block";


}



}





function fecharBonus(){


document.getElementById("bonus5").style.display="none";


document.getElementById("relatorio1b").style.display="block";


}
// ============================
// RELATÓRIO CASO 1 → CASO 2
// ============================

function abrirFimCaso(){


document.getElementById("relatorio1a").style.display="none";

document.getElementById("relatorio1b").style.display="none";


// abre diretamente o caso 2

document.getElementById("caso2").style.display="block";


}
// ============================
// VIDEO FINAL
// ============================

let tentativasSenha=0;


function iniciarVideoFinal(){


document.getElementById("relatorio2").style.display="none";


let video=document.getElementById("videoHistoria");

video.style.display="block";
video.style.opacity=1;


video.style.backgroundImage="url('video1.png')";



setTimeout(()=>{


video.style.backgroundImage="url('video2.png')";


},3000);



setTimeout(()=>{


video.style.backgroundImage="url('video3.png')";


document.getElementById("areaSenhaFinal").style.display="block";


},6000);


}






function testarSenhaFinal(){


let senha=document.getElementById("senhaFinal").value;


if(senha=="370"){


document.getElementById("videoHistoria").style.display="none";


document.getElementById("poligonos").style.display="block";


}


else{


tentativasSenha++;


if(tentativasSenha<2){


document.getElementById("erroSenhaFinal").innerHTML=

"❌ Código incorreto. Última tentativa disponível.";


}


else{


document.getElementById("videoHistoria").style.display="none";


document.getElementById("falhou1").style.display="block";


}


}


}
// ============================
// RESETAR JOGO
// ============================

function resetarJogo(){


location.reload();


}
// ============================
// POLÍGONOS FINAL
// ============================


function errarPoligono(){


document.getElementById("poligonos").style.display="none";


document.getElementById("falhou2").style.display="block";


}





function acertarPoligono(){


document.getElementById("poligonos").style.display="none";


let video=document.getElementById("videoRevelacao");


video.style.backgroundImage="url('video4.png')";


video.style.display="block";


cenaFinal=4;


}




let cenaFinal=4;



function passarVideoRevelacao(){


let video=document.getElementById("videoRevelacao");



if(cenaFinal==4){


video.style.backgroundImage="url('video5.png')";

cenaFinal=5;


}


else if(cenaFinal==5){


video.style.backgroundImage="url('video6.png')";

cenaFinal=6;


}



else{


video.style.display="none";


abrirFinal();


}


}




function abrirFinal(){


document.getElementById("fimJogo").style.display="block";


let equipe=JSON.parse(localStorage.getItem("equipeAtual"));


document.getElementById("nomeFinal").innerHTML=
equipe.nome;


document.getElementById("pontosFinal").innerHTML=
equipe.pontos + " pontos";


}
// ============================
// FECHAR JOGO
// ============================

function fecharJogo(){


window.close();


}