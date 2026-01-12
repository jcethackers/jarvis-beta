
import React from 'react';
import { InteractiveHandParticles } from './ui/InteractiveHandParticles';

export const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Layer Group */}
      <div className="absolute inset-0 z-0">
        {/* Base dark background */}
        <div className="absolute inset-0 bg-obsidian"></div>
        
        {/* Interactive Hand Particle System */}
        <InteractiveHandParticles className="absolute inset-0 z-10" />
        
        {/* Gradient Overlay for Text Readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-obsidian/60 via-transparent to-obsidian pointer-events-none z-20"></div>
      </div>

      <div className="relative z-30 text-center px-4 max-w-4xl mx-auto pointer-events-none">
        <p className="text-gold text-sm md:text-base uppercase tracking-[0.5em] mb-6 animate-fade-in-up">
          Est. 2026 • Grasse, France
        </p>
        <h1 className="font-serif text-5xl md:text-8xl lg:text-9xl mb-8 leading-tight text-glow mix-blend-overlay opacity-90">
          SCENT <span className="text-white/60 italic font-light">of the</span> SOUL
        </h1>
        <p className="text-gray-300 max-w-lg mx-auto leading-relaxed mb-10 font-light drop-shadow-lg">
          A sensory journey transcending the physical. Raise your hand to shape the essence of the perfume.
        </p>
        
        <div className="pointer-events-auto inline-block">
          <button className="group relative px-8 py-3 bg-transparent overflow-hidden rounded-none border border-white/20 transition-all duration-300 hover:border-gold hover:bg-obsidian/40 backdrop-blur-sm">
            <span className="absolute inset-0 w-full h-full bg-white/5 group-hover:bg-white/10 transition-all"></span>
            <span className="relative text-sm uppercase tracking-[0.2em] text-white group-hover:text-gold transition-colors">
              Discover the Collection
            </span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 flex flex-col items-center gap-2 opacity-50 animate-bounce pointer-events-none z-30">
        <span className="text-[10px] uppercase tracking-widest">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>
    </section>
  );
};
