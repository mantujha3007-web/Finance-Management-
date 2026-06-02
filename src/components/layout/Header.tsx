import React from 'react';
import { Moon, Sun, Search, Bell, Settings } from 'lucide-react';
import { useFinance } from '../../context/FinanceContext';
import './Header.css';

const Header: React.FC = () => {
  const { user } = useFinance();
  const [isDark, setIsDark] = React.useState(false);

  const toggleTheme = () => {
    setIsDark(!isDark);
    if (!isDark) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  };

  return (
    <header className="header">
      <div className="header-search">
        <Search size={20} className="search-icon" />
        <input type="text" placeholder="Search transactions, goals..." className="search-input" />
      </div>

      <div className="header-actions">
        <button className="icon-btn" onClick={toggleTheme} aria-label="Toggle theme">
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <button className="icon-btn" aria-label="Settings">
          <Settings size={20} />
        </button>
        <button className="icon-btn notification-btn" aria-label="Notifications">
          <Bell size={20} />
          <span className="notification-badge"></span>
        </button>

        <div className="user-profile">
          <div className="avatar">
            {user?.name.charAt(0) || 'U'}
          </div>
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
