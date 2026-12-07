import { getDaysInBsMonth, getDaysInBsYear } from '../data/bs-year-data.js';
import { DAYS as EN_DAYS, MONTHS as EN_MONTHS } from '../locale/en.js';
import { DAYS as NP_DAYS, MONTHS as NP_MONTHS, toNepaliDigits } from '../locale/np.js';
import type { Lang } from '../types/index.js';
import { validateBsDate } from '../utils/validation.js';
import { adToBs } from './ad-to-bs.js';
import { bsToAd } from './bs-to-ad.js';

export class BikramSambat {
  private year: number;
  private month: number;
  private day: number;

  constructor(yearOrDate?: number | Date, month?: number, day?: number) {
    if (yearOrDate instanceof Date) {
      const bs = adToBs(yearOrDate);
      this.year = bs.year;
      this.month = bs.month;
      this.day = bs.day;
    } else if (typeof yearOrDate === 'number' && month !== undefined && day !== undefined) {
      validateBsDate(yearOrDate, month, day);
      this.year = yearOrDate;
      this.month = month;
      this.day = day;
    } else if (yearOrDate === undefined) {
      const bs = adToBs(new Date());
      this.year = bs.year;
      this.month = bs.month;
      this.day = bs.day;
    } else {
      throw new Error('Invalid arguments passed to BikramSambat');
    }
  }

  public getYear(): number {
    return this.year;
  }

  public getMonth(): number {
    return this.month;
  }

  public getDay(): number {
    return this.day;
  }

  public getDate(): { year: number; month: number; day: number } {
    return {
      year: this.year,
      month: this.month,
      day: this.day,
    };
  }

  public toAD(): Date {
    return bsToAd({
      year: this.year,
      month: this.month,
      day: this.day,
      isValid: true,
    });
  }

  /**
   * Get the day of the week (0-6, Sunday-Saturday)
   */
  public getDayOfWeek(): number {
    return this.toAD().getDay();
  }

  public getMonthName(lang: Lang = 'np'): string {
    const index = this.month - 1;
    const months = lang === 'en' ? EN_MONTHS.FULL : NP_MONTHS.FULL;
    const monthName = months[index];
    if (!monthName) {
      throw new Error(`Invalid month index: ${index}`);
    }
    return monthName;
  }

  public getDayName(lang: Lang = 'np'): string {
    const index = this.getDayOfWeek();
    const days = lang === 'en' ? EN_DAYS.FULL : NP_DAYS.FULL;
    const dayName = days[index];
    if (!dayName) {
      throw new Error(`Invalid day index: ${index}`);
    }
    return dayName;
  }

  public getDaysInMonth(): number {
    return getDaysInBsMonth(this.year, this.month);
  }

  public isLeapYear(): boolean {
    return getDaysInBsYear(this.year) === 366;
  }

  public addYears(years: number): BikramSambat {
    const targetYear = this.year + years;
    const maxDays = getDaysInBsMonth(targetYear, this.month);
    const targetDay = Math.min(this.day, maxDays);
    return new BikramSambat(targetYear, this.month, targetDay);
  }

  public format(formatStr: string = 'YYYY-MM-DD', lang: Lang = 'en'): string {
    const formatNumber = (value: string): string => (lang === 'np' ? toNepaliDigits(value) : value);

    const tokens: Record<string, string> = {
      YYYY: formatNumber(String(this.year)),
      MMMM: this.getMonthName(lang),
      MM: formatNumber(String(this.month).padStart(2, '0')),
      M: formatNumber(String(this.month)),
      DD: formatNumber(String(this.day).padStart(2, '0')),
      D: formatNumber(String(this.day)),
    };

    return formatStr.replace(/YYYY|MMMM|MM|M|DD|D/g, (token) => tokens[token] ?? token);
  }

  public toString(): string {
    return `${this.year}-${String(this.month).padStart(2, '0')}-${String(this.day).padStart(2, '0')}`;
  }

  static now(): BikramSambat {
    return new BikramSambat();
  }

  static fromAD(date: Date): BikramSambat {
    return new BikramSambat(date);
  }

  static parse(dateString: string): BikramSambat {
    const match = dateString.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
    if (!match) {
      throw new Error(`Invalid date format: ${dateString}. Expected 'YYYY-MM-DD'`);
    }

    const year = parseInt(match[1] || '1970', 10);
    const month = parseInt(match[2] || '1', 10);
    const day = parseInt(match[3] || '1', 10);

    return new BikramSambat(year, month, day);
  }
}
