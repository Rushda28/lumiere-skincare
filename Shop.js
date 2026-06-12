const Shop = () => {
  return (
    <div className="flex min-h-screen bg-[#fcfaf7]">
      {/* Sidebar Navigation */}
      <aside className="w-64 p-10 border-r border-stone-200 hidden md:block">
        <h1 className="font-serif text-2xl mb-12">LUMIÈRE</h1>
        <nav className="space-y-4 text-sm uppercase tracking-widest text-stone-500">
          <a href="/" className="block hover:text-black">Home</a>
          <a href="/shop" className="block hover:text-black">Shop</a>
          <a href="#" className="block hover:text-black">Categories</a>
          <a href="#" className="block hover:text-black">About</a>
          <a href="/cart" className="block hover:text-black">Cart (0)</a>
        </nav>
      </aside>

      {/* Main Grid Area */}
      <main className="flex-1 p-10 md:p-20">
        <h2 className="font-serif text-4xl mb-16">Curated Collection</h2>
        
        {/* The "Asymmetric" Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {products.map((p, index) => (
            // Apply different styles based on index to get that staggered look
            <div key={p.id} className={`${index === 0 ? 'lg:col-span-1' : ''}`}>
               <ProductCard {...p} />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};