'use client';

import { useState, useEffect, useRef } from 'react';
import Fireflies from '@/components/Fireflies';
import PitchNav from '@/components/PitchNav';
import { PITCH_SECTIONS } from '@/lib/pitchSections';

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
  return (
    <div className="relative bg-bathala-ink">
      <Fireflies />
      <PitchNav sections={PITCH_SECTIONS} />

      {/* Back to home */}
      <a
        href="/"
        className="fixed top-6 left-6 z-50 px-3 py-1.5 rounded-md border border-bathala-teal/30 text-bathala-teal text-xs font-body font-medium hover:bg-bathala-teal/10 hover:border-bathala-teal transition-colors duration-150"
        aria-label="Back to home"
      >
        ← Home
      </a>

      {/* Slide container — CSS scroll snap */}
      <main
        id="pitch-slides"
        className="h-screen overflow-y-scroll snap-y snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'none' }}
      >
        <style>{`#pitch-slides::-webkit-scrollbar { display: none; }`}</style>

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
    </div>
  );
}
