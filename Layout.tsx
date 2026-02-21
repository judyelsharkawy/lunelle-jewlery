import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import AnimatedBackground from './AnimatedBackground';

interface LayoutProps {
  children: React.ReactNode;
  cartCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, cartCount }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-lunelle-dark">
      <AnimatedBackground />

      {/* Announcement Bar */}
      <div className="bg-lunelle-warm-beige/50 text-lunelle-dark text-[10px] uppercase tracking-[0.2em] py-2 text-center border-b border-lunelle-taupe/10">
        Free Shipping on Orders over $150 • Handcrafted with Love in Egypt
      </div>

      {/* Navigation */}
      <header className="sticky top-0 z-50 glass border-b border-lunelle-taupe/5">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0">
              <Link to="/" className="font-serif text-3xl tracking-tight text-lunelle-dark hover:text-lunelle-pink transition-colors">
                Lunelle<span className="text-lunelle-pink">.</span>
              </Link>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center space-x-12">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm tracking-widest uppercase transition-all duration-300 hover:text-lunelle-pink ${
                    location.pathname === link.path ? 'text-lunelle-pink font-semibold' : 'text-lunelle-dark/60'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <div className="flex items-center space-x-6">
              <Link to="/cart" className="relative p-2 group">
                <svg className="w-6 h-6 text-lunelle-dark group-hover:text-lunelle-pink transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                {cartCount > 0 && (
                  <span className="absolute top-0 right-0 bg-lunelle-pink text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center font-bold">
                    {cartCount}
                  </span>
                )}
              </Link>
              
              <button 
                className="md:hidden"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <svg className="w-6 h-6 text-lunelle-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
                </svg>
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden glass border-b border-lunelle-taupe/5 py-4 px-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-lg font-serif"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white/30 border-t border-lunelle-taupe/10 pt-20 pb-10 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-6">
            <h3 className="font-serif text-2xl">Lunelle.</h3>
            <p className="text-sm text-lunelle-dark/60 leading-relaxed">
              Fine handmade jewelry for the dreamy at heart. Designed and crafted with precision in Cairo, Egypt.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Explore</h4>
            <ul className="space-y-4 text-sm text-lunelle-dark/60">
              <li><Link to="/shop" className="hover:text-lunelle-pink transition-colors">All Collections</Link></li>
              <li><Link to="/shop" className="hover:text-lunelle-pink transition-colors">Best Sellers</Link></li>
              <li><Link to="/about" className="hover:text-lunelle-pink transition-colors">Our Story</Link></li>
              <li><Link to="/contact" className="hover:text-lunelle-pink transition-colors">Care Guide</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Support</h4>
            <ul className="space-y-4 text-sm text-lunelle-dark/60">
              <li><Link to="/contact" className="hover:text-lunelle-pink transition-colors">Contact Us</Link></li>
              <li><Link to="/shipping" className="hover:text-lunelle-pink transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/faq" className="hover:text-lunelle-pink transition-colors">FAQ</Link></li>
              <li><Link to="/privacy" className="hover:text-lunelle-pink transition-colors">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest mb-6">Stay Connected</h4>
            <p className="text-xs text-lunelle-dark/60 mb-4">Join our newsletter for early access to new drops.</p>
            <div className="flex border-b border-lunelle-dark/20 pb-2">
              <input 
                type="email" 
                placeholder="email@example.com" 
                className="bg-transparent border-none text-sm focus:outline-none w-full"
              />
              <button className="text-lunelle-pink hover:translate-x-1 transition-transform">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
            <div className="flex space-x-4 mt-6">
              <a href="#" className="text-lunelle-dark/40 hover:text-lunelle-pink transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-8 border-t border-lunelle-taupe/5 text-center">
          <p className="text-[10px] uppercase tracking-widest text-lunelle-dark/40">
            &copy; 2025 Lunelle Jewelry. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;