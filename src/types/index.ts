export interface BSDate {
  year: number;
  month: number;
  day: number;
  isValid: boolean;
}

export type BSDateTuple = [number, number, number];

export interface BSDateOptions {
  year?: number;
  month?: number;
  day?: number;
}

export type MonthFormat = 'long' | 'short' | 'numeric';
export type DayFormat = 'long' | 'short' | 'numeric';
export type Lang = 'en' | 'np';
