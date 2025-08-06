const [P1, C1, P2, C2] = input.trim().split(" ").map(Number);

// Calcula os produtos dos pesos pelos comprimentos
const esquerda = P1 * C1;
const direita = P2 * C2;

// Verifica o equilíbrio
if (esquerda === direita) {
    console.log(0);
} else if (esquerda > direita) {
    console.log(-1);
} else {
    console.log(1);
}
