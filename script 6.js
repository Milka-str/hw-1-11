let firstFriday = 5; // Номер первой пятницы месяца
for (let day = 1; day <= 31; day++) {
  if ((day - firstFriday) % 7 === 0) {
    console.log(`Сегодня пятница, ${day}-е число. Необходимо подготовить отчет.`);
  }
}
