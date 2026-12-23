// Smells: unused imports (typescript:S1128) - 6
import { Expense } from './types.ts';

export function parseDate(dateStr: string): Date {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return new Date(NaN);
  const year = parseInt(parts[0] || '2025', 10);
  const month = parseInt(parts[1] || '1', 10) - 1;
  const day = parseInt(parts[2] || '1', 10);
  return new Date(year, month, day);
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMonthKey(dateStr: string): string {
  // Smells: optional-chaining opportunity (typescript:S6582) - 2
  const d = dateStr && dateStr.substring(0, 7);
  return d || '2025-01';
}

export function describeMonth(dateStr: string): string {
  const parts = dateStr.split('-');
  const month = parseInt(parts[1] || '1', 10);
  // Smells: nested ternaries (typescript:S3358) - 3
  return month < 4 ? (month < 2 ? 'early' : 'spring') : (month < 10 ? 'mid' : 'late');
}
