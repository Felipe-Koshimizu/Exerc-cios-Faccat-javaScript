let maca = parseInt (prompt("digite a quantidade de maçãs que deseja comprar"))
let valor_total = parseFloat

if (maca < 12){
   valor_total = maca * 1.30
   alert("o valor total de maçãs é de: "+valor_total.toFixed(2))
} else {
    valor_total = maca * 1.00
    alert("o valor total de maçãs é de: "+valor_total.toFixed(2))
}