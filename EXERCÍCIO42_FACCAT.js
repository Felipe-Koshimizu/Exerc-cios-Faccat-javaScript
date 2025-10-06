let n_empregado = parseInt (prompt("Digite o código de acesso do Empregado"))
let ano_nascimento = parseInt (prompt("Digite o ano de nascimento do Empregado"))
let admissao_empresa = parseInt (prompt("Digite o ano de seu ingresso na empresa"))
let idade_atual = parseInt
let tempo_empresa = parseInt

idade_atual = ( 2025 - ano_nascimento )
   tempo_empresa = ( 2025 - admissao_empresa )

   if (idade_atual >= 65 || tempo_empresa >30 || (idade_atual > 60) && (tempo_empresa > 25)) {
      alert("'Requerer aposentadoria")
   }else{
      alert("Não requerer")
      }