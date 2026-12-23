export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  amountCents: number; // integer paise/cents
  category: string;
  isRefund?: boolean;
}

export interface MonthlyTotal {
  month: string; // YYYY-MM
  totalCents: number;
}
