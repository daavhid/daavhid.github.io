// DOM elements
        const display = document.querySelector('.current-operand');
        const prevDisplay = document.querySelector('.previous-operand');
        const numberButtons = document.querySelectorAll('.number');
        const operatorButtons = document.querySelectorAll('.operator');
        const equalsButton = document.querySelector('.equals');
        const clearButton = document.querySelector('.clear');
        
        // Calculator state
        let currentOperand = '0';
        let previousOperand = '';
        let operation = null;
        let resetOnNextInput = false;
        
        // Update display
        function updateDisplay() {
            display.textContent = currentOperand;
            prevDisplay.textContent = previousOperand;
        }
        
        // Append number
        function appendNumber(number) {
            if (resetOnNextInput) {
                currentOperand = number;
                resetOnNextInput = false;
            } else {
                currentOperand = currentOperand === '0' ? number : currentOperand + number;
            }
        }
        
        // Append decimal point
        function appendDecimal() {
            if (resetOnNextInput) {
                currentOperand = '0.';
                resetOnNextInput = false;
                return;
            }
            
            if (!currentOperand.includes('.')) {
                currentOperand += '.';
            }
        }
        
        // Handle operator selection
        function chooseOperator(op) {
            if (currentOperand === '') return;
            
            if (previousOperand !== '') {
                calculate();
            }
            
            operation = op;
            previousOperand = `${currentOperand} ${getOperatorSymbol(op)}`;
            resetOnNextInput = true;
        }
        
        // Calculate result
        function calculate() {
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
                    computation = prev % current;
                    break;
                default:
                    return;
            }
            
            currentOperand = computation.toString();
            operation = null;
            previousOperand = '';
            resetOnNextInput = true;
        }
        
        // Clear calculator
        function clear() {
            currentOperand = '0';
            previousOperand = '';
            operation = null;
        }
        
        // Delete last character
        function deleteLast() {
            currentOperand = currentOperand.toString().slice(0, -1);
            if (currentOperand === '') {
                currentOperand = '0';
            }
        }
        
        // Convert operator to symbol for display
        function getOperatorSymbol(op) {
            switch(op) {
                case '+': return '+';
                case '-': return '-';
                case '×': return '×';
                case '÷': return '÷';
                case '%': return '%';
                default: return '';
            }
        }
        
        // Event Listeners
        numberButtons.forEach(button => {
            button.addEventListener('click', () => {
                if (button.textContent === '.') {
                    appendDecimal();
                } else {
                    appendNumber(button.textContent);
                }
                updateDisplay();
            });
        });
        
        operatorButtons.forEach(button => {
            button.addEventListener('click', () => {
                const op = button.textContent;
                
                if (op === '←') {
                    deleteLast();
                } else if (op === '%') {
                    chooseOperator(op);
                    calculate();
                } else {
                    chooseOperator(op);
                }
                
                updateDisplay();
            });
        });
        
        equalsButton.addEventListener('click', () => {
            calculate();
            updateDisplay();
        });
        
        clearButton.addEventListener('click', () => {
            clear();
            updateDisplay();
        });
        
        // Initialize calculator
        updateDisplay();