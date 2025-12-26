let display = document.getElementById('display');
let currentInput = '0';
let shouldResetDisplay = false;

function updateDisplay() {
    display.textContent = currentInput;
}

function appendChar(char) {
    if (shouldResetDisplay) {
        currentInput = '';
        shouldResetDisplay = false;
    }
    
    if (currentInput === '0' && char !== '.') {
        currentInput = char;
    } else if (char === '.' && currentInput.includes('.')) {
        return;
    } else {
        currentInput += char;
    }
    
    updateDisplay();
}

function clearDisplay() {
    currentInput = '0';
    shouldResetDisplay = false;
    updateDisplay();
}

function deleteChar() {
    if (currentInput.length > 1) {
        currentInput = currentInput.slice(0, -1);
    } else {
        currentInput = '0';
    }
    updateDisplay();
}

function calculate() {
    try {
        let expression = currentInput.replace(/×/g, '*').replace(/÷/g, '/').replace(/−/g, '-');
        
        // Basic security check - only allow numbers and basic operators
        if (/[^0-9+\-*/.%() ]/.test(expression)) {
            throw new Error('Invalid characters');
        }
        
        let result = eval(expression);
        
        if (!isFinite(result)) {
            currentInput = 'Error';
        } else {
            currentInput = String(Math.round(result * 100000000) / 100000000);
        }
    } catch (error) {
        currentInput = 'Error';
    }
    
    shouldResetDisplay = true;
    updateDisplay();
}