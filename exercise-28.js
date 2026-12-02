// 28. Quando o dinheiro dobra? Leia o valor investido e a taxa de rendimento mensal. 
// Exiba quantos meses são necessários para o valor dobrar.

let investedMoney = Number(prompt(`Quanto dinheiro será investido?`))
let monthlyIncomeRate = Number(prompt(`Qual a porcentagem de rendimento mensal?`)) / 100

let income = investedMoney
const doubledMoney = investedMoney * 2

let months = 0
while (income < doubledMoney) {
    months++
    income += income * monthlyIncomeRate
    console.log(`Valor do mês ${months}: R$${income.toFixed(2)}.`);
}

console.log(`Serão necessários ${months} meses para dobrar o valor de R$${investedMoney.toFixed(2)}.`);
