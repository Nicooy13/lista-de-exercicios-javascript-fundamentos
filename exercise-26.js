// 26. Carrinho de compras. Leia preços até o usuário digitar `fim`. 
// Exiba a quantidade de itens, o item mais caro e o total. Acima de R$ 300, aplique 10% de desconto.

let priceChecking = 0
let itemCount = 0
let totalPrice = 0
let mostExpensive = 0 


while (priceChecking != 'fim') {
    priceChecking = prompt(`Digite o preço do item, ou digite "fim" para prosseguir ao pagamento.`)
    if (priceChecking === 'fim') {continue}
    itemCount++
    totalPrice += Number(priceChecking)
    mostExpensive = priceChecking > mostExpensive ? Number(priceChecking) : mostExpensive
}

console.log(`Quantidade de itens verificados: ${itemCount}.`);
console.log(`Item mais caro verificado: R$${mostExpensive.toFixed(2)}.`);

if (totalPrice > 300) {
    totalPrice -= totalPrice * 0.1
    console.log(`Compras acima de R$300.00 ganham 10% de desconto. Preço total: R$${totalPrice.toFixed(2)}.`);
} else {
    console.log(`Preço total: R$${totalPrice.toFixed(2)}.`);
}