/* Пользователь вводит один символ. 
Если это цифра от '0' до '9', выведи "Цифра". 
Если латинская буква от 'a' до 'z', выведи "Буква". 
Если что-то другое — "Неизвестный символ". */
function input(userInput) {
if (userInput >= 0 || userInput <= 9) {
    return 'Цифра'
} else if (userInput >= 'a' || userInput <= 'z') {
    return 'Буква'
} else {
    return 'Неизвестный символ'
}
}

let userInput = prompt(); 
if (userInput && userInput.length === 1) {
    console.log(input(userInput));
} else {
    console.log("Пожалуйста, введите один символ")
}
input(userInput)
