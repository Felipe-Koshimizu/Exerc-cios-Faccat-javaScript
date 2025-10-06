let horas_mes = parseInt (prompt("digite as horas que voce trabalhou ao mes todo"))
let horas_extras = parseInt
let salario_hora = parseFloat (prompt("digite o salario que voce recebe por hora"))
let salario_total = parseFloat
let salario_extra = parseFloat

if (horas_mes > 160) {
horas_extras = (horas_mes - 160)
}else {
    horas_extras = 0
}

salario_extra = salario_hora *1.5
   
   salario_total = (160 * salario_hora) + (horas_extras * salario_extra)

   alert("o seu salário é de: R$"+salario_total)