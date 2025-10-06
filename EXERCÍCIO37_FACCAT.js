let kgMorango = parseFloat (prompt("Digite a quantidade em kg de morangos: "))
let kgMaca = parseFloat (prompt("Digite a quantidade em kg de maças: "))
let precoMorango = parseFloat
let precoMaca = parseFloat
let total = parseFloat

if (kgMorango <= 5) {
      (precoMorango = 2.50)
    }else{
      (precoMorango = 2.20)
   }

   if (kgMaca <= 5 ){
      (precoMaca = 1.80)
   }else{
      (precoMaca = 1.50)
   }

   total = (kgMorango * precoMorango) + (kgMaca * precoMaca)

   if (kgMorango + kgMaca > 8 && total > 25){
      total = total * 0.9
   }

   alert("O valor a ser pago é: R$ "+ total)