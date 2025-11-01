///////// 11. Peça três notas e calcule a média. Mostre se o aluno foi aprovado (≥7),
///////// recuperação (≥5) ou reprovado.
// let n1 = Number(prompt("Digite a primeira nota: "))
// let n2 = Number(prompt("Digite a segunda: "))
// let n3 = Number(prompt("E a terceira: "))

// let media = (n1 + n2 + n3) / 3

// if (media >= 7) {
//     alert("Aluno aprovado!")
// } else if (media == 5) {
//     alert("Aluno de recuperação.")
// } else if (media < 5){
//     alert("Aluno reprovado. :(")
// }



///////// 12. Peça o ano de nascimento e diga se o usuário pode votar (≥16 anos).
// let anoNascimento = parseInt(prompt("Digite seu ano de nascimento para saber e você pode votar: "))
// let idade = 2025 - anoNascimento

// if (idade >= 16){
//     alert("Você pode votar!")
// } else {
//     alert("Você ainda não tem idade apra votar.")
// }



///////// 13. Peça um número e diga se ele está entre 10 e 50 (inclusive).
// let numero = parseInt(prompt("Digite um número entre 10 e 50: "))

// if (numero >= 10 && numero <= 50) {
//     alert("O número está entre 10 e 50!")
// } else {
//     alert("O número NÃO está entre 10 e 50.")
// }



///////// 14. Peça um número e diga se ele é múltiplo de 5.
// let numero = parseInt(prompt("Digite um número para saber se ele é múltiplo de 5: "))

// if (numero % 5 === 0) {
//     alert(`${numero} é múltipli de 5!`)
// } else {
//     alert("O número digitado não é múltiplo de 5.")
// }



///////// 15. Peça dois números e uma operação (+, -, *, /) e mostre o resultado.
// let n1 = parseInt(prompt("Digite um número: "))
// let n2 = parseInt(prompt("Digite outro número: "))
// let op = prompt("Agora digite uma operação: ")

// if (op === "+"){
//     alert(n1+n2)
// } else if (op === "-") {
//     alert(n1-n2)
// } else if (op === "*") {
//     alert(n1*n2)
// } else if (op === "/") {
//     alert(n1/n2)
// } else {
//     alert("Operação inválida.")
// }



///////// 16. Peça o preço de um produto e mostre o valor com 10% de desconto.
// let preco = Number(prompt("Digite o preço do seu produto: "))
// let comDesconto = preco - (preco * 0.1)

// alert("Preço com 10% de desconto: R$" + comDesconto.toFixed(2))



///////// 17. Peça um número e mostre se ele é divisível por 3 e por 5 ao mesmo tempo.
// let numero = parseInt(prompt("Digite um número para saber se ele é divisível por 3 e 5 ao mesmo tempo: "))

// if (numero % 3 === 0 & numero % 5 === 0) {
//     alert("O número é divisível por 3 e 5.")
// } else {
//     alert("O número não é divísivel.")
// }



///////// 18. Peça a idade e diga a faixa etária:
///////// ● até 12: criança
///////// ● 13 a 17: adolescente
///////// ● 18 a 64: adulto
///////// ● 65+: idoso
// let idade = parseInt(prompt("Digite a sua idade: "))

// if (idade <= 12) {
//     alert("Criança")
// } else if (idade >= 13 && idade <= 17) {
//     alert("Adolescente")
// } else if (idade >= 18 && idade <= 64) {
//     alert("Adulto")
// } else if (idade >= 64 && idade <= 150) {
//     alert("Idoso.")
// } else {
//     alert("Dinossauro.")
// }



///////// 19. Peça três números e mostre o maior e o menor.
// let n1 = parseFloat(prompt("Digite o primeiro número: "))
// let n2 = parseFloat(prompt("Digite o segundo número: "))
// let n3 = parseFloat(prompt("Digite o terceiro número: "))

// let maior, menor

// if (n1 >= n2 && n1 >= n3) {
//     maior = n1
// } else if (n2 >= n1 && n2 >= n3) {
//     maior = n2
// } else if (n3 >= n2 && n3 >= n1) {
//     maior = n3
// }

// if (n1 <= n2 && n1 <= n3) {
//     menor = n1
// } else if (n2 >= n1 && n2 >= n3) {
//     menor = n2
// } else if (n3 >= n2 && n3 >= n1) {
//     menor = n3
// }

// alert(`O maior número é ${maior}, e o menor é ${menor}`)




///////// 20. Peça um número e mostre se ele é positivo e menor que 100 ao mesmo tempo.
// let numero = parseFloat(prompt("Digite um número"))

// if (numero > 0 && numero < 100) {
//   alert("O número é positivo e menor que 100.");
// } else {
//   alert("O número NÃO é positivo e menor que 100 ao mesmo tempo.");
// }
