import React, { useState, useEffect } from 'react';
import { APP_NAME } from '../constants';

export const Navigation: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled ? 'bg-obsidian/80 backdrop-blur-md border-white/5 py-4' : 'bg-transparent border-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <h1 className="font-serif text-2xl tracking-widest text-white font-bold cursor-pointer">
          {APP_NAME.toUpperCase()}
        </h1>
        <div className="hidden md:flex gap-8 items-center">
          {['Collection', 'Our Story', 'Ingredients', 'Atelier'].map((item) => (
            <button key={item} className="text-xs uppercase tracking-[0.2em] text-gray-400 hover:text-white transition-colors duration-300">
              {item}
            </button>
          ))}
          <button className="px-5 py-2 glass-panel rounded-full text-xs uppercase tracking-widest hover:bg-white/10 transition-all border border-white/20 text-gold">
            Shop Now
          </button>
        </div>
      </div>
    </nav>
  );
};