/*
Задача 0. Вивести на екран 8 кнопок з написом “Hello”.

*/

if (confirm("Почати тестування?")) {
  for (let i = 0; i < 8; i += 1) {
    document.write(`<button>Hello</button><br>`);
    console.log(`<button>${i}Hello</button>`);
  }
}
