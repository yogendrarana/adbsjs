import { describe, expect, it } from 'vitest';
import { BikramSambat } from '../src/core/bikram-sambat.js';

describe('BikramSambat', () => {
  describe('constructor', () => {
    it('should create a valid BS date', () => {
      const bsDate = new BikramSambat(2080, 8, 15);
      expect(bsDate.getDate()).toEqual({
        year: 2080,
        month: 8,
        day: 15,
      });
    });

    it('should throw error for invalid month', () => {
      expect(() => new BikramSambat(2080, 13, 1)).toThrow('Month must be between 1 and 12');
      expect(() => new BikramSambat(2080, 0, 1)).toThrow('Month must be between 1 and 12');
    });

    it('should throw error for invalid day', () => {
      // Bhadra 2080 has 31 days
      expect(() => new BikramSambat(2080, 5, 32)).toThrow('Day must be between 1 and 31');
      expect(() => new BikramSambat(2080, 5, 0)).toThrow('Day must be between 1 and 31');
    });

    it('should construct from AD date', () => {
      const ad = new Date(1913, 3, 13);
      const bs = new BikramSambat(ad);
      expect(bs.getYear()).toBe(1970);
      expect(bs.getMonth()).toBe(1);
      expect(bs.getDay()).toBe(1);
    });

    it('should construct from BS components and convert to AD', () => {
      const bs = new BikramSambat(1970, 1, 1);
      const ad = bs.toAD();
      expect(ad.getFullYear()).toBe(1913);
      expect(ad.getMonth()).toBe(3);
      expect(ad.getDate()).toBe(13);
    });
  });

  describe('parse', () => {
    it('should parse a valid date string', () => {
      const bsDate = BikramSambat.parse('2080-08-15');
      expect(bsDate.getDate()).toEqual({
        year: 2080,
        month: 8,
        day: 15,
      });
    });

    it('should throw error for invalid format', () => {
      expect(() => BikramSambat.parse('2080/08/15')).toThrow(
        "Invalid date format: 2080/08/15. Expected 'YYYY-MM-DD'"
      );
    });
  });

  describe('format', () => {
    it('should format the date correctly', () => {
      const bsDate = new BikramSambat(2080, 8, 15);
      expect(bsDate.format('YYYY-MM-DD')).toBe('2080-08-15');
      expect(bsDate.format('YYYY/MM/DD')).toBe('2080/08/15');
      expect(bsDate.format('D/M/YYYY')).toBe('15/8/2080');
      expect(bsDate.format('MMMM D, YYYY', 'en')).toBe('Mangsir 15, 2080');
    });

    it('should format with Nepali numerals when lang is np', () => {
      const bsDate = new BikramSambat(2080, 8, 15);
      expect(bsDate.format('MMMM D, YYYY', 'np')).toBe('मंसिर १५, २०८०');
      expect(bsDate.format('YYYY-MM-DD', 'np')).toBe('२०८०-०८-१५');
      expect(bsDate.format('D/M/YYYY', 'np')).toBe('१५/८/२०८०');
    });
  });

  describe('isLeapYear', () => {
    it('should determine leap year based on 366-day BS year', () => {
      expect(new BikramSambat(2081, 1, 1).isLeapYear()).toBe(true);
      expect(new BikramSambat(2080, 1, 1).isLeapYear()).toBe(false);
    });
  });

  describe('locale names and day of week', () => {
    it('should return correct month name in Nepali', () => {
      const bs = new BikramSambat(1970, 1, 1);
      expect(bs.getMonthName('np')).toBe('बैशाख');
    });

    it('should return correct month name in English', () => {
      const bs = new BikramSambat(1970, 1, 1);
      expect(bs.getMonthName('en')).toBe('Baisakh');
    });

    it('should get correct day of week and day name', () => {
      // Apr 13 1913 was a Sunday
      const bs = new BikramSambat(1970, 1, 1);
      expect(bs.getDayOfWeek()).toBe(0); // 0 = Sunday
      expect(bs.getDayName('en')).toBe('Sunday');
      expect(bs.getDayName('np')).toBe('आइतबार');
    });
  });

  describe('date arithmetic', () => {
    it('should add years correctly', () => {
      const bsDate = new BikramSambat(2080, 8, 15);
      const nextYear = bsDate.addYears(1);
      expect(nextYear.getDate().year).toBe(2081);
      expect(nextYear.getDate().month).toBe(8);
      expect(nextYear.getDate().day).toBe(15);
    });

    it('should handle leap year adjustment when adding years', () => {
      // Chaitra 2081 has 31 days
      const bsDate = new BikramSambat(2081, 12, 31);
      // Chaitra 2082 has 30 days
      const nextYear = bsDate.addYears(1);
      expect(nextYear.getDate()).toEqual({
        year: 2082,
        month: 12,
        day: 30, // Should be adjusted from 31 to 30
      });
    });
  });
});
