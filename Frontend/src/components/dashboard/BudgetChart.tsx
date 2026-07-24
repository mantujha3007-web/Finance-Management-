import React, { useState, useMemo } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { useFinance } from '../../context/FinanceContext';

ChartJS.register(ArcElement, Tooltip, Legend);

const BudgetChart: React.FC = () => {
  const { budgets } = useFinance();
  const [period, setPeriod] = useState('This month');

  const chartData = useMemo(() => {
    // Generate summary from budgets context
    // Assuming 'budgets' array contains current month's budget data
    
    const labels = budgets.map(b => b.category);
    const data = budgets.map(b => b.allocatedAmount);
    
    // Brand Colors: JM Dark Blue, JM Light Blue, JM Navy + Neutral ones
    const bgColors = [
      '#2E3A8C', // JM Dark Blue
      '#4A5FD9', // JM Light Blue
      '#1A2254', // JM Navy
      '#A0AEC0', // Grayish
      '#10B981', // Green for others
    ];

    return {
      labels,
      datasets: [
        {
          data,
          backgroundColor: bgColors.slice(0, labels.length),
          borderWidth: 0,
        },
      ],
      totalBudget: budgets.reduce((acc, curr) => acc + curr.allocatedAmount, 0),
      totalSpent: budgets.reduce((acc, curr) => acc + curr.spentAmount, 0),
    };
  }, [budgets, period]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '75%', // Donut thickness
    plugins: {
      legend: { position: 'right' as const, align: 'center' as const, labels: { boxWidth: 12, usePointStyle: true } },
    },
  };

  return (
    <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Budget</h3>
        <select 
          className="input-field" 
          style={{ width: 'auto', padding: '0.25rem 0.5rem' }}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>This month</option>
          <option>Last month</option>
          <option>This year</option>
        </select>
      </div>
      
      <div style={{ flexGrow: 1, position: 'relative', display: 'flex', justifyContent: 'center' }}>
        <Doughnut data={chartData} options={options} />
        
        {/* Center Text */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          pointerEvents: 'none',
          marginLeft: '-45px' // adjusting for legend on the right
        }}>
          <span style={{ fontSize: '12px', color: 'var(--dark-gray)' }}>Total Budget</span>
          <span style={{ fontSize: '20px', fontWeight: 'bold', color: 'var(--jm-dark-blue)' }}>
            ${chartData.totalBudget.toLocaleString()}
          </span>
          <span style={{ fontSize: '12px', color: '#EF4444', marginTop: '4px' }}>
            Spent: ${chartData.totalSpent.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default BudgetChart;
