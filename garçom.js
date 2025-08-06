const linhas = input.trim().split("\n");

let coposQuebrados = 0;

for (let i = 1; i < linhas.length; i++) {
    const [l, c] = linhas[i].split(" ").map(Number); 
    if (l > c) {
        coposQuebrados += c;
    }
}

console.log(coposQuebrados);