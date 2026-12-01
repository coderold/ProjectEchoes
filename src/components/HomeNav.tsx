'use client';

import { useState, useEffect } from 'react';

/**
 * HomeNav — fixed solid nav with border on scroll.
 * No glass/blur. Border feedback only on scroll.
 */
export default function HomeNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-150 ${
        scrolled
          ? 'bg-bathala-ink border-b border-bathala-teal/15'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 h-14 flex items-center justify-between"
        aria-label="Main navigation"
      >
        {/* Wordmark */}
        <a
          href="#hero"
          className="font-display font-700 text-bathala-ivory text-sm tracking-tight hover:text-bathala-teal-bright transition-colors duration-150"
          aria-label="Echoes of Bathala — back to top"
        >
          <span className="hidden sm:inline">Echoes of Bathala</span>
          <span className="sm:hidden">EOB</span>
        </a>

        {/* Links */}
        <div className="flex items-center gap-6">
          <a
            href="#features"
            className="text-bathala-ivory/60 text-sm font-body hover:text-bathala-teal-bright transition-colors duration-150 hidden sm:inline"
          >
            Stack
          </a>
          <a
            href="#team"
            className="text-bathala-ivory/60 text-sm font-body hover:text-bathala-teal-bright transition-colors duration-150"
          >
            Team
          </a>
          <a
            href="/pitch"
            className="px-4 py-1.5 rounded-md border border-bathala-teal/40 text-bathala-teal-bright text-sm font-body font-medium hover:bg-bathala-teal/10 hover:border-bathala-teal transition-colors duration-150"
          >
            View pitch →
          </a>
        </div>
      </nav>
    </header>
  );
}
