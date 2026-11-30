// 4. Poupança programada. Leia o depósito mensal e a quantidade de meses. 
// O rendimento é de 0,5% ao mês. Exiba o saldo mês a mês e o total rendido no final.

let monthlyDeposit = 1500
// let monthlyDeposit = Number(prompt(`Quantos reais são depositados na sua poupança mensalmente?:`))
let months = 12
// let months = Number(prompt(`Quantos meses você vai depositar dinheiro na poupança?:`))
let totalDeposited = monthlyDeposit * months
let totalBalance = 0


for (let i = 1; i <= months; i++) {
    totalBalance += monthlyDeposit
    let monthlyIncome = totalBalance * 0.005
    totalBalance += monthlyIncome
    console.log(`O saldo do mês ${i} seria de R$${totalBalance.toFixed(2)}.`);
}

let totalIncome = totalBalance - totalDeposited
console.log(`O rendimento total do depósito de R$${monthlyDeposit.toFixed(2)} por ${months} meses seria de R$${totalIncome.toFixed(2)}.`);
