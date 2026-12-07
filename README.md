<h1 align="center">adbsjs</h1>

<p align="center">
  <b>Zero-dependency, DST-safe TypeScript library</b> for converting between <b>Gregorian (AD)</b> and <b>Nepali Bikram Sambat (BS)</b> dates (<code>1970-2084 BS</code>).
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/adbsjs"><img src="https://img.shields.io/npm/v/adbsjs.svg" alt="npm version" /></a>
  <a href="https://www.npmjs.com/package/adbsjs"><img src="https://img.shields.io/npm/dm/adbsjs" alt="npm downloads" /></a>
  <a href="https://www.npmjs.com/package/adbsjs"><img src="https://img.shields.io/npm/l/adbsjs" alt="license" /></a>
</p>

## Features

- **Zero runtime dependencies** - lightweight, tree-shakeable ESM package (`sideEffects: false`)
- **Verified `1970-2084 BS` calendar data** (`1913-04-13 AD` onward) using compact month-keyed Run-Length Encoding (RLE) with precomputed `O(1)` month/year lookups
- **DST-safe conversion** - `adToBs` uses `Date.UTC` day differences to avoid daylight-saving drift
- **Functional & OOP APIs** - `adToBs`, `bsToAd`, `validateBsDate`, `isValidBsDate`, and the `BikramSambat` class
- **English (`en`) & Nepali (`np`) locales** - month names, ordinal month names, weekday names, and Nepali (Devanagari) numerals
- **Full TypeScript support & subpath exports** - `.`, `./core`, `./locale`, `./types`, `./utils`

## Installation

```bash
npm install adbsjs
# or
pnpm add adbsjs
# or
yarn add adbsjs
# or
bun add adbsjs
```

## Usage

### Functional API

```ts
import { adToBs, bsToAd, isValidBsDate, validateBsDate } from 'adbsjs';

// AD -> BS
const bs = adToBs(new Date(1913, 3, 13));
// { year: 1970, month: 1, day: 1, isValid: true }

// BS -> AD (returns local Date)
const ad = bsToAd({ year: 2080, month: 8, day: 15 });

// Validation
isValidBsDate(2082, 2, 32); // false
validateBsDate(2080, 8, 15); // passes (throws Error if invalid)
```

### `BikramSambat` Class API

```ts
import { BikramSambat } from 'adbsjs';

// Construction & parsing
const today = BikramSambat.now(); // or new BikramSambat()
const fromAd = BikramSambat.fromAD(new Date(2024, 1, 29)); // or new BikramSambat(date)
const fromComponents = new BikramSambat(2080, 8, 15);
const parsed = BikramSambat.parse('2080-08-15'); // expects 'YYYY-MM-DD'

// Getters & AD conversion
parsed.getYear(); // 2080
parsed.getMonth(); // 8
parsed.getDay(); // 15
parsed.getDate(); // { year: 2080, month: 8, day: 15 }
parsed.toAD(); // Date
parsed.getDayOfWeek(); // 0-6 (Sunday-Saturday)

// Calendar metadata & localization
parsed.getDaysInMonth(); // number of days in Mangsir 2080
new BikramSambat(2081, 1, 1).isLeapYear(); // true (366-day BS year)
parsed.getMonthName('en'); // 'Mangsir'
parsed.getMonthName('np'); // 'मंसिर'
parsed.getDayName('en'); // e.g. 'Friday'
parsed.getDayName('np'); // e.g. 'शुक्रबार'

// Arithmetic & formatting
parsed.addYears(1); // clamps day if target month has fewer days
parsed.format('YYYY-MM-DD'); // '2080-08-15'
parsed.format('MMMM D, YYYY', 'en'); // 'Mangsir 15, 2080'
parsed.format('MMMM D, YYYY', 'np'); // 'मंसिर १५, २०८०'
parsed.format('YYYY-MM-DD', 'np'); // '२०८०-०८-१५'
parsed.toString(); // '2080-08-15'
```

Supported format tokens in `format()`: `YYYY`, `MMMM`, `MM`, `M`, `DD`, `D`.

### Locale Exports

```ts
import { locale } from 'adbsjs';
// or import { EN_MONTHS, EN_DAYS, NP_MONTHS, NP_DAYS, toNepaliDigits } from 'adbsjs/locale';

locale.EN_MONTHS.FULL; // ['Baisakh', 'Jestha', ..., 'Chaitra']
locale.NP_MONTHS.FULL; // ['बैशाख', 'जेष्ठ', ..., 'चैत्र']
locale.EN_DAYS.SHORT; // ['Sun', 'Mon', ..., 'Sat']
locale.NP_DAYS.SHORT; // ['आइत', 'सोम', ..., 'शनि']
locale.toNepaliDigits(2080); // '२०८०'
```

### Subpath Exports

- `adbsjs` - Full public API (`adToBs`, `bsToAd`, `BikramSambat`, `locale`, validation utils, types)
- `adbsjs/core` - `adToBs`, `bsToAd`, `BikramSambat`
- `adbsjs/locale` - `en`, `np`, `EN_MONTHS`, `EN_DAYS`, `NP_MONTHS`, `NP_DAYS`, `NP_DIGITS`, `toNepaliDigits`
- `adbsjs/utils` - `validateBsDate`, `isValidBsDate`
- `adbsjs/types` - `BSDate`, `BSDateTuple`, `BSDateOptions`, `MonthFormat`, `DayFormat`, `Lang`

## Supported Range & Error Handling

- **BS range:** `1970-2084 BS` (`1913-04-13 AD` onward).
- Out-of-range dates, invalid `Date` instances, invalid months (`< 1` or `> 12`), invalid days for a given month/year, and malformed `parse()` strings throw descriptive `Error`s (use `isValidBsDate()` for non-throwing checks).

## Monorepo

- [`packages/adbsjs`](./packages/adbsjs) - Core `adbsjs` npm package
- [`packages/demo`](./packages/demo) - Interactive demo registry components
- [`apps/web`](./apps/web) - Converter, calendar demo, and documentation site

```bash
bun install
bun run dev
bun run test
bun run build
bun run check
```

## License

MIT - see [packages/adbsjs/LICENSE](./packages/adbsjs/LICENSE).
