/*
  Задача 1. Вивести з використанням циклів маркований список з випадковими числами (1-100). Кількість випадкових чисел
    вводиться користувачем.
*/
const minNum = 1;
const maxNum = 100;

document.write(`<ul>`);
for (let i = 0; i < 10; i += 1) {
  const randNum = minNum + Math.floor(Math.random() * (maxNum - minNum + 1));
  document.write(`<li>${randNum}</li>`);
}
document.write(`</ul>`);
