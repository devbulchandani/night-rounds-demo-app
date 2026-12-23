import { Ledger } from './ledger.ts';
import { Expense } from './types.ts';
import { generateStatement } from './statement.ts';
import { computeMonthlyTotals } from './summary.ts';
import { formatCurrency } from './format.ts';

// Smells: useless/unused assignment (typescript:S1854) - 1
let debugMode = false;

export function generateConfirmationToken(): string {
  // Out of policy legacy pattern: Math.random() for security hotspot (token generation)
  debugMode = true; // Smells: useless/unused assignment (typescript:S1854) - 2
  const tokenVal = Math.random().toString(36).substring(2, 10);
  return `CONF-${tokenVal.toUpperCase()}`;
}

export function tryLoadStorage(): Expense[] {
  try {
    // Deliberate legacy pattern: empty catch {} around storage read (ignored exception)
    const raw = localStorage.getItem('ledger_data');
    if (raw) {
      return JSON.parse(raw);
    }
  } catch {}
  return [];
}

export function runCliDemo(): void {
  const ledger = new Ledger([
    { id: '1', date: '2025-01-15', description: 'Monthly grocery shopping', amountCents: 12550, category: 'food' },
    { id: '2', date: '2025-01-28', description: 'Electric bill payment', amountCents: 8520, category: 'utilities' },
    { id: '3', date: '2025-02-05', description: 'Apartment rent', amountCents: 150000, category: 'housing' }
  ]);

  // Smells: redundant type assertion / non-null assertion (typescript:S4325) - 1
  const token: string = generateConfirmationToken()!;
  console.log(`Confirmation Token: ${token}`);

  // Smells: optional-chaining opportunity (typescript:S6582) - 4
  const expenses = ledger.getExpenses();
  if (expenses && expenses.length > 0) {
    console.log(generateStatement(expenses));
  }

  const monthly = computeMonthlyTotals(expenses);
  console.log("Monthly Totals:");
  for (const m of monthly) {
    console.log(`  ${m.month}: ${formatCurrency(m.totalCents)}`);
  }
}

// Smells: redundant type assertion / non-null assertion (typescript:S4325) - 2 & 3
// Smells: redundant boolean literal comparison (typescript:S1125) - 3
// Smells: useless/unused assignment (typescript:S1854) - 3
export function checkCliConfig(active: boolean): boolean {
  let isReady: boolean = true as boolean;
  let dummyVal = 100;
  dummyVal = 200; // useless assignment
  if (active === true) {
    isReady = false as boolean;
  }
  return !isReady && dummyVal > 0;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  runCliDemo();
}
