
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (p: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="group relative bg-white/40 border border-lunelle-taupe/5 p-4 rounded-2xl transition-all duration-500 hover:shadow-2xl hover:shadow-lunelle-pink/50 hover:-translate-y-2 overflow-hidden">
      <Link to={`/product/${product.id}`} className="block relative aspect-square overflow-hidden rounded-xl mb-6 bg-lunelle-beige/50">
        <img 
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        {product.isNew && (
          <span className="absolute top-4 left-4 bg-lunelle-pink text-white text-[9px] uppercase tracking-widest font-bold py-1 px-3 rounded-full">
            New
          </span>
        )}
        {product.isBestSeller && (
          <span className="absolute top-4 left-4 bg-lunelle-dark text-white text-[9px] uppercase tracking-widest font-bold py-1 px-3 rounded-full">
            Best Seller
          </span>
        )}
        
        <div className="absolute inset-0 bg-lunelle-dark/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <span className="bg-white/90 px-6 py-2 text-xs tracking-widest uppercase font-semibold text-lunelle-dark">View Details</span>
        </div>
      </Link>

      <div className="space-y-2">
        <div className="flex justify-between items-start">
          <h3 className="font-serif text-lg leading-tight group-hover:text-lunelle-pink transition-colors">{product.name}</h3>
          <p className="text-lunelle-pink font-medium">${product.price}</p>
        </div>
        <p className="text-xs text-lunelle-taupe uppercase tracking-widest">{product.category}</p>
        
        <button 
          onClick={(e) => {
            e.preventDefault();
            onAddToCart(product);
          }}
          className="w-full py-3 mt-4 border border-lunelle-pink/20 text-[10px] uppercase tracking-[0.2em] font-bold group-hover:bg-lunelle-pink group-hover:text-white group-hover:border-lunelle-pink transition-all duration-300 rounded-lg flex items-center justify-center space-x-2"
        >
          <span>Add to Bag</span>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" />
          </svg>
        </button>
      </div>

      {/* Subtle border beam effect on hover */}
      <div className="absolute inset-0 pointer-events-none border border-transparent group-hover:border-lunelle-pink/30 rounded-2xl transition-all duration-500" />
    </div>
  );
};

export default ProductCard;
