// Создание массива из 10 случайных чисел
let numbers = [];
for (let i = 0; i < 10; i++) {
 numbers.push(Math.floor(Math.random() * 100));
}

// Поиск минимального числа в массиве
let minimum = numbers[0];
for (let i = 1; i < numbers.length; i++) {
 if (numbers[i] < minimum) {
 minimum = numbers[i];
  }
}

// Вывод минимального числа в консоль
console.log("Minimum: " + minimum);
