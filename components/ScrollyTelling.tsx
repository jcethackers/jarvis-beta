import React, { useState, useRef, useEffect } from 'react';
import { CHAPTERS } from '../constants';

export const ScrollyTelling: React.FC = () => {
  const [activeChapter, setActiveChapter] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Ensure refs array matches chapters length
    stepRefs.current = stepRefs.current.slice(0, CHAPTERS.length);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            setActiveChapter(index);
          }
        });
      },
      {
        root: null,
        // -45% top/bottom margin creates a narrow 10% band in the center of the screen
        // triggers the change exactly when the element is centered.
        rootMargin: '-45% 0px -45% 0px', 
        threshold: 0
      }
    );

    stepRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative w-full bg-obsidian text-white">
      {/* 
        Sticky Background Layer 
        Using z-0 so it sits behind the text.
      */}
      <div className="sticky top-0 h-screen w-full overflow-hidden z-0">
        {CHAPTERS.map((chapter, index) => (
          <div 
            key={chapter.id}
            className={`absolute inset-0 w-full h-full transition-all duration-[1600ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
                index === activeChapter 
                  ? 'opacity-100 scale-110 delay-100' 
                  : 'opacity-0 scale-100'
            }`}
          >
            {/* Dark overlay for text readability */}
            <div className="absolute inset-0 bg-black/40 z-10" />
            
            <img 
              src={chapter.image} 
              alt={chapter.title} 
              className="w-full h-full object-cover"
            />
            
            {/* Vignette/Gradient */}
            <div className={`absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-90`} />
          </div>
        ))}
      </div>

      {/* 
        Scrollable Content Layer 
        z-10 ensures it sits ON TOP of the sticky background.
        -mt-[100vh] pulls this entire block up to start at the top of the sticky container.
      */}
      <div className="relative z-10 -mt-[100vh]">
        {CHAPTERS.map((chapter, index) => (
          <div 
            key={chapter.id}
            data-index={index}
            ref={(el) => { stepRefs.current[index] = el; }}
            className="h-screen flex items-center justify-end md:justify-start px-6 max-w-7xl mx-auto"
          >
            <div 
              className={`glass-panel p-8 md:p-12 max-w-md md:max-w-lg rounded-sm border-l-2 transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] transform ${
                index === activeChapter 
                  ? 'opacity-100 translate-y-0 blur-none' 
                  : 'opacity-0 translate-y-24 blur-md'
              }`}
              style={{ borderLeftColor: chapter.colorHex }}
            >
              <span className="text-xs font-bold tracking-widest uppercase mb-2 block" style={{ color: chapter.colorHex }}>
                Chapter 0{chapter.id} — {chapter.subtitle}
              </span>
              <h2 className="text-4xl md:text-5xl font-serif mb-6 text-white leading-none">
                {chapter.title}
              </h2>
              <p className="text-lg text-gray-300 font-light leading-relaxed">
                {chapter.text}
              </p>
            </div>
          </div>
        ))}
        {/* Extended Buffer to ensure smooth exit before next section */}
        <div className="h-[50vh]"></div>
      </div>
    </div>
  );
};