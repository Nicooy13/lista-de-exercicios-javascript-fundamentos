// 9. Saudação pelo horário.** Leia hora e minuto. Valide se o horário existe. 
// Se existir, exiba `Boa madrugada`, `Bom dia`, `Boa tarde` ou `Boa noite`.

let currentHour = Number(prompt('Que horas que são agora? (0 - 23):'))
let currentMin = Number(prompt('E quantos minutos?'))

if (currentHour < 0 || currentMin < 0 || currentHour > 23|| currentMin > 59) {
    console.log(`Insira um horário real.`);
} else if (currentHour < 6) {
    console.log(`Boa madrugada! Atualmente são ${currentHour}:${currentMin}.`);
} else if (currentHour < 12) {
    console.log(`Bom dia! Atualmente são ${currentHour}:${currentMin}.`);
} else if (currentHour < 18) {
    console.log(`Boa tarde! Atualmente são ${currentHour}:${currentMin}.`);
} else {
    console.log(`Boa noite! Atualmente são ${currentHour}:${currentMin}.`);
}