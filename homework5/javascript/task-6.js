/*
6.	 Задача 6. Вивести таблицю
*/
if (confirm("Почати тестування?")) {
  document.write(`<table border="2"> `);
  document.write(`<tr>`);
  for (let i = 1; i <= 3; i += 1) {
    document.write(`<td>${i}</td>`);
  }
  document.write(`</tr>`);
  document.write(`<tr>`);
  for (let j = 4; j <= 6; j += 1) {
    document.write(`<td>${j}</td>`);
  }
  document.write(`</tr>`);
  document.write(`<tr>`);
  for (let k = 7; k <= 9; k += 1) {
    document.write(`<td>${k}</td>`);
  }
  document.write(`</tr>`);
  document.write(`</table>`);
}
