// 25. Apuração da eleição do grêmio.** Leia a quantidade de votos e depois cada voto 
// (1, 2 ou 3 para candidatos, 0 para nulo). Exiba o total de cada um, os nulos, o vencedor ou se houve empate.

let totalVotes = Number(prompt(`Quantos votos serão apurados?:`))

let candidate1 = 0
let candidate2 = 0
let candidate3 = 0
let nullVotes = 0

for (let i = 1; i <= totalVotes; i++) {
    let vote = Number(prompt(`Você é o voto número ${i}. Vote 1, 2, ou 3, ou 0 para nulo.`))
    switch (vote) {
        case 1:
            candidate1++
            break;
        case 2:
            candidate2++
            break;
        case 3:
            candidate3++
            break;
        case 0:
            nullVotes++
            break;
    }
}

console.log(`Votos do candidato 1: ${candidate1}`);
console.log(`Votos do candidato 2: ${candidate2}`);
console.log(`Votos do candidato 3: ${candidate3}`);
console.log(`Votos no nulo: ${nullVotes}`);

let highestVotes = Math.max(candidate1, candidate2, candidate3)

if ((candidate1 + candidate2 + candidate3) === 0) {
    console.log(`Nenhum candidato recebeu votos para ser eleito.`);
} else if (candidate1 === highestVotes && candidate2 === highestVotes && candidate3 === highestVotes) {
    console.log(`Houve empate entre os três candidatos.`);
} else if (candidate1 === highestVotes && candidate2 === highestVotes) {
    console.log(`Houve empate entre o candidato 1 e o candidato 2.`);
} else if (candidate1 === highestVotes && candidate3 === highestVotes) {
    console.log(`Houve empate entre o candidato 1 e o candidato 3.`);
} else if (candidate2 === highestVotes && candidate3 === highestVotes) {
    console.log(`Houve empate entre o candidato 2 e o candidato 3.`);
} else if (candidate1 === highestVotes) {
    console.log(`O candidato 1 foi o vencedor!`);
} else if (candidate2 === highestVotes) {
    console.log(`O candidato 2 foi o vencedor!`);
} else {
    console.log(`O candidato 3 foi o vencedor!`);
}