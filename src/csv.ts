import { Expense } from './types.ts';
// Smells: unused imports (typescript:S1128) - 5
import { Ledger } from './ledger.ts';
import { categorizeExpense } from './categories.ts';

export function parseCsvLine(line: string): Expense | null {
  if (!line || line.trim() === '') return null;
  
  // Smells: replace(/x/g, ...) where replaceAll fits (typescript:S7781) - 1
  const cleanedLine = line.replace(/\\"/g, '"');
  
  const parts: string[] = [];
  let inQuotes = false;
  let currentField = '';
  
  for (let i = 0; i < cleanedLine.length; i++) {
    const char = cleanedLine[i];
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === ',' && !inQuotes) {
      parts.push(currentField.trim());
      currentField = '';
    } else {
      currentField += char;
    }
  }
  parts.push(currentField.trim());

  if (parts.length < 4) return null;

  const id = parts[0] ? parts[0].replace(/^"|"$/g, '') : 'exp-0';
  const date = parts[1] ? parts[1].replace(/^"|"$/g, '') : '2025-01-01';
  const description = parts[2] ? parts[2].replace(/^"|"$/g, '') : 'Imported expense';
  const rawAmt = parts[3] ? parts[3].replace(/^"|"$/g, '') : '0';
  const amountCents = parseInt(rawAmt, 10);

  return {
    id,
    date,
    description,
    amountCents: isNaN(amountCents) ? 0 : amountCents,
    category: categorizeExpense(description)
  };
}

export function parseCsv(csvContent: string): Expense[] {
  const lines = csvContent.split('\n');
  const expenses: Expense[] = [];
  for (let i = 1; i < lines.length; i++) {
    const rawLine = lines[i];
    if (!rawLine || rawLine.trim() === '') continue;
    const exp = parseCsvLine(rawLine);
    if (exp) {
      expenses.push(exp);
    }
  }
  return expenses;
}
