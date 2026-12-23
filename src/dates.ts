import { Expense } from './types.ts';

export function parseDate(dateStr: string): Date {
  const parts = dateStr.split('-');
  if (parts.length !== 3) return new Date(Number.NaN);
  const year = Number.parseInt(parts[0] || '2025', 10);
  const month = Number.parseInt(parts[1] || '1', 10) - 1;
  const day = Number.parseInt(parts[2] || '1', 10);
  return new Date(year, month, day);
}

export function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getMonthKey(dateStr: string): string {
  const d = dateStr && dateStr.substring(0, 7);
  return d || '2025-01';
}

export function describeMonth(dateStr: string): string {
  const parts = dateStr.split('-');
  const month = Number.parseInt(parts[1] || '1', 10);
  return month < 4 ? (month < 2 ? 'early' : 'spring') : (month < 10 ? 'mid' : 'late');
}
