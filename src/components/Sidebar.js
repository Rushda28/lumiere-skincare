import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar = () => {
  return (
    <aside className="w-64 p-10 border-r border-stone-200 hidden md:block sticky top-0 h-screen bg-[#fcfaf7]">
      
      <nav className="space-y-6 text-xs uppercase tracking-[0.2em] text-stone-500">
        <Link to="/" className="block hover:text-black transition">Home</Link>
        <Link to="/shop" className="block hover:text-black transition">Shop</Link>
        <Link to="/categories" className="block hover:text-black transition">Categories</Link>
        <Link to="/about" className="block hover:text-black transition">About</Link>
        <Link to="/cart" className="block hover:text-black transition">Cart</Link>
      </nav>
    </aside>
  );
};

export default Sidebar;