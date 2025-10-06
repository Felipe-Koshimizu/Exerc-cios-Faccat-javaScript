let fixo = parseFloat (prompt("Digite o valor do salário: R$"))
let vendas = parseFloat (prompt("Digite o valor somado de vendas: R$"))

let salario_final
let passou = 0

if (vendas < 1500) {
    salario_final = fixo + (vendas * 0.03)
}else{
    passou = (vendas - 1500)
    salario_final = fixo + (1500 * 0.03) + (passou * 0.05)
}

alert("Valor do salário com a comissão é: R$"+ salario_final.toFixed(2))
