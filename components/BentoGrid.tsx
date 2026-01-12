import React from 'react';
import { PRODUCTS } from '../constants';

export const BentoGrid: React.FC = () => {
  return (
    <section className="py-32 px-6 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-16">
          <h2 className="text-4xl md:text-6xl font-serif text-white">Curated Collection</h2>
          <a href="#" className="hidden md:block text-gold hover:text-white transition-colors uppercase tracking-widest text-sm border-b border-gold pb-1">View All</a>
        </div>

        <div className="grid grid-cols-12 gap-6 auto-rows-[400px]">
          {PRODUCTS.map((product) => (
            <div 
              key={product.id} 
              className={`${product.cols} group relative overflow-hidden bg-obsidian border border-white/5 hover:border-gold/30 transition-all duration-500`}
            >
              {/* Image with zoom effect */}
              <div className="absolute inset-0 z-0 overflow-hidden">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-40" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-90"></div>
              </div>

              {/* Content */}
              <div className="absolute bottom-0 left-0 w-full p-8 z-10 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <div className="flex justify-between items-end mb-2">
                  <h3 className="text-3xl font-serif text-white">{product.name}</h3>
                  <span className="text-gold font-light text-xl">{product.price}</span>
                </div>
                <p className="text-gray-400 mb-6 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 transform translate-y-4 group-hover:translate-y-0">
                  {product.desc}
                </p>
                <button className="w-full py-3 border border-white/20 hover:bg-white hover:text-black uppercase tracking-widest text-xs transition-all opacity-0 group-hover:opacity-100 delay-200">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};