/* 
Пусть пользователь вводит число от 1 до 100

Написать функцию, которая в качестве аргумента будет принимать это число и выводить:

- "FizzBuzz" — если делится на 3 и 5
- "Fizz" — если только на 3
- "Buzz" — если только на 5
- "Ничего" — в остальных случаях */

let a = +prompt("Введите число от 0 до 100")
function result(x) {
    if (a % 3 === 0 && a % 5 === 0) {
        console.log('FizzBuzz')
    } else if (a % 3 === 0) {
        console.log(`Fizz`)
    } else if (a % 5 === 0) {
        console.log('Buzz')
    } else {
        console.log(`Ничего`)
    }
}
result(a)