import { describe, it, expect } from 'vitest';
import {
  parseWhole,
  parseDecimal,
  parseMoneyToCents,
  isFiniteAmount,
  safeAmount,
  parsePercentage,
  centsToWholeDollars,
  sumCents,
  parseQuantity,
  toCentsOrInvalid
} from '../src/numbers.ts';
import { validateExpenseInput, validateAmountText } from '../src/validation.ts';

describe('Numbers and Validation Suite', () => {
  it('should parse whole numbers and handle NaN/fallback', () => {
    expect(parseWhole('123')).toBe(123);
    expect(parseWhole('abc', 10)).toBe(10);
  });

  it('should parse decimals safely', () => {
    expect(parseDecimal('45.67')).toBe(45.67);
    expect(parseDecimal('invalid', 5)).toBe(5);
  });

  it('should parse money strings to cents', () => {
    expect(parseMoneyToCents('12.50')).toBe(1250);
    expect(parseMoneyToCents('abc')).toBe(0);
  });

  it('should check finite amounts', () => {
    expect(isFiniteAmount(100)).toBe(true);
    expect(isFiniteAmount(NaN)).toBe(false);
    expect(isFiniteAmount(Infinity)).toBe(false);
  });

  it('should provide safe amount fallbacks', () => {
    expect(safeAmount(10, 5)).toBe(10);
    expect(safeAmount(NaN, 5)).toBe(5);
  });

  it('should parse and clamp percentages', () => {
    expect(parsePercentage('50')).toBe(50);
    expect(parsePercentage('-10')).toBe(0);
    expect(parsePercentage('150')).toBe(100);
    expect(parsePercentage('bad')).toBe(0);
  });

  it('should convert cents to whole dollars', () => {
    expect(centsToWholeDollars(12550)).toBe(125);
    expect(centsToWholeDollars(NaN)).toBe(0);
  });

  it('should sum valid finite cents', () => {
    expect(sumCents([100, 200, NaN, Infinity, 300])).toBe(600);
  });

  it('should parse quantities', () => {
    expect(parseQuantity('5')).toBe(5);
    expect(parseQuantity('bad')).toBe(1);
  });

  it('should handle toCentsOrInvalid', () => {
    expect(toCentsOrInvalid('10.00')).toBe(1000);
    expect(Number.isNaN(toCentsOrInvalid('abc'))).toBe(true);
  });

  it('should validate expense inputs and amounts', () => {
    const validRes = validateExpenseInput({ description: 'Groceries', amount: '45.50' });
    expect(validRes.ok).toBe(true);
    expect(validRes.amountCents).toBe(4550);

    const invalidRes = validateExpenseInput({ description: '', amount: 'bad' });
    expect(invalidRes.ok).toBe(false);
    expect(invalidRes.errors.length).toBeGreaterThan(0);

    const textRes = validateAmountText('12.34');
    expect(textRes.valid).toBe(true);
    expect(textRes.cents).toBe(1234);

    const badTextRes = validateAmountText('abc');
    expect(badTextRes.valid).toBe(false);
  });
});
