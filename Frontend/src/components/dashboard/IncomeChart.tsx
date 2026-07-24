import React, { useState, useMemo } from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { useFinance } from '../../context/FinanceContext';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const IncomeChart: React.FC = () => {
  const { transactions } = useFinance();
  const [period, setPeriod] = useState('This Year');

  const chartData = useMemo(() => {
    // Generate empty 12 months data
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const fixedData = new Array(12).fill(0);
    const variableData = new Array(12).fill(0);

    const now = new Date();
    const currentYear = now.getFullYear();

    transactions.forEach(t => {
      const date = new Date(t.date);
      if (t.type === 'income' && date.getFullYear() === currentYear) {
        const monthIndex = date.getMonth();
        // Simple logic to split fixed vs variable
        // Assuming "Salary", "Rental Income" are fixed, others are variable.
        if (['Salary', 'Rental Income'].includes(t.category)) {
          fixedData[monthIndex] += t.amount;
        } else {
          variableData[monthIndex] += t.amount;
        }
      }
    });

    return {
      labels: months,
      datasets: [
        {
          label: 'Fixed Income',
          data: fixedData,
          backgroundColor: '#2E3A8C', // JM Dark Blue
          borderRadius: 4,
        },
        {
          label: 'Variable Income',
          data: variableData,
          backgroundColor: '#4A5FD9', // JM Light Blue
          borderRadius: 4,
        },
      ],
    };
  }, [transactions, period]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { position: 'bottom' as const },
      title: { display: false },
    },
    scales: {
      x: { grid: { display: false } },
      y: { 
        beginAtZero: true,
        border: { dash: [5, 5] }
      },
    },
  };

  return (
    <div className="card" style={{ height: '400px', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h3 style={{ margin: 0 }}>Total Income</h3>
        <select 
          className="input-field" 
          style={{ width: 'auto', padding: '0.25rem 0.5rem' }}
          value={period}
          onChange={(e) => setPeriod(e.target.value)}
        >
          <option>This month</option>
          <option>Last 3 months</option>
          <option>Last 6 months</option>
          <option>This Year</option>
        </select>
      </div>
      <div style={{ flexGrow: 1 }}>
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};

export default IncomeChart;
