const prompt = require('prompt-sync')()

console.log("\n¨¨¨¨ ELEIÇÕES 2026 ¨¨¨¨")
console.log("¨¨¨¨ ESCOLHA SEU CANDIDATO ¨¨¨¨\n")

console.log("13 - Lula da Silva (PT)")
console.log("15 - Eduardo Leite (PSD)")
console.log("20 - Romeu Zema (Novo)")
console.log("22 - Flávio Bolsonaro (PL)")
console.log("35 - Ronaldo Caiado (PSD)")
console.log("0 - Branco\n")

let candidato = parseInt(prompt("\nDigite o número do candidato: "));

switch (candidato) {
    case 13:
        console.log("\nEleições 2026. Você votou no Lula da Silva (PT)\n");
        break;

    case 15:
        console.log("\nEleições 2026. Você votou no Eduardo Leite (PSD)\n");
        break;

    case 20:
        console.log("\nEleições 2026. Você votou no Romeu Zema (Novo)\n");
        break;

    case 22:
        console.log("\nEleições 2026. Você votou no Flávio Bolsonaro (PL)\n");
        break;

    case 35:
        console.log("\nEleições 2026. Você votou no Ronaldo Caiado (PSD)\n");
        break;

    case 0:
        console.log("\nEleições 2026. Você votou em branco\n");
        break;

    default:
        console.log("\nOpção inválida\n");
}