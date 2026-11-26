// 5. Custo da viagem.** Leia a distância até o destino em km, o consumo do carro em km/l e o preço do 
// litro. Exiba o custo de ida e volta e o custo por km.

let distance = Number(prompt('Insira a distância até o seu destino em km:'))
let gasComsumption = Number(prompt('Insira o consumo do seu carro em quilômetros por litro:'))
let gasPrice = Number(prompt('Insira quanto custa o litro de combustível:'))

let costPerKm = gasPrice / gasComsumption
let totalCost = distance * 2 * costPerKm
console.log(`A cada quilômetro andado, o seu carro consome R$${costPerKm.toFixed(2)} de combustível. Pra cobrir a ida e volta de uma viagem de ${distance} quilômetros, seria necessario gastar R$${totalCost.toFixed(2)} com combustível.`);
