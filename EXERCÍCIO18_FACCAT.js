let ano_atual = parseInt (prompt("digite o ano atual"))
let ano_nascimento = parseInt (prompt("digite o ano de nascimento"))
let resultado = parseInt


resultado = (ano_atual - ano_nascimento) 
if (resultado < 16) {
   alert("não pode votar") 
} else{
    alert("pode votar")
}