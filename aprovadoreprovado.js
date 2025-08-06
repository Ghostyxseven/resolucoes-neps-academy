let [A, B] = input.trim().split(" ").map(parseFloat);

let media = (A + B) / 2;

if (media >= 7) {
    console.log("Aprovado");
} else if (media >= 4) {
    console.log("Recuperacao");
} else {
    console.log("Reprovado");
}
