// 27. Bateria do celular. A bateria começa em 100%. Leia quanto ela gasta por hora. Simule hora a hora:
// ao chegar em 15%, entra o modo economia e o consumo cai pela metade.
// Exiba em que hora o modo economia ligou e em quantas horas a bateria acabou.

let battery = 100
let batteryConsume = Number(prompt(`Insira quantos % de bateria o celular consome por hora:`))
let durationHours = 0

while (battery > 15) {
    durationHours++
    battery -= batteryConsume
    console.log(`Horas de duração até agora: ${durationHours}. Bateria atual: ${battery}%.`);
}
console.log(`O modo economia de bateria foi ativada na hora ${durationHours}.`);
batteryConsume /= 2


while (battery <= 15 && battery > 0) {
    durationHours++
    battery -= batteryConsume
    if (battery < 0) {
        battery = 0
    }
    console.log(`Horas de duração até agora: ${durationHours}. Bateria atual: ${battery}%.`);
}

console.log(`A bateria acabou com ${durationHours} horas de duração.`);