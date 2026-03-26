/**
 * Comprehensive Unit Tests for Calculator
 * 
 * Tests all basic arithmetic operations:
 * - Addition
 * - Subtraction
 * - Multiplication
 * - Division
 * - Edge cases (division by zero, negative numbers, decimals)
 */

const { add, subtract, multiply, divide, calculate } = require('../calculator');

describe('Calculator Module', () => {
  
  describe('Addition', () => {
    test('should add two positive numbers: 2 + 3', () => {
      expect(add(2, 3)).toBe(5);
    });

    test('should add positive and negative numbers', () => {
      expect(add(10, -5)).toBe(5);
    });

    test('should add two negative numbers', () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test('should handle decimal numbers', () => {
      expect(add(2.5, 3.5)).toBe(6);
    });

    test('should add zero', () => {
      expect(add(5, 0)).toBe(5);
      expect(add(0, 5)).toBe(5);
    });

    test('should add large numbers', () => {
      expect(add(1000000, 2000000)).toBe(3000000);
    });
  });

  describe('Subtraction', () => {
    test('should subtract two positive numbers: 10 - 4', () => {
      expect(subtract(10, 4)).toBe(6);
    });

    test('should subtract resulting in negative', () => {
      expect(subtract(5, 10)).toBe(-5);
    });

    test('should subtract negative numbers', () => {
      expect(subtract(10, -5)).toBe(15);
      expect(subtract(-10, -5)).toBe(-5);
    });

    test('should handle decimal numbers', () => {
      expect(subtract(10.5, 3.5)).toBe(7);
    });

    test('should subtract zero', () => {
      expect(subtract(5, 0)).toBe(5);
      expect(subtract(0, 5)).toBe(-5);
    });

    test('should subtract same number', () => {
      expect(subtract(7, 7)).toBe(0);
    });
  });

  describe('Multiplication', () => {
    test('should multiply two positive numbers: 45 * 2', () => {
      expect(multiply(45, 2)).toBe(90);
    });

    test('should multiply positive by negative', () => {
      expect(multiply(5, -3)).toBe(-15);
    });

    test('should multiply two negative numbers', () => {
      expect(multiply(-5, -3)).toBe(15);
    });

    test('should handle decimal numbers', () => {
      expect(multiply(2.5, 4)).toBe(10);
    });

    test('should multiply by zero', () => {
      expect(multiply(5, 0)).toBe(0);
      expect(multiply(0, 5)).toBe(0);
    });

    test('should multiply by one', () => {
      expect(multiply(7, 1)).toBe(7);
    });

    test('should multiply large numbers', () => {
      expect(multiply(1000, 2000)).toBe(2000000);
    });
  });

  describe('Division', () => {
    test('should divide two positive numbers: 20 / 5', () => {
      expect(divide(20, 5)).toBe(4);
    });

    test('should divide positive by negative', () => {
      expect(divide(10, -2)).toBe(-5);
    });

    test('should divide two negative numbers', () => {
      expect(divide(-10, -2)).toBe(5);
    });

    test('should handle decimal division', () => {
      expect(divide(10, 4)).toBe(2.5);
    });

    test('should divide by one', () => {
      expect(divide(7, 1)).toBe(7);
    });

    test('should handle division resulting in decimal', () => {
      expect(divide(1, 3)).toBeCloseTo(0.333333, 5);
    });

    test('should throw error when dividing by zero', () => {
      expect(() => divide(10, 0)).toThrow('Cannot divide by zero');
    });

    test('should throw error when dividing zero by zero', () => {
      expect(() => divide(0, 0)).toThrow('Cannot divide by zero');
    });

    test('should divide zero by non-zero number', () => {
      expect(divide(0, 5)).toBe(0);
    });
  });

  describe('Calculate Function (Main API)', () => {
    test('should handle addition with + operator', () => {
      expect(calculate(2, '+', 3)).toBe(5);
    });

    test('should handle subtraction with - operator', () => {
      expect(calculate(10, '-', 4)).toBe(6);
    });

    test('should handle multiplication with * operator', () => {
      expect(calculate(45, '*', 2)).toBe(90);
    });

    test('should handle division with / operator', () => {
      expect(calculate(20, '/', 5)).toBe(4);
    });

    test('should throw error for invalid operator', () => {
      expect(() => calculate(10, '%', 3)).toThrow("Invalid operator '%'");
    });

    test('should throw error on division by zero via calculate', () => {
      expect(() => calculate(10, '/', 0)).toThrow('Cannot divide by zero');
    });

    test('should handle negative numbers in calculate', () => {
      expect(calculate(-5, '+', 3)).toBe(-2);
      expect(calculate(-10, '-', -5)).toBe(-5);
      expect(calculate(-4, '*', -3)).toBe(12);
      expect(calculate(-20, '/', -4)).toBe(5);
    });

    test('should handle decimal numbers in calculate', () => {
      expect(calculate(2.5, '+', 3.5)).toBe(6);
      expect(calculate(10.5, '-', 3.5)).toBe(7);
      expect(calculate(2.5, '*', 4)).toBe(10);
      expect(calculate(10, '/', 4)).toBe(2.5);
    });

    test('should handle zero in calculate', () => {
      expect(calculate(0, '+', 5)).toBe(5);
      expect(calculate(0, '-', 5)).toBe(-5);
      expect(calculate(0, '*', 5)).toBe(0);
      expect(calculate(0, '/', 5)).toBe(0);
    });
  });

  describe('Edge Cases and Complex Scenarios', () => {
    test('should handle very small decimal numbers', () => {
      expect(divide(0.001, 0.001)).toBe(1);
    });

    test('should handle very large numbers', () => {
      expect(add(999999999, 1)).toBe(1000000000);
    });

    test('should maintain precision with decimals', () => {
      expect(calculate(0.1, '+', 0.2)).toBeCloseTo(0.3, 5);
    });

    test('should chain operations correctly', () => {
      let result = calculate(10, '+', 5); // 15
      result = calculate(result, '*', 2); // 30
      result = calculate(result, '/', 3); // 10
      expect(result).toBe(10);
    });
  });
});
