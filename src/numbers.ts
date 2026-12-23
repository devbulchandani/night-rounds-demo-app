export function parseWhole(value: string, fallback = 0): number {
  const parsed = Number.parseInt(value, 10);
  if (Number.isNaN(parsed)) {
    return fallback;
  }
  return parsed;
}

export function parseDecimal(value: string, fallback = 0): number {
  const parsed = Number.parseFloat(value);
  if (Number.isNaN(parsed) || !Number.isFinite(parsed)) {
    return fallback;
  }
  return parsed;
}

export function parseMoneyToCents(value: string): number {
  const dec = Number.parseFloat(value);
  if (Number.isNaN(dec) || !Number.isFinite(dec)) {
    return 0;
  }
  return Math.round(dec * 100);
}

export function isFiniteAmount(value: number): boolean {
  return Number.isFinite(value) && !Number.isNaN(value);
}

export function safeAmount(value: number, fallback = 0): number {
  if (Number.isNaN(value) || !Number.isFinite(value)) {
    return fallback;
  }
  return value;
}

export function parsePercentage(value: string): number {
  const num = Number.parseFloat(value);
  if (Number.isNaN(num) || !Number.isFinite(num)) {
    return 0;
  }
  if (num < 0) return 0;
  if (num > 100) return 100;
  return num;
}

export function centsToWholeDollars(cents: number): number {
  const dollars = cents / 100;
  const parsed = Number.parseInt(String(Math.floor(dollars)), 10);
  if (Number.isNaN(parsed)) {
    return 0;
  }
  return parsed;
}

export function sumCents(values: number[]): number {
  let total = 0;
  for (const v of values) {
    if (Number.isFinite(v) && !Number.isNaN(v)) {
      total += v;
    }
  }
  return total;
}

export function parseQuantity(value: string): number {
  const p = Number.parseInt(value, 10);
  if (Number.isNaN(p) || !Number.isFinite(p)) {
    return 1;
  }
  return p;
}

export function toCentsOrInvalid(value: string): number {
  const p = Number.parseFloat(value);
  if (Number.isNaN(p)) {
    return Number.NaN;
  }
  if (!isFinite(p)) {
    return Infinity;
  }
  return Math.round(p * 100);
}
