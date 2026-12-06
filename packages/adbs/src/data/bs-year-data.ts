export const MIN_BS_YEAR = 1970;
export const MAX_BS_YEAR = 2084;

// Reference anchor: 1913-04-13 AD === 1970-01-01 BS
export const REF_AD_YEAR = 1913;
export const REF_AD_MONTH = 3; // April (0-indexed)
export const REF_AD_DAY = 13;
export const REF_BS_YEAR = MIN_BS_YEAR;

export interface BsMonthRleConfig {
  name: {
    en: string;
    np: string;
  };
  days: [number, number];
  runs: number[];
  exceptions?: Record<number, number>;
}

export const BS_MONTH_RLE: Record<number, BsMonthRleConfig> = {
  1: {
    name: { en: 'Baisakh', np: 'बैशाख' },
    days: [30, 31],
    runs: [0, 1, 1, 22, 1, 3, 1, 1, 1, 3, 1, 22, 1, 3, 1, 3, 1, 22, 1, 3, 1, 22],
  },
  2: {
    name: { en: 'Jestha', np: 'जेष्ठ' },
    days: [31, 32],
    runs: [
      1, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 2, 2, 2, 3, 2, 2, 2, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2,
      2, 2, 2, 2, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 2, 2, 2, 2, 2, 1, 0, 1, 2, 1,
    ],
  },
  3: {
    name: { en: 'Asar', np: 'असार' },
    days: [31, 32],
    runs: [
      0, 1, 2, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 2,
      2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 1, 0, 1, 2,
      1,
    ],
  },
  4: {
    name: { en: 'Shrawan', np: 'श्रावण' },
    days: [31, 32],
    runs: [
      1, 2, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 2, 2,
      2, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 3, 1, 3, 1, 2, 2, 1,
    ],
  },
  5: {
    name: { en: 'Bhadra', np: 'भदौ' },
    days: [31, 32],
    runs: [59, 1, 26, 1, 28],
  },
  6: {
    name: { en: 'Asoj', np: 'असोज' },
    days: [30, 31],
    runs: [
      0, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2,
      1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1,
    ],
  },
  7: {
    name: { en: 'Kartik', np: 'कार्तिक' },
    days: [29, 30],
    runs: [0, 12, 1, 3, 1, 3, 1, 5, 1, 11, 1, 3, 1, 3, 1, 18, 1, 3, 1, 3, 1, 18, 1, 3, 1, 3, 1, 14],
  },
  8: {
    name: { en: 'Mangsir', np: 'मंसिर' },
    days: [29, 30],
    runs: [
      1, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 3, 1, 3, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2,
      2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 1,
    ],
  },
  9: {
    name: { en: 'Poush', np: 'पुष' },
    days: [29, 30],
    runs: [
      0, 1, 2, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 3, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 2,
      2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 1,
    ],
  },
  10: {
    name: { en: 'Magh', np: 'माघ' },
    days: [29, 30],
    runs: [
      1, 1, 3, 1, 3, 1, 14, 1, 3, 1, 1, 1, 3, 1, 14, 1, 3, 1, 3, 1, 3, 1, 18, 1, 3, 1, 3, 1, 3, 1,
      14, 1, 3, 1, 3,
    ],
  },
  11: {
    name: { en: 'Falgun', np: 'फाल्गुन' },
    days: [29, 30],
    runs: [
      0, 1, 1, 3, 1, 3, 1, 10, 1, 3, 1, 3, 1, 1, 1, 3, 1, 3, 1, 10, 1, 3, 1, 3, 1, 3, 1, 3, 1, 14,
      1, 3, 1, 3, 1, 3, 1, 3, 1, 10, 1, 3, 1, 3,
    ],
  },
  12: {
    name: { en: 'Chaitra', np: 'चैत्र' },
    days: [30, 31],
    runs: [
      1, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 3, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2,
      2, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 3, 1, 2, 2, 2, 2, 2, 2, 2, 1, 3, 1, 3, 1, 3, 1, 2, 1,
    ],
  },
};

function validateYearAndMonth(year: number, month: number): void {
  if (!Number.isInteger(year) || year < MIN_BS_YEAR || year > MAX_BS_YEAR) {
    throw new Error(`Year ${year} out of supported range (${MIN_BS_YEAR}-${MAX_BS_YEAR})`);
  }
  if (!Number.isInteger(month) || month < 1 || month > 12) {
    throw new Error(`Month must be between 1 and 12, got ${month}`);
  }
}

function decodeDaysInBsMonth(year: number, month: number): number {
  validateYearAndMonth(year, month);

  const config = BS_MONTH_RLE[month];
  if (!config) {
    throw new Error(`Missing RLE configuration for BS month ${month}`);
  }

  const exceptionDays = config.exceptions?.[year];
  if (exceptionDays !== undefined) {
    return exceptionDays;
  }

  const targetYearIndex = year - MIN_BS_YEAR + 1;
  let yearCount = 0;

  for (let i = 0; i < config.runs.length; i++) {
    const run = config.runs[i];
    if (run === undefined || run === 0) {
      continue;
    }
    yearCount += run;
    if (targetYearIndex <= yearCount) {
      const days = config.days[i % 2];
      if (days === undefined) {
        throw new Error(`Invalid days pair for BS month ${month}`);
      }
      return days;
    }
  }

  throw new Error(`RLE data exhausted for BS ${year}-${month}`);
}

const TOTAL_YEARS = MAX_BS_YEAR - MIN_BS_YEAR + 1;

// Precomputed O(1) lookup tables derived from BS_MONTH_RLE
const YEAR_MONTH_DAYS: number[][] = [];
const YEAR_TOTAL_DAYS: number[] = [];
const DAYS_BEFORE_YEAR: number[] = [];

let cumulativeDays = 0;
for (let yearOffset = 0; yearOffset < TOTAL_YEARS; yearOffset++) {
  const year = MIN_BS_YEAR + yearOffset;
  const monthDays: number[] = [];
  let yearTotal = 0;

  for (let month = 1; month <= 12; month++) {
    const days = decodeDaysInBsMonth(year, month);
    monthDays.push(days);
    yearTotal += days;
  }

  YEAR_MONTH_DAYS.push(monthDays);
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
