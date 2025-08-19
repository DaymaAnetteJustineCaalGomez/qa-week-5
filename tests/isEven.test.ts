import { describe, it, expect } from 'vitest';
import { isEven } from '../src/isEven';

describe('isEven', () => {
  it('true for even integers', () => {
    expect(isEven(0)).toBe(true);
    expect(isEven(2)).toBe(true);
    expect(isEven(100)).toBe(true);
  });

  it('false for odd integers', () => {
    expect(isEven(1)).toBe(false);
    expect(isEven(3)).toBe(false);
  });

  it('false for non-integers', () => {
    expect(isEven(2.5)).toBe(false);
  });
});
