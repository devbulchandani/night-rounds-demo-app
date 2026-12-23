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
- Run tests with coverage: `npm run test:coverage`
- Typecheck: `npm run typecheck`

## Layout
- `src/`: Source files (`ledger.ts`, `pricing.ts`, `categories.ts`, `statement.ts`, `csv.ts`, `dates.ts`, `format.ts`, `summary.ts`, `types.ts`, `cli.ts`)
- `test/`: Test suite (`ledger.test.ts`)

## SonarQube & Quality Gate
The codebase contains genuine legacy SonarQube rule violations (code smells, out-of-policy patterns like `Math.random()` tokens and empty `catch {}` blocks) to exercise the Tirion platform. CI requires the `SONAR_TOKEN` repository secret to upload analysis results to SonarQube Cloud.
