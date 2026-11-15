# lista-de-exercicios-javascript-fundamentos

Repositório criado com a intenção de armazenar exercícios de uma atividade de fundamentos de javascript.

## Instruções da atividade:


**Regras gerais**

- Entrada com `prompt()` e saída com `console.log()`.
- Converta entradas numéricas com `Number()` ou `parseFloat()`.
- Valores em dinheiro sempre com duas casas (`toFixed(2)`).
- Um arquivo por exercício: exercise-01.js, exercise-02.js, ...

### Bloco 1: Variáveis, operadores e console

**1. Racha da conta.** Leia o valor da conta, o número de pessoas e se vai ter os 10% de serviço (`s` ou `n`). Exiba quanto cada pessoa paga.

**2. Bilhete Único.** Leia o saldo do cartão. A tarifa é R$ 5,00. Exiba quantas viagens o saldo cobre e quanto sobra.

**3. Tempo de download.** Leia o tamanho de um arquivo em GB e a velocidade da internet em Mbps. Exiba o tempo estimado em minutos e segundos. Dica: 1 GB = 8192 Mb.

**4. Troco do caixa.** Leia um valor inteiro de troco e exiba a menor quantidade de notas de 100, 50, 20, 10, 5, 2 e moedas de 1 para formar esse valor. Use `Math.floor()` e `%`.

**5. Custo da viagem.** Leia a distância até o destino em km, o consumo do carro em km/l e o preço do litro. Exiba o custo de ida e volta e o custo por km.

---

### Bloco 2: Comparações, if, else e else if

**6. Etanol ou gasolina?** Leia o preço dos dois combustíveis. Se o etanol custar até 70% do preço da gasolina, ele compensa. Exiba qual abastecer e a diferença percentual.

**7. Frete da loja virtual.** Leia o valor da compra e o peso do pacote em kg.

- Compra acima de R$ 250: frete grátis
- Até 1 kg: R$ 15
- Até 5 kg: R$ 25
- Acima de 5 kg: R$ 25 + R$ 4 por kg excedente

**8. Bilheteria do cinema.** Ingresso de R$ 40. Leia idade, se é estudante (`s`/`n`) e o dia da semana. Tem meia quem tem menos de 12 anos, 60 ou mais, ou é estudante. Às terças, todos pagam meia. Exiba o valor final.

**9. Saudação pelo horário.** Leia hora e minuto. Valide se o horário existe. Se existir, exiba `Boa madrugada`, `Bom dia`, `Boa tarde` ou `Boa noite`.

**10. Margem consignável.** Leia o salário e o valor da parcela de um empréstimo. A parcela pode comprometer no máximo 30% do salário. Exiba `Aprovado` ou `Negado` e, se negado, qual seria a parcela máxima permitida.

**11. Qual plano de celular?**

- Plano A: R$ 55 fixo, até 20 GB
- Plano B: R$ 30 com 5 GB, mais R$ 3 por GB extra

Leia quantos GB a pessoa usa por mês e informe o plano mais barato e a economia. Se usar mais de 20 GB, o plano A não serve.

**12. Prioridade do chamado.** Leia a urgência (1 a 3) e o impacto (1 a 3) de um chamado de suporte. Classifique:

- urgência 3 e impacto 3: `P1 Crítico`
- soma 5: `P2 Alto`
- soma 3 ou 4: `P3 Médio`
- demais: `P4 Baixo`

**13. Nota com bônus de presença.** Leia duas notas e a frequência em %. Com frequência abaixo de 75%, reprova direto. Com frequência acima de 90%, a média ganha +0,5 (sem passar de 10). Depois aplique: 6 ou mais aprovado, abaixo disso reprovado.

**14. Entrada à prova de erro.** Leia um valor com `prompt()` e trate cada caso:

- usuário clicou em Cancelar (`null`): `Operação cancelada`
- campo vazio (`""`): `Nada foi digitado`
- não é número: `Valor inválido`
- número: exiba o dobro dele

Teste `==` e `===` com `null` e escreva num comentário o que mudou.

---

### Bloco 3: switch

**15. Rodízio de São Paulo.** Leia o final da placa, o dia da semana e a hora. Informe se o carro pode circular.

- Segunda: 1 e 2 | Terça: 3 e 4 | Quarta: 5 e 6 | Quinta: 7 e 8 | Sexta: 9 e 0
- Horários restritos: 7h às 10h e 17h às 20h

**16. Status HTTP.** Leia um código e exiba o significado: 200, 201, 301, 400, 401, 403, 404, 500. No `default`, use `if` para dizer só a categoria (2xx sucesso, 4xx erro do cliente, 5xx erro do servidor).

**17. Rastreio do delivery.** Leia a letra do status: `P` Pendente, `A` Aceito, `S` Saiu para entrega, `E` Entregue, `C` Cancelado. Exiba o status e se o pedido ainda pode ser cancelado (só em `P` e `A`). Use cases agrupados.

**18. Casa de câmbio.** Leia um valor em reais e o código da moeda (`USD`, `EUR`, `ARS`, `JPY`). Use cotações fixas e cobre 2% de taxa. Exiba quanto a pessoa recebe.

**19. Conta de luz.** Leia o consumo em kWh e a bandeira (`verde`, `amarela`, `vermelha1`, `vermelha2`). Tarifa base: R$ 0,80/kWh. Adicional por kWh: amarela R$ 0,02, vermelha1 R$ 0,04, vermelha2 R$ 0,08. Exiba o total.

---

### Bloco 4: for

**20. Agenda de horários.** Exiba todos os horários de atendimento entre 08:00 e 12:00, de 15 em 15 minutos, no formato `08:15` (com zero à esquerda).

**21. Escada de blocos.** Leia uma altura N e desenhe uma escada com `#` alinhada à direita. Proibido usar `repeat()`.

```
   #
  ##
 ###
####
```

**22. Palíndromo.** Leia uma palavra, inverta com um `for` decrescente e informe se ela é um palíndromo (ex: `arara`, `radar`).

**23. Raio-x da frase.** Leia uma frase e conte vogais, consoantes, espaços e números. Use `for` para percorrer e `switch` para classificar as vogais.

**24. Poupança programada.** Leia o depósito mensal e a quantidade de meses. O rendimento é de 0,5% ao mês. Exiba o saldo mês a mês e o total rendido no final.

**25. Apuração da eleição do grêmio.** Leia a quantidade de votos e depois cada voto (1, 2 ou 3 para candidatos, 0 para nulo). Exiba o total de cada um, os nulos, o vencedor ou se houve empate.

---

### Bloco 5: while

**26. Carrinho de compras.** Leia preços até o usuário digitar `fim`. Exiba a quantidade de itens, o item mais caro e o total. Acima de R$ 300, aplique 10% de desconto.

**27. Bateria do celular.** A bateria começa em 100%. Leia quanto ela gasta por hora. Simule hora a hora: ao chegar em 15%, entra o modo economia e o consumo cai pela metade. Exiba em que hora o modo economia ligou e em quantas horas a bateria acabou.

**28. Quando o dinheiro dobra?** Leia o valor investido e a taxa de rendimento mensal. Exiba quantos meses são necessários para o valor dobrar.

**29. O computador adivinha.** O usuário pensa em um número de 1 a 100. O programa chuta e o usuário responde `maior`, `menor` ou `acertou`. O programa deve sempre chutar o meio do intervalo restante. Exiba em quantas tentativas acertou.

**30. Desafio integrador: máquina de snacks.**

| Código | Produto | Preço | Estoque |
| --- | --- | --- | --- |
| A1 | Água | R$ 3,50 | 3 |
| A2 | Refrigerante | R$ 6,00 | 2 |
| B1 | Salgadinho | R$ 7,50 | 2 |
| B2 | Chocolate | R$ 5,00 | 1 |

A máquina fica ligada até o usuário digitar `sair`. A cada compra: escolher o produto (`switch`), inserir dinheiro até cobrir o preço (`while`), calcular o troco e baixar o estoque. Produto esgotado não pode ser vendido. Ao desligar, exiba o faturamento total e quantas vendas foram feitas.