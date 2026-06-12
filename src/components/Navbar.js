import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../context/CartContext';

const Navbar = () => {
  const { cart } = useContext(CartContext);

  return (
    <nav className="flex justify-between items-center py-6 px-10 bg-[#fcfaf7]">
      <Link to="/" className="text-2xl font-serif italic">LUMIÈRE</Link>
      
      <div className="space-x-8 text-stone-600 uppercase tracking-widest text-xs">
        <Link to="/" className="hover:text-stone-900 transition">Home</Link>
        <Link to="/shop" className="hover:text-stone-900 transition">Shop</Link>
        
        {/* Clickable Cart Link */}
        <Link to="/cart" className="hover:text-stone-900 transition underline underline-offset-4">
          Cart ({cart.length})
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;