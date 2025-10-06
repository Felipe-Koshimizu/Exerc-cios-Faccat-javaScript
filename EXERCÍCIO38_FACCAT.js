const codigoU = "1234"
const senhaU = "9999"
 
let codigoUsuario = prompt("Digite o seu código de usuário:")
 
if (codigoUsuario != codigoU) {
    alert("Usuário inválido!")
}
else{
    let senha = prompt("Digite a sua senha:")
     if (senha != senhaU) {
         alert("Senha incorreta!")
     }
     else {
         alert("Acesso permitido")
     }
 }