import { describe, expect, it } from 'vitest';
import { calculateSteelWeight } from '../../src/lib/calculators/steel';

describe('calculateSteelWeight', () => {
  it('calculates theoretical mass from cubic millimetres', () => {
    expect(calculateSteelWeight({ volumeMm3: 1_000_000_000 })).toBe(7850);
  });

  it('rejects a non-positive volume', () => {
    expect(() => calculateSteelWeight({ volumeMm3: 0 })).toThrow();
  });
});
