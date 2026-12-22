"use strict";

var k = 100;
var iterations = 0;

while (k >= 0) {
  k = k - 7;
  iterations++;
}

console.log("\u0420\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442 \u0432\u044B\u0447\u0438\u0442\u0430\u043D\u0438\u044F: ".concat(k));
console.log("\u041A\u043E\u043B\u0438\u0447\u0435\u0441\u0442\u0432\u043E \u0438\u0442\u0435\u0440\u0430\u0446\u0438\u0439: ".concat(iterations - 1));