// JavaScript code
const display = document.getElementById('display'); // Reference to the display element
let currentInput = ''; // Store current input
let operator = null; // Store the selected operator
let firstOperand = null; // Store the first operand

// Add click event listeners to all buttons
document.querySelectorAll('.buttons button').forEach(button => {
    button.addEventListener('click', () => {
        const value = button.textContent; // Get button text

        // Handle number and decimal input
        if (/[0-9.]/.test(value)) {
            currentInput += value; // Append value to current input
            display.textContent = currentInput; // Update display
        } 
        // Handle clear button
        else if (value === 'C') {
            currentInput = ''; // Reset input
            operator = null; // Reset operator
            firstOperand = null; // Reset first operand
            display.textContent = '0'; // Reset display to '0'
        } 
        // Handle operator input
        else if (['+', '-', '*', '/'].includes(value)) {
            if (firstOperand === null) {
                firstOperand = parseFloat(currentInput); // Set first operand
            } else {
                calculate(); // Perform calculation if first operand is already set
            }
            operator = value; // Set operator
            currentInput = ''; // Clear current input for next number
        } 
        // Handle equal button
        else if (value === '=') {
            calculate(); // Perform calculation
        } 
        // Handle scientific functions
        else if (['sin', 'cos', 'tan', 'log', 'sqrt'].includes(value)) {
            handleScientificFunction(value); // Call function for scientific operations
        } 
        // Handle power and parentheses
        else if (value === 'pow' || value === '(' || value === ')') {
            currentInput += value; // Append to current input
            display.textContent = currentInput; // Update display
        }
    });
});

// Function to perform calculations
function calculate() {
    if (operator && firstOperand !== null) {
        const secondOperand = parseFloat(currentInput); // Get second operand
        let result; // Variable to store result
        switch (operator) {
            case '+':
                result = firstOperand + secondOperand; // Addition
                break;
            case '-':
                result = firstOperand - secondOperand; // Subtraction
                break;
            case '*':
                result = firstOperand * secondOperand; // Multiplication
                break;
            case '/':
                result = firstOperand / secondOperand; // Division
                break;
            default:
                return; // Exit if no valid operator
        }
        display.textContent = result; // Show result
        currentInput = result.toString(); // Update current input
        operator = null; // Reset operator
        firstOperand = null; // Reset first operand
    }
}

// Function to handle scientific calculations
function handleScientificFunction(func) {
    const inputValue = parseFloat(currentInput); // Get current input value
    let result;
    switch (func) {
        case 'sin':
            result = Math.sin(inputValue); // Calculate sine
            break;
        case 'cos':
            result = Math.cos(inputValue); // Calculate cosine
            break;
        case 'tan':
            result = Math.tan(inputValue); // Calculate tangent
            break;
        case 'log':
            result = Math.log10(inputValue); // Calculate logarithm
            break;
        case 'sqrt':
            result = Math.sqrt(inputValue); // Calculate square root
            break;
        default:
            return; // Exit if no valid function
    }
    display.textContent = result; // Show result
    currentInput = result.toString(); // Update current input
}
