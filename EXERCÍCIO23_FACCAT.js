let sexo = (prompt("Digite seu sexo (F ou M): "))
let nome = (prompt("digite o seu nome"))
let altura = parseFloat (prompt("digite a sua altura"))

sexo = (sexo).toUpperCase
let valido = true

if (sexo === "M") {
      peso <- (72.7 * altura) - 58

      }else if (sexo === "F"){
         pesoIdeal = (62.1 * altura) - 44.7;
      }else {
    alert("Caractere incorreto! Informe apenas F ou M.");
    valido = false;
}

if (valido) {
    alert("Olá, " + nome + "! Seu peso ideal é " + pesoIdeal.toFixed(1) + " Kg.");
}