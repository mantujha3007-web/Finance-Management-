export type TransactionType = 'income' | 'expense';
export type TransactionStatus = 'completed' | 'pending' | 'failed';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string | null;
  currency: string;
  monthlySpendingLimit: number;
  createdAt: string;
}

export interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  recipientName: string;
  status: TransactionStatus;
  date: string; // ISO format string
  notes: string | null;
  createdAt: string;
}

export interface Category {
  id: string;
  name: string;
  type: 'income' | 'expense' | 'budget';
  icon: string;
}

export interface Card {
  id: string;
  cardNumber: string; // last 4 digits only
  cardholderName: string;
  expiryDate: string; // MM/YY
  cardType: 'visa' | 'mastercard' | 'amex' | 'other';
  nickname: string | null;
  createdAt: string;
}

export interface Goal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  createdAt: string;
}

export interface Budget {
  id: string;
  category: string;
  allocatedAmount: number;
  spentAmount: number;
  month: string; // YYYY-MM
}

export interface AppState {
  user: User | null;
  transactions: Transaction[];
  cards: Card[];
  goals: Goal[];
  budgets: Budget[];
}
