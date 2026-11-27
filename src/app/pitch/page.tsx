'use client';

import { useState, useEffect } from 'react';
import Fireflies from '@/components/Fireflies';
import PitchNav from '@/components/PitchNav';
import { Home } from 'lucide-react';

import Problem from '@/components/sections/Problem';
import Stack from '@/components/sections/Stack';
import Game from '@/components/sections/Game';
import Competition from '@/components/sections/Competition';
import Market from '@/components/sections/Market';
import Business from '@/components/sections/Business';
import Proof from '@/components/sections/Proof';
import Financials from '@/components/sections/Financials';
import Roadmap from '@/components/sections/Roadmap';
import EndCard from '@/components/sections/EndCard';

export default function PitchDeck() {
  const [hideHomeButton, setHideHomeButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      
      // Hide home button when near the bottom (within 300px)
      setHideHomeButton(scrollPosition >= documentHeight - 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      {/* Back to home button - Desktop */}
      <a
        href="/"
        className={`fixed top-6 left-6 z-50 px-4 py-2 glass text-bathala-teal-bright text-sm font-medium hover:border-bathala-teal transition-all duration-500 rounded-lg hover:opacity-100 hidden sm:flex items-center gap-2 ${
          hideHomeButton ? 'opacity-0 pointer-events-none' : 'opacity-60'
        }`}
      >
        ← Home
      </a>

      {/* Mobile home button - icon only */}
      <a
        href="/"
        className={`fixed top-6 left-6 z-50 w-10 h-10 glass flex items-center justify-center text-bathala-teal-bright hover:border-bathala-teal transition-all duration-500 rounded-lg hover:opacity-100 sm:hidden ${
          hideHomeButton ? 'opacity-0 pointer-events-none' : 'opacity-60'
        }`}
        aria-label="Home"
      >
        <Home className="w-5 h-5" />
      </a>
      
      {/* Floating navigation */}
      <PitchNav />
      
      <main className="relative">
        <Fireflies />
        <Problem />
        <Stack />
        <Game />
        <Competition />
        <Market />
        <Business />
        <Proof />
        <Financials />
        <Roadmap />
        <EndCard />
      </main>
    </>
  );
}
