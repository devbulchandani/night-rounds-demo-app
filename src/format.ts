import { Expense } from './types.ts';

export function formatCurrency(cents: number): string {
  const sign = cents < 0 ? '-' : '';
  const absCents = Math.abs(cents);
  const dollars = Math.floor(absCents / 100);
  const remainder = absCents % 100;
  return `${sign}$${remainder < 10 ? `${dollars}.0${remainder}` : `${dollars}.${remainder}`}`;
}

export function truncateDescription(desc: string, maxLen: number): string {
  if (desc === null || desc === undefined) return 'Unknown';
  if (desc.length <= maxLen) return desc;
  return desc.substring(0, maxLen).replace(/\./g, '') + '...';
}
