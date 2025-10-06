let n1 = parseInt (prompt("digite um numero"))
let n2 = parseInt (prompt("digite um numero"))
let n3 = parseInt (prompt("digite um numero"))
let total = parseInt

if (total = n1 < n2 && n1 < n3){
}else{
  total = (n1 + ", " + n3 + ", " + n2)   
}  if (n2 < n1 && n2 < n3) {
    if (n1 < n3) {
        total = (n2 + ", " + n1 + ", " + n3)
    } else {
        total = (n2 + ", " + n3 + ", " + n1)
    }
} else {
    if (n1 < n2) {
        total = n3 + ", " + n1 + ", " + n2;
    } else {
        total = n3 + ", " + n2 + ", " + n1;
    }
}

alert("A ordem crescente dos números é: " + total)