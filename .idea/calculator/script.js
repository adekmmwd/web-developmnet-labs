
let currentOperand = '0';
let previousOperand = '';
let operation = undefined;


const numberButtons = document.querySelectorAll('[data-number]');
const operatorButtons = document.querySelectorAll('[data-operator]');
const equalsButton = document.querySelector('[data-equals]');
const allClearButton = document.querySelector('[data-all-clear]');
const previousOperandTextElement = document.querySelector('[data-previous-operand]');
const currentOperandTextElement = document.querySelector('[data-current-operand]');



function clear() {
    currentOperand = '0';
    previousOperand = '';
    operation = undefined;
}

function appendNumber(number) {
    if (number === '.' && currentOperand.includes('.')) return;

    // Replace initial '0' unless it's a decimal point
    if (currentOperand === '0' && number !== '.') {
        currentOperand = number.toString();
    } else {
        currentOperand = currentOperand.toString() + number.toString();
    }
}

function chooseOperation(op) {
    if (currentOperand === '') return;
    if (previousOperand !== '') {
        compute();
    }
    operation = op;
    previousOperand = currentOperand;
    currentOperand = '';
}

function compute() {
    let computation;
    const prev = parseFloat(previousOperand);
    const current = parseFloat(currentOperand);

    if (isNaN(prev) || isNaN(current)) return;

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '×':
            computation = prev * current;
            break;
        case '÷':
            computation = prev / current;
            break;
        case '%':
            computation = current / 100;
            previousOperand = '';
            operation = undefined;
            break;
        default:
            return;
    }
    currentOperand = computation.toString();
    operation = undefined;
    previousOperand = '';
}

function toggleSign() {
    if (currentOperand === '0' || currentOperand === '') return;
    if (currentOperand.startsWith('-')) {
        currentOperand = currentOperand.substring(1);
    } else {
        currentOperand = '-' + currentOperand;
    }
}

function updateDisplay() {
    currentOperandTextElement.innerText = currentOperand;

    if (operation != null) {
        previousOperandTextElement.innerText =
            `${previousOperand} ${operation}`;
    } else {
        previousOperandTextElement.innerText = '';
    }
}



numberButtons.forEach(button => {
    button.addEventListener('click', () => {
        const value = button.innerText;

        if (value === '+/-') {
            toggleSign();
        } else {
            appendNumber(value);
        }
        updateDisplay();
    });
});


operatorButtons.forEach(button => {
    button.addEventListener('click', () => {
        chooseOperation(button.innerText);
        updateDisplay();
    });
});


equalsButton.addEventListener('click', () => {
    compute();
    updateDisplay();
});


allClearButton.addEventListener('click', () => {
    clear();
    updateDisplay();
});


updateDisplay();