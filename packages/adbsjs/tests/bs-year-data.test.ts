import { describe, expect, it } from 'vitest';
import { getDaysInBsMonth, getDaysInBsYear } from '../src/core/bs-calendar.js';
import { BS_MONTH_RLE } from '../src/data/bs-month-rle.js';
import { MAX_BS_YEAR, MIN_BS_YEAR } from '../src/data/bs-year-data.js';

describe('bs-year-data RLE invariants', () => {
  it('should have all 12 months sum to MAX_BS_YEAR - MIN_BS_YEAR + 1 (115)', () => {
    const expectedTotalYears = MAX_BS_YEAR - MIN_BS_YEAR + 1;
    expect(expectedTotalYears).toBe(115);

    for (let month = 1; month <= 12; month++) {
      const config = BS_MONTH_RLE[month];
      expect(config).toBeDefined();
      const sum = config?.runs.reduce((acc, val) => acc + val, 0);
      expect(sum).toBe(expectedTotalYears);
    }
  });

  it('should support BS 365-day and 366-day years', () => {
    const yearLengths = new Set<number>();
    for (let year = MIN_BS_YEAR; year <= MAX_BS_YEAR; year++) {
      yearLengths.add(getDaysInBsYear(year));
    }
    expect(yearLengths.has(365)).toBe(true);
    expect(yearLengths.has(366)).toBe(true);
  });

  it('should throw for out-of-range years and invalid months', () => {
    expect(() => getDaysInBsMonth(1969, 1)).toThrow('Year 1969 out of supported range (1970-2084)');
    expect(() => getDaysInBsMonth(2085, 1)).toThrow('Year 2085 out of supported range (1970-2084)');
    expect(() => getDaysInBsMonth(2080, 0)).toThrow('Month must be between 1 and 12');
    expect(() => getDaysInBsMonth(2080, 13)).toThrow('Month must be between 1 and 12');
  });
});
