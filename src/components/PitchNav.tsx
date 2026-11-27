'use client';

import { useState, useEffect } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

const sections = [
  'problem',
  'stack',
  'game',
  'competition',
  'market',
  'business',
  'proof',
  'financials',
  'roadmap',
];

export default function PitchNav() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      const sectionElements = sections.map(id => document.getElementById(id));
      const currentSectionIndex = sectionElements.findIndex((el) => {
        if (!el) return false;
        const rect = el.getBoundingClientRect();
        return rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2;
      });

      if (currentSectionIndex !== -1) {
        setCurrentIndex(currentSectionIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    if (targetIndex >= 0 && targetIndex < sections.length) {
      const targetElement = document.getElementById(sections[targetIndex]);
      if (targetElement) {
        targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <>
      {/* Desktop - Vertical side navigation */}
      <div className="hidden md:flex fixed right-8 top-1/2 -translate-y-1/2 z-50 flex-col gap-3">
        {/* Up button */}
        <button
          onClick={() => scrollToSection('up')}
          disabled={currentIndex === 0}
          className={`p-2 transition-all duration-300 ${
            currentIndex === 0
              ? 'opacity-30 cursor-not-allowed'
              : 'opacity-60 hover:opacity-100 hover:scale-110'
          }`}
          aria-label="Previous section"
        >
          <ChevronUp 
            className="w-6 h-6 text-bathala-teal-bright" 
            strokeWidth={1.5}
          />
        </button>

        {/* Section indicators */}
        <div className="flex flex-col gap-2 py-2">
          {sections.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                const targetElement = document.getElementById(sections[index]);
                targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-bathala-teal-bright scale-150'
                  : 'bg-bathala-teal/40 hover:bg-bathala-teal hover:scale-125'
              }`}
              aria-label={`Go to section ${index + 1}`}
            />
          ))}
        </div>

        {/* Down button */}
        <button
          onClick={() => scrollToSection('down')}
          disabled={currentIndex === sections.length - 1}
          className={`p-2 transition-all duration-300 ${
            currentIndex === sections.length - 1
              ? 'opacity-30 cursor-not-allowed'
              : 'opacity-60 hover:opacity-100 hover:scale-110'
          }`}
          aria-label="Next section"
        >
          <ChevronDown 
            className="w-6 h-6 text-bathala-teal-bright animate-bounce" 
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Mobile - Horizontal bottom navigation (dots only) */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 glass px-4 py-3 rounded-full">
        <div className="flex gap-2 items-center">
          {sections.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                const targetElement = document.getElementById(sections[index]);
                targetElement?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'w-3 h-3 bg-bathala-teal-bright scale-125'
                  : 'w-2 h-2 bg-bathala-teal/40 hover:bg-bathala-teal hover:scale-110'
              }`}
              aria-label={`Go to section ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </>
  );
}
