let n_carrosVendidos = parseInt (prompt("digite o numero de carros vendidos"))
let total_vendas = parseFloat (prompt("digite o total de vendas efetuadas"))
let salario_fixo = parseFloat (prompt("digite o seu saário fixo"))
let comissao = parseFloat (prompt("digite o valor da comissao por cada carro vendido"))
let resultado = parseFloat

resultado = salario_fixo + (n_carrosVendidos * comissao) + (total_vendas * 5/100)
alert("O valor do salario do vendedor vai ser de: R$"+resultado)