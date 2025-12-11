let button1 = document.querySelector('#btn1'); /* Знаходимо кнопку із id="btn1" */
let txt = document.querySelector('#txt1'); /* Знаходимо елемент із id="txt1" для виведення результату */

button1.addEventListener('click', () => { /* Додаємо обробник події кліку на кнопку */
    a = Number(document.querySelector('#inp1').value) /* Отримуємо значення з поля вводу із id="inp1" і перетворюємо його на число */
    b = Number(document.querySelector('#inp2').value) /* Отримуємо значення з поля вводу із id="inp2" і перетворюємо його на число */
    c = a + b /* Обчислюємо суму a і b */
    txt.innerHTML = "Результат " + (c); /* Виводимо результат у елемент із id="txt1" */
})