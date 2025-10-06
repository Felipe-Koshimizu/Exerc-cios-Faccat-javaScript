let conta_cliente = parseInt (prompt("Digite o numero da sua conta"))
let saldo = parseFloat (prompt("Digite o saldo da sua conta"))
let debito = parseFloat (prompt("Digite o valor que voce tem no débito"))
let credito = parseFloat (prompt("Digite o valor que voce tem no Crédito"))
let saldo_atual = parseFloat

if (saldo_atual >=0 ) {
    alert("Saldo positivo")
}else{
    alert("Saldo negativo")
}

saldo_atual = (saldo - debito + credito)
