import { describe, it, expect } from 'vitest';
import { countCharFrequency, getMostFrequentChar } from './solution';

describe('Level 01: Frequency Counter', () => {
  it('harus menghitung frekuensi karakter dengan benar', () => {
    const freq = countCharFrequency('banana');
    expect(freq).toEqual({ b: 1, a: 3, n: 2 });
  });

  it('harus mengabaikan spasi dan case', () => {
    const freq = countCharFrequency('A a B b');
    expect(freq).toEqual({ a: 2, b: 2 });
  });

  it('harus menemukan karakter yang paling sering muncul', () => {
    expect(getMostFrequentChar('banana')).toBe('a');
    expect(getMostFrequentChar('hello world')).toBe('l');
  });

  it('harus mengembalikan null untuk string kosong', () => {
    expect(getMostFrequentChar('')).toBeNull();
    expect(getMostFrequentChar('   ')).toBeNull();
  });
});
