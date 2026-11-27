# LR_IK-43_Ivaniuk — завдання з JavaScript

![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)

Репозиторій з практичними JS-завданнями з дисципліни **«WEB-орієнтовані технології. Frontend розробки»**.

**Виконавець:** Іванюк Владислав, група ІК-43, ФІОТ (№3 у списку → непарні варіанти / варіант №3)

🔗 **Жива сторінка:** https://oneshotsss.github.io/LR_IK-43_Ivaniuk/
📄 **Звіт:** https://oneshotsss.github.io/IK-43_appRECORD-IvaniukVladyslav-FIOT-2026/lab4.html

---

## Структура

```
LR_IK-43_Ivaniuk/
├── index.html            — сторінка з вкладками ЛР №4 / ЛР №5, кнопками завдань і панеллю Console
├── style.css
└── js/
    ├── lesson-4.js       — ЛР №4: умови в коментарях + розв'язки завдань 1–8
    ├── calculator.js     — ЛР №4, завдання 9 (варіант 3): калькулятор
    ├── lesson-5.js       — ЛР №5: об'єкти, деструктуризація, callback, стрілочні функції
    ├── console-mirror.js — дублює console.log / alert у панель на сторінці
    └── app.js            — обробники кнопок
```

## ЛР №4 — основи JavaScript, масиви, функції

| № | Завдання | Що використано |
|---|---|---|
| 1 | Число додатнє / від'ємне / нуль | `prompt`, шаблонні рядки, `if…else`, `alert` |
| 2 | Пора року за номером | `switch-case` з `default` |
| 3 | Вхід Admin / User | перевірка логіна й пароля, Cancel |
| 4 | `makeTransaction` | функції з параметрами, `return` |
| 5 | `checkForSpam` | `toLowerCase`, `includes` |
| 6 | `filterArray` | цикл `for`, `push` |
| 7 | Вар. 3: масив B = max·A, сортування вставкою | власні функції, сортування |
| 8 | Двовимірний масив ± чисел | `Math.random`, `console.table` |
| 9 | Вар. 3: **калькулятор** | `+ − × ÷ % √x xʸ`, клавіатура, обробка помилок |

## ЛР №5 — об'єкти та перебираючі методи (варіант №3)

| Підтема | Завдання |
|---|---|
| Об'єкт | 3, 7 |
| Методи об'єкта | 3, 10 |
| Масив об'єктів | 3, 8 |
| Деструктуризація | 3, 7, 10 |
| Callback | 3, 9 |
| Стрілочні функції | 3, 6 |
| Стрілочні функції як колбеки | 3, 5, 8 |
| Перебираючі методи масиву | 3, 5, 10 |
| Практичне завдання №2 | контрольні завдання 1–12 |

## Як запустити

1. Відкрити `index.html` (або *Open with Live Server* у VS Code).
2. Обрати вкладку ЛР і натиснути кнопку завдання.
3. Результат — у **Console** (F12) та в панелі на сторінці.

Тестові дані для завдання 3 ЛР №4: `Admin` / `admin123`, `User` / `user123`.
