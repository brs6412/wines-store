import React from 'react';
import { Wine, ShoppingCart } from 'lucide-react';

const Header = ({ cartCount, onCartClick }) => {
  return (
    <header className="header">
      <div className="container header-content">
        <div className="header-logo">
          <Wine size={32} />
          <h1>Global Vintages</h1>
        </div>
        <div className="cart-icon-wrapper" onClick={onCartClick} style={{ cursor: 'pointer' }}>
          <ShoppingCart size={24} />
          {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
        </div>
      </div>
    </header>
  );
};

export default Header;
