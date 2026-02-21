import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Contact from './pages/Contact';
import { CartItem, Product } from './types';

const AboutPlaceholder = () => (
  <div className="max-w-4xl mx-auto px-4 py-40 text-center space-y-12">
    <h1 className="font-serif text-7xl text-lunelle-dark">Our Story</h1>
    <p className="text-xl text-lunelle-dark/60 font-light leading-relaxed">
      Born from a desire to combine the rich artisanal heritage of Egypt with a minimal, modern aesthetic, Lunelle Jewelry creates pieces for the everyday dreamer. Every item is handcrafted in our Cairo studio, using sustainably sourced materials and a whole lot of love.
    </p>
    <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl border border-lunelle-taupe/10 bg-lunelle-warm-beige/30">
       <img 
         src="https://images.unsplash.com/photo-1633934542430-0905ccb5f050?q=80&w=1200&auto=format&fit=crop" 
         className="w-full h-full object-cover" 
         alt="Artisan hands crafting delicate jewelry in Cairo studio" 
       />
    </div>
  </div>
);

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.id === product.id);
      if (existing) {
        return prev.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
  };

  const updateQuantity = (id: string, q: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: q } : i));
  };

  const cartCount = cart.reduce((acc, i) => acc + i.quantity, 0);

  return (
    <Router>
      <Layout cartCount={cartCount}>
        <Routes>
          <Route path="/" element={<Home onAddToCart={addToCart} />} />
          <Route path="/shop" element={<Shop onAddToCart={addToCart} />} />
          <Route path="/product/:id" element={<ProductDetails onAddToCart={addToCart} />} />
          <Route path="/cart" element={<Cart items={cart} onRemove={removeFromCart} onUpdateQuantity={updateQuantity} />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/about" element={<AboutPlaceholder />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;