import React from 'react';
import { useFinance } from '../../context/FinanceContext';
import { Plus } from 'lucide-react';
import { Link } from 'react-router-dom';
import './Widgets.css';

const CardsWidget: React.FC = () => {
  const { cards } = useFinance();

  const displayCards = cards.slice(0, 1);

  return (
    <div className="card">
      <div className="widget-header">
        <h3 className="widget-title">My Cards</h3>
        <Link to="/wallet" className="icon-btn" style={{ width: '30px', height: '30px' }}>
          <Plus size={18} />
        </Link>
      </div>

      <div className="cards-wrapper">
        {displayCards.map(card => (
          <div key={card.id} className="credit-card">
            <div className="card-top">
              <span className="card-type">{card.cardType.toUpperCase()}</span>
              {/* Contactless sim */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ opacity: 0.8 }}><path d="M8.5 14c-.3-1.4-.3-2.6 0-4"/><path d="M12 16.5c-.8-2.6-.8-6.4 0-9"/><path d="M15.5 19c-1.3-3.6-1.3-9.4 0-13"/></svg>
            </div>
            
            <div className="card-number">
              **** **** **** {card.cardNumber}
            </div>
            
            <div className="card-bottom">
              <div className="card-holder">
                <span className="label">Card Holder</span>
                <span className="value">{card.cardholderName}</span>
              </div>
              <div className="card-expiry">
                <span className="label">Expires</span>
                <span className="value">{card.expiryDate}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
         <Link to="/wallet" className="link-text">Manage Cards</Link>
      </div>
    </div>
  );
};

export default CardsWidget;
