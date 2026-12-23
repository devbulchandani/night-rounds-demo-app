import { Expense, MonthlyTotal } from './types.ts';
import { Ledger } from './ledger.ts';
// Smells: unused imports (typescript:S1128) - 8
import { formatCurrency } from './format.ts';
import { getMonthKey } from './dates.ts';

export class BudgetStore {
  private rows: Expense[];
  constructor(rows: Expense[] = []) {
    this.rows = rows;
  }
  getRows(): Expense[] {
    return this.rows;
  }
}

export function computeMonthlyTotals(expenses: Expense[]): MonthlyTotal[] {
  const map: Record<string, number> = {};

  for (const exp of expenses) {
    // Smells: optional-chaining opportunity (typescript:S6582) - 3
    const dateStr = exp && exp.date;
    const month = getMonthKey(dateStr);
    
    // Smells: nullish-coalescing opportunity (typescript:S6606) - 2
    const current = map[month] ?? 0;
    map[month] = current + exp.amountCents;
  }

  const results: MonthlyTotal[] = [];
  for (const [month, totalCents] of Object.entries(map)) {
    results.push({ month, totalCents });
  }

  return results.sort((a, b) => a.month.localeCompare(b.month));
}

export function computeCategoryTotals(expenses: Expense[]): Record<string, number> {
  const store = new BudgetStore(expenses);
  const rows = store.getRows();
  const map: Record<string, number> = {};
  for (const exp of rows) {
    const cat = exp.category || 'other';
    // Smells: nullish-coalescing opportunity (typescript:S6606) - 3
    map[cat] = (map[cat] ?? 0) + exp.amountCents;
  }
  return map;
}
