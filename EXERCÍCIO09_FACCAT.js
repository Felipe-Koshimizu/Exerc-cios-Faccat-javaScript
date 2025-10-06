let salario_mensal = parseFloat (prompt("digite o salário mensal"))
let reajuste  = parseFloat (prompt("digite o reajuste do novo slario"))
let percentual = (salario_mensal/reajuste)*100

alert("o novo salario com reajuste é de :R$"+percentual)