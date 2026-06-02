import React from 'react';
import IncomeChart from '../components/dashboard/IncomeChart';

const Analytics: React.FC = () => {
  return (
    <div>
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ fontSize: '24px', marginBottom: '0.5rem' }}>Analytics</h1>
        <p style={{ margin: 0, color: 'var(--dark-gray)' }}>Deep dive into your spending and income trends.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '1.5rem', marginBottom: '2rem' }}>
        <IncomeChart />
      </div>
      
      <div className="card">
         <h3 style={{ margin: '0 0 1rem 0' }}>Top Expenses (Current Month)</h3>
         <p style={{ color: 'var(--dark-gray)' }}>A breakdown of your highest expenses this month is calculated in the Budget chart on the Dashboard.</p>
      </div>
    </div>
  );
};

export default Analytics;
