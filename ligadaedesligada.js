
const N = parseInt(input[0]);
const comandos = input[1].trim().split(" ").map(Number);

let A = 0; // apagada
let B = 0; // apagada

for (let i = 0; i < N; i++) {
    const botao = comandos[i];
    
    if (botao === 1) {
        A = 1 - A; // inverte A
    } else if (botao === 2) {
        A = 1 - A; // inverte A
        B = 1 - B; // inverte B
    }
}

console.log(A);
console.log(B);
