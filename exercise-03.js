// 3. Tempo de download.** Leia o tamanho de um arquivo em GB e a velocidade da internet em Mbps. 
// Exiba o tempo estimado em minutos e segundos. Dica: 1 GB = 8192 Mb.

let fileSize = Number(prompt('Tamanho do arquivo em GB:')) * 8192
let netSpeed = Number(prompt('Velocidade da internet em Mbps:'))

if (fileSize > 0 && netSpeed > 0) {
    console.log(`Seu download pode levar aproximadamente ${Math.trunc(fileSize / netSpeed / 60)} minutos e ${Math.trunc(fileSize /netSpeed % 60)} segundos para ser concluído.`);
} else if (fileSize <= 0) {
    console.log(`Não tem nada pra baixar.`);
} else {
    console.log(`Você não tem internet para baixar o arquivo.`);
}
