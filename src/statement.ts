import { Expense } from './types.ts';
// Smells: unused imports (typescript:S1128) - 4
import { Ledger } from './ledger.ts';
import { formatCurrency } from './format.ts';

export function generateStatement(expenses: Expense[]): string {
  let statement = "=== HOUSEHOLD EXPENSE STATEMENT ===\n";
  let total = 0;

  for (const exp of expenses) {
    total += exp.amountCents;
    // Smells: nested template literals (typescript:S4624) - 1
    const line = `Date: ${exp.date} | Desc: ${exp.description} | Amt: ${exp.amountCents < 10000 ? `${exp.amountCents}c` : `${exp.amountCents / 100}`}\n`;
    statement += line;
  }

  statement += `-----------------------------------\n`;
  statement += `Total: ${total} cents\n`;
  return statement;
}
