import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

const Goals: React.FC = () => {
  const { goals, addGoal, updateGoalAmount } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const [name, setName] = useState('');
  const [targetAmount, setTargetAmount] = useState('');
  const [targetDate, setTargetDate] = useState('');
  
  const [addFundGoalId, setAddFundGoalId] = useState<string|null>(null);
  const [fundAmount, setFundAmount] = useState('');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !targetAmount || !targetDate) return;
    addGoal({
      name,
      targetAmount: Number(targetAmount),
      targetDate: new Date(targetDate).toISOString()
    });
    setShowAdd(false);
    setName(''); setTargetAmount(''); setTargetDate('');
  };

  const handleAddFund = (e: React.FormEvent) => {
    e.preventDefault();
    if (addFundGoalId && fundAmount) {
      updateGoalAmount(addFundGoalId, Number(fundAmount));
      setAddFundGoalId(null);
      setFundAmount('');
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '24px', marginBottom: '0.5rem' }}>Savings Goals</h1>
          <p style={{ margin: 0, color: 'var(--dark-gray)' }}>Track your progress towards financial goals.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          + Create Goal
        </button>
      </div>

      {showAdd && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <h3>New Goal</h3>
          <form onSubmit={handleCreate} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr auto', gap: '1rem', alignItems: 'end' }}>
             <div className="input-group">
               <label>Goal Name</label>
               <input type="text" className="input-field" value={name} onChange={e => setName(e.target.value)} required />
             </div>
             <div className="input-group">
               <label>Target Amount</label>
               <input type="number" className="input-field" value={targetAmount} onChange={e => setTargetAmount(e.target.value)} required />
             </div>
             <div className="input-group">
               <label>Target Date</label>
               <input type="date" className="input-field" value={targetDate} onChange={e => setTargetDate(e.target.value)} required />
             </div>
             <div className="input-group">
               <button type="submit" className="btn btn-primary">Save Goal</button>
             </div>
          </form>
        </div>
      )}

      {addFundGoalId && (
        <div className="card" style={{ marginBottom: '2rem', display: 'flex', gap: '1rem', alignItems: 'center', backgroundColor: 'rgba(74, 95, 217, 0.1)' }}>
          <h4 style={{ margin: 0 }}>Add Funds</h4>
          <form onSubmit={handleAddFund} style={{ display: 'flex', gap: '1rem', flexGrow: 1 }}>
             <input type="number" className="input-field" placeholder="Amount" value={fundAmount} onChange={e => setFundAmount(e.target.value)} required style={{ width: '150px' }}/>
             <button type="submit" className="btn btn-primary">Add</button>
             <button type="button" className="btn btn-secondary" onClick={() => setAddFundGoalId(null)}>Cancel</button>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '1.5rem' }}>
        {goals.map(goal => {
          const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
          return (
            <div key={goal.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <h3 style={{ margin: '0 0 0.25rem 0' }}>{goal.name}</h3>
                  <span style={{ fontSize: '12px', color: 'var(--dark-gray)' }}>
                    Target: {new Date(goal.targetDate).toLocaleDateString()}
                  </span>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span style={{ fontSize: '18px', fontWeight: 'bold', color: 'var(--jm-dark-blue)' }}>${goal.currentAmount.toLocaleString()}</span>
                  <div style={{ fontSize: '12px', color: 'var(--dark-gray)' }}>of ${goal.targetAmount.toLocaleString()}</div>
                </div>
              </div>
              
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '0.25rem', fontWeight: 'bold' }}>
                  <span>{percentage.toFixed(1)}%</span>
                  <span>${(goal.targetAmount - goal.currentAmount).toLocaleString()} left</span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: 'var(--light-gray)', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${percentage}%`, height: '100%', backgroundColor: 'var(--jm-light-blue)', transition: 'width 0.5s' }} />
                </div>
              </div>

              <div style={{ marginTop: '0.5rem' }}>
                <button className="btn btn-secondary" style={{ width: '100%', padding: '0.4rem' }} onClick={() => setAddFundGoalId(goal.id)}>
                  Add Funds
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Goals;
