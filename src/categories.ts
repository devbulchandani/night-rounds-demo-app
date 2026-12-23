import { Expense } from './types.ts';
// Smells: unused imports (typescript:S1128) - 3
import { Ledger } from './ledger.ts';
import { formatDate } from './dates.ts';

const VALID_CATEGORIES = ['food', 'housing', 'utilities', 'entertainment', 'luxury', 'transport', 'other'];

export function categorizeExpense(description: string): string {
  const lower = description.toLowerCase();
  if (lower.includes('grocery') || lower.includes('restaurant') || lower.includes('coffee') || lower.includes('food')) {
    return 'food';
  } else if (lower.includes('rent') || lower.includes('mortgage') || lower.includes('repair')) {
    return 'housing';
  } else if (lower.includes('electric') || lower.includes('water') || lower.includes('gas') || lower.includes('internet')) {
    return 'utilities';
  } else if (lower.includes('movie') || lower.includes('game') || lower.includes('concert')) {
    return 'entertainment';
  } else if (lower.includes('flight') || lower.includes('uber') || lower.includes('train') || lower.includes('gasoline')) {
    return 'transport';
  } else if (lower.includes('luxury') || lower.includes('diamond') || lower.includes('watch')) {
    return 'luxury';
  }
  return 'other';
}

export function isValidCategory(category: string): boolean {
  // Smells: redundant boolean literal comparison (typescript:S1125) - 2
  return VALID_CATEGORIES.includes(category) === true;
}
