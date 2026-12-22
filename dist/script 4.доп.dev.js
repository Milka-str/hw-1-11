"use strict";

// Создание массива из 10 случайных чисел
var numbers = [];

for (var i = 0; i < 10; i++) {
  numbers.push(Math.floor(Math.random() * 100));
} // Поиск минимального числа в массиве


var minimum = numbers[0];

for (var _i = 1; _i < numbers.length; _i++) {
  if (numbers[_i] < minimum) {
    minimum = numbers[_i];
  }
} // Вывод минимального числа в консоль


console.log("Minimum: " + minimum);