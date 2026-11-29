// 22. Palíndromo.** Leia uma palavra, inverta com um `for` decrescente e informe se ela é um palíndromo 
// (ex: `arara`, `radar`).

let word = prompt('Digite uma palavra:').toLowerCase() // aprendi toLowerCase agora e em vários outros exercícios teria sido útil
let invertedWord = ''

for (const letter of word) {
    invertedWord = letter + invertedWord
}

if (invertedWord === word) {
    console.log(`A palavra "${word}" é um palíndromo.`);
} else {
    console.log(`A palavra "${word}" não é um palíndromo.`);
}
