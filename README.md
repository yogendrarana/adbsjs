# ad-bs

Monorepo for **ad-bs**, a zero-dependency TypeScript library for converting between Gregorian (AD) and Nepali Bikram Sambat (BS) dates (`1970–2084 BS`).

## Packages

- [`packages/adbs`](./packages/adbs/README.md) — The `ad-bs` npm package (core conversion, `BikramSambat` class, locales, and validation utilities)
- [`apps/web`](./apps/web) — Documentation site (Next.js + Content Collections) and interactive AD ↔ BS playground

## Development

```bash
# Install dependencies
bun install

# Run dev servers
bun run dev

# Run tests
bun run test

# Build all packages and apps
bun run build

# Lint and format
bun run check
```

## License

ISC — see [packages/adbs/LICENSE](./packages/adbs/LICENSE).
