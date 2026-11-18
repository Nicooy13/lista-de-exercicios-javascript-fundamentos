// 14. Entrada à prova de erro.** Leia um valor com `prompt()` e trate cada caso:
// - usuário clicou em Cancelar (`null`): `Operação cancelada`
// - campo vazio (`""`): `Nada foi digitado`
// - não é número: `Valor inválido`
// - número: exiba o dobro dele

let input = prompt('Insira um número.')

if (input === null) {
    console.log(`Operação cancelada.`);
} else if (input === "") {
    console.log(`Nada foi digitado.`);
} else if (isNaN(input)) {
    console.log(`Valor inválido (não é um número).`);
} else {
    input = Number(input)
    console.log(`Dobro de ${input} = ${input * 2}`);
}