// Запуск завдань за кнопками: data-task="task1" → виклик window.task1()
document.querySelectorAll('.task-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    const fn = window[btn.dataset.task];
    if (typeof fn === 'function') fn();
  });
});

const clearBtn = document.getElementById('clear-console');
if (clearBtn) clearBtn.addEventListener('click', () => window.clearMirror());
