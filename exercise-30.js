// Desafio integrador: máquina de snacks.
// Código 	Produto 	    Preço 	    Estoque
// A1 	    Água 	        R$ 3,50 	    3
// A2 	    Refrigerante 	R$ 6,00 	    2
// B1 	    Salgadinho  	R$ 7,50 	    2
// B2 	    Chocolate       R$ 5,00 	    1

// A máquina fica ligada até o usuário digitar sair. A cada compra: escolher o produto (switch), 
// inserir dinheiro até cobrir o preço (while), calcular o troco e baixar o estoque. Produto esgotado não pode 
// ser vendido. Ao desligar, exiba o faturamento total e quantas vendas foram feitas.

let isMachineOn = true
let totalRevenue = 0
let sales = 0

const product = {
    water: {
        price: 3.50,
        stock: 3,
    },
    soda: {
        price: 6,
        stock: 2,
    },
    snack: {
        price: 7.50,
        stock: 2,
    },
    chocolate: {
        price: 5,
        stock: 1,
    },
}


while (isMachineOn) {
    console.log(`Estoque de água: ${product.water.stock}`);
    console.log(`Estoque de refrigerante: ${product.soda.stock}`);
    console.log(`Estoque de salgadinho: ${product.snack.stock}`);
    console.log(`Estoque de chocolate: ${product.chocolate.stock}`);
    
    let pickProductCode = prompt(`Digite o código do produto desejado:`).toLowerCase()
    let selectedProduct = undefined
    switch (pickProductCode){
        case 'a1':
            selectedProduct = product.water
            break;
        case 'a2':
            selectedProduct = product.soda
            break;
        case 'b1':
            selectedProduct = product.snack
            break;
        case 'b2':
            selectedProduct = product.chocolate
            break;
        case 'sair':
            isMachineOn = false
            continue
    }
    if (selectedProduct.stock <= 0) {
      selectedProduct = undefined
      console.log(`O produto selecionado está esgotado.`)
      continue
    }
    let insertedMoney = 0
    while (insertedMoney < selectedProduct.price){
        insertedMoney += Number(prompt(`Insira suas notas/moedas na máquina. Preço à pagar: R$${(selectedProduct.price - insertedMoney).toFixed(2)}`))
        
        if (insertedMoney < selectedProduct.price) {console.log(`Ainda faltam R$${(selectedProduct.price - insertedMoney).toFixed(2)}`)}
    } 
    totalRevenue += selectedProduct.price
    selectedProduct.stock--
    let change = insertedMoney - selectedProduct.price
    if (insertedMoney > selectedProduct.price) {console.log(`Troco: R$${change.toFixed(2)}`)}
    sales++
}

console.log(`Faturamento total: R$${totalRevenue.toFixed(2)}.`)
console.log(`Vendas total: ${sales}.`)