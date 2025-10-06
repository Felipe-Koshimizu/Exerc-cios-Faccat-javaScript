//Alcoól até 20 litros 3% de desconto, acima 5% de desconto
//Gasolina até 20 litros 4% de desconto, acima 6% de desconto
//Valor da gasolina R$ 6,20
//Valor do álcool R$ 4,13

let litros = parseFloat(prompt("Digite a quantidade de litros que você abasteceu: "))
let tipoCombustivel = prompt("Digite A para Álcool e G para Gasolina: ").toUpperCase()
if (tipoCombustivel == "A") {
    if (litros <= 20) {
        let valorparcial = litros * 4.13
        let desconto = valorparcial * 3/100
        let valorTotal = valorparcial - desconto
        alert("O valor total a ser pago é: R$ " + valorTotal.toFixed(2))
    }else{
        let valorparcial = litros *4.13
        let desconto = valorparcial * 5/100
        let valorTotal = valorparcial - desconto
        alert("O valor total a ser pago é: R$ " + valorTotal.toFixed(2))
    }
}else
if(tipoCombustivel == "G"){
    if (litros<=20){
        let valorparcial = litros *6.20
        let desconto = valorparcial * 4/100
        let valorTotal = valorparcial - desconto
        alert("O valor total a ser pago é : R$ " + valorTotal.toFixed(2))
    }else{
        let valorparcial = litros *6.20
        let desconto = valorparcial *6/100
        let valorTotal = valorparcial - desconto
        alert("O valor total a ser pago é : R$ " + valorTotal.toFixed(2))
    }
}