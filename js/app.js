// Запуск завдань за кнопками: data-task="task1" → виклик window.task1()
// Вивід потрапляє в панель Console тієї секції (ЛР), де натиснуто кнопку.
const consoleOf = (el) => el.closest('.lab').querySelector('.console__out');

document.querySelectorAll('.task-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    window.__out = consoleOf(btn);
    const fn = window[btn.dataset.task];
    if (typeof fn === 'function') fn();
  });
});

document.querySelectorAll('.console__clear').forEach((btn) => {
  btn.addEventListener('click', () => window.clearMirror(consoleOf(btn)));
});

// кнопки демо та калькулятор теж пишуть у консоль своєї секції
document.querySelectorAll('.demo, .calc').forEach((el) => {
  el.addEventListener('click', () => { window.__out = consoleOf(el); }, true);
});
