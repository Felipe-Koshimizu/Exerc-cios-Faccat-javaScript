let time1 = prompt("escreva o nome de um time :")
let time2 = prompt("escreva o nome de um time :")

let gols_time1 = parseInt (prompt("digite a quantidade de gols feito pelo primeiro time"))
let gols_time2 = parseInt (prompt("digite a quantidade de gols feito pelo segundo time"))

if (gols_time1 < gols_time2 ){
    alert(time2 + " GANHOU")
}else if (gols_time2 > gols_time1){
    alert(time1, " GANHOU")
}else{
    alert("Empate")
}