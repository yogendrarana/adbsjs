export const MONTHS = {
  FULL: [
    'बैशाख',
    'जेष्ठ',
    'असार',
    'श्रावण',
    'भदौ',
    'असोज',
    'कार्तिक',
    'मंसिर',
    'पुष',
    'माघ',
    'फाल्गुन',
    'चैत्र',
  ] as const,
  NUMBERS: [
    'पहिला',
    'दोस्रो',
    'तेस्रो',
    'चौथो',
    'पाँचो',
    'छठो',
    'सातवाँ',
    'आठवाँ',
    'नवाँ',
    'दसवाँ',
    'एघारवाँ',
    'बाह्रवाँ',
  ] as const,
} as const;

export const DAYS = {
  FULL: ['आइतबार', 'सोमबार', 'मंगलबार', 'बुधबार', 'बिहीबार', 'शुक्रबार', 'शनिबार'] as const,
  SHORT: ['आइत', 'सोम', 'मंगल', 'बुध', 'बिही', 'शुक्र', 'शनि'] as const,
} as const;

export const DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'] as const;

export function toNepaliDigits(value: string | number): string {
  return String(value).replace(/\d/g, (digit) => DIGITS[Number(digit)] ?? digit);
}

export type MonthFormat = keyof typeof MONTHS;
export type DayFormat = keyof typeof DAYS;
