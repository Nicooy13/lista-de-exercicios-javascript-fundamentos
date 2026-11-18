// 12. Prioridade do chamado.** Leia a urgência (1 a 3) e o impacto (1 a 3) de um chamado de suporte. Classifique:
// - urgência 3 e impacto 3: `P1 Crítico`
// - soma 5: `P2 Alto`
// - soma 3 ou 4: `P3 Médio`
// - demais: `P4 Baixo`

let urgency = Number(prompt(`Qual a urgência do seu chamado? (Número de 1 - 3):`))
let impact = Number(prompt(`Qual o impacto do seu chamado? (Número de 1 - 3):`))
let prioridade = undefined

if (urgency > 3 || impact > 3 || urgency < 1 || impact < 1) {
    console.log("Valor invalido. Digite números apenas de 1 - 3");
} else if (urgency + impact === 6) {
    prioridade = `P1 Crítico`
} else if (urgency + impact === 5) {
    prioridade = `P2 Alto`
} else if (urgency + impact >= 3) {
    prioridade = `P3 Médio`
} else {
    prioridade = "P4 Baixo"
}

if (prioridade !== undefined) {
    console.log(`Nível de prioridade: ${prioridade}.`);
}