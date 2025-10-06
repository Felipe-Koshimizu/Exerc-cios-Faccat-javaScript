let a = parseInt (prompt("digite uma unidade de medida"))
let b = parseInt (prompt("digite uma unidade de medida"))
let c = parseInt (prompt("digite uma unidade de medida"))

if ( a < b + c && b < a + c){
    alert("essa unidade de medida forma um triangulo")
}else{
    alert("essa unidade de medida não forma um triangulo")
}