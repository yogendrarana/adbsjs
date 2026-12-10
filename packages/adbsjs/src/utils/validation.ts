import { getDaysInBsMonth } from '../core/bs-calendar.js';
import { MAX_BS_YEAR, MIN_BS_YEAR } from '../data/bs-year-data.js';

/**
 * Validates BS Year, Month, and Day.
 * Throws an Error if invalid.
 */
export function validateBsDate(year: number, month: number, day: number): void {
  if (year < MIN_BS_YEAR || year > MAX_BS_YEAR) {
    throw new Error(`Year must be between ${MIN_BS_YEAR} and ${MAX_BS_YEAR}, got ${year}`);
  }

  if (month < 1 || month > 12) {
    throw new Error(`Month must be between 1 and 12, got ${month}`);
  }

  const daysInMonth = getDaysInBsMonth(year, month);
  if (day < 1 || day > daysInMonth) {
    throw new Error(`Day must be between 1 and ${daysInMonth} for ${year}-${month}, got ${day}`);
  }
}

/**
 * Checks if a BS date is valid without throwing an error.
 */
export function isValidBsDate(year: number, month: number, day: number): boolean {
  try {
    validateBsDate(year, month, day);
    return true;
  } catch {
    return false;
  }
}
