// 23. Raio-x da frase.** Leia uma frase e conte vogais, consoantes, espaços e números. 
// Use `for` para percorrer e `switch` para classificar as vogais.

let sentence = prompt('Escreva uma frase: (sem acentos por favor eu imploro)')
let vowels = 0
let consonants = 0
let spaces = 0
let numbers = 0


for (const character of sentence.toLowerCase()) {
    
    if (character === ' ') {
        spaces++
    } else if (character >= '0' && character <= '9') {
        numbers++
    } else if (character >= 'a' && character <= 'z') {
        switch (character) {
            case 'a': case 'e': case 'i': case 'o': case 'u':
                vowels++
                break;
            default:
                consonants++
                break;
    }

    }

}

console.log('Vogais: ', vowels);
console.log('Consoantes: ', consonants);
console.log('Espaços: ', spaces);
console.log('Números: ', numbers);
