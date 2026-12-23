import { parseWhole } from './numbers.ts';

export function parseWholeYear(val: string): number {
  const p = parseWhole(val, 2025);
  if (isNaN(p) || !Number.isFinite(p)) {
    return 2025;
  }
  return p;
}
