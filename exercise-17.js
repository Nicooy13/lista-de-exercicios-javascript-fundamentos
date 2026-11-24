// 17. Rastreio do delivery.** Leia a letra do status: `P` Pendente, `A` Aceito, `S` Saiu para entrega, 
// `E` Entregue, `C` Cancelado. Exiba o status e se o pedido ainda pode ser cancelado (só em `P` e `A`). 
// Use cases agrupados.

let orderStatus = prompt('Insira a letra correspondente ao estado do pedido: ("P" - Pendente, "A" - Aceito, "S" - Saiu para entrega, "E" - Entregue, "C" - Cancelado')

// Switch para definir status baseado na letra
switch (orderStatus) {
    case 'P':
        orderStatus = 'Pendente'
        break;
    case 'A':
        orderStatus = 'Aceito'
        break;
    case 'S':
        orderStatus = 'Saiu para entrega'
        break;
    case 'E':
        orderStatus = 'Entregue'
        break;
    case 'C': orderStatus = 'Cancelado'
    break;
}


// Switch para detectar se ainda pode ser cancelado:
switch (orderStatus) {
    case 'Aceito':
    case 'Pendente':
        console.log(`Status: ${orderStatus}. O pedido ainda pode ser cancelado.`);
        break;
    default:
        console.log(`Status: ${orderStatus}. O pedido não pode mais ser cancelado.`);
        break;
}