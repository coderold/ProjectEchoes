'use client';

import Fireflies from '@/components/Fireflies';
import HomeNav from '@/components/HomeNav';
import Hero from '@/components/sections/Hero';
import Team from '@/components/sections/Team';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="relative">
      <Fireflies />
      <HomeNav />
      <Hero />
      <Team />
      <Footer />
    </main>
  );
}
