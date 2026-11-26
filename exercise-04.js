// 4. Troco do caixa.** Leia um valor inteiro de troco e exiba a menor quantidade de notas
// de 100, 50, 20, 10, 5, 2 e moedas de 1 para formar esse valor. Use `Math.floor()` e `%`.

let changeOriginal = Number(prompt('Quanto você deve retornar de troco?'))
let change = changeOriginal

// notas

let bill100 = Math.floor(change/100)
change = change % 100

let bill50 = Math.floor(change/50)
change = change % 50

let bill20 = Math.floor(change/20)
change = change % 20

let bill10 = Math.floor(change/10)
change = change % 10

let bill5 = Math.floor(change/5)
change = change % 5

let bill2 = Math.floor(change/2)
change = change % 2

let coin1 = Math.floor(change/1)
change = change % 1

console.log(`Para retornar R$${(changeOriginal).toFixed(2)} de troco ao cliente, será necessário utilizar ${bill100} notas de 100, ${bill50} notas de 50, ${bill20} notas de 20, ${bill10} notas de 10, ${bill5} notas de 5, ${bill2} notas de 2, e ${coin1} moedas de 1.`);
