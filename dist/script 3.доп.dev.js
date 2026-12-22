"use strict";

var book = {
  название: "Война и мир",
  автор: "Лев Толстой",
  годИздания: 1865,
  жанр: "Роман"
};

for (var key in book) {
  console.log("".concat(key, ": ").concat(book[key]));
}