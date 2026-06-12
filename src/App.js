import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import ProductCard from './components/ProductCard';
import { products } from './data/products';
import { CartProvider } from './context/CartContext';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart'; 
import Navbar from './components/Navbar';
import Shop from './pages/Shop'; 
import Categories from './pages/Categories';
import About from './pages/About';

function Home() {
  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: "url('/images/hero1.png')" }}
      >
        {/* Dark overlay to make text readable */}
        <div className="absolute inset-0 bg-black/20" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white">
        <h1 className="text-7xl font-serif tracking-wide drop-shadow-lg">LUMIÈRE</h1>
        <p className="mt-4 text-xl italic font-light drop-shadow-md">Your routine awaits.</p>
        <Link 
          to="/shop" 
          className="mt-10 border border-white px-12 py-4 uppercase tracking-[0.2em] text-xs hover:bg-white hover:text-stone-900 transition-all duration-300"
        >
          Shop the Collection
        </Link>
      </div>
    </div>
  );
}


export default function App() {
  return (
    <CartProvider> 
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetail />} /> 
          <Route path="/cart" element={<Cart />} />
          <Route path="/categories" element={<Categories />} />
<Route path="/about" element={<About />} />
        </Routes>
      </Router>
    </CartProvider>
  );
}