# Ledgerly

Ledgerly is a small TypeScript expense-ledger CLI for a household. It is an intentionally legacy-styled sample application used as the work site for Night Rounds.

## Features
- Record and categorize household expenses
- Handle refunds and integer-cent currency calculations
- Generate monthly and category totals
- Export/import CSV data with support for quoted fields
- Format statements and truncate descriptions

## How to Run & Test
- Install dependencies: `npm install`
- Start CLI demo: `npm start`
- Run tests: `npm test`
- Run tests with coverage: `npm run test:coverage` (writes coverage report to `coverage/lcov.info`)
- Typecheck: `npm run typecheck`

## Layout
- `src/`:
  - `ledger.ts`
  - `pricing.ts`
  - `categories.ts`
  - `statement.ts`
  - `csv.ts`
  - `dates.ts`
  - `format.ts`
  - `summary.ts`
  - `types.ts`
  - `cli.ts`
  - `numbers.ts`
  - `validation.ts`
  - `cli-helpers.ts`
- `test/`:
  - `ledger.test.ts`
  - `numbers.test.ts`

## SonarQube & Quality Gate
The codebase contains genuine legacy patterns and findings:
- Genuine legacy-style use of global JS numeric functions/values (`parseInt`, `parseFloat`, `isNaN`, `isFinite`, `NaN`, `Infinity`) across numeric parsing and validation helpers (`numbers.ts`, `validation.ts`, `csv.ts`, `dates.ts`, `cli-helpers.ts`) — tracked as `typescript:S7773` code smells.
- `generateConfirmationToken()` in `src/cli.ts` uses `Math.random()` (`typescript:S2245` security vulnerability) — left as an out-of-policy pattern.
- `tryLoadStorage()` in `src/cli.ts` has an empty `catch {}` around storage read.

CI runs tests, coverage, and the SonarQube Cloud scan. The Sonar way gate fails on `main` while these seeded new-code issues are open (expected behavior; PR gates decide merges once fixed). CI requires the `SONAR_TOKEN` repository secret. No real credentials or personal data are included.
