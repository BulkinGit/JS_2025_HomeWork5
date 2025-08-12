/*
Задача 5. Вивести таблицю з 3 рядків і 7 стовпців
*/
if (confirm("Почати тестування?")) {
  document.write(`<table border="2"> `);
  for (let i = 1; i <= 3; i += 1) {
    document.write(`<tr>`);
    for (let j = 1; j <= 7; j += 1) {
      document.write(`<td>${j}</td>`);
    }
    document.write(`</tr>`);
  }
  document.write(`</table>`);
}
