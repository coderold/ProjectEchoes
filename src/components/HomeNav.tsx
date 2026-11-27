'use client';

import { useState, useEffect } from 'react';

export default function HomeNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-bathala-forest/80 backdrop-blur-md border-b border-bathala-teal/20' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <a href="#hero" className="flex items-center space-x-3 group">
            <div className="w-10 h-10 rounded-full border border-bathala-teal bg-bathala-forest-light flex items-center justify-center group-hover:border-bathala-teal-bright transition-colors">
              <span className="text-bathala-teal-bright font-heading font-bold text-sm">EB</span>
            </div>
            <span className="font-heading text-lg font-semibold gradient-text hidden sm:block">
              Echoes of Bathala
            </span>
          </a>

          <div className="flex items-center space-x-8">
            <a
              href="#team"
              className="text-bathala-ivory/70 hover:text-bathala-teal-bright transition-colors duration-200 text-sm font-medium"
            >
              Team
            </a>
            <a
              href="/pitch"
              className="px-4 py-2 rounded-lg bg-gradient-to-r from-bathala-teal/20 to-bathala-teal-bright/20 border border-bathala-teal/40 text-bathala-teal-bright text-sm font-medium hover:border-bathala-teal hover:from-bathala-teal/30 hover:to-bathala-teal-bright/30 transition-all duration-300"
            >
              View Pitch →
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
}
