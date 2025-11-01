// 21. Peça ao usuário para digitar um número de 1 a 7 e use switch para mostrar o dia
// da semana correspondente.
// let dia = parseInt(prompt("Digite um número de 1 a 7: "))

// function diaSemana(dia) {
//     let nomeDia

//     switch (dia) {
//         case 1:
//             nomeDia = "Domingo";
//             break;
//         case 2:
//             nomeDia = "Segunda-feira";
//             break;
//         case 3:
//             nomeDia = "Terça-feira";
//             break;
//         case 4:
//             nomeDia = "Quarta-feira";
//             break;
//         case 5:
//             nomeDia = "Quinta-feira";
//             break;
//         case 6:
//             nomeDia = "Sexta-feira";
//             break;
//         case 7:
//             nomeDia = "Sábado";
//             break;
//         default:
//             nomeDia = "Número inválido.";
//     }

//   return nomeDia;
// }

// let resultado = diaSemana(dia);
// alert("Dia da semana: " + resultado)



// 22. Peça um número de 1 a 12 e mostre o mês do ano.
// let mes = parseInt(prompt("Digite um número de 1 a 12: "))

// function mesAno(mes) {
//     let nomeMes

//     switch (mes) {
//         case 1:
//             nomeMes = "Janeiro"
//             break;
//         case 2:
//             nomeMes = "Fevereiro"
//             break;
//         case 3:
//             nomeMes = "Março"
//             break;
//         case 4:
//             nomeMes = "Abril"
//             break;
//         case 5:
//             nomeMes = "Maio"
//             break;
//         case 6:
//             nomeMes = "Junho"
//             break;
//         case 7:
//             nomeMes = "Julho"
//             break;
//         case 8:
//             nomeMes = "Agosto"
//             break;
//         case 9:
//             nomeMes = "Setembro"
//             break;
//         case 10:
//             nomeMes = "Outubro"
//             break;
//         case 11:
//             nomeMes = "Novembro"
//             break;
//         case 12:
//             nomeMes = "Dezembro"
//             break;
//         default:
//             nomeMes = "Número inválido"
//     }

//     return nomeMes
// }

// let resultado = mesAno(mes);
// alert("Mês: " + resultado)



// 23. Peça o número do mês e mostre a quantidade de dias (considere fevereiro com
// 28).
// let mes = parseInt(prompt("Digite um número do mês: "))
// let dias

// switch (mes) {
//     case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//         dias = 31;
//         break;
//     case 4: case 6: case 9: case 11:
//         dias = 30;
//         break;
//     case 2:
//         dias = 28;
//         break;
//     default:
//         dias = "Número inválido!";
// } 

// alert(`Esse mês tem ${dias} dias `)



// 24. Peça o nome de uma fruta e use switch para mostrar seu preço.
// let fruta = prompt(`Digite um nome de fruta para saber seu preço: 
//     - maçã
//     - banana
//     - abacaxi
//     - laranja
//     - pêra`).toLowerCase()
// let preco

// switch (fruta) {
//   case "maçã": case "maça":
//     preco = "R$ 3,00 o kg";
//     break;
//   case "banana":
//     preco = "R$ 2,50 o kg";
//     break;
//   case "laranja":
//     preco = "R$ 3,50 o kg";
//     break;
//   case "abacaxi":
//     preco = "R$ 5,00 a unidade";
//     break;
//   case "pêra": case "pera":
//     preco = "R$ 6,00 o kg";
//     break;
//   default:
//     preco = "Fruta não encontrada.";
// }

// alert(`O preço da(o) ${fruta} é ${preco}`);



// 25. Peça uma nota (A, B, C, D, F) e mostre o significado (“Excelente”, “Bom”, “Regular”,
// “Ruim”, “Reprovado”).
// let nota = prompt("Digite uma nota (A, B, C, D ou F) para ver o seu significado: ").toUpperCase()
// let significado;

// switch (nota) {
//     case "A":
//         significado = "Excelente";
//         break;
//     case "B":
//         significado = "Bom";
//         break;
//     case "C":
//         significado = "Regular";
//         break;
//     case "D":
//         significado = "Ruim";
//         break;
//     case "F":
//         significado = "Reprovado";
//         break;
//     default:
//         significado = "Nota inválida";
// }

// alert(significado)



// 26. Peça o nome de um time e mostre uma frase divertida sobre ele.
// let nomeTime = prompt("Digite um nome de time para receber uma frase: ").toLowerCase();
// let frase;

// switch (nomeTime) {
//   case "corinthians":
//     frase = "falou em corinthians, já senti a seca chegando";
//     break;
//   case "palmeiras":
//     frase = "tá, mas e o mundial?";
//     break;
//   case "flamengo":
//     frase = "esse daí falta muito pra chegar lá rs";
//     break;
//   case "santos":
//     frase = "o museu do futebol ainda paga pra esse time continuar existindo? KKKK";
//     break;
//   case "são paulo":
//     frase = "pra ser ruim ainda tem que melhorar muito";
//     break;
//   case "vasco":
//     frase = "lugar onde residem as LENDAS";
//     break;
//   default:
//     frase = "quem é esse who ai? ";
// }

// alert(frase)



// 27. Peça o nome de uma cor e use switch para mostrar uma mensagem diferente pra
// cada cor.
// let cor = prompt("Digite uma cor para receber uma mensagem: :D")
// let mensagem;

// switch (cor) {
//     case "rosa":
//         mensagem = "cor e aura de sigma megachad";
//         break;
//     case "azul":
//         mensagem = "minha cor favorita, trás uma calmaria imensa!";
//         break;
//     case "amarelo":
//         mensagem = "é de furar os zói";
//         break;
//     case "verde":
//         mensagem = "dificilmente vejo alguém gostar dessa cor, muito subestimada e trás uma calma absurda!";
//         break;
//     case "roxo":
//         mensagem = "simplesmente mistificação pura";
//         break;
//     case "vermelho":
//         mensagem = "cor de quem não tem medo de ousar e muito menos de sangue";
//         break;
//     default:
//         mensagem = "cor bonitona! :D"
// }

// alert(mensagem)




// 28. Peça dois números e uma operação (usando switch) para criar uma mini
// calculadora.
// let n1 = parseFloat(prompt(`
//     Bem-vindo a calculcadora! :D

//     Digite um número para começar: `))
// let n2 = parseFloat(prompt("Digite mais um número: "))
// let op = prompt("Agora digite um operador (+, -, *, /): ")
// let resultado;

// switch (op) {
//     case "+":
//         resultado = n1 + n2;
//         break;
//     case "-":
//         resultado = n1 - n2;
//         break;
//     case "*":
//         resultado = n1 * n2;
//         break;
//     case "/":
//         resultado = n1 / n2;
//         break;
//     default:
//         resultado = "operação inválida >:("
// }

// alert(resultado)



// 29. Peça o nome do usuário e a hora atual (0–23). Mostre uma saudação apropriada:
// ● 0–11: “Bom dia”
// ● 12–17: “Boa tarde”
// ● 18–23: “Boa noite”
// let nome = prompt("Oiee, digite seu nome: :)")
// let horaAtual = parseInt(prompt("Digite a hora atual (0-23): "))
// let saudacao;

// if (horaAtual >= 0 && horaAtual <= 11) {
//     saudacao = "Bom diaaa"
// } else if (horaAtual >= 12 && horaAtual <= 17) {
//     saudacao = "Boa tardee"
// } else if (horaAtual >= 18 && horaAtual <= 23) {
//     saudacao = "Boa noitee"
// } else {
//     saudacao = "Hora inválida"
// }

// alert(`${saudacao}, ${nome}!! :DD`)



// 30. Crie um menu interativo com switch onde o usuário pode escolher entre:
// ● Somar dois números
// ● Descobrir se um número é par ou ímpar
// ● Calcular média de três notas
// ● Sair
function soma() {
  let n1 = parseFloat(prompt("Digite o primeiro número:"))
  let n2 = parseFloat(prompt("Agora digite o segundo número:"))

  alert(`A soma é ${n1 + n2}`)
}

function parOuImpar() {
  let n = parseInt(prompt("Digite um número:"));

  if (n % 2 === 0) {
    alert("É par!");
  } else {
    alert("É ímpar!");
  }
}

function media() {
  let n1 = parseFloat(prompt("Digite a primeira nota:"));
  let n2 = parseFloat(prompt("Digite a segunda nota:"));
  let n3 = parseFloat(prompt("Digite a terceira nota:"));
  let m = (n1 + n2 + n3) / 3;

  alert(`A média é ${m.toFixed(1)}`);
}

let opcao;

do {
  opcao = parseInt(prompt(`Escolha uma opção:
    1 - somar dois números;
    2 - par ou ímpar;
    3 - média de três notas;
    4 - sair`));

  switch (opcao) {
    case 1:
        soma();
        break;
    case 2:
        parOuImpar();
        break;
    case 3:
        media();
        break;
    default:
        alert("opção inválida, escolha entre 1 a 4")
  }

} while (opcao !== 4);





