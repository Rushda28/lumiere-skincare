import React from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import Sidebar from '../components/Sidebar'; // Ensure your Sidebar is imported

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find((p) => p.id === parseInt(id));

  if (!product) return <div className="p-20 text-center">Product not found</div>;

  return (
    <div className="flex min-h-screen bg-[#fcfaf7]">
      <Sidebar />
      
      {/* Main container centered with a max width for balance */}
      <main className="flex-1 p-10 md:p-20">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-12">
          
          {/* Left side: Image */}
          <div className="w-full md:w-1/2">
            <img 
              src={product.imageUrl} 
              alt={product.name} 
              className="w-full h-auto object-cover shadow-sm" 
            />
          </div>

          {/* Right side: Product Info */}
          <div className="w-full md:w-1/2 flex flex-col justify-center">
            <div className="max-w-md">
              <p className="text-stone-400 text-xs tracking-[0.2em] uppercase">
                {product.brand}
              </p>
              <h1 className="font-serif text-5xl text-stone-800 mt-2 mb-6">
                {product.name}
              </h1>
              <p className="text-2xl text-stone-600 mb-8">
                ${product.price.toFixed(2)}
              </p>

              <div className="border-t border-stone-200 pt-8">
                <h3 className="font-serif text-lg mb-4">Description</h3>
                <p className="text-stone-600 leading-relaxed mb-8">
                  A gentle, high-performance formula designed to cleanse without stripping 
                  your skin of its natural moisture. Perfect for a daily ritual to achieve 
                  a clear, luminous complexion.
                </p>
                
                <div className="flex items-center space-x-4">
                  <input 
                    type="number" 
                    defaultValue="1" 
                    className="w-16 p-2 border border-stone-300 text-center bg-transparent" 
                  />
                  <button className="bg-stone-800 text-white px-8 py-3 uppercase tracking-widest text-xs hover:bg-black transition-colors duration-300">
                    Add to Bag
                  </button>
                </div>
              </div>
            </div>
          </div>
          
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;