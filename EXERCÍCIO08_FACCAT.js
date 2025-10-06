var total = parseFloat (prompt("digite o numero total de eleitores"))
var nulo = parseFloat (prompt("digite o numero de votos nulos"))
var branco = parseFloat (prompt("digite o numero de votos brancos"))
var validos = parseFloat (prompt("digite o numero de votos validos"))

var percentual_nulo = (total/nulo) *100
var percentual_branco = (total/branco) *100
var percentual_valido = (total/validos) *100

alert ("o percentual dos votos em branco é :"+percentual_branco+"o percentual dos votos em nulo é :"+percentual_nulo+"o percentual dos votos validos é :"+ percentual_valido)