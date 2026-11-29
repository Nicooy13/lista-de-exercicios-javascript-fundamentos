// 19. Conta de luz.** Leia o consumo em kWh e a bandeira (`verde`, `amarela`, `vermelha1`, `vermelha2`).
//  Tarifa base: R$ 0,80/kWh. 
// Adicional por kWh: amarela R$ 0,02, vermelha1 R$ 0,04, vermelha2 R$ 0,08. Exiba o total.

let energyConsume = Number(prompt(`Insira o seu consumo de energia em kWh:`))
let flagColor = prompt(`Qual a cor atual da bandeira?:`)
let billRate = 0.80

switch (flagColor) {
    case ('amarela'):
        billRate += 0.02
        break;
    case ('vermelha1'):
        billRate += 0.04
        break;
    case ('vermelha2'):
        billRate += 0.08
        break;
}

let billTotal = billRate * energyConsume
console.log(`Valor da conta de energia: R$${billTotal.toFixed(2)}`);
