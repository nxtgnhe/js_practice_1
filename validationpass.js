/* Пользователь вводит пароль. Условия:

- Длина от 6 до 20 символов
- Есть хотя бы одна цифра 
- Есть хотя бы одна заглавная буква 
- Есть хотя бы один спецсимвол !@#$%^&*  

Выведи "Пароль надёжный" или "Пароль слабый". */

let password = prompt()
let result = [];
function validation(pass) {
    if (pass.length < 6 && pass.length > 20) {
        return false;
    }
    let searchNum = /[0-9]/.test(pass)
    let searchLet = /[A-Z]/.test(pass)
    let searchSym = /[!@#$%^&*]/.test(pass)

    return searchNum && searchLet && searchSym;
}
if (validation(password)) {
    console.log(`Пароль надёжный`)
} else { 
    console.log('Пароль слабый')
}
