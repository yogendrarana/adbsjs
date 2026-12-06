import { describe, expect, it } from 'vitest';
import { bsToAd } from '../src/core/bs-to-ad.js';

describe('bsToAd', () => {
  it('should convert reference BS date (1970-01-01) to reference AD date (1913-04-13)', () => {
    const bs = { year: 1970, month: 1, day: 1, isValid: true };
    const ad = bsToAd(bs);
    expect(ad.getFullYear()).toBe(1913);
    expect(ad.getMonth()).toBe(3); // April
    expect(ad.getDate()).toBe(13);
  });

  it('should throw for invalid or out-of-range BS dates', () => {
    expect(() => bsToAd({ year: 2080, month: 13, day: 1 })).toThrow(
      'Month must be between 1 and 12'
    );
    expect(() => bsToAd({ year: 1969, month: 1, day: 1 })).toThrow(
      'Year must be between 1970 and 2084, got 1969'
    );
    expect(() => bsToAd({ year: 2085, month: 1, day: 1 })).toThrow(
      'Year must be between 1970 and 2084, got 2085'
    );
    expect(() => bsToAd({ year: 2082, month: 2, day: 32 })).toThrow('Day must be between 1 and');
  });
});
