import React from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import Sidebar from '../components/Sidebar';
import { products } from '../data/products';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const categoryFilter = searchParams.get('category'); 

  const filteredProducts = categoryFilter 
    ? products.filter(p => p.category === categoryFilter) 
    : products;

  console.log("Current Category Filter:", categoryFilter);
  console.log("Filtered Products Count:", filteredProducts.length);

  return (
    <div className="flex min-h-screen bg-[#fcfaf7]">
      <Sidebar />
      
      <main className="flex-1 p-16">
        {/* The container for the grid */}
        <div className="flex justify-center">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 max-w-6xl">
            {filteredProducts.map((p) => (
              <ProductCard key={p.id} {...p} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default Shop;