import { describe, it, expect } from 'vitest';
import { fizzBuzz } from './solution';

describe('Level 01: Custom FizzBuzz', () => {
  it('harus menghasilkan deret hingga n = 5', () => {
    expect(fizzBuzz(5)).toEqual(['1', '2', 'Fizz', '4', 'Buzz']);
  });

  it('harus mengenali FizzBuzz pada kelipatan 15', () => {
    const result = fizzBuzz(15);
    expect(result[14]).toBe('FizzBuzz');
    expect(result[2]).toBe('Fizz'); // angka 3
    expect(result[4]).toBe('Buzz'); // angka 5
    expect(result).toHaveLength(15);
  });

  it('harus menangani n = 1', () => {
    expect(fizzBuzz(1)).toEqual(['1']);
  });

  it('harus menangani n <= 0 dengan array kosong', () => {
    expect(fizzBuzz(0)).toEqual([]);
    expect(fizzBuzz(-5)).toEqual([]);
  });
});
