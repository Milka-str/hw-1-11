"use strict";

var obj = {
  "Коля": '200',
  "Вася": '300',
  "Петя": '400'
};

for (var key in obj) {
  console.log("".concat(key, " \u2014 \u0437\u0430\u0440\u043F\u043B\u0430\u0442\u0430 ").concat(obj[key], " \u0434\u043E\u043B\u043B\u0430\u0440\u043E\u0432"));
}