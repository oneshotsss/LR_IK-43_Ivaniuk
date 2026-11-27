// =====================================================================
// ЗАВДАННЯ 9 (варіант 3). Калькулятор
// Реалізувати калькулятор мовою JavaScript. Обов'язкові операції:
// +, -, *, /, %, корінь квадратний, x^y. Кнопки з цифрами та знаками
// операцій мають бути доступні у інтерфейсі вікна.
// =====================================================================
const calculator = {
  current: '0',     // число, що вводиться зараз
  previous: null,   // перший операнд
  operator: null,   // обрана операція
  fresh: false,     // наступна цифра почне нове число

  symbols: { '+': '+', '-': '−', '*': '×', '/': '÷', '%': 'mod', '^': '^' },

  compute(a, b, op) {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? 'Помилка: ділення на 0' : a / b;
      case '%': return b === 0 ? 'Помилка: ділення на 0' : a % b;
      case '^': return a ** b;
      default: return b;
    }
  },

  round(value) {
    return typeof value === 'number' ? parseFloat(value.toPrecision(12)) : value;
  },

  inputDigit(d) {
    if (this.fresh || this.current === '0' || this.isError()) {
      this.current = d === '.' ? '0.' : d;
      this.fresh = false;
    } else if (d === '.' && this.current.includes('.')) {
      return;
    } else if (this.current.length < 15) {
      this.current += d;
    }
  },

  chooseOperator(op) {
    if (this.isError()) return;
    if (this.operator && !this.fresh) this.equals();
    this.previous = parseFloat(this.current);
    this.operator = op;
    this.fresh = true;
  },

  equals() {
    if (this.operator === null || this.isError()) return;
    const result = this.compute(this.previous, parseFloat(this.current), this.operator);
    console.log(`Калькулятор: ${this.previous} ${this.symbols[this.operator]} ${this.current} = ${this.round(result)}`);
    this.current = String(this.round(result));
    this.previous = null;
    this.operator = null;
    this.fresh = true;
  },

  sqrt() {
    const x = parseFloat(this.current);
    const result = x < 0 ? 'Помилка: √ від’ємного' : this.round(Math.sqrt(x));
    console.log(`Калькулятор: √${x} = ${result}`);
    this.current = String(result);
    this.fresh = true;
  },

  toggleSign() {
    if (this.current !== '0' && !this.isError()) {
      this.current = this.current.startsWith('-') ? this.current.slice(1) : `-${this.current}`;
    }
  },

  backspace() {
    if (this.fresh || this.isError()) return;
    this.current = this.current.length > 1 ? this.current.slice(0, -1) : '0';
    if (this.current === '-') this.current = '0';
  },

  clear() {
    this.current = '0';
    this.previous = null;
    this.operator = null;
    this.fresh = false;
  },

  isError() {
    return this.current.startsWith('Помилка');
  },

  expression() {
    return this.operator ? `${this.previous} ${this.symbols[this.operator]}` : '';
  },
};

// ----- зв'язок з інтерфейсом -----
(function initCalculator() {
  const root = document.getElementById('calc');
  if (!root) return;
  const valueEl = document.getElementById('calc-value');
  const exprEl = document.getElementById('calc-expr');

  const render = () => {
    valueEl.textContent = calculator.current;
    exprEl.textContent = calculator.expression();
  };

  root.addEventListener('click', (e) => {
    const key = e.target.closest('button');
    if (!key) return;
    const { num, op, action } = key.dataset;
    if (num !== undefined) calculator.inputDigit(num);
    if (op) calculator.chooseOperator(op);
    if (action === 'equals') calculator.equals();
    if (action === 'clear') calculator.clear();
    if (action === 'back') calculator.backspace();
    if (action === 'sqrt') calculator.sqrt();
    if (action === 'sign') calculator.toggleSign();
    render();
  });

  // керування з клавіатури
  document.addEventListener('keydown', (e) => {
    if (e.target.matches('input, textarea')) return;
    if (/^[0-9.]$/.test(e.key)) calculator.inputDigit(e.key);
    else if (['+', '-', '*', '/', '%', '^'].includes(e.key)) calculator.chooseOperator(e.key);
    else if (e.key === 'Enter' || e.key === '=') calculator.equals();
    else if (e.key === 'Backspace') calculator.backspace();
    else if (e.key === 'Escape') calculator.clear();
    else return;
    e.preventDefault();
    render();
  });

  render();
})();
