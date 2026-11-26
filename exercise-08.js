// 8. Bilheteria do cinema.** Ingresso de R$ 40. Leia idade, se é estudante (`s`/`n`) e o dia da semana. 
// Tem meia quem tem menos de 12 anos, 60 ou mais, ou é estudante. Às terças, todos pagam meia. Exiba o valor final.

let ticket = 40

let age = Number(prompt('Quantos anos você tem?:'))
let studying = prompt('Você estuda? Digite "s" para sim, ou "n" para não.')
let weekDay = prompt('Que dia da semana é hoje? Escreva "segunda", "terça", "quarta", "quinta", "sexta", "sábado" ou "domingo".')

if (weekDay === 'terça') {
    console.log(`Durante terças, todos os clientes pagam meia entrada.`);
    ticket = ticket / 2
} else if (age < 12) {
    console.log(`Menores de 12 anos pagam meia-entrada.`);
    ticket = ticket / 2
} else if (age >= 60) {
    console.log(`Maiores de 60 anos pagam meia-entrada.`);
    ticket = ticket / 2
} else if (studying === 's') {
    console.log(`Estudantes pagam meia-entrada.`);
    ticket = ticket / 2
} else {
    console.log(`Você não é elegível ao pagamento de meia-entrada.`);
}

console.log(`Valor do ingresso: R$${ticket.toFixed(2)}.`);