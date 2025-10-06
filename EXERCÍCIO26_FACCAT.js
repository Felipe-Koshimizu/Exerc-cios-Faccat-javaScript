let quantidade_atual = parseInt (prompt("leia a quantidade atual em estoque"))
let quantidade_maxima = parseInt (prompt("leia a quantidade máxima em estoque"))
let quantidade_minima = parseInt (prompt("leia a quantidade minima em estoque"))
let qtde_media = parseFloat

qtde_media = (quantidade_maxima+quantidade_minima)/2

if ( quantidade_atual >= qtde_media ){
    alert("Não efetuar compra")
}else{
    alert("Efetuar compra")
}
