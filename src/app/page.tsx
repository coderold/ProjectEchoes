'use client';

import Fireflies from '@/components/Fireflies';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';

import Hero from '@/components/sections/Hero';
import Problem from '@/components/sections/Problem';
import Stack from '@/components/sections/Stack';
import Game from '@/components/sections/Game';
import Competition from '@/components/sections/Competition';
import Market from '@/components/sections/Market';
import Business from '@/components/sections/Business';
import Proof from '@/components/sections/Proof';
import Financials from '@/components/sections/Financials';
import Roadmap from '@/components/sections/Roadmap';
import Team from '@/components/sections/Team';

export default function Home() {
  return (
    <main className="relative">
      <Fireflies />
      <Navigation />
      <Hero />
      <Problem />
      <Stack />
      <Game />
      <Competition />
      <Market />
      <Business />
      <Proof />
      <Financials />
      <Roadmap />
      <Team />
      <Footer />
    </main>
  );
}
