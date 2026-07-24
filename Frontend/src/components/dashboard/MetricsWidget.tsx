import React, { useMemo } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { ArrowUpRight, ArrowDownRight, Wallet, TrendingUp, TrendingDown, PiggyBank } from 'lucide-react';
import './MetricsWidget.css';

const MetricsWidget: React.FC = () => {
  const { transactions } = useFinance();

  const metrics = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;

    let totalBalance = 0;
    let currentIncome = 0;
    let currentExpense = 0;
    let prevIncome = 0;
    let prevExpense = 0;

    transactions.forEach(t => {
      const date = new Date(t.date);
      const isCurrentMonth = date.getMonth() === currentMonth && date.getFullYear() === currentYear;
      const isPrevMonth = date.getMonth() === prevMonth && date.getFullYear() === prevYear;

      if (t.type === 'income') {
        totalBalance += t.amount;
        if (isCurrentMonth) currentIncome += t.amount;
        if (isPrevMonth) prevIncome += t.amount;
      } else {
        totalBalance -= t.amount;
        if (isCurrentMonth) currentExpense += t.amount;
        if (isPrevMonth) prevExpense += t.amount;
      }
    });

    const currentSavings = currentIncome - currentExpense;
    const prevSavings = prevIncome - prevExpense;

    const calculateChange = (current: number, prev: number) => {
      if (prev === 0) return current > 0 ? 100 : 0;
      return ((current - prev) / prev) * 100;
    };

    return {
      balance: totalBalance,
      income: currentIncome,
      incomeChange: calculateChange(currentIncome, prevIncome),
      expense: currentExpense,
      expenseChange: calculateChange(currentExpense, prevExpense),
      savings: currentSavings,
      savingsChange: calculateChange(currentSavings, prevSavings),
      // for balance change, we need to compare total balance at end of prev month
      // simulating this by subtracting current month net from total
      balanceChange: calculateChange(totalBalance, totalBalance - (currentIncome - currentExpense))
    };
  }, [transactions]);

  const formatCurrency = (val: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(val);
  };

  const MetricCard = ({ title, amount, change, icon, iconBg, delay }: any) => {
    const isPositive = change >= 0;
    return (
      <div className="metric-card card" style={{ animationDelay: `${delay}ms` }}>
        <div className="metric-header">
          <div className="metric-info">
            <span className="metric-title">{title}</span>
            <h3 className="metric-amount">{formatCurrency(amount)}</h3>
          </div>
          <div className={`metric-icon-wrapper`} style={{ backgroundColor: iconBg }}>
            {icon}
          </div>
        </div>
        <div className="metric-footer">
          <span className={`metric-change ${isPositive ? 'positive' : 'negative'}`}>
            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
            {Math.abs(change).toFixed(1)}%
          </span>
          <span className="metric-comparison">vs last month</span>
        </div>
      </div>
    );
  };

  return (
    <div className="metrics-grid">
      <MetricCard 
        title="Total Balance" 
        amount={metrics.balance} 
        change={metrics.balanceChange} 
        icon={<Wallet size={24} color="var(--jm-dark-blue)" />} 
        iconBg="rgba(46, 58, 140, 0.1)"
        delay={0}
      />
      <MetricCard 
        title="Total Income" 
        amount={metrics.income} 
        change={metrics.incomeChange} 
        icon={<TrendingUp size={24} color="#10B981" />} 
        iconBg="rgba(16, 185, 129, 0.1)"
        delay={100}
      />
      <MetricCard 
        title="Total Expense" 
        amount={metrics.expense} 
        change={-metrics.expenseChange} /* If expense drops, it's good.. wait, typically you just show the absolute % change but arrow indicates direction */
        icon={<TrendingDown size={24} color="#EF4444" />} 
        iconBg="rgba(239, 68, 68, 0.1)"
        delay={200}
      />
      <MetricCard 
        title="Total Savings" 
        amount={metrics.savings} 
        change={metrics.savingsChange} 
        icon={<PiggyBank size={24} color="var(--jm-light-blue)" />} 
        iconBg="rgba(74, 95, 217, 0.1)"
        delay={300}
      />
    </div>
  );
};

export default MetricsWidget;
