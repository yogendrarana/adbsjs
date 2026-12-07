---

title: BikramSambat Class
description: Object-oriented API for parsing, formatting, arithmetic, and localization of BS dates.
section: API Reference
order: 3
---

The `BikramSambat` class wraps a validated BS date and provides getters, AD conversion, localization, arithmetic, and formatting.

## Construction & Parsing

```ts
import { BikramSambat } from 'adbsjs';

// Current date
const today = BikramSambat.now(); // or new BikramSambat()

// From Gregorian Date
const fromAd = BikramSambat.fromAD(new Date(2024, 1, 29)); // or new BikramSambat(date)

// From BS components (year, month, day)
const fromComponents = new BikramSambat(2080, 8, 15);

// From 'YYYY-MM-DD' string
const parsed = BikramSambat.parse('2080-08-15');
```

## Getters & AD Conversion

```ts
parsed.getYear(); // 2080
parsed.getMonth(); // 8
parsed.getDay(); // 15
parsed.getDate(); // { year: 2080, month: 8, day: 15 }
parsed.toAD(); // Date (local time)
parsed.getDayOfWeek(); // 0-6 (Sunday-Saturday)
```

## Calendar Metadata & Localization

```ts
parsed.getDaysInMonth(); // number of days in Mangsir 2080
new BikramSambat(2081, 1, 1).isLeapYear(); // true (366-day BS year)

parsed.getMonthName('en'); // 'Mangsir'
parsed.getMonthName('np'); // 'मंसिर'
parsed.getDayName('en'); // e.g. 'Friday'
parsed.getDayName('np'); // e.g. 'शुक्रबार'
```

## Arithmetic & Formatting

```ts
// Clamps day if the target month has fewer days
parsed.addYears(1);

// Formatting tokens: YYYY, MMMM, MM, M, DD, D
parsed.format('YYYY-MM-DD'); // '2080-08-15'
parsed.format('MMMM D, YYYY', 'en'); // 'Mangsir 15, 2080'
parsed.format('MMMM D, YYYY', 'np'); // 'मंसिर १५, २०८०'
parsed.format('YYYY-MM-DD', 'np'); // '२०८०-०८-१५'
parsed.toString(); // '2080-08-15'
```

### Supported Format Tokens

| Token  | Output                         | Example            |
| ------ | ------------------------------ | ------------------ |
| `YYYY` | 4-digit BS year                | `2080`             |
| `MMMM` | Full month name (`en` or `np`) | `Mangsir` / `मंसिर` |
| `MM`   | Zero-padded month (`01`–`12`)  | `08`               |
| `M`    | Month number (`1`–`12`)        | `8`                |
| `DD`   | Zero-padded day (`01`–`32`)    | `15`               |
| `D`    | Day number (`1`–`32`)          | `15`               |
