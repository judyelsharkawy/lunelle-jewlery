import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PRODUCTS, TESTIMONIALS } from '../constants';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';
import { getJewelryTrends } from '../geminiService';

interface HomeProps {
  onAddToCart: (p: Product) => void;
}

const Home: React.FC<HomeProps> = ({ onAddToCart }) => {
  const [trends, setTrends] = useState<string>('');

  useEffect(() => {
    getJewelryTrends().then(res => setTrends(res.text));
  }, []);

  return (
    <div className="space-y-32">
      {/* SECTION 1: THE HOOK & HERO */}
      <section className="relative min-h-[80vh] flex items-center pt-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-10 relative z-10">
              <div className="inline-block px-4 py-1.5 bg-lunelle-warm-beige rounded-full text-lunelle-pink text-[10px] uppercase tracking-[0.3em] font-bold">
                EST. 2025 • CAIRO
              </div>
              <h1 className="font-serif text-6xl md:text-8xl leading-[1.1] text-lunelle-dark">
                Jewelry that tells <br />
                <span className="italic text-lunelle-pink">your</span> great story.
              </h1>
              <p className="text-xl text-lunelle-dark/60 max-w-lg leading-relaxed font-light">
                Feels like luxury, styles like your favorite tee. Minimal, handmade pieces designed for the modern dreamer.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
                <Link to="/shop" className="px-10 py-5 bg-lunelle-dark text-white text-sm uppercase tracking-widest font-bold hover:bg-lunelle-pink transition-all duration-500 text-center rounded-sm shadow-xl shadow-lunelle-dark/10">
                  Shop Best Sellers
                </Link>
                <Link to="/about" className="px-10 py-5 border border-lunelle-taupe/20 text-lunelle-dark text-sm uppercase tracking-widest font-bold hover:border-lunelle-pink transition-all duration-300 text-center rounded-sm">
                  Our Philosophy
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-lunelle-warm-beige/30 blur-3xl rounded-full" />
              <div className="relative aspect-[4/5] rounded-3xl overflow-hidden border border-white/50 shadow-2xl animate-float">
                <img 
                  src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop" 
                  alt="Aurelia Band Editorial"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-10 left-10 glass p-6 rounded-2xl border border-lunelle-taupe/10">
                  <p className="font-serif text-2xl">The Aurelia Band</p>
                  <p className="text-xs uppercase tracking-widest text-lunelle-pink mt-1">Limited Release</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: DETAILED VALUE PROP */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-lunelle-pink mb-4">Value Proposition</h2>
          <p className="font-serif text-4xl md:text-5xl text-lunelle-dark">Style, Beautifully Refined</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-6 group">
            <div className="w-16 h-16 bg-lunelle-warm-beige rounded-2xl flex items-center justify-center text-lunelle-pink group-hover:scale-110 transition-transform duration-500">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-lunelle-dark">Ethically Sourced</h3>
            <p className="text-lunelle-dark/60 leading-relaxed font-light">
              We use 100% recycled gold and conflict-free gemstones. Our commitment to the planet is as deep as our love for design.
            </p>
          </div>
          <div className="space-y-6 group">
            <div className="w-16 h-16 bg-lunelle-warm-beige rounded-2xl flex items-center justify-center text-lunelle-pink group-hover:scale-110 transition-transform duration-500">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-lunelle-dark">Handcrafted in Cairo</h3>
            <p className="text-lunelle-dark/60 leading-relaxed font-light">
              Each piece is individually made by local artisans. Merging thousands of years of Egyptian craftsmanship with modern aesthetics.
            </p>
          </div>
          <div className="space-y-6 group">
            <div className="w-16 h-16 bg-lunelle-warm-beige rounded-2xl flex items-center justify-center text-lunelle-pink group-hover:scale-110 transition-transform duration-500">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <h3 className="font-serif text-2xl text-lunelle-dark">Dreamy Versatility</h3>
            <p className="text-lunelle-dark/60 leading-relaxed font-light">
              Designed to be layered and lived in. Our jewelry transitions seamlessly from a quiet morning coffee to a luminous evening out.
            </p>
          </div>
        </div>
      </section>

      {/* TRENDING PRODUCTS */}
      <section className="bg-white/20 py-32 border-y border-lunelle-taupe/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="space-y-4">
              <h2 className="text-xs font-bold uppercase tracking-[0.4em] text-lunelle-pink">Curated Collection</h2>
              <p className="font-serif text-4xl text-lunelle-dark">Trending Now</p>
            </div>
            <Link to="/shop" className="text-sm font-bold uppercase tracking-widest border-b border-lunelle-pink pb-1 hover:text-lunelle-pink transition-all">
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {PRODUCTS.slice(0, 3).map(product => (
              <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: PROOF (TESTIMONIALS) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 space-y-4">
          <div className="inline-block px-3 py-1 border border-lunelle-taupe/20 rounded-md text-lunelle-pink text-[9px] uppercase tracking-widest">Testimonials</div>
          <h2 className="font-serif text-5xl text-lunelle-dark">Results that speak volume</h2>
          <p className="text-lunelle-dark/40 italic font-serif text-2xl">Read success stories</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {TESTIMONIALS.map((t, idx) => (
            <div key={t.id} className={`p-10 rounded-[2.5rem] flex flex-col justify-between transition-all duration-500 hover:-translate-y-1 ${idx % 2 === 0 ? 'bg-white border border-lunelle-taupe/10' : 'bg-lunelle-dark text-white'}`}>
              <div className="space-y-6">
                <div className="flex items-center space-x-2">
                   <h3 className={`text-4xl font-serif text-lunelle-pink`}>{t.highlight}</h3>
                </div>
                <p className="text-sm uppercase tracking-widest opacity-60">Lifestyle Glow</p>
                <div className="text-xl italic font-light leading-relaxed">
                   "{t.content}"
                </div>
              </div>
              <div className="flex items-center space-x-4 mt-10 pt-8 border-t border-current/10">
                <img src={`https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=200&auto=format&fit=crop`} className="w-12 h-12 rounded-full border border-lunelle-taupe/20 object-cover" alt={t.author} />
                <div>
                  <p className="font-bold text-sm tracking-widest uppercase">{t.author}</p>
                  <p className="text-[10px] uppercase tracking-widest opacity-50">{t.role}</p>
                </div>
                <div className="ml-auto opacity-20 text-lunelle-pink">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z"/></svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Gemini Trends Footer */}
        {trends && (
          <div className="mt-20 p-8 glass rounded-2xl border border-lunelle-taupe/10 max-w-3xl mx-auto text-center">
            <h4 className="text-[10px] font-bold uppercase tracking-widest text-lunelle-pink mb-4">Latest Insights from Search</h4>
            <p className="text-sm text-lunelle-dark/70 font-light leading-relaxed">{trends}</p>
          </div>
        )}
      </section>

      {/* SECTION 4: FINAL CTA */}
      <section className="relative py-32 overflow-hidden">
        <div className="absolute inset-0 bg-lunelle-warm-beige/20 -z-10" />
        <div className="max-w-4xl mx-auto px-4 text-center space-y-10">
          <h2 className="font-serif text-5xl md:text-7xl text-lunelle-dark">Join our golden world.</h2>
          <p className="text-xl text-lunelle-dark/60 font-light max-w-2xl mx-auto text-lunelle-dark">
            Experience the harmony of traditional Egyptian art and modern luxury. Your first piece is waiting.
          </p>
          <div className="flex justify-center space-x-6">
            <Link to="/shop" className="px-12 py-5 bg-lunelle-pink text-white text-sm uppercase tracking-widest font-bold hover:bg-lunelle-dark transition-all duration-500 rounded-sm shadow-xl shadow-lunelle-pink/20">
              Start Shopping
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram Feed Mock */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
        <div className="text-center mb-16">
          <p className="text-xs uppercase tracking-[0.4em] font-bold text-lunelle-pink mb-2">@LunelleJewelry</p>
          <h2 className="font-serif text-3xl italic text-lunelle-dark">Follow our journey</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
           {[
             'photo-1601121141461-9d6647bca1ed',
             'photo-1543294001-f7cd5d7fb516',
             'photo-1603561596112-0a132b757442',
             'photo-1533130061792-64b345e4a833',
             'photo-1588444839158-42f3d85bc14d',
             'photo-1601121141461-9d6647bca1ed'
           ].map((id, i) => (
             <div key={i} className="aspect-square relative group overflow-hidden bg-lunelle-warm-beige/30">
                <img src={`https://images.unsplash.com/${id}?q=80&w=600&auto=format&fit=crop`} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" alt="Instagram Jewelry Feed" />
                <div className="absolute inset-0 bg-lunelle-pink/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </div>
             </div>
           ))}
        </div>
      </section>
    </div>
  );
};

export default Home;