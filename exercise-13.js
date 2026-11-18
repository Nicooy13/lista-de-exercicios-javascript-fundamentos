// 13. Nota com bônus de presença.** Leia duas notas e a frequência em %. Com frequência abaixo de 75%, reprova direto. 
// Com frequência acima de 90%, a média ganha +0,5 (sem passar de 10). Depois aplique: 6 ou mais aprovado, abaixo disso reprovado.

let grade1 = Number(prompt("Insira a nota do aluno no 1º semestre: (1 - 10)"))
let grade2 = Number(prompt("Insira a nota do aluno no 2º semestre: (1 - 10)"))
let average = (grade1 + grade2) / 2

let attendance = Number(prompt("Insira a porcentagem de presença do aluno: "))
let studentStatus = 'Avaliação'


if (attendance < 75) {
    studentStatus = 'Reprovado'
    console.log(`Alunos reprovado por frequência abaixo de 75%. Frequência do aluno: ${attendance}%`);
} else if (attendance >= 90 && average <= 9.5) {
    average = average + 0.5
    console.log(`Alunos com frequência acima de 90% ganham bônus de 0,5 pontos na média. Frequência do aluno: ${attendance}%`);
} else if (attendance >= 90 && average > 9.5) {
    average = 10
    console.log(`Alunos com frequência acima de 90% ganham bônus de 0,5 pontos na média. Frequência do aluno: ${attendance}%`);
}

if (average >= 6 && studentStatus !== 'Reprovado') {
    studentStatus = 'Aprovado'
    console.log(`Aluno aprovado com média ${average}`);
} else if (studentStatus !== 'Reprovado') {
    studentStatus = 'Reprovado'
    console.log(`Aluno reprovado com média ${average}`);
}