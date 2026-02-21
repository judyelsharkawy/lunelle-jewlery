
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="font-serif text-6xl leading-tight text-lunelle-dark">We'd love to <br /> hear from <span className="italic text-lunelle-pink">you</span>.</h1>
            <p className="text-xl text-lunelle-dark/60 font-light leading-relaxed">
              Have a question about a piece or just want to say hi? Reach out and we'll get back to you within 24 hours.
            </p>
          </div>
          
          <div className="space-y-8">
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-lunelle-warm-beige rounded-2xl flex items-center justify-center text-lunelle-pink">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1 text-lunelle-pink">Email</p>
                <p className="text-lg font-serif">hello@lunellejewelry.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-6">
              <div className="w-12 h-12 bg-lunelle-warm-beige rounded-2xl flex items-center justify-center text-lunelle-pink">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-1 text-lunelle-pink">Studio</p>
                <p className="text-lg font-serif">Cairo, Egypt</p>
              </div>
            </div>
          </div>
        </div>

        <form className="glass p-12 rounded-[2.5rem] border border-lunelle-taupe/10 space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-lunelle-dark/40">First Name</label>
              <input type="text" className="w-full bg-transparent border-b border-lunelle-taupe/20 py-2 focus:border-lunelle-pink outline-none transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-lunelle-dark/40">Last Name</label>
              <input type="text" className="w-full bg-transparent border-b border-lunelle-taupe/20 py-2 focus:border-lunelle-pink outline-none transition-colors" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-lunelle-dark/40">Email Address</label>
            <input type="email" className="w-full bg-transparent border-b border-lunelle-taupe/20 py-2 focus:border-lunelle-pink outline-none transition-colors" />
          </div>
          <div className="space-y-2">
            <label className="text-[10px] font-bold uppercase tracking-widest text-lunelle-dark/40">How can we help?</label>
            <textarea rows={4} className="w-full bg-transparent border-b border-lunelle-taupe/20 py-2 focus:border-lunelle-pink outline-none transition-colors resize-none"></textarea>
          </div>
          <button className="w-full py-5 bg-lunelle-dark text-white text-sm uppercase tracking-widest font-bold hover:bg-lunelle-pink transition-all duration-500 rounded-sm">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
