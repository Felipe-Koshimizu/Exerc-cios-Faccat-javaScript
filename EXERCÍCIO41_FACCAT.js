let n1 = parseFloat(prompt("Digite a primeira nota do aluno:"));
let n2 = parseFloat(prompt("Digite a segunda nota do aluno:"));
let n3 = parseFloat(prompt("Digite a terceira nota do aluno:"));
let Media_dos_Exercicios = parseFloat(prompt("Digite a média dos exercícios:"));
let Media_de_Aproveitamento = parseFloat

Media_de_Aproveitamento = (n1 + (n2 * 2) + (n3 * 3) + Media_dos_Exercicios) / 7

if (Media_de_Aproveitamento < 6) {
      alert("A sua média é: "+Media_de_Aproveitamento+ "A sua nota é D")

   }else if (Media_de_Aproveitamento >=6 && Media_de_Aproveitamento < 7.5) {
         alert("A sua média é: "+ Media_de_Aproveitamento + "A sua nota é C")

      }else if (Media_de_Aproveitamento >=7.5 && Media_de_Aproveitamento <9.0) {
            alert("A sua média é: "+Media_de_Aproveitamento+ "A sua nota é B")
         }else{
            alert("A sua média é: "+Media_de_Aproveitamento+ "A sua nota é A")
            }
