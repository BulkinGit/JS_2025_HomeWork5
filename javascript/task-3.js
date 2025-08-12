/*
Задача 2. Створити 10 елементів для введення цін продуктів
*/

if (confirm("Почати тестування?")) {
  for (let i = 1; i <= 10; i += 1) {
    document.write(`Product # ${i} <input type="number"> <br>`);
  }
}
