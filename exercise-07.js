// 7. Frete da loja virtual.** Leia o valor da compra e o peso do pacote em kg.
// - Compra acima de R$ 250: frete grátis
// - Até 1 kg: R$ 15
// - Até 5 kg: R$ 25
// - Acima de 5 kg: R$ 25 + R$ 4 por kg excedente

let price = Number(prompt('Insira o valor da compra em reais:'))
let weight = Number(prompt('Insira o peso do pacote em quilos(kg):'))

if (price >= 250) {
    console.log(`Compras acima de 250 reais não pagam frete! Frete grátis disponível para essa compra de R$${price.toFixed(2)}.`);
} else if (weight < 1) {
    console.log(`Pacotes de até 1kg pagam frete de 15 reais. Preço com frete: R$${(price + 15).toFixed(2)}`);
} else if (weight <= 5) {
    console.log(`Pacotes de 1 - 5kg pagam frete de 25 reais. Preço com frete: R$${(price + 25).toFixed(2)}`);
} else {
    console.log(`Pacotes acima de 5kg pagam frete de 25 reais + 4 reais por kg excedente. Preço com frete: R$${(price + ((weight - 5) * 4) + 25).toFixed(2)}`);
}