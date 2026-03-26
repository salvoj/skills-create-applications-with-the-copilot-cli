#!/usr/bin/env node

/**
 * Node.js CLI Calculator - Command Line Interface
 * 
 * Usage: node cli.js <number1> <operator> <number2>
 * Example: node cli.js 10 + 5
 */

const { calculate } = require('./calculator');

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

try {
  const result = calculate(num1, operator, num2);
  console.log(`${num1} ${operator} ${num2} = ${result}`);
} catch (error) {
  console.error(`Error: ${error.message}`);
  process.exit(1);
}
