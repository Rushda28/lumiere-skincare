import React, { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  // Calculate the total: Sum of (price * quantity) for all items
  const total = cart.reduce((acc, item) => acc + (Number(item.price) * item.quantity), 0);

  return (
    <div className="bg-[#fcfaf7] min-h-screen px-6 py-16 md:px-24">
      <h1 className="text-5xl font-serif text-stone-800 mb-16">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-stone-500 mb-6 italic">Your bag is empty.</p>
          <Link to="/shop" className="underline underline-offset-8 uppercase tracking-widest text-xs">
            Return to Shop
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Cart Items List */}
          <div className="lg:col-span-2 space-y-10">
            {cart.map((item) => (
              <div key={item.cartId} className="flex justify-between border-b border-stone-200 pb-8">
                <div className="flex gap-6">
                  <img 
                    src={item.imageUrl} 
                    alt={item.name} 
                    className="w-20 h-20 object-cover bg-stone-100" 
                  />
                  <div>
                    <h2 className="text-lg font-medium">{item.name}</h2>
                    <p className="text-stone-400 text-sm uppercase tracking-widest">{item.brand}</p>
                    <p className="text-xs text-stone-600 mt-1">Quantity: {item.quantity}</p>
                    <button 
                      onClick={() => removeFromCart(item.cartId)}
                      className="text-xs text-red-400 hover:text-red-600 mt-2 underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
                {/* Total per item line: Price * Quantity */}
                <p className="font-light">${(Number(item.price) * item.quantity).toFixed(2)}</p>
              </div>
            ))}
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white p-8 border border-stone-100 shadow-sm sticky top-10">
              <h3 className="font-serif text-xl mb-6">Summary</h3>
              <div className="flex justify-between py-4 border-b border-stone-100">
                <span>Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="w-full mt-8 bg-stone-900 text-white py-4 uppercase tracking-widest text-xs hover:bg-stone-700 transition">
                Checkout Now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;