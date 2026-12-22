let book = {
  название: "Война и мир",
  автор: "Лев Толстой",
  годИздания: 1865,
  жанр: "Роман"
};

for (let key in book) {
console.log(`${key}: ${book[key]}`);
}