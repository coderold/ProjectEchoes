'use client';

import Fireflies from '@/components/Fireflies';
import PitchNav from '@/components/PitchNav';

import Problem from '@/components/sections/Problem';
import Stack from '@/components/sections/Stack';
import Game from '@/components/sections/Game';
import Competition from '@/components/sections/Competition';
import Market from '@/components/sections/Market';
import Business from '@/components/sections/Business';
import Proof from '@/components/sections/Proof';
import Financials from '@/components/sections/Financials';
import Roadmap from '@/components/sections/Roadmap';

export default function PitchDeck() {
  return (
    <>
      {/* Back to home button */}
      <a
        href="/"
        className="fixed top-6 left-6 z-50 px-4 py-2 glass text-bathala-teal-bright text-sm font-medium hover:border-bathala-teal transition-all duration-300 rounded-lg opacity-60 hover:opacity-100"
      >
        ← Home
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
      </main>
    </>
  );
}
