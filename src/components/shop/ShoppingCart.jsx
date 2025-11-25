import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

const emptyCartMessages = [
  "Your cart is as empty as a freshly poured glass.",
  "No wines yet… time to uncork some options!",
  "Your cellar is calling—fill it up!",
  "No bottles here. The vineyard awaits!",
  "Your cart is dry… let’s make it fruity.",
  "No wine, no whine—add something delicious!",
  "Looks like your shopping trip is still in the bouquet stage.",
  "An empty cart is just a blank label—time to choose!",
  "Nothing to sip yet. Explore and uncork!",
  "No reds, whites, or rosés here… let’s fix that."
];

const ShoppingCart = ({ cart, onRemoveFromCart }) => {
  const [emptyMessage, setEmptyMessage] = useState('');

  useEffect(() => {
    const id = setTimeout(() => {
      if (cart.length === 0) {
        const randomMessage = emptyCartMessages[Math.floor(Math.random() * emptyCartMessages.length)];
        setEmptyMessage(randomMessage);
      } else {
        setEmptyMessage('');
      }
    }, 0);

    return () => clearTimeout(id);
  }, [cart.length]);

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="cart-card">
      <h3>Shopping Cart ({cart.length})</h3>

      {cart.length === 0 ? (
        <p className="empty-cart-message">{emptyMessage}</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} className="cart-item">
              <span>{item.name}</span>
              <div className="cart-item-right">
                <span className="cart-item-price">${item.price}</span>
                <button onClick={() => onRemoveFromCart(index)} className="btn-remove">
                  <X size={16} />
                </button>
              </div>
            </div>
          ))}
          <div className="cart-total">
            <span className="cart-total-label">Total:</span>
            <span className="cart-total-price">${total}</span>
          </div>
        </>
      )}
    </div>
  );
};

export default ShoppingCart;

