// **1. Racha da conta.** Leia o valor da conta, o número de pessoas e se vai ter os 10% de serviço
//  (`s` ou `n`). Exiba quanto cada pessoa paga.

let total = Number(prompt('Insira o valor total da conta:'))
let people = Number(prompt('Quantas pessoas vão pagar:'))
let servicetax = prompt(`O valor que cada pessoa terá que pagar: R$${total / people}. Gostaria de pagar a taxa serviço opcional de 10%? ("s" para sim, "n" para não.)`);
switch (servicetax) {
    case "n":
        console.log(`Valor a ser pago por pessoa: ${total / people}.`);
        break;
    case "s":
        console.log(`Valor a ser pago por pessoa: ${total * 1.10 / people}.`);
        break;
    default:
        console.log(`Caráctere inesperado digitado. Assumindo que você não deseja pagar a taxa de serviço. Valor a ser pago por pessoa: ${total / people}.`);
        break;
}