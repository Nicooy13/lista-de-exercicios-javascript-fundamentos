// 29. O computador adivinha. O usuário pensa em um número de 1 a 100. O programa chuta e o usuário responde 
// `maior`, `menor` ou `acertou`. O programa deve sempre chutar o meio do intervalo restante. 
// Exiba em quantas tentativas acertou.

let groundNumber = 1
let maxNumber = 100

let won = false
let attempts = 0

while (!won){ // Descobri o operador lógico de negação (NOT), que converte valor para booleano se necessário, e inverte o resultado.
    attempts++
    let guessedNumber = Math.floor((maxNumber + groundNumber) / 2)
    let guess = prompt(`O seu número é ${guessedNumber}? Se sim, digite "acertou", se não, é "maior" ou "menor" que ${guessedNumber}?`)
    switch (guess){
        case `acertou`:
            won = true
            break;
        case `menor`:
            maxNumber = guessedNumber - 1
            break;
        case `maior`:
            groundNumber = guessedNumber + 1
    }
}

console.log(`Eu acertei o seu número em ${attempts} tentativas.`);