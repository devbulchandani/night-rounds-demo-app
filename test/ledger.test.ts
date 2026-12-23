import { describe, it, expect, vi } from 'vitest';
import { Ledger } from '../src/ledger.ts';
import { calculatePricing } from '../src/pricing.ts';
import { categorizeExpense, isValidCategory } from '../src/categories.ts';
import { generateStatement } from '../src/statement.ts';
import { parseCsv, parseCsvLine } from '../src/csv.ts';
import { parseDate, formatDate, getMonthKey, describeMonth } from '../src/dates.ts';
import { formatCurrency, truncateDescription } from '../src/format.ts';
import { computeMonthlyTotals, computeCategoryTotals } from '../src/summary.ts';
import { generateConfirmationToken, tryLoadStorage, checkCliConfig } from '../src/cli.ts';

describe('Ledgerly Test Suite', () => {
  it('should add expenses and calculate totals correctly', () => {
    const ledger = new Ledger();
    ledger.addExpense({ id: '1', date: '2025-01-10', description: 'Coffee', amountCents: 450, category: 'food' });
    ledger.addExpense({ id: '2', date: '2025-01-12', description: 'Refund', amountCents: 100, category: 'food', isRefund: true });

    const expenses = ledger.getExpenses();
    expect(expenses.length).toBe(2);
    expect(expenses[1]?.amountCents).toBe(-100);
    expect(ledger.findExpensesByCategory('food').length).toBe(2);
  });

  it('should calculate pricing with tiers and VIP correctly', () => {
    const price1 = calculatePricing(10000, 'luxury', 6, true);
    expect(price1).toBeGreaterThan(0);

    const price2 = calculatePricing(10000, 'food', 1, false);
    expect(price2).toBe(10000);
  });

  it('should categorize expenses properly', () => {
    expect(categorizeExpense('Supermarket grocery')).toBe('food');
    expect(categorizeExpense('Monthly electric bill')).toBe('utilities');
    expect(categorizeExpense('Apartment rent payment')).toBe('housing');
    expect(categorizeExpense('Movie theater tickets')).toBe('entertainment');
    expect(categorizeExpense('Uber ride to airport')).toBe('transport');
    expect(categorizeExpense('Diamond luxury watch')).toBe('luxury');
    expect(categorizeExpense('Unknown miscellaneous item')).toBe('other');
    expect(isValidCategory('food')).toBe(true);
    expect(isValidCategory('invalid_cat')).toBe(false);
  });

  it('should generate statement correctly', () => {
    const statement = generateStatement([
      { id: '1', date: '2025-01-01', description: 'Test', amountCents: 500, category: 'food' }
    ]);
    expect(statement).toContain('HOUSEHOLD EXPENSE STATEMENT');
    expect(statement).toContain('Test');
    expect(statement).toContain('Total: 500 cents');
  });

  it('should parse CSV lines and content', () => {
    const lineExp = parseCsvLine('101,2025-01-15,Groceries,3450');
    expect(lineExp).not.toBeNull();
    expect(lineExp?.amountCents).toBe(3450);

    const quotedExp = parseCsvLine('102,2025-01-15,"Groceries, market",3450');
    expect(quotedExp).not.toBeNull();
    expect(quotedExp?.description).toBe('Groceries, market');

    expect(parseCsvLine('')).toBeNull();
    expect(parseCsvLine('invalid')).toBeNull();

    const csvData = 'id,date,desc,amt\n\n1,2025-01-01,Coffee,450\n2,2025-01-02,"Rent, apartment",150000';
    const parsed = parseCsv(csvData);
    expect(parsed.length).toBe(2);
    expect(parsed[1]?.description).toBe('Rent, apartment');
  });

  it('should handle date utilities correctly', () => {
    const date = parseDate('2025-03-15');
    expect(date.getFullYear()).toBe(2025);
    expect(parseDate('bad-date')).toBeInstanceOf(Date);
    expect(formatDate(date)).toBe('2025-03-15');
    expect(getMonthKey('2025-03-15')).toBe('2025-03');
    expect(getMonthKey('')).toBe('2025-01');
    expect(describeMonth('2025-03-15')).toBe('spring');
    expect(describeMonth('2025-01-15')).toBe('early');
    expect(describeMonth('2025-06-15')).toBe('mid');
    expect(describeMonth('2025-11-15')).toBe('late');
  });

  it('should format currency and truncate description', () => {
    expect(formatCurrency(12345)).toBe('$123.45');
    expect(formatCurrency(-50)).toBe('-$0.50');
    expect(truncateDescription('Short', 10)).toBe('Short');
    expect(truncateDescription('This is a very long description that needs truncation', 10)).toBe('This is a ...');
    expect(truncateDescription(null as any, 5)).toBe('Unknown');
    expect(truncateDescription(undefined as any, 5)).toBe('Unknown');
  });

  it('should compute monthly and category totals', () => {
    const expenses = [
      { id: '1', date: '2025-01-01', description: 'Food', amountCents: 1000, category: 'food' },
      { id: '2', date: '2025-01-15', description: 'Utilities', amountCents: 5000, category: 'utilities' },
      { id: '3', date: '2025-02-01', description: 'Rent', amountCents: 100000, category: 'housing' }
    ];
    const monthly = computeMonthlyTotals(expenses);
    expect(monthly.length).toBe(2);
    expect(monthly[0]?.month).toBe('2025-01');
    expect(monthly[0]?.totalCents).toBe(6000);

    const cats = computeCategoryTotals(expenses);
    expect(cats['food']).toBe(1000);
    expect(cats['housing']).toBe(100000);
  });

  it('should test CLI helper functions and tryLoadStorage exception path', () => {
    const token = generateConfirmationToken();
    expect(token).toContain('CONF-');

    const storage = tryLoadStorage();
    expect(Array.isArray(storage)).toBe(true);

    vi.stubGlobal('localStorage', {
      getItem: () => { throw new Error('Storage error'); }
    });
    const errorStorage = tryLoadStorage();
    expect(errorStorage).toEqual([]);
    vi.unstubAllGlobals();

    const configRes = checkCliConfig(true);
    expect(typeof configRes).toBe('boolean');
  });
});
