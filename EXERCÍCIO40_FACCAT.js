let nome_produto = prompt("Escreva o nome do produto que você deseja comprar: ")
let preco_unitario = parseFloat (prompt("Digite o preço unitario do "+nome_produto))
let quantidade = parseInt (prompt("Digite a quantidade do produto"))
let total = parseFloat
let desconto = parseFloat
let pagar = parseFloat

 total = (quantidade * preco_unitario)

 if (quantidade <= 5){
      desconto = total *  0.02

}else if (quantidade > 5 && quantidade <=10){
         desconto<- total * 0.03
}else{
    desconto = total * 0.05
}

pagar = total - desconto

   alert("Produto: "+ nome_produto)
   alert("Total da compra: R$ "+ total)
   alert("Desconto: R$ "+ desconto)
   alert("Total a pagar: R$ "+ pagar)
