
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductDetailsProps {
  onAddToCart: (p: Product) => void;
}

const ProductDetails: React.FC<ProductDetailsProps> = ({ onAddToCart }) => {
  const { id } = useParams<{ id: string }>();
  const product = PRODUCTS.find(p => p.id === id);
  const [mainImage, setMainImage] = useState(product?.images[0] || '');

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-6">
        <p className="font-serif text-3xl">Product not found.</p>
        <Link to="/shop" className="text-lunelle-pink uppercase tracking-widest text-sm font-bold">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Images */}
        <div className="space-y-6">
          <div className="aspect-square rounded-3xl overflow-hidden bg-lunelle-beige border border-lunelle-taupe/5">
            <img src={mainImage} alt={product.name} className="w-full h-full object-cover" />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setMainImage(img)}
                className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${mainImage === img ? 'border-lunelle-pink' : 'border-transparent'}`}
              >
                <img src={img} className="w-full h-full object-cover" alt="" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="space-y-10">
          <div className="space-y-4">
            <p className="text-xs uppercase tracking-[0.4em] font-bold text-lunelle-pink">{product.category}</p>
            <h1 className="font-serif text-5xl">{product.name}</h1>
            <p className="text-2xl text-lunelle-pink font-medium">${product.price}</p>
          </div>

          <div className="space-y-6">
            <p className="text-lunelle-dark/60 leading-relaxed font-light text-lg">
              {product.description}
            </p>
            <ul className="space-y-3">
              {product.details.map((detail, i) => (
                <li key={i} className="flex items-center text-sm text-lunelle-dark/70 space-x-3">
                  <span className="w-1.5 h-1.5 bg-lunelle-pink rounded-full" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-10 border-t border-lunelle-taupe/10 space-y-6">
            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => onAddToCart(product)}
                className="w-full py-5 bg-lunelle-dark text-white text-sm uppercase tracking-widest font-bold hover:bg-lunelle-pink transition-all duration-500 rounded-sm"
              >
                Add to Bag
              </button>
              <button className="w-full py-5 border border-lunelle-pink/20 text-lunelle-dark text-sm uppercase tracking-widest font-bold hover:bg-lunelle-pink hover:text-white transition-all duration-300 rounded-sm">
                Add to Wishlist
              </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-lunelle-pink">Ships</p>
                <p className="text-[10px] text-lunelle-dark/40">24-48 Hours</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-lunelle-pink">Returns</p>
                <p className="text-[10px] text-lunelle-dark/40">30 Day Policy</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-lunelle-pink">Gifting</p>
                <p className="text-[10px] text-lunelle-dark/40">Signature Box</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
