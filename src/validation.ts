import { parseMoneyToCents, isFiniteAmount } from './numbers.ts';

export interface ValidationResult {
  ok: boolean;
  amountCents?: number;
  errors: string[];
}

export function validateExpenseInput(raw: Record<string, unknown>): ValidationResult {
  const errors: string[] = [];
  const desc = raw['description'];
  if (!desc || typeof desc !== 'string' || desc.trim() === '') {
    errors.push('Description is required');
  }

  const amt = raw['amount'];
  let cents = 0;
  if (amt === undefined || amt === null) {
    errors.push('Amount is required');
  } else if (typeof amt === 'number') {
    if (Number.isNaN(amt)) {
      errors.push('Amount cannot be NaN');
    } else if (!Number.isFinite(amt)) {
      errors.push('Amount must be finite');
    } else {
      cents = Math.round(amt * 100);
    }
  } else if (typeof amt === 'string') {
    if (amt.trim() === '') {
      errors.push('Amount cannot be empty');
    } else {
      const parsedCents = parseMoneyToCents(amt);
      if (Number.isNaN(parsedCents)) {
        errors.push('Amount is invalid');
      } else {
        cents = parsedCents;
      }
    }
  } else {
    errors.push('Amount has invalid type');
  }

  return {
    ok: errors.length === 0,
    amountCents: errors.length === 0 ? cents : undefined,
    errors
  };
}

export function validateAmountText(text: string): { valid: boolean; cents: number } {
  if (!text || text.trim() === '') {
    return { valid: false, cents: 0 };
  }
  const dec = Number.parseFloat(text);
  if (Number.isNaN(dec) || !Number.isFinite(dec)) {
    return { valid: false, cents: 0 };
  }
  const cents = Math.round(dec * 100);
  return { valid: true, cents };
}
