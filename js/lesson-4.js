// =====================================================================
//  ЛАБОРАТОРНА РОБОТА №4
//  Основи JavaScript у HTML-документі. Шаблонні рядки. Керування
//  порядком обчислень. Масиви. Методи масивів. Функції.
//  Виконав: Іванюк Владислав, ІК-43 (№3 у списку — непарні варіанти)
// =====================================================================

// ---------------------------------------------------------------------
// ЗАВДАННЯ 1
// Збережіть введене значення (використати метод prompt()) у змінну value.
// Вивести це значення у Console, використовуючи шаблонний рядок.
// Перевірити: введене значення від'ємне? Додатнє? Дорівнює нулю?
// Відповідь вивести за допомогою alert().
// Наприклад: при введенні 80 виведе «Число додатнє».
// Підказка: при введенні значень не забудьте зробити ряд перевірок.
// ---------------------------------------------------------------------
function task1() {
  console.log('===== Завдання 1 =====');
  const value = prompt('Введіть число:');
  console.log(`Ви ввели: ${value}`);

  if (value === null) {
    alert('Введення скасовано');
  } else if (value.trim() === '') {
    alert('Ви нічого не ввели');
  } else if (Number.isNaN(Number(value))) {
    alert(`"${value}" — це не число`);
  } else if (Number(value) > 0) {
    alert('Число додатнє');
  } else if (Number(value) < 0) {
    alert("Число від'ємне");
  } else {
    alert('Число дорівнює нулю');
  }
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 2
// Змінна number може набувати 4 значення: '1', '2', '3' або '4'
// (запитуй це значення у користувача через prompt).
// Якщо вона має значення '1', то у змінну result запишіть 'зима',
// якщо має значення '2' - 'весна' і так далі.
// Розв'яжіть завдання через switch-case.
// Не забудьте про дефолтне значення, на випадок, якщо користувач
// введе в prompt щось інше. Значення змінної result виведіть в консоль.
// ---------------------------------------------------------------------
function task2() {
  console.log('===== Завдання 2 =====');
  const number = prompt('Введіть число від 1 до 4:');
  let result;

  switch (number) {
    case '1':
      result = 'зима';
      break;
    case '2':
      result = 'весна';
      break;
    case '3':
      result = 'літо';
      break;
    case '4':
      result = 'осінь';
      break;
    default:
      result = 'невідома пора року (потрібно ввести 1, 2, 3 або 4)';
  }
  console.log(`number = ${number} → result = ${result}`);
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 3
// Є Admin та User, з відповідними паролями. (Об'явити, проініціалізувати)
// Написати програмний код, який запитуватиме у користувача логін
// (використати prompt) і виводить результат в консоль браузера,
// використовуючи шаблонний рядок.
// Після цього додайте перевірку введеного користувачем значення:
//  - якщо відвідувач вводить "Admin", то prompt запитує пароль.
//    У випадку вдалої ідентифікації в alert вивести «Hello, Admin»;
//  - якщо нічого не ввели або натиснули Cancel, то вивести в alert
//    рядок "Cancelled";
//  - в іншому випадку вивести в alert рядок "I don't know you".
// Те саме виконати з User.
// ---------------------------------------------------------------------
const ADMIN_LOGIN = 'Admin';
const ADMIN_PASSWORD = 'admin123';
const USER_LOGIN = 'User';
const USER_PASSWORD = 'user123';

function task3() {
  console.log('===== Завдання 3 =====');
  const login = prompt('Введіть логін:');
  console.log(`Введений логін: ${login}`);

  if (login === null || login.trim() === '') {
    alert('Cancelled');
    return;
  }

  let expectedPassword;
  if (login === ADMIN_LOGIN) {
    expectedPassword = ADMIN_PASSWORD;
  } else if (login === USER_LOGIN) {
    expectedPassword = USER_PASSWORD;
  } else {
    alert("I don't know you");
    return;
  }

  const password = prompt('Введіть пароль:');
  console.log(`Введений пароль: ${password === null ? 'null' : '*'.repeat(password.length)}`);

  if (password === null || password === '') {
    alert('Cancelled');
  } else if (password === expectedPassword) {
    alert(`Hello, ${login}`);
  } else {
    alert('Wrong password');
  }
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 4
// Станція з продажу ремонтних дроїдів.
// Оголоси функцію makeTransaction, яка очікує два параметри:
//  • quantity — число, що містить кількість замовлених дроїдів
//  • pricePerDroid — число, що містить вартість одного дроїда
// Напиши код функції так, щоб вона повертала рядок з повідомленням
// про покупку ремонтних дроїдів:
// "You ordered <quantity> droids worth <totalPrice> credits!"
// ---------------------------------------------------------------------
function makeTransaction(quantity, pricePerDroid) {
  const totalPrice = quantity * pricePerDroid;
  return `You ordered ${quantity} droids worth ${totalPrice} credits!`;
}

function task4() {
  console.log('===== Завдання 4 =====');
  console.log(makeTransaction(5, 3000)); // "You ordered 5 droids worth 15000 credits!"
  console.log(makeTransaction(3, 1000)); // "You ordered 3 droids worth 3000 credits!"
  console.log(makeTransaction(10, 500)); // "You ordered 10 droids worth 5000 credits!"
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 5
// Функція checkForSpam(message) приймає рядок (параметр message),
// перевіряє його на вміст заборонених слів spam і sale, і повертає
// результат перевірки. Слова в рядку можуть бути в довільному регістрі,
// наприклад SPAM або sAlE.
//  - Якщо знайдено заборонене слово (spam або sale), функція повертає true
//  - Якщо в рядку відсутні заборонені слова, функція повертає false
// ---------------------------------------------------------------------
function checkForSpam(message) {
  const text = message.toLowerCase();
  return text.includes('spam') || text.includes('sale');
}

function task5() {
  console.log('===== Завдання 5 =====');
  console.log(checkForSpam('Latest technology news'));            // false
  console.log(checkForSpam('JavaScript weekly newsletter'));      // false
  console.log(checkForSpam('Get best sale offers now!'));         // true
  console.log(checkForSpam('Amazing SalE, only tonight!'));       // true
  console.log(checkForSpam('Trust me, this is not a spam message')); // true
  console.log(checkForSpam('[SPAM] How to earn fast money?'));    // true
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 6
// Напиши функцію filterArray(numbers, value), яка приймає масив чисел
// (numbers) та значення (value) як параметри. Функція повинна повертати
// новий масив лише тих чисел із масиву numbers, які більші за value.
// Усередині функції:
//  - Створи порожній масив, у який будеш додавати підходящі числа.
//  - Використай цикл для ітерації кожного елемента масиву numbers.
//  - Використовуй умовний оператор if усередині циклу для перевірки
//    кожного елемента і додавання до свого масиву.
//  - Поверни свій новий масив з підходящими числами як результат.
// ---------------------------------------------------------------------
function filterArray(numbers, value) {
  const result = [];
  for (let i = 0; i < numbers.length; i += 1) {
    if (numbers[i] > value) {
      result.push(numbers[i]);
    }
  }
  return result;
}

function task6() {
  console.log('===== Завдання 6 =====');
  console.log(filterArray([1, 2, 3, 4, 5], 3));         // [4, 5]
  console.log(filterArray([1, 2, 3, 4, 5], 4));         // [5]
  console.log(filterArray([1, 2, 3, 4, 5], 5));         // []
  console.log(filterArray([12, 24, 8, 41, 76], 38));    // [41, 76]
  console.log(filterArray([12, 24, 8, 41, 76], 20));    // [24, 41, 76]
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 7 (варіант 3)
// 1. Заданий одновимірний масив А, кількість елементів якого задана
//    користувачем. Побудувати масив В, кожний елемент якого обчислюється
//    за формулою: b[i] = max * a[i], де max — максимальний елемент масиву А.
//    Надрукувати вхідний та вихідний масиви. Застосувати функції.
// 2. Виконати сортування вихідного масиву за зменшенням методом вставки.
//    Застосувати функції.
// ---------------------------------------------------------------------

// створення масиву з n випадкових цілих чисел у діапазоні [min, max]
function createRandomArray(n, min = -10, max = 10) {
  const arr = [];
  for (let i = 0; i < n; i += 1) {
    arr.push(Math.floor(Math.random() * (max - min + 1)) + min);
  }
  return arr;
}

// пошук максимального елемента
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i += 1) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}

// побудова масиву B: b[i] = max * a[i]
function buildArrayB(a) {
  const max = findMax(a);
  const b = [];
  for (let i = 0; i < a.length; i += 1) {
    b.push(max * a[i]);
  }
  return b;
}

// сортування вставкою за зменшенням (повертає новий масив)
function insertionSortDesc(source) {
  const arr = [...source];
  for (let i = 1; i < arr.length; i += 1) {
    const current = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] < current) {
      arr[j + 1] = arr[j];
      j -= 1;
    }
    arr[j + 1] = current;
  }
  return arr;
}

function task7() {
  console.log('===== Завдання 7 (варіант 3) =====');
  const n = Number(prompt('Введіть кількість елементів масиву A:', '8'));
  if (!Number.isInteger(n) || n <= 0) {
    alert('Кількість елементів має бути цілим додатним числом');
    return;
  }
  const a = createRandomArray(n);
  const max = findMax(a);
  const b = buildArrayB(a);
  console.log(`Вхідний масив A: [${a.join(', ')}]`);
  console.log(`Максимальний елемент A: ${max}`);
  console.log(`Вихідний масив B (b[i] = ${max} * a[i]): [${b.join(', ')}]`);

  const sorted = insertionSortDesc(b);
  console.log(`Масив B до сортування:      [${b.join(', ')}]`);
  console.log(`Масив B після сортування ↓: [${sorted.join(', ')}]`);
}

// ---------------------------------------------------------------------
// ЗАВДАННЯ 8
// Є двовимірний масив додатніх і від'ємних чисел (об'явити,
// проініціалізувати генератором випадкових чисел). Вивести у Console.
// Створити два масиви: масив додатніх чисел і масив від'ємних чисел.
// Третій елемент у додатньому масиві замінити на від'ємне значення,
// яке буде введено за допомогою prompt. Вивести у Console браузера.
// ---------------------------------------------------------------------
function createRandomMatrix(rows, cols) {
  const matrix = [];
  for (let i = 0; i < rows; i += 1) {
    matrix.push(createRandomArray(cols, -50, 50));
  }
  return matrix;
}

function task8() {
  console.log('===== Завдання 8 =====');
  const matrix = createRandomMatrix(4, 5);
  console.log('Двовимірний масив:');
  console.table(matrix);

  const positive = [];
  const negative = [];
  for (const row of matrix) {
    for (const num of row) {
      if (num > 0) positive.push(num);
      else if (num < 0) negative.push(num);
    }
  }
  console.log(`Додатні числа:   [${positive.join(', ')}]`);
  console.log(`Від'ємні числа:  [${negative.join(', ')}]`);

  const input = Number(prompt("Введіть від'ємне число для заміни 3-го елемента:", '-1'));
  if (Number.isNaN(input) || input >= 0) {
    alert("Потрібно ввести від'ємне число");
    return;
  }
  if (positive.length < 3) {
    console.log('У масиві додатніх чисел менше 3 елементів');
    return;
  }
  positive[2] = input;
  console.log(`Додатній масив після заміни 3-го елемента на ${input}: [${positive.join(', ')}]`);
}
