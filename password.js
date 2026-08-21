/* Пусть есть переменная `correctPassword = "1234"`.

Попроси пользователя ввести пароль. У него 3 попытки. После этого:

- Если угадал — напиши "Доступ разрешён".
- Если не угадал — "Доступ запрещён" */
const correctPassword = '1234'
function input(x){
    for (let i = 0; i < 3; i++) {
    let x = prompt(`Введите пароль. У вас осталось ${3 - i} попытки`);
    if (x === correctPassword) {
        console.log('Доступ разрешён')
        return;
    } 
}
     console.log('Доступ запрещён')
}


input()