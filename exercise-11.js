// 11. Qual plano de celular?**
// - Plano A: R$ 55 fixo, até 20 GB
// - Plano B: R$ 30 com 5 GB, mais R$ 3 por GB extra
// Leia quantos GB a pessoa usa por mês e informe o plano mais barato e a economia. Se usar mais de 20 GB, o plano A não serve.

let dataConsume = Number(prompt(`Insira quantos GB você usa por mês:`))
let planA = 55
let planB = 30 + 3 * (dataConsume - 5)

if (dataConsume > 20) {
    console.log(`O plano A é limitado à apenas 20GB. O plano B seria mais adequado ao seu uso. Preço de acordo com o consumo mensal: R$${planB.toFixed(2)}.`);
} else if (dataConsume < 5) {
    planB = 30
    console.log(`O plano B seria mais apropriado ao seu uso. Preço de acordo com consumo mensal: R$${planB.toFixed(2)} com 5GB.`);
} else if (planB < planA) {
    console.log(`O plano B seria mais apropriado para o seu uso. Preço de acordo com consumo mensal: R$${planB.toFixed(2)}. Economia em relação ao plano A: R$${(planA - planB).toFixed(2)}.`);
} else {
    console.log(`O plano A seria mais apropriado para o seu uso. Preço fixo do plano A: R$${planA.toFixed(2)}. Economia em relação ao plano B: R$${(planB - planA).toFixed(2)}.`);
}