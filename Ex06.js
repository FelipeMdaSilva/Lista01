//Este algoritmo que mostra uma contagem regressiva de 30 até 1, marcando os números que forem divisíveis por 4
let i = 30;

for (i = 30; i>= 1; i--) {
    if (i % 4 == 0){
        console.log("Número: [" + i + "]");
    } else {
        console.log("Numero: " + i)
    }
}