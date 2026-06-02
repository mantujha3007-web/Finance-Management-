import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';
import { CheckCircle2, Clock, XCircle, Search, Filter } from 'lucide-react';

const Transactions: React.FC = () => {
  const { transactions, categories, addTransaction } = useFinance();
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Add Form State
  const [amount, setAmount] = useState('');
  const [type, setType] = useState<'income'|'expense'>('expense');
  const [category, setCategory] = useState('');
  const [targetName, setTargetName] = useState('');

  const filtered = transactions.filter(t => 
    t.recipientName.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category || !targetName) return;
    
    addTransaction({
      type,
      amount: Number(amount),
      category,
      recipientName: targetName,
      status: 'completed',
      date: new Date().toISOString(),
      notes: null,
    });
    
    setShowAddForm(false);
    setAmount('');
    setTargetName('');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle2 size={16} color="#10B981" />;
      case 'pending': return <Clock size={16} color="#F59E0B" />;
      case 'failed': return <XCircle size={16} color="#EF4444" />;
      default: return null;
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '24px', marginBottom: '0.5rem' }}>Transactions</h1>
          <p style={{ margin: 0, color: 'var(--dark-gray)' }}>Manage your income and expenses.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAddForm(!showAddForm)}>
          + Add Transaction
        </button>
      </div>

      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>New Transaction</h3>
          <form onSubmit={handleAdd} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr) minmax(0,1fr) auto', gap: '1rem', alignItems: 'end' }}>
             <div className="input-group">
               <label>Type</label>
               <select className="input-field" value={type} onChange={e => setType(e.target.value as any)}>
                 <option value="expense">Expense</option>
                 <option value="income">Income</option>
               </select>
             </div>
             <div className="input-group">
               <label>Amount</label>
               <input type="number" className="input-field" value={amount} onChange={e => setAmount(e.target.value)} required />
             </div>
             <div className="input-group">
               <label>Category</label>
               <select className="input-field" value={category} onChange={e => setCategory(e.target.value)} required>
                 <option value="">Select...</option>
                 {categories.filter(c => c.type === type).map(c => (
                   <option key={c.id} value={c.name}>{c.name}</option>
                 ))}
               </select>
             </div>
             <div className="input-group">
               <label>Recipient / Source</label>
               <input type="text" className="input-field" value={targetName} onChange={e => setTargetName(e.target.value)} required />
             </div>
             <div className="input-group">
               <button type="submit" className="btn btn-primary">Save</button>
             </div>
          </form>
        </div>
      )}

      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1.5rem', gap: '1rem' }}>
           <div style={{ position: 'relative', flexGrow: 1, maxWidth: '400px' }}>
              <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--dark-gray)' }}/>
              <input 
                type="text" 
                className="input-field" 
                placeholder="Search transactions..." 
                style={{ width: '100%', paddingLeft: '2.5rem' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
           </div>
           <button className="btn btn-secondary">
              <Filter size={18} style={{ marginRight: '8px' }}/> Filter
           </button>
        </div>

        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ borderBottom: '1px solid var(--light-gray)', color: 'var(--dark-gray)', fontSize: '14px' }}>
              <th style={{ padding: '1rem 0', fontWeight: 'var(--font-semibold)' }}>Name</th>
              <th style={{ padding: '1rem 0', fontWeight: 'var(--font-semibold)' }}>Category</th>
              <th style={{ padding: '1rem 0', fontWeight: 'var(--font-semibold)' }}>Date</th>
              <th style={{ padding: '1rem 0', fontWeight: 'var(--font-semibold)' }}>Status</th>
              <th style={{ padding: '1rem 0', fontWeight: 'var(--font-semibold)', textAlign: 'right' }}>Amount</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(t => (
              <tr key={t.id} style={{ borderBottom: '1px solid var(--light-gray)' }}>
                <td style={{ padding: '1rem 0', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--light-gray)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 'bold' }}>
                    {t.recipientName.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 'var(--font-semibold)' }}>{t.recipientName}</div>
                    <div style={{ fontSize: '12px', color: 'var(--dark-gray)' }}>#{t.id.substring(0,6)}</div>
                  </div>
                </td>
                <td style={{ padding: '1rem 0' }}>{t.category}</td>
                <td style={{ padding: '1rem 0', color: 'var(--dark-gray)' }}>{new Date(t.date).toLocaleDateString()}</td>
                <td style={{ padding: '1rem 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', fontSize: '12px', fontWeight: 'bold' }}>
                    {getStatusIcon(t.status)}
                    {t.status}
                  </div>
                </td>
                <td style={{ padding: '1rem 0', textAlign: 'right', fontWeight: 'bold', color: t.type === 'income' ? '#10B981' : 'var(--black)' }}>
                  {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Transactions;
