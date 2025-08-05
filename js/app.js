/*-------------------------------- Constants --------------------------------*/


/*-------------------------------- Variables --------------------------------*/
let current = '';
let previous = '';
let op = '';

/*------------------------ Cached Element References ------------------------*/

const display = document.querySelector('.display');
const numbers = document.querySelectorAll('.button.number');
const operators = document.querySelectorAll('.button.operator');
const equals = document.querySelector('.button.equals');

/*----------------------------- Event Listeners -----------------------------*/
numbers.forEach(btn => btn.addEventListener('click', numberClick));
operators.forEach(btn => btn.addEventListener('click', operatorClick));
equals.addEventListener('click', calculate);

/*-------------------------------- Functions --------------------------------*/
function show(value) {
  display.textContent = value;
}

function numberClick(e) {
  current += e.target.textContent;
  show(current);
}

function operatorClick(e) {
  const value = e.target.textContent;

  if (value === 'C') {
    current = '';
    previous = '';
    op = '';
    show('');
  } else {
    op = value;
    previous = current;
    current = '';
  }
}

function calculate() {
  const a = parseFloat(previous);
  const b = parseFloat(current);
  let result = 0;

  if (op === '+') result = a + b;
  else if (op === '-') result = a - b;
  else if (op === '*') result = a * b;
  else if (op === '/') result = b !== 0 ? a / b : 'Error';

  show(result);
  current = result.toString();
  previous = '';
  op = '';
}