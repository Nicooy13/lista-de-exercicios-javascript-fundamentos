// 6. Etanol ou gasolina?** Leia o preço dos dois combustíveis. Se o etanol custar até 70% do preço da gasolina, ele compensa. Exiba qual abastecer e a diferença percentual.
 let etanol = Number(prompt('Preço do etanol:'))
 let gasolina = Number(prompt('Preço da gasolina:'))

 if (etanol <= gasolina * 0.7) {
    console.log(`Compensaria mais comprar etanol do que gasolina.`);
    console.log(`Diferença percentual entre o preço do etanol e da gasolina: ${100 - (etanol / gasolina) * 100}%`);
} else {
    console.log(`Compensaria mais comprar gasolina do que etanol.`)
    console.log(`Diferença percentual entre o preço da gasolina e do etanol: ${100 - (gasolina / etanol) * 100}%`);
}
