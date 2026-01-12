import React from 'react';
import { APP_NAME } from '../constants';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-obsidian pt-24 pb-12 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <h2 className="font-serif text-5xl md:text-8xl text-white/10 tracking-widest mb-12 select-none">
          {APP_NAME.toUpperCase()}
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 w-full max-w-4xl mb-16 text-sm">
          <div>
            <h4 className="text-gold uppercase tracking-widest mb-6">Contact</h4>
            <ul className="space-y-2 text-gray-500 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">concierge@lumina.com</li>
              <li className="hover:text-white cursor-pointer transition-colors">+33 1 42 55 00 00</li>
              <li className="hover:text-white cursor-pointer transition-colors">Book an Appointment</li>
            </ul>
          </div>
          <div>
             <h4 className="text-gold uppercase tracking-widest mb-6">Legal</h4>
            <ul className="space-y-2 text-gray-500 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
              <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
              <li className="hover:text-white cursor-pointer transition-colors">Shipping & Returns</li>
            </ul>
          </div>
          <div>
             <h4 className="text-gold uppercase tracking-widest mb-6">Social</h4>
            <ul className="space-y-2 text-gray-500 font-light">
              <li className="hover:text-white cursor-pointer transition-colors">Instagram</li>
              <li className="hover:text-white cursor-pointer transition-colors">Pinterest</li>
              <li className="hover:text-white cursor-pointer transition-colors">Spotify Playlist</li>
            </ul>
          </div>
        </div>

        <div className="w-full flex justify-between items-center pt-8 border-t border-white/5 text-[10px] text-gray-600 uppercase tracking-widest">
          <span>© 2026 Lumina & Shadow. All rights reserved.</span>
          <span>Crafted in Grasse. Built with Light.</span>
        </div>
      </div>
    </footer>
  );
};