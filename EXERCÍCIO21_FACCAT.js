let hora_inicio = parseInt (prompt("digite a hora de inicio da partida de xadrez"))
let hora_fim = parseInt (prompt("digite a hora que acabou a partida de xadrez"))

let horas;

// Se a hora final for maior que a inicial
if (hora_fim > hora_inicio) {
    horas = hora_fim - hora_inicio;
} else {
    horas = (24 - hora_inicio) + hora_fim;
}

alert("O total de horas da partida de xadrez foi de: " + horas + " horas.");


