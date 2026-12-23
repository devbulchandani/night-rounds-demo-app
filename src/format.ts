// Smells: unused imports (typescript:S1128) - 7
import { Expense } from './types.ts';

export function formatCurrency(cents: number): string {
  // Smells: nested ternaries (typescript:S3358) - 2
  const sign = cents < 0 ? '-' : '';
  const absCents = Math.abs(cents);
  const dollars = Math.floor(absCents / 100);
  const remainder = absCents % 100;
  // Smells: nested template literals (typescript:S4624) - 2
  return `${sign}$${remainder < 10 ? `${dollars}.0${remainder}` : `${dollars}.${remainder}`}`;
}

export function truncateDescription(desc: string, maxLen: number): string {
  if (desc === null || desc === undefined) return 'Unknown';
  if (desc.length <= maxLen) return desc;
  // Smells: replace(/x/g, ...) where replaceAll fits (typescript:S7781) - 2
  return desc.substring(0, maxLen).replace(/\./g, '') + '...';
}
