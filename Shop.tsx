import React, { useState } from 'react';
import { PRODUCTS } from '../constants';
import { Category, Product } from '../types';
import ProductCard from '../components/ProductCard';

interface ShopProps {
  onAddToCart: (p: Product) => void;
}

const Shop: React.FC<ShopProps> = ({ onAddToCart }) => {
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>('All');
  const categories = ['All', ...Object.values(Category)];

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 space-y-10 md:space-y-0">
        <div className="space-y-2">
          <h1 className="font-serif text-5xl text-lunelle-dark">The Shop</h1>
          <p className="text-lunelle-dark/50 tracking-widest uppercase text-xs font-medium">Exquisite collections crafted with intention</p>
        </div>
        
        <div className="flex flex-wrap gap-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat as Category | 'All')}
              className={`px-8 py-3 text-[10px] uppercase tracking-[0.2em] font-bold rounded-full transition-all duration-300 ${
                activeCategory === cat 
                  ? 'bg-lunelle-pink text-white shadow-lg shadow-lunelle-pink/20' 
                  : 'bg-white border border-lunelle-taupe/10 text-lunelle-dark/60 hover:border-lunelle-pink'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-40">
          <p className="font-serif text-2xl text-lunelle-taupe/40">No pieces found in this category yet.</p>
        </div>
      )}
    </div>
  );
};

export default Shop;