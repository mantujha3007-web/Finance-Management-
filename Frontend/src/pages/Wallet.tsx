import React, { useState } from 'react';
import { useFinance } from '../context/FinanceContext';

const Wallet: React.FC = () => {
  const { cards, addCard, user } = useFinance();
  const [showAdd, setShowAdd] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardholderName, setCardholderName] = useState(user?.name || '');
  const [expiryDate, setExpiryDate] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardNumber || !expiryDate || !cardholderName) return;
    
    // Simplistic card type detection
    let cardType: 'visa'|'mastercard'|'amex'|'other' = 'other';
    if (cardNumber.startsWith('4')) cardType = 'visa';
    else if (cardNumber.startsWith('5')) cardType = 'mastercard';
    else if (cardNumber.startsWith('3')) cardType = 'amex';

    addCard({
      cardNumber: cardNumber.slice(-4),
      cardholderName,
      expiryDate,
      cardType,
      nickname: 'New Card'
    });
    
    setShowAdd(false);
    setCardNumber('');
    setExpiryDate('');
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h1 style={{ fontSize: '24px', marginBottom: '0.5rem' }}>My Wallet</h1>
          <p style={{ margin: 0, color: 'var(--dark-gray)' }}>Manage your payment methods and credit cards.</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowAdd(!showAdd)}>
          + Add Card
        </button>
      </div>

      {showAdd && (
        <div className="card" style={{ marginBottom: '2rem', maxWidth: '500px' }}>
          <h3>New Card Details</h3>
          <form onSubmit={handleAdd} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
             <div className="input-group">
               <label>Card Number (mock)</label>
               <input type="text" className="input-field" placeholder="0000 0000 0000 0000" value={cardNumber} onChange={e => setCardNumber(e.target.value)} required />
             </div>
             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
               <div className="input-group">
                 <label>Cardholder Name</label>
                 <input type="text" className="input-field" value={cardholderName} onChange={e => setCardholderName(e.target.value)} required />
               </div>
               <div className="input-group">
                 <label>Expiry Date</label>
                 <input type="text" className="input-field" placeholder="MM/YY" value={expiryDate} onChange={e => setExpiryDate(e.target.value)} required />
               </div>
             </div>
             <div className="input-group" style={{ marginTop: '0.5rem' }}>
               <button type="submit" className="btn btn-primary">Save Card</button>
             </div>
          </form>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {cards.map(card => (
          <div key={card.id} className="credit-card" style={{ 
              background: card.cardType === 'mastercard' ? 'linear-gradient(135deg, #FF5F00 0%, #EB001B 100%)' :
                          card.cardType === 'visa' ? 'linear-gradient(135deg, #1A1F71 0%, #009DE0 100%)' :
                          'linear-gradient(135deg, var(--jm-dark-blue) 0%, var(--jm-navy) 100%)',
              borderRadius: '16px', padding: '1.5rem', color: 'white', display: 'flex', flexDirection: 'column', gap: '1.5rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontWeight: 'bold' }}>{card.cardType.toUpperCase()}</span>
            </div>
            <div style={{ fontSize: '24px', letterSpacing: '2px', fontFamily: 'monospace' }}>
              **** **** **** {card.cardNumber}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', opacity: 0.7 }}>Card Holder</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '2px' }}>{card.cardholderName}</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '10px', textTransform: 'uppercase', opacity: 0.7 }}>Expires</span>
                <span style={{ fontSize: '14px', fontWeight: 'bold', marginTop: '2px' }}>{card.expiryDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wallet;
