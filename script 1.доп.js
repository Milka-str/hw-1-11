let k = 100;
let iterations = 0;

while (k >= 0) {
  k = k - 7;
  iterations++;
}

console.log(`Результат вычитания: ${k}`);
console.log(`Количество итераций: ${iterations - 1}`);
