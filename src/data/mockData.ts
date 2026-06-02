import { User, Transaction, Category, Card, Goal, Budget } from '../models/types';

export const mockUser: User = {
  id: 'u1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: null,
  currency: 'USD',
  monthlySpendingLimit: 5000,
  createdAt: new Date().toISOString(),
};

export const defaultCategories: Category[] = [
  // Expense
  { id: 'c1', name: 'Food & Grocery', type: 'expense', icon: 'shopping-cart' },
  { id: 'c2', name: 'Transportation', type: 'expense', icon: 'car' },
  { id: 'c3', name: 'Entertainment', type: 'expense', icon: 'film' },
  { id: 'c4', name: 'Healthcare', type: 'expense', icon: 'heart-pulse' },
  { id: 'c5', name: 'Shopping', type: 'expense', icon: 'shopping-bag' },
  { id: 'c6', name: 'Bills & Utilities', type: 'expense', icon: 'zap' },
  { id: 'c7', name: 'Travel', type: 'expense', icon: 'plane' },
  { id: 'c8', name: 'Education', type: 'expense', icon: 'book' },
  { id: 'c9', name: 'Subscriptions', type: 'expense', icon: 'repeat' },
  { id: 'c10', name: 'Other', type: 'expense', icon: 'more-horizontal' },
  // Income
  { id: 'c11', name: 'Salary', type: 'income', icon: 'briefcase' },
  { id: 'c12', name: 'Freelance', type: 'income', icon: 'monitor' },
  { id: 'c13', name: 'Investments', type: 'income', icon: 'trending-up' },
  { id: 'c14', name: 'Rental Income', type: 'income', icon: 'home' },
  { id: 'c15', name: 'Gifts', type: 'income', icon: 'gift' },
  { id: 'c16', name: 'Refunds', type: 'income', icon: 'corner-down-left' },
  { id: 'c17', name: 'Other Income', type: 'income', icon: 'plus-circle' },
];

export const mockTransactions: Transaction[] = [
  {
    id: 't1',
    type: 'income',
    amount: 6000,
    category: 'Salary',
    recipientName: 'Tech Corp',
    status: 'completed',
    date: new Date(Date.now() - 5 * 86400000).toISOString(),
    notes: 'Monthly Salary',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't2',
    type: 'expense',
    amount: 150,
    category: 'Food & Grocery',
    recipientName: 'Whole Foods Market',
    status: 'completed',
    date: new Date(Date.now() - 2 * 86400000).toISOString(),
    notes: 'Weekly groceries',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't3',
    type: 'expense',
    amount: 80,
    category: 'Transportation',
    recipientName: 'Uber',
    status: 'completed',
    date: new Date(Date.now() - 1 * 86400000).toISOString(),
    notes: 'Ride to airport',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't4',
    type: 'income',
    amount: 800,
    category: 'Freelance',
    recipientName: 'Upwork',
    status: 'completed',
    date: new Date(Date.now() - 10 * 86400000).toISOString(),
    notes: 'Website design project',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't5',
    type: 'expense',
    amount: 45,
    category: 'Entertainment',
    recipientName: 'Netflix',
    status: 'completed',
    date: new Date(Date.now() - 15 * 86400000).toISOString(),
    notes: 'Monthly subscription',
    createdAt: new Date().toISOString(),
  },
  {
    id: 't6',
    type: 'expense',
    amount: 1200,
    category: 'Bills & Utilities',
    recipientName: 'City Apartments',
    status: 'pending',
    date: new Date().toISOString(),
    notes: 'Rent payment',
    createdAt: new Date().toISOString(),
  }
];

export const mockCards: Card[] = [
  {
    id: 'card1',
    cardNumber: '4242',
    cardholderName: 'John Doe',
    expiryDate: '12/25',
    cardType: 'visa',
    nickname: 'Everyday Spend',
    createdAt: new Date().toISOString()
  },
  {
    id: 'card2',
    cardNumber: '8811',
    cardholderName: 'John Doe',
    expiryDate: '09/27',
    cardType: 'mastercard',
    nickname: 'Travel Rewards',
    createdAt: new Date().toISOString()
  }
];

export const mockGoals: Goal[] = [
  {
    id: 'g1',
    name: 'Emergency Fund',
    targetAmount: 10000,
    currentAmount: 4500,
    targetDate: new Date(Date.now() + 180 * 86400000).toISOString(),
    createdAt: new Date().toISOString()
  },
  {
    id: 'g2',
    name: 'New Car Down Payment',
    targetAmount: 5000,
    currentAmount: 1200,
    targetDate: new Date(Date.now() + 365 * 86400000).toISOString(),
    createdAt: new Date().toISOString()
  }
];

export const mockBudgets: Budget[] = [
  {
    id: 'b1',
    category: 'Food & Grocery',
    allocatedAmount: 600,
    spentAmount: 150,
    month: new Date().toISOString().slice(0, 7)
  },
  {
    id: 'b2',
    category: 'Entertainment',
    allocatedAmount: 200,
    spentAmount: 45,
    month: new Date().toISOString().slice(0, 7)
  },
  {
    id: 'b3',
    category: 'Transportation',
    allocatedAmount: 300,
    spentAmount: 80,
    month: new Date().toISOString().slice(0, 7)
  }
];
