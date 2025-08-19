import { describe, it, expect } from 'vitest';
import { sum } from '../src/sum';

describe('sum', () => {
  it('adds two positive numbers', () => {
    expect(sum(2, 3)).toBe(5);
  });

  it('adds negatives', () => {
    expect(sum(-2, -5)).toBe(-7);
  });

  it('works with zero', () => {
    expect(sum(0, 5)).toBe(5);
  });
});
