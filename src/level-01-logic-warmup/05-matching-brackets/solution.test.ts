import { describe, it, expect } from 'vitest';
import { isBalancedBrackets } from './solution';

describe('Level 01: Matching Brackets', () => {
  it('harus memvalidasi kurung sederhana', () => {
    expect(isBalancedBrackets('()')).toBe(true);
    expect(isBalancedBrackets('[]')).toBe(true);
    expect(isBalancedBrackets('{}')).toBe(true);
  });

  it('harus memvalidasi kombinasi kurung majemuk yang benar', () => {
    expect(isBalancedBrackets('()[]{}')).toBe(true);
    expect(isBalancedBrackets('{[]}')).toBe(true);
    expect(isBalancedBrackets('({[]})')).toBe(true);
  });

  it('harus mendeteksi kurung yang tidak cocok', () => {
    expect(isBalancedBrackets('(]')).toBe(false);
    expect(isBalancedBrackets('([)]')).toBe(false);
    expect(isBalancedBrackets('}{')).toBe(false);
  });

  it('harus mendeteksi kurung buka/tutup yang menggantung', () => {
    expect(isBalancedBrackets('(')).toBe(false);
    expect(isBalancedBrackets(')')).toBe(false);
    expect(isBalancedBrackets('(()')).toBe(false);
  });

  it('harus mengembalikan true untuk string kosong', () => {
    expect(isBalancedBrackets('')).toBe(true);
  });
});
