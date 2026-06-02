import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Transaction, Card, Goal, Budget, Category } from '../models/types';
import { mockUser, mockTransactions, mockCards, mockGoals, mockBudgets, defaultCategories } from '../data/mockData';

interface FinanceContextType {
  user: User | null;
  transactions: Transaction[];
  cards: Card[];
  goals: Goal[];
  budgets: Budget[];
  categories: Category[];
  addTransaction: (t: Omit<Transaction, 'id' | 'createdAt'>) => void;
  deleteTransaction: (id: string) => void;
  addCard: (c: Omit<Card, 'id' | 'createdAt'>) => void;
  deleteCard: (id: string) => void;
  addGoal: (g: Omit<Goal, 'id' | 'createdAt' | 'currentAmount'>) => void;
  updateGoalAmount: (id: string, amount: number) => void;
  deleteGoal: (id: string) => void;
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [cards, setCards] = useState<Card[]>([]);
  const [goals, setGoals] = useState<Goal[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [categories] = useState<Category[]>(defaultCategories);

  // Initialize from local storage or mock data
  useEffect(() => {
    const savedUser = localStorage.getItem('jm_finance_user');
    const savedTransactions = localStorage.getItem('jm_finance_transactions');
    const savedCards = localStorage.getItem('jm_finance_cards');
    const savedGoals = localStorage.getItem('jm_finance_goals');
    const savedBudgets = localStorage.getItem('jm_finance_budgets');

    if (!savedUser) {
      setUser(mockUser);
      setTransactions(mockTransactions);
      setCards(mockCards);
      setGoals(mockGoals);
      setBudgets(mockBudgets);
      
      localStorage.setItem('jm_finance_user', JSON.stringify(mockUser));
      localStorage.setItem('jm_finance_transactions', JSON.stringify(mockTransactions));
      localStorage.setItem('jm_finance_cards', JSON.stringify(mockCards));
      localStorage.setItem('jm_finance_goals', JSON.stringify(mockGoals));
      localStorage.setItem('jm_finance_budgets', JSON.stringify(mockBudgets));
    } else {
      setUser(JSON.parse(savedUser));
      setTransactions(JSON.parse(savedTransactions || '[]'));
      setCards(JSON.parse(savedCards || '[]'));
      setGoals(JSON.parse(savedGoals || '[]'));
      setBudgets(JSON.parse(savedBudgets || '[]'));
    }
  }, []);

  // Sync to local storage on change
  useEffect(() => {
    if (user) localStorage.setItem('jm_finance_user', JSON.stringify(user));
  }, [user]);
  
  useEffect(() => {
    if (transactions.length > 0) localStorage.setItem('jm_finance_transactions', JSON.stringify(transactions));
  }, [transactions]);
  
  useEffect(() => {
    if (cards.length > 0) localStorage.setItem('jm_finance_cards', JSON.stringify(cards));
  }, [cards]);
  
  useEffect(() => {
    if (goals.length > 0) localStorage.setItem('jm_finance_goals', JSON.stringify(goals));
  }, [goals]);

  // Actions
  const addTransaction = (t: Omit<Transaction, 'id' | 'createdAt'>) => {
    const newDoc: Transaction = {
      ...t,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setTransactions(prev => [newDoc, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const addCard = (c: Omit<Card, 'id' | 'createdAt'>) => {
    const newDoc: Card = {
      ...c,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setCards(prev => [...prev, newDoc]);
  };

  const deleteCard = (id: string) => {
    setCards(prev => prev.filter(c => c.id !== id));
  };

  const addGoal = (g: Omit<Goal, 'id' | 'createdAt' | 'currentAmount'>) => {
    const newDoc: Goal = {
      ...g,
      currentAmount: 0,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date().toISOString()
    };
    setGoals(prev => [...prev, newDoc]);
  };
  
  const updateGoalAmount = (id: string, amountToAdd: number) => {
    setGoals(prev => prev.map(g => g.id === id ? { ...g, currentAmount: g.currentAmount + amountToAdd } : g));
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  return (
    <FinanceContext.Provider value={{
      user, transactions, cards, goals, budgets, categories,
      addTransaction, deleteTransaction, addCard, deleteCard,
      addGoal, updateGoalAmount, deleteGoal
    }}>
      {children}
    </FinanceContext.Provider>
  );
};

export const useFinance = () => {
  const context = useContext(FinanceContext);
  if (context === undefined) {
    throw new Error('useFinance must be used within a FinanceProvider');
  }
  return context;
};
