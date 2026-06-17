//Esse algoritmo pergunta ao usuário um número inteiro e positivo qualquer e mostra uma contagem até esse valor
let prompt = require("prompt-sync")();

let valor = parseInt(prompt("Digite um numero: "));
let i = 1;
while(i <= valor) {
  console.log("Contagem: ", i);
  i++;
}
console.log("FIM");