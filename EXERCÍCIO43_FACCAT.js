let a = parseInt(prompt("Digite tamanho lado A: "));
let b = parseInt(prompt("Digite tamanho lado B: "));
let c = parseInt(prompt("Digite tamanho lado C: "));

let mens = ""; // declaramos só uma vez

if (a < b + c && b < a + c && c < a + b) {
    if (a === b && b === c) {
        mens = "Triângulo Equilátero";
    } else if (a === b || b === c || a === c) {
        mens = "Triângulo Isósceles";
    } else {
        mens = "Triângulo Escaleno";
    }
} else {
    mens = "Não é possível formar um triângulo";
}

alert(mens);
