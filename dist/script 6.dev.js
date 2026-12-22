"use strict";

var firstFriday = 5; // Номер первой пятницы месяца

for (var day = 1; day <= 31; day++) {
  if ((day - firstFriday) % 7 === 0) {
    console.log("\u0421\u0435\u0433\u043E\u0434\u043D\u044F \u043F\u044F\u0442\u043D\u0438\u0446\u0430, ".concat(day, "-\u0435 \u0447\u0438\u0441\u043B\u043E. \u041D\u0435\u043E\u0431\u0445\u043E\u0434\u0438\u043C\u043E \u043F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u0438\u0442\u044C \u043E\u0442\u0447\u0435\u0442."));
  }
}