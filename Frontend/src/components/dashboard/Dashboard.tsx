import React from 'react';
import MetricsWidget from './MetricsWidget';
import IncomeChart from './IncomeChart';
import BudgetChart from './BudgetChart';
import RecentTransactions from './RecentTransactions';
import SpendingLimits from './SpendingLimits';
import CardsWidget from './CardsWidget';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '0.5rem' }}>Dashboard Overview</h1>
        <p style={{ margin: 0 }}>Welcome back! Here's your financial summary.</p>
      </div>

      <MetricsWidget />

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
        <IncomeChart />
        <BudgetChart />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
        <RecentTransactions />
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <SpendingLimits />
          <CardsWidget />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
