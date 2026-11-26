// 15. Rodízio de São Paulo.** Leia o final da placa, o dia da semana e a hora. Informe se o carro pode circular.
// - Segunda: 1 e 2 | Terça: 3 e 4 | Quarta: 5 e 6 | Quinta: 7 e 8 | Sexta: 9 e 0
// - Horários restritos: 7h às 10h e 17h às 20h

let plate = Number(prompt(`Insira o último digito da sua placa:`))
let weekDay = prompt(`Insira o dia da semana:`)
let time = Number(prompt(`Que horas são? (0 a 23, sem minutos)`))
let restrictedDay = undefined

switch (plate) {
    case 1:
    case 2:
        restrictedDay = 'Segunda'
        break;
    case 3:
    case 4:
        restrictedDay = 'Terça'
        break;
    case 5:
    case 6:
        restrictedDay = 'Quarta'
        break;
    case 7:
    case 8:
        restrictedDay = 'Quinta'
        break;
    case 9:
    case 0:
        restrictedDay = 'Sexta'
        break;
    default:
        break;
}


// Função que verifica se a hora atual é restrita
function isRestrictedTime(time) {
    return ( (time >= 7 && time < 10) || (time >= 17 && time < 20) )
}


if (weekDay === restrictedDay && isRestrictedTime(time)) {
    console.log(`Seu carro não pode circular agora.`);
} else {
    console.log(`Seu carro pode circular agora.`);
    
}