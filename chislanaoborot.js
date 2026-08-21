/* Пользователь вводит число (например, 1234). Выведи его в обратном порядке: 4321.  */

let str = prompt()
function reverse(x) {
return x.split('').reverse().join('');
}
reverse(str)