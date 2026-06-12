import React, { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // Load from localStorage if it exists, otherwise start as empty array
  const [cart, setCart] = useState(() => {
    const savedCart = localStorage.getItem('lumiere-cart');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  // Save to localStorage every time the cart changes
  useEffect(() => {
    localStorage.setItem('lumiere-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, quantity) => {
    setCart((prev) => [...prev, { ...product, quantity, cartId: Date.now() }]);
  };

  const removeFromCart = (cartId) => {
    setCart(cart.filter((item) => item.cartId !== cartId));
  };

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};