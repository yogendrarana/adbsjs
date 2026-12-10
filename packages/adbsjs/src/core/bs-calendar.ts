import { BS_YEAR_DAYS, MAX_BS_YEAR, MIN_BS_YEAR } from '../data/bs-year-data.js';

const TOTAL_YEARS = MAX_BS_YEAR - MIN_BS_YEAR + 1;

function validateYearAndMonth(year: number, month: number): void {
  if (!Number.isInteger(year) || year < MIN_BS_YEAR || year > MAX_BS_YEAR) {
    throw new Error(`Year ${year} out of supported range (${MIN_BS_YEAR}-${MAX_BS_YEAR})`);
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error(`Month must be between 1 and 12, got ${month}`);
  }
}

// Precomputed O(1) lookup tables derived from BS_YEAR_DAYS
const YEAR_MONTH_DAYS: number[][] = [];
const YEAR_TOTAL_DAYS: number[] = [];
const DAYS_BEFORE_YEAR: number[] = [];

let cumulativeDays = 0;
for (let yearOffset = 0; yearOffset < TOTAL_YEARS; yearOffset++) {
  const year = MIN_BS_YEAR + yearOffset;
  const monthDays = BS_YEAR_DAYS[year];
  if (monthDays?.length !== 12) {
    throw new Error(`Missing BS_YEAR_DAYS entry for BS year ${year}`);
  }

  let yearTotal = 0;
  for (const days of monthDays) {
    yearTotal += days;
  }

  YEAR_MONTH_DAYS.push([...monthDays]);
  YEAR_TOTAL_DAYS.push(yearTotal);
  DAYS_BEFORE_YEAR.push(cumulativeDays);
  cumulativeDays += yearTotal;
}

export const TOTAL_SUPPORTED_BS_DAYS = cumulativeDays;

/**
 * Get days in a specific BS month (1-12) of a year in O(1) time.
 */
export function getDaysInBsMonth(year: number, month: number): number {
  validateYearAndMonth(year, month);

  const days = YEAR_MONTH_DAYS[year - MIN_BS_YEAR]?.[month - 1];
  if (days === undefined) {
    throw new Error(`Missing cached days for BS ${year}-${month}`);
  }
  return days;
}

/**
 * Get total days in a BS year in O(1) time.
 */
export function getDaysInBsYear(year: number): number {
  if (!Number.isInteger(year) || year < MIN_BS_YEAR || year > MAX_BS_YEAR) {
    throw new Error(`Year ${year} out of supported range (${MIN_BS_YEAR}-${MAX_BS_YEAR})`);
  }

  const total = YEAR_TOTAL_DAYS[year - MIN_BS_YEAR];
  if (total === undefined) {
    throw new Error(`Missing cached total days for BS year ${year}`);
  }
  return total;
}

/**
 * Get total days elapsed from MIN_BS_YEAR-01-01 to year-01-01 in O(1) time.
 */
export function getDaysBeforeBsYear(year: number): number {
  if (!Number.isInteger(year) || year < MIN_BS_YEAR || year > MAX_BS_YEAR) {
    throw new Error(`Year ${year} out of supported range (${MIN_BS_YEAR}-${MAX_BS_YEAR})`);
  }

  const days = DAYS_BEFORE_YEAR[year - MIN_BS_YEAR];
  if (days === undefined) {
    throw new Error(`Missing cached cumulative days for BS year ${year}`);
  }
  return days;
}

/**
 * Find the BS year corresponding to a 0-based day offset from MIN_BS_YEAR-01-01.
 */
export function findBsYearForDayOffset(dayOffset: number): number {
  if (dayOffset < 0 || dayOffset >= TOTAL_SUPPORTED_BS_DAYS) {
    throw new Error(
      `Day offset ${dayOffset} out of supported range (${MIN_BS_YEAR}-${MAX_BS_YEAR})`
    );
  }

  let low = 0;
  let high = TOTAL_YEARS - 1;

  while (low <= high) {
    const mid = (low + high) >> 1;
    const start = DAYS_BEFORE_YEAR[mid];
    const length = YEAR_TOTAL_DAYS[mid];
    if (start === undefined || length === undefined) {
      break;
    }

    if (dayOffset < start) {
      high = mid - 1;
    } else if (dayOffset >= start + length) {
      low = mid + 1;
    } else {
      return MIN_BS_YEAR + mid;
    }
  }

  throw new Error(`Unable to resolve BS year for day offset ${dayOffset}`);
}
