import { describe, it, expect } from 'vitest';
import { reverseString } from './solution';

describe('Level 01: Reverse String', () => {
  it('harus membalik kata sederhana', () => {
    expect(reverseString('hello')).toBe('olleh');
    expect(reverseString('world')).toBe('dlrow');
  });

  it('harus mempertahankan huruf kapital dan kecil', () => {
    expect(reverseString('TypeScript')).toBe('tpircSepyT');
    expect(reverseString('JavaScript')).toBe('tpircSavaJ');
  });

  it('harus menangani string dengan spasi dan tanda baca', () => {
    expect(reverseString('hello world!')).toBe('!dlrow olleh');
    expect(reverseString('a b c')).toBe('c b a');
  });

  it('harus menangani string kosong dan 1 karakter', () => {
    expect(reverseString('')).toBe('');
    expect(reverseString('x')).toBe('x');
  });

  it('harus menangani karakter angka dan simbol', () => {
    expect(reverseString('12345')).toBe('54321');
    expect(reverseString('!@#$%')).toBe('%$#@!');
  });
});
