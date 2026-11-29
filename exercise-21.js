// 21. Escada de blocos.** Leia uma altura N e desenhe uma escada com `#` alinhada à direita. 
// Proibido usar `repeat()`.

let staircaseHeight = Number(prompt(`Insira a altura da sua escada:`))
let staircase = ''

for (let height = 0; height < staircaseHeight; height++) {
    staircase += '#'
    console.log(staircase.padStart(staircaseHeight, ' '));
}