// 10. Margem consignável.** Leia o salário e o valor da parcela de um empréstimo. A parcela pode comprometer
// no máximo 30% do salário. Exiba `Aprovado` ou `Negado` e, se negado, qual seria a parcela máxima permitida.

let salary = Number(prompt(`Insira o seu salário:`))
let installment = Number(prompt(`Insira a parcela do empréstimo:`))
let maxInstallment = salary * 0.3

if (installment > maxInstallment) {
    console.log(`Empréstimo negado. A parcela do empréstimo é maior do que 30% do salário. A parcela máxima permitida seria de R$${maxInstallment.toFixed(2)} reais.`);
} else {
    console.log(`Empréstimo aprovado. A parcela de R$${installment.toFixed(2)} representa ${(installment / salary) * 100}% do salário.`);
}