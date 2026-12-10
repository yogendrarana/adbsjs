import { REF_AD_DAY, REF_AD_MONTH, REF_AD_YEAR } from '../data/bs-year-data.js';
import type { BSDate } from '../types/index.js';
import { validateBsDate } from '../utils/validation.js';
import { getDaysBeforeBsYear, getDaysInBsMonth } from './bs-calendar.js';

/**
 * Convert BS date to AD date
 */
export function bsToAd(bsDate: BSDate | { year: number; month: number; day: number }): Date {
  const { year, month, day } = bsDate;

  validateBsDate(year, month, day);

  let totalDays = getDaysBeforeBsYear(year);

  for (let m = 1; m < month; m++) {
    totalDays += getDaysInBsMonth(year, m);
  }

  // Add remaining days (day - 1 because 1st of month adds 0 days)
  totalDays += day - 1;

  return new Date(REF_AD_YEAR, REF_AD_MONTH, REF_AD_DAY + totalDays);
}
