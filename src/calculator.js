#!/usr/bin/env node

/**
 * Node.js CLI Calculator
 * 
 * Supports the following basic arithmetic operations:
 * - Addition (+)
 * - Subtraction (-)
 * - Multiplication (*)
 * - Division (/)
 * 
 * Usage: node calculator.js <number1> <operator> <number2>
 * Example: node calculator.js 10 + 5
 */

const args = process.argv.slice(2);

if (args.length !== 3) {
  console.error('Usage: calculator <number1> <operator> <number2>');
  console.error('Operators: +, -, *, /');
  process.exit(1);
}

const num1 = parseFloat(args[0]);
const operator = args[1];
const num2 = parseFloat(args[2]);

if (isNaN(num1) || isNaN(num2)) {
  console.error('Error: Both arguments must be valid numbers');
  process.exit(1);
}

let result;

switch (operator) {
  case '+':
    // Addition operation
    result = num1 + num2;
    break;
  case '-':
    // Subtraction operation
    result = num1 - num2;
    break;
  case '*':
    // Multiplication operation
    result = num1 * num2;
    break;
  case '/':
    // Division operation
    if (num2 === 0) {
      console.error('Error: Cannot divide by zero');
      process.exit(1);
    }
    result = num1 / num2;
    break;
  default:
    console.error(`Error: Invalid operator '${operator}'`);
    console.error('Supported operators: +, -, *, /');
    process.exit(1);
}

console.log(`${num1} ${operator} ${num2} = ${result}`);
