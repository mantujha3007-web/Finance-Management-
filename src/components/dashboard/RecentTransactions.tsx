import React, { useState } from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Link } from 'react-router-dom';
import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import './Widgets.css';

const RecentTransactions: React.FC = () => {
  const { transactions } = useFinance();
  const [filter, setFilter] = useState('This week');

  const filteredTransactions = transactions.slice(0, 5); // Just top 5 for MVP simplicity

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={16} color="#10B981" />;
      case 'pending': return <Clock size={16} color="#F59E0B" />;
      case 'failed': return <XCircle size={16} color="#EF4444" />;
      default: return null;
    }
  };

  return (
    <div className="card h-full">
      <div className="widget-header">
        <h3 className="widget-title">Recent Transactions</h3>
        <div className="widget-actions">
          <select 
            className="input-field minimal-select" 
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option>This week</option>
            <option>This month</option>
            <option>All</option>
          </select>
          <Link to="/transactions" className="link-text">See all</Link>
        </div>
      </div>

      <div className="transaction-list">
        {filteredTransactions.map(t => (
          <div key={t.id} className="transaction-item">
            <div className="tx-left">
              <div className="tx-avatar">
                {t.recipientName.substring(0, 2).toUpperCase()}
              </div>
              <div className="tx-info">
                <span className="tx-name">{t.recipientName}</span>
                <span className="tx-id">#{t.id.substring(0, 6).toUpperCase()}</span>
              </div>
            </div>
            <div className="tx-middle">
              <span className="tx-date">{new Date(t.date).toLocaleDateString()}</span>
              <span className={`tx-status ${t.status}`}>
                {getStatusIcon(t.status)}
                {t.status.charAt(0).toUpperCase() + t.status.slice(1)}
              </span>
            </div>
            <div className="tx-right">
              <span className={`tx-amount ${t.type}`}>
                {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RecentTransactions;
