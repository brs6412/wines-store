import React from 'react';
import { Wine, Filter, BookOpen, Calendar, Search } from 'lucide-react';

const Navigation = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'shop', label: 'Shop Wines', icon: Wine },
    { id: 'pairing', label: 'Food Pairing', icon: Search },
    { id: 'harvest', label: 'Harvest Info', icon: Calendar },
    { id: 'education', label: 'Learn', icon: BookOpen },
    { id: 'tasting', label: 'Tasting Log', icon: Filter },
  ];

  return (
    <nav className="nav">
      <div className="container nav-content">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`nav-btn ${activeTab === tab.id ? 'nav-btn-active' : ''}`}
          >
            <tab.icon size={16} />
            {tab.label}
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;
