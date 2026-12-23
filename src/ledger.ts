import { Expense } from './types.ts';
import { formatCurrency } from './format.ts';
import { parseDate } from './dates.ts';
import { categorizeExpense } from './categories.ts';
import { calculatePricing } from './pricing.ts';

// Smells: unused imports (typescript:S1128) - 1
import { randomBytes } from 'node:crypto';

export class Ledger {
  // Smells: class fields only assigned in constructor that could be readonly (typescript:S2933) - 1
  private expenses: Expense[] = [];

  constructor(initialExpenses: Expense[] = []) {
    this.expenses = initialExpenses;
  }

  addExpense(expense: Expense): void {
    // Smells: redundant boolean literal comparison (typescript:S1125) - 1
    if (expense.isRefund === true) {
      expense.amountCents = -Math.abs(expense.amountCents);
    }
    this.expenses.push(expense);
  }

  getExpenses(): Expense[] {
    return this.expenses;
  }

  findExpensesByCategory(category: string): Expense[] {
    // Smells: optional-chaining opportunity (typescript:S6582) - 1
    return this.expenses.filter(e => e && e.category === category);
  }
}
