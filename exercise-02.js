// 2. Bilhete Único.** Leia o saldo do cartão. A tarifa é R$ 5,00. (na realidade é 5,30 mas tudo bem ;c)
// Exiba quantas viagens o saldo cobre e quanto sobra.

let ticket = Number(prompt(`Insira o saldo atual do seu bilhete:`))
let busFare = 5

if (ticket >= busFare) {
    console.log(`Com esse saldo, você ainda pode realizar ${Math.floor(ticket / busFare)} viagens e ainda sobra R$${(ticket % busFare).toFixed(2)} no bilhete.`)
} else {
    console.log(`Você não pode realizar mais viagens com esse saldo.`);
}