// 18. Casa de câmbio.** Leia um valor em reais e o código da moeda (`USD`, `EUR`, `ARS`, `JPY`). Use cotações fixas e cobre 2% de taxa. Exiba quanto a pessoa recebe.

let moneyInReais = Number(prompt(`Insira o valor que deseja converter em reais:`))
let monetarySystem = prompt(`Código da moeda desejada: (USD, EUR, ARS, JPY)`)
let convertedMoney = undefined

switch (monetarySystem) {
    case 'USD':
        convertedMoney = moneyInReais * 5.74
        break;
    case 'EUR':
        convertedMoney = moneyInReais * 6.31
        break;
    case 'ARS':
        convertedMoney = moneyInReais * 0.0036
        break;
    case 'JPY':
        convertedMoney = moneyInReais * 0.036
        break;
}

let conversionTax = convertedMoney * 0.02

console.log(`Você vai receber: R$${(convertedMoney - conversionTax).toFixed(2)}`);
