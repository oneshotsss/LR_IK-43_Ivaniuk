// Дублює console.log / console.table / alert у панель на сторінці,
// щоб результати було видно без відкриття DevTools.
(function () {
  // куди писати: панель Console секції, з якої запущено завдання
  const out = () => window.__out || document.querySelector('.console__out');

  function format(value) {
    if (typeof value === 'string') return value;
    try {
      return JSON.stringify(value);
    } catch (e) {
      return String(value);
    }
  }

  function print(text, type) {
    const box = out();
    if (!box) return;
    const line = document.createElement('div');
    line.className = `console__line console__line--${type}`;
    line.textContent = text;
    box.appendChild(line);
    box.scrollTop = box.scrollHeight;
  }

  const origLog = console.log.bind(console);
  console.log = (...args) => {
    origLog(...args);
    print(args.map(format).join(' '), 'log');
  };

  const origTable = console.table.bind(console);
  console.table = (data) => {
    origTable(data);
    if (Array.isArray(data)) {
      data.forEach((row, i) => print(`${i}: ${format(row)}`, 'table'));
    } else {
      print(format(data), 'table');
    }
  };

  const origAlert = window.alert.bind(window);
  window.alert = (msg) => {
    print(`alert: ${msg}`, 'alert');
    origAlert(msg);
  };

  window.clearMirror = (box = out()) => {
    if (box) box.innerHTML = '';
    console.clear();
  };
})();
