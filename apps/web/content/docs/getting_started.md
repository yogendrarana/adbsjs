---

title: Getting Started
description: Zero-dependency TypeScript library for converting between Gregorian (AD) and Nepali Bikram Sambat (BS) dates.
section: Getting Started
order: 1
---

`adbsjs` is a lightweight, zero-dependency TypeScript library for converting between Gregorian (AD) and Nepali Bikram Sambat (BS) dates across `1970–2084 BS` (`1913-04-13 AD` onward).

## Features

- **Zero runtime dependencies** — tree-shakeable ESM package (`sideEffects: false`)
- **Verified `1970–2084 BS` calendar data** — compact month-keyed Run-Length Encoding (RLE) with precomputed `O(1)` month/year lookups
- **DST-safe conversion** — `adToBs` uses `Date.UTC` day differences to avoid daylight-saving drift
- **Functional & OOP APIs** — `adToBs`, `bsToAd`, `validateBsDate`, `isValidBsDate`, and the `BikramSambat` class
- **English (`en`) & Nepali (`np`) locales** — month names, ordinal month names, and full/short weekday names
- **Full TypeScript support & subpath exports** — `.`, `./core`, `./locale`, `./types`, `./utils`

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

## Quick Start

```ts
import { adToBs, bsToAd, BikramSambat } from 'adbsjs';

// Convert AD -> BS
const bs = adToBs(new Date(2024, 1, 29));
// { year: 2080, month: 11, day: 17, isValid: true }

// Convert BS -> AD
const ad = bsToAd({ year: 2080, month: 11, day: 17 });
// Date representing 2024-02-29 in local time

// Use the BikramSambat class
const date = new BikramSambat(2080, 8, 15);
date.format('MMMM D, YYYY', 'en'); // 'Mangsir 15, 2080'
date.format('MMMM D, YYYY', 'np'); // 'मंसिर १५, २०८०'
```

## Supported Range & Errors

- **BS range:** `1970–2084 BS` (`1913-04-13 AD` onward)
- Out-of-range dates, invalid `Date` instances, invalid months (`< 1` or `> 12`), invalid days for a given month/year, and malformed `parse()` strings throw descriptive `Error`s. Use `isValidBsDate()` when you want a non-throwing boolean check.
