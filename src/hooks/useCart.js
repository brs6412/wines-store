import { useState, useEffect } from 'react';
import { storage, STORAGE_KEYS } from '../utils/storage';

export const useCart = () => {
  // Initialize cart from localStorage on mount
  const [cart, setCart] = useState(() => {
    const savedCart = storage.get(STORAGE_KEYS.CART);
    return savedCart || [];
  });

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    storage.set(STORAGE_KEYS.CART, cart);
  }, [cart]);

  /**
   * Add wine to cart
   */
  const addToCart = (wine) => {
    setCart(prevCart => [...prevCart, wine]);
  };

  /**
   * Remove wine from cart by index
   */
  const removeFromCart = (index) => {
    setCart(prevCart => prevCart.filter((_, i) => i !== index));
  };

  /**
   * Get total price of all items in cart
   */
  const getTotal = () => {
    return cart.reduce((sum, item) => sum + item.price, 0);
  };

  /**
   * Clear all items from cart
   */
  const clearCart = () => {
    setCart([]);
  };

  /**
   * Get cart item count
   */
  const getItemCount = () => {
    return cart.length;
  };

  /**
   * Check if wine is in cart
   */
  const isInCart = (wineId) => {
    return cart.some(item => item.id === wineId);
  };

  return { 
    cart, 
    addToCart, 
    removeFromCart, 
    getTotal, 
    clearCart,
    getItemCount,
    isInCart
  };
};
