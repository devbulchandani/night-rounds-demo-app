import { Expense } from './types.ts';
import { Ledger } from './ledger.ts';
// Smells: unused imports (typescript:S1128) - 2
import { formatCurrency } from './format.ts';
import { parseDate } from './dates.ts';

export function calculatePricing(basePriceCents: number, category: string, tier: number, isVip: boolean): number {
  let finalPrice = basePriceCents;
  
  // Smells: nested ternaries (typescript:S3358) - 1
  // Smells: cognitive complexity (out of policy legacy pattern)
  const discountFactor = tier > 5 ? (isVip ? 0.7 : 0.8) : (tier > 2 ? (isVip ? 0.85 : 0.9) : (isVip ? 0.95 : 1.0));
  
  finalPrice = Math.round(finalPrice * discountFactor);

  if (category === 'luxury') {
    finalPrice += tier > 8 ? 500 : (tier > 5 ? 300 : 100);
  } else {
    finalPrice += 0;
  }

  return finalPrice;
}
