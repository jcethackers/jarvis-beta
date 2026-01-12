import React from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ScrollyTelling } from './components/ScrollyTelling';
import { ScentAI } from './components/ScentAI';
import { BentoGrid } from './components/BentoGrid';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="bg-obsidian min-h-screen text-white selection:bg-gold selection:text-black">
      <Navigation />
      
      <main>
        <Hero />
        <ScrollyTelling />
        <BentoGrid />
        <ScentAI />
      </main>

      <Footer />
    </div>
  );
}

export default App;