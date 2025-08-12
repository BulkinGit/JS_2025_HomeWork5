/*
Задача 4. Вивести таблицю з одним рядком і 7 стовпцями.
*/
if (confirm("Почати тестування?")) {
  document.write(`<table border="2"> `);
  document.write(`<tr>`);
  for (let i = 1; i <= 7; i += 1) {
    document.write(`<td>${i}</td>`);
  }
  document.write(`</tr>`);
  document.write(`</table>`);
}
