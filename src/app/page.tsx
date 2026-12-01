'use client';

import Fireflies from '@/components/Fireflies';
import HomeNav from '@/components/HomeNav';
import Hero from '@/components/sections/Hero';
import StackBar from '@/components/StackBar';
import FeaturesSection from '@/components/sections/Features';
import ProofBand from '@/components/ProofBand';
import Team from '@/components/sections/Team';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Fireflies />
      <HomeNav />
      <main id="main-content">
        <Hero />
        <StackBar />
        <FeaturesSection />
        <ProofBand />
        <Team />
      </main>
      <Footer />
    </>
  );
}
