//Esse algoritmo lê o valor inicial da contagem, o valor final e o incremento, mostrando em seguida todos os valores no intervalo

let prompt = require("prompt-sync")();
let primeiro = parseInt(prompt("Primeiro valor: "));
let ultimo = parseInt(prompt("Último valor: "));
let incremento = parseInt(prompt("Incremento: "));
let contagem = "";

if (primeiro < ultimo) {
  for (let i = primeiro; i <= ultimo; i = i + incremento) {
    contagem += i + " ";
  }
} else {
  for (let i = primeiro; i >= ultimo; i = i - incremento) {
    contagem += i + " ";
  }
}

console.log("Contagem: " + contagem);
console.log("FIM");