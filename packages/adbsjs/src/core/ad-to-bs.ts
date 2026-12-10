import {
  MAX_BS_YEAR,
  REF_AD_DAY,
  REF_AD_MONTH,
  REF_AD_YEAR,
  REF_BS_YEAR,
} from '../data/bs-year-data.js';
import type { BSDate } from '../types/index.js';
import {
  findBsYearForDayOffset,
  getDaysBeforeBsYear,
  getDaysInBsMonth,
  TOTAL_SUPPORTED_BS_DAYS,
} from './bs-calendar.js';

const MS_PER_DAY = 86_400_000;

/**
 * Convert AD date to BS date
 */
export function adToBs(adDate: Date): BSDate {
  if (!(adDate instanceof Date) || Number.isNaN(adDate.getTime())) {
    throw new Error('Invalid AD date');
  }

  const utcAd = Date.UTC(adDate.getFullYear(), adDate.getMonth(), adDate.getDate());
  const utcRef = Date.UTC(REF_AD_YEAR, REF_AD_MONTH, REF_AD_DAY);
  const daysDiff = Math.floor((utcAd - utcRef) / MS_PER_DAY);

  if (daysDiff < 0) {
    throw new Error(
      `AD date must be on or after ${REF_AD_YEAR}-${String(REF_AD_MONTH + 1).padStart(2, '0')}-${String(REF_AD_DAY).padStart(2, '0')}`
    );
  }

  if (daysDiff >= TOTAL_SUPPORTED_BS_DAYS) {
    throw new Error(`AD date exceeds supported BS range (${REF_BS_YEAR}-${MAX_BS_YEAR})`);
  }

  const currentBsYear = findBsYearForDayOffset(daysDiff);
  let remainingDays = daysDiff - getDaysBeforeBsYear(currentBsYear);
  let currentBsMonth = 1;

  while (currentBsMonth <= 12) {
    const daysInMonth = getDaysInBsMonth(currentBsYear, currentBsMonth);
    if (remainingDays < daysInMonth) {
      break;
    }
    remainingDays -= daysInMonth;
    currentBsMonth++;
  }

  return {
    year: currentBsYear,
    month: currentBsMonth,
    day: 1 + remainingDays,
    isValid: true,
  };
}
