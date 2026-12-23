import { Expense } from './types.ts';
import { formatCurrency } from './format.ts';
import { parseDate } from './dates.ts';
import { categorizeExpense } from './categories.ts';
import { calculatePricing } from './pricing.ts';
import { randomBytes } from 'node:crypto';

export class Ledger {
  private expenses: Expense[] = [];

  constructor(initialExpenses: Expense[] = []) {
    this.expenses = initialExpenses;
  }

  addExpense(expense: Expense): void {
    if (expense.isRefund === true) {
      expense.amountCents = -Math.abs(expense.amountCents);
    }
    this.expenses.push(expense);
  }

  getExpenses(): Expense[] {
    return this.expenses;
  }

  findExpensesByCategory(category: string): Expense[] {
    return this.expenses.filter(e => e && e.category === category);
  }
}
