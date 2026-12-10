import { describe, expect, it } from 'vitest';
import { adToBs } from '../src/core/ad-to-bs.js';
import { bsToAd } from '../src/core/bs-to-ad.js';
import { getDaysInBsMonth } from '../src/core/bs-calendar.js';
import { MAX_BS_YEAR } from '../src/data/bs-year-data.js';

describe('adToBs', () => {
  it('should convert reference AD date (1913-04-13) to reference BS date (1970-01-01)', () => {
    const ad = new Date(1913, 3, 13); // Apr 13, 1913
    const bs = adToBs(ad);
    expect(bs.year).toBe(1970);
    expect(bs.month).toBe(1);
    expect(bs.day).toBe(1);
    expect(bs.isValid).toBe(true);
  });

  it('should correctly increment day', () => {
    const ad = new Date(1913, 3, 14);
    const bs = adToBs(ad);
    expect(bs).toEqual({ year: 1970, month: 1, day: 2, isValid: true });
  });

  it('should handle month boundary in 1970 BS', () => {
    const baishakhDays = getDaysInBsMonth(1970, 1);
    expect(adToBs(new Date(1913, 3, 13 + baishakhDays - 1))).toEqual({
      year: 1970,
      month: 1,
      day: baishakhDays,
      isValid: true,
    });
    expect(adToBs(new Date(1913, 3, 13 + baishakhDays))).toEqual({
      year: 1970,
      month: 2,
      day: 1,
      isValid: true,
    });
  });

  it('should handle AD leap years cleanly', () => {
    for (const ad of [new Date(2000, 1, 29), new Date(2020, 1, 29), new Date(2024, 1, 29)]) {
      const bs = adToBs(ad);
      const backToAd = bsToAd(bs);
      expect(backToAd.getFullYear()).toBe(ad.getFullYear());
      expect(backToAd.getMonth()).toBe(ad.getMonth());
      expect(backToAd.getDate()).toBe(ad.getDate());
    }
  });

  it('should handle month/year boundaries (Chaitra last day <-> Baishakh 1)', () => {
    for (const year of [1970, 2000, 2027, 2050, 2080, 2083]) {
      const chaitraDays = getDaysInBsMonth(year, 12);
      const lastDayAd = bsToAd({ year, month: 12, day: chaitraDays });
      const nextDayAd = new Date(
        lastDayAd.getFullYear(),
        lastDayAd.getMonth(),
        lastDayAd.getDate() + 1
      );

      expect(adToBs(lastDayAd)).toEqual({
        year,
        month: 12,
        day: chaitraDays,
        isValid: true,
      });
      expect(adToBs(nextDayAd)).toEqual({
        year: year + 1,
        month: 1,
        day: 1,
        isValid: true,
      });
    }
  });

  it('should round-trip adToBs(bsToAd(d)) across decades', () => {
    const sampleYears = [1970, 2000, 2027, 2050, 2080, 2081, 2082, 2083, 2084];
    for (const year of sampleYears) {
      for (const month of [1, 5, 9, 12]) {
        const day = month === 12 ? getDaysInBsMonth(year, month) : 15;
        const ad = bsToAd({ year, month, day });
        expect(adToBs(ad)).toEqual({ year, month, day, isValid: true });
      }
    }
  });

  it('should throw for invalid AD date or out-of-range AD dates', () => {
    expect(() => adToBs(new Date('invalid'))).toThrow('Invalid AD date');
    expect(() => adToBs(new Date(1913, 3, 12))).toThrow('AD date must be on or after 1913-04-13');

    const maxBsLastDay = getDaysInBsMonth(MAX_BS_YEAR, 12);
    const maxAd = bsToAd({ year: MAX_BS_YEAR, month: 12, day: maxBsLastDay });
    const afterMaxAd = new Date(maxAd.getFullYear(), maxAd.getMonth(), maxAd.getDate() + 1);
    expect(() => adToBs(afterMaxAd)).toThrow(
      `AD date exceeds supported BS range (1970-${MAX_BS_YEAR})`
    );
  });
});
