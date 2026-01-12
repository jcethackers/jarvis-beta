import React, { useState } from 'react';
import { generateScentProfile } from '../services/geminiService';
import { PerfumeRecommendation } from '../types';

export const ScentAI: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<PerfumeRecommendation | null>(null);

  const handleMatch = async () => {
    if (!input.trim()) return;
    setLoading(true);
    setResult(null);
    const recommendation = await generateScentProfile(input);
    setResult(recommendation);
    setLoading(false);
  };

  return (
    <section className="relative py-32 px-6 bg-obsidian overflow-hidden border-t border-white/5">
      {/* Mesh Gradient Background */}
      <div className="absolute inset-0 bg-mesh-gradient opacity-30"></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <h2 className="text-4xl md:text-6xl font-serif mb-6">The Alchemist's Console</h2>
        <p className="text-gray-400 mb-12 max-w-xl mx-auto">
          Tell us a memory, a dream, or a feeling. Our AI perfumer will compose a bespoke scent profile just for you.
        </p>

        <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto mb-16">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="e.g., A rainy afternoon in a library with old leather books..."
            className="flex-1 bg-white/5 border border-white/10 rounded-none px-6 py-4 text-white focus:outline-none focus:border-gold/50 transition-colors placeholder:text-white/20"
          />
          <button 
            onClick={handleMatch}
            disabled={loading}
            className="px-8 py-4 bg-gold text-obsidian font-bold tracking-widest uppercase hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Synthesizing...' : 'Compose'}
          </button>
        </div>

        {/* Result Card */}
        {result && (
          <div className="animate-fade-in-up text-left max-w-3xl mx-auto glass-panel p-8 md:p-12 relative overflow-hidden group">
            
            {/* Decorative Shine */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

            <div className="relative z-10">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 border-b border-white/10 pb-6">
                <div>
                  <span className="text-gold text-xs uppercase tracking-widest mb-2 block">Your Signature</span>
                  <h3 className="text-4xl md:text-5xl font-serif text-white">{result.name}</h3>
                  <p className="text-gray-400 italic mt-2">"{result.tagline}"</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                   <span className="inline-block px-3 py-1 border border-white/20 rounded-full text-xs uppercase tracking-widest text-white/70">
                     Mood: {result.mood}
                   </span>
                </div>
              </div>

              <p className="text-lg text-gray-200 mb-8 font-light leading-relaxed">
                {result.description}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { label: 'Top Notes', val: result.notes.top, color: 'text-cyan-200' },
                  { label: 'Heart Notes', val: result.notes.heart, color: 'text-pink-200' },
                  { label: 'Base Notes', val: result.notes.base, color: 'text-amber-200' },
                ].map((note, idx) => (
                  <div key={idx} className="bg-white/5 p-4 border border-white/5 hover:border-white/20 transition-colors">
                    <span className="block text-xs uppercase text-gray-500 mb-1">{note.label}</span>
                    <span className={`text-lg font-serif ${note.color}`}>{note.val}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};