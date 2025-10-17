import { describe, test, expect } from 'vitest';
import { add } from './stringCalculator';

describe('String Calculator', () => {
  test('should return 0 for an empty string', () => {
    expect(add('')).toBe(0);
  });

  test('should return the number itself for a single number', () => {
    expect(add('1')).toBe(1);
    expect(add('5')).toBe(5);
  });

  test('should return sum of two numbers separated by comma', () => {
    expect(add('1,2')).toBe(3);
    expect(add('10,20')).toBe(30);
  });

  test('should handle multiple numbers separated by commas', () => {
    expect(add('1,2,3,4,5')).toBe(15);
    expect(add('10,20,30')).toBe(60);
  });

  test('should handle new lines as delimiters', () => {
    expect(add('1\n2,3')).toBe(6);
    expect(add('1\n2\n3')).toBe(6);
  });

  test('should support custom delimiters', () => {
    expect(add('//;\n1;2')).toBe(3);
    expect(add('//|\n1|2|3')).toBe(6);
    expect(add('//sep\n2sep5')).toBe(7);
  });

  test('should throw exception for negative numbers', () => {
    expect(() => add('1,-2,3,-4')).toThrow('negative numbers not allowed: -2,-4');
  });

  test('should ignore numbers greater than 1000', () => {
    expect(add('2,1001')).toBe(2);
    expect(add('1000,1001,1')).toBe(1001);
  });
});