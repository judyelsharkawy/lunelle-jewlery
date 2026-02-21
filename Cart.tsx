
import React from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, q: number) => void;
}

const Cart: React.FC<CartProps> = ({ items, onRemove, onUpdateQuantity }) => {
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const shipping = subtotal > 150 ? 0 : 25;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-40 text-center space-y-10">
        <h1 className="font-serif text-5xl text-lunelle-dark">Your Bag is Empty</h1>
        <p className="text-lunelle-dark/50 font-light text-lg">Discover something special from our collections.</p>
        <Link to="/shop" className="inline-block px-12 py-5 bg-lunelle-dark text-white text-sm uppercase tracking-widest font-bold hover:bg-lunelle-pink transition-all rounded-sm shadow-xl shadow-lunelle-dark/10">
          Browse Collections
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <h1 className="font-serif text-5xl mb-20 text-lunelle-dark">Your Bag</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
        <div className="lg:col-span-2 space-y-12">
          {items.map((item) => (
            <div key={item.id} className="flex space-x-8 pb-12 border-b border-lunelle-taupe/10 last:border-0 group">
              <div className="w-32 h-32 aspect-square rounded-2xl overflow-hidden bg-lunelle-warm-beige/30 flex-shrink-0 border border-lunelle-taupe/5">
                <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="flex-grow space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-serif text-2xl group-hover:text-lunelle-pink transition-colors text-lunelle-dark">{item.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-lunelle-taupe mt-1">{item.category}</p>
                  </div>
                  <p className="text-lg font-medium text-lunelle-pink">${item.price * item.quantity}</p>
                </div>
                <div className="flex items-center justify-between pt-4">
                  <div className="flex items-center border border-lunelle-taupe/20 rounded-full px-4 py-1 space-x-6">
                    <button 
                      onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="text-lunelle-taupe hover:text-lunelle-pink transition-colors"
                    >-</button>
                    <span className="text-sm font-bold text-lunelle-dark">{item.quantity}</span>
                    <button 
                      onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                      className="text-lunelle-taupe hover:text-lunelle-pink transition-colors"
                    >+</button>
                  </div>
                  <button 
                    onClick={() => onRemove(item.id)}
                    className="text-[10px] uppercase tracking-widest font-bold text-red-400/80 hover:text-red-500 transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="space-y-8">
          <div className="glass p-10 rounded-3xl border border-lunelle-taupe/10 space-y-8">
            <h2 className="font-serif text-3xl text-lunelle-dark">Order Summary</h2>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-lunelle-dark/60">
                <span>Subtotal</span>
                <span>${subtotal}</span>
              </div>
              <div className="flex justify-between text-sm text-lunelle-dark/60">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping}`}</span>
              </div>
              <div className="pt-4 border-t border-lunelle-taupe/10 flex justify-between font-serif text-2xl text-lunelle-pink">
                <span>Total</span>
                <span>${total}</span>
              </div>
            </div>
            <button className="w-full py-5 bg-lunelle-dark text-white text-sm uppercase tracking-widest font-bold hover:bg-lunelle-pink transition-all duration-500 rounded-sm">
              Proceed to Checkout
            </button>
            <div className="flex flex-col items-center space-y-4 pt-4">
               <p className="text-[10px] uppercase tracking-widest text-lunelle-taupe font-bold">Available payments in Egypt</p>
               <div className="flex space-x-6 opacity-40 grayscale">
                  <span className="text-[9px] font-bold tracking-widest">FAWRY</span>
                  <span className="text-[9px] font-bold tracking-widest">VISA</span>
                  <span className="text-[9px] font-bold tracking-widest">VALU</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
