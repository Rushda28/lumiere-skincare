import React, { useState, useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ id, name, brand, price, imageUrl }) => {
  const [quantity, setQuantity] = useState(1);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  return (
    <div 
      className="flex flex-col border border-stone-200 bg-white p-4 transition hover:shadow-md cursor-pointer"
      onClick={() => navigate(`/product/${id}`)}
    >
      <div className="aspect-square bg-stone-50 mb-4 overflow-hidden">
        <img src={imageUrl} alt={name} className="w-full h-full object-cover" />
      </div>

      <p className="text-[10px] uppercase tracking-[0.2em] text-stone-400">{brand}</p>
      <h3 className="text-md font-medium text-stone-800 mt-1">{name}</h3>
      <p className="text-stone-600 mt-1 text-sm font-light">${price}</p>

      {/* Quantity Input Area */}
      <div className="mt-4 flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
        <label className="text-[10px] uppercase tracking-widest text-stone-400">Qty</label>
        <input 
          type="number" 
          min="1" 
          value={quantity} 
          onChange={(e) => setQuantity(Number(e.target.value))}
          className="w-12 border border-stone-200 p-1 text-xs text-center focus:outline-none focus:border-stone-400"
        />
      </div>

      <button 
        onClick={(e) => {
          e.stopPropagation();
          addToCart({ id, name, price, brand, imageUrl }, quantity);
        }}
        className="mt-4 text-xs uppercase tracking-widest underline underline-offset-4 hover:text-stone-500 text-left relative z-10 w-fit"
      >
        Add to Bag
      </button>
    </div>
  );
};

export default ProductCard;