import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import './Widgets.css';

const SpendingLimits: React.FC = () => {
  const { user, transactions } = useFinance();

  // Calculate current month's expenses
  const now = new Date();
  const currentMonth = now.getMonth();
  const currentYear = now.getFullYear();

  const currentSpent = transactions
    .filter(t => {
      const d = new Date(t.date);
      return t.type === 'expense' && d.getMonth() === currentMonth && d.getFullYear() === currentYear;
    })
    .reduce((acc, curr) => acc + curr.amount, 0);

  const limit = user?.monthlySpendingLimit || 5000;
  const percentage = Math.min((currentSpent / limit) * 100, 100);
  
  // Decide color based on percentage
  let progressColor = 'var(--jm-light-blue)';
  if (percentage > 85) progressColor = '#EF4444'; // Red
  else if (percentage > 70) progressColor = '#F59E0B'; // Orange

  return (
    <div className="card">
      <h3 className="widget-title">Spending Limits</h3>
      <p className="widget-subtitle">Monthly payment limit</p>

      <div className="limit-progress-container">
        <div className="limit-amounts">
          <span className="limit-spent">${currentSpent.toLocaleString()}</span>
          <span className="limit-total">/ ${limit.toLocaleString()}</span>
        </div>
        
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${percentage}%`, backgroundColor: progressColor }}
          ></div>
        </div>
      </div>
    </div>
  );
};

export default SpendingLimits;
