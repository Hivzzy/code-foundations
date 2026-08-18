import { describe, it, expect } from 'vitest';
import { isPalindrome } from './solution';

describe('Level 01: Palindrome Check', () => {
  it('harus mengenali palindrom sederhana', () => {
    expect(isPalindrome('racecar')).toBe(true);
    expect(isPalindrome('level')).toBe(true);
    expect(isPalindrome('noon')).toBe(true);
  });

  it('harus mengabaikan perbedaan huruf besar dan kecil (case-insensitive)', () => {
    expect(isPalindrome('Madam')).toBe(true);
    expect(isPalindrome('RaceCar')).toBe(true);
  });

  it('harus mengabaikan spasi dan tanda baca', () => {
    expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
    expect(isPalindrome('Was it a car or a cat I saw?')).toBe(true);
  });

  it('harus mengembalikan false untuk kata yang bukan palindrom', () => {
    expect(isPalindrome('hello')).toBe(false);
    expect(isPalindrome('typescript')).toBe(false);
  });

  it('harus menangani string kosong dan single character', () => {
    expect(isPalindrome('')).toBe(true);
    expect(isPalindrome('a')).toBe(true);
  });
});
