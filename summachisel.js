/* Пользователь вводит любое число (например, 547). Выведи сумму его цифр: 5 + 4 + 7 = 16. */

let input = prompt("Введите число:");
let sum = 0;

for (let char of input) {
  sum += Number(char); 
}

console.log(sum);