---

title: Locales & Subpath Exports
description: English and Nepali calendar strings and granular package entry points.
section: Guides
order: 4
---

`adbsjs` includes built-in English (`en`) and Nepali (`np`) locale data as well as granular subpath exports for minimal bundle sizes.

## Locale Data

You can import `locale` from the root package or import constants directly from `adbsjs/locale`:

```ts
import { locale } from 'adbsjs';
// or
import { EN_MONTHS, EN_DAYS, NP_MONTHS, NP_DAYS } from 'adbsjs/locale';

locale.EN_MONTHS.FULL; // ['Baisakh', 'Jestha', ..., 'Chaitra']
locale.NP_MONTHS.FULL; // ['बैशाख', 'जेष्ठ', ..., 'चैत्र']
locale.EN_DAYS.SHORT; // ['Sun', 'Mon', ..., 'Sat']
locale.NP_DAYS.SHORT; // ['आइत', 'सोम', ..., 'शनि']
```

## Subpath Exports

| Subpath         | Exports                                                                                 |
| --------------- | --------------------------------------------------------------------------------------- |
| `adbsjs`        | Full public API (`adToBs`, `bsToAd`, `BikramSambat`, `locale`, validation utils, types) |
| `adbsjs/core`   | `adToBs`, `bsToAd`, `BikramSambat`                                                      |
| `adbsjs/locale` | `en`, `np`, `EN_MONTHS`, `EN_DAYS`, `NP_MONTHS`, `NP_DAYS`                              |
| `adbsjs/utils`  | `validateBsDate`, `isValidBsDate`                                                       |
| `adbsjs/types`  | `BSDate`, `BSDateTuple`, `BSDateOptions`, `MonthFormat`, `DayFormat`, `Lang`            |
