// 20. Agenda de horários.** Exiba todos os horários de atendimento entre 08:00 e 12:00, de 15 em 15 minutos,
// no formato `08:15` (com zero à esquerda).

let hour = 8
let minutes = 0

// Transforma número em string, e usa padStart para adicionar
// um cáractere ao início da string até chegar no número de carecteres desejados
function leftZero(number) { 
    return String(number).padStart(2, '0')
}

console.log(`Horários de atendimento:`);

for (minutes = 0; hour < 12; minutes+= 15) {
    if (minutes === 60) {
        minutes = 0
        hour += 1
    }
    console.log(`${leftZero(hour)}:${leftZero(minutes)}`);
}