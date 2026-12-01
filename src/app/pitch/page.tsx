'use client';

import Fireflies from '@/components/Fireflies';
import PitchNav from '@/components/PitchNav';
import { PITCH_SECTIONS } from '@/lib/pitchSections';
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
  return (
    <div className="relative bg-bathala-ink">
      <Fireflies />
      <PitchNav sections={PITCH_SECTIONS} />

      {/* Back to home — text on sm+, icon-only on mobile */}
      <a
        href="/"
        aria-label="Back to home"
        className="fixed top-4 left-4 z-50 flex items-center gap-2 px-3 py-1.5 rounded-md border border-bathala-teal/30 text-bathala-teal text-xs font-body font-medium hover:bg-bathala-teal/10 hover:border-bathala-teal transition-colors duration-150"
      >
        <Home className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">Home</span>
      </a>

      {/* Slide container
          Desktop: h-dvh + scroll-snap for PPT feel
          Mobile:  normal scroll, no snap, sections size to content */}
      <main
        id="pitch-slides"
        className="
          md:h-[100dvh] md:overflow-y-scroll md:snap-y md:snap-mandatory
          overflow-x-hidden
        "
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
