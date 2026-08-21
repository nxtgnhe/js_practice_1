/* Пользователь вводит число и символ-разделитель (например, '_'). Выведи число с этим разделителем между каждой цифрой: */

let num = prompt(`Введите число: `);
let a = prompt(`Введите разделитель: `);
let x = []
function splition(x) {
    x = num.split('')
    return x.join(`${a}`)
}

splition(num, a);