import React from 'react';
import { useNavigate } from 'react-router-dom'; 
import Sidebar from '../components/Sidebar';

const Categories = () => {
  const navigate = useNavigate(); 
  const categories = ['Cleansers', 'Serums', 'Moisturizers', 'Treatments'];

  const handleCategoryClick = (category) => {
    navigate(`/shop?category=${category}`); 
  };

  return (
    <div className="flex min-h-screen bg-[#fcfaf7]">
      <Sidebar />
      <main className="flex-1 p-16">
        <h2 className="font-serif text-4xl mb-12">Browse by Category</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat) => (
            <div 
              key={cat} 
              onClick={() => handleCategoryClick(cat)} 
              className="h-64 bg-stone-200 flex items-center justify-center hover:bg-stone-300 transition cursor-pointer"
            >
              <span className="font-serif text-2xl tracking-widest">{cat}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Categories;