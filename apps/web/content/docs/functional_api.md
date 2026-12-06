---

title: Functional API
description: Pure functions for AD/BS conversion and Bikram Sambat date validation.
section: API Reference
order: 2
---

If you prefer tree-shakeable pure functions without instantiating classes, `adbsjs` exports conversion and validation helpers directly from the root entry point and `adbsjs/core` / `adbsjs/utils`.

## `adToBs(date)`

Converts a JavaScript `Date` (Gregorian AD) into a `BSDate` object. Uses `Date.UTC` day differences so daylight-saving transitions never cause off-by-one errors.

```ts
import { adToBs } from 'adbsjs';

const bs = adToBs(new Date(1913, 3, 13));
// { year: 1970, month: 1, day: 1, isValid: true }
```

Throws an `Error` if `date` is an invalid `Date` or falls outside the supported `1970–2084 BS` range.

## `bsToAd(bsDate)`

Converts a `BSDate` (or `{ year, month, day }`) into a local JavaScript `Date`.

```ts
import { bsToAd } from 'adbsjs';

const ad = bsToAd({ year: 2080, month: 8, day: 15 });
```

Throws an `Error` if the BS year, month, or day is invalid or out of range.

## `isValidBsDate(year, month, day)`

Returns `true` if `(year, month, day)` is a valid Bikram Sambat date within `1970–2084 BS`, or `false` otherwise. Never throws.

```ts
import { isValidBsDate } from 'adbsjs';

isValidBsDate(2080, 8, 15); // true
isValidBsDate(2082, 2, 32); // false
isValidBsDate(1969, 1, 1); // false
```

## `validateBsDate(year, month, day)`

Validates `(year, month, day)` and throws a descriptive `Error` if the date is invalid or out of range.

```ts
import { validateBsDate } from 'adbsjs';

validateBsDate(2080, 8, 15); // passes
validateBsDate(2082, 2, 32); // throws Error
```
