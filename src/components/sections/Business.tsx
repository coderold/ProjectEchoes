'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Package } from 'lucide-react';
import SlideSection from '@/components/SlideSection';

export default function Business() {
  return (
    <SlideSection id="business" bg="forest">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-7"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">06 — Business Model</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}>
            Two-Stage Open-Core Monetization
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-sky/25 bg-bathala-ink/40 p-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-bathala-sky/10 border border-bathala-sky/20 flex items-center justify-center shrink-0">
                <ShoppingCart className="w-4 h-4 text-bathala-sky" aria-hidden="true" />
              </div>
              <h3 className="font-display font-700 text-bathala-teal-bright text-sm">Phase 1 · B2C Steam Launch</h3>
            </div>
            <ul className="space-y-2.5">
              {[
                <>Buy-to-play at <span className="text-bathala-sky font-semibold">$14.99 USD</span> + optional closed-loop Perlas cosmetics.</>,
                <>Valve Steamworks: <span className="text-bathala-teal-bright font-semibold">$100</span> recoupable fee · <span className="text-bathala-teal-bright font-semibold">70% developer</span> / 30% Valve split.</>,
                <><span className="text-bathala-sky font-semibold">Funnel:</span> Lore/devlogs (TOFU) → Steam Next Fest demo &amp; wishlists (MOFU) → <span className="text-bathala-teal-bright font-semibold">Early Access launch</span> (BOFU).</>,
              ].map((pt, i) => (
                <li key={i} className="flex items-start gap-2 text-bathala-ivory/70 text-xs font-body leading-relaxed list-none">
                  <span className="text-bathala-sky mt-0.5 shrink-0">·</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-mint/25 bg-bathala-ink/40 p-5 flex flex-col gap-4"
          >
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-bathala-mint/10 border border-bathala-mint/20 flex items-center justify-center shrink-0">
                <Package className="w-4 h-4 text-bathala-mint" aria-hidden="true" />
              </div>
              <h3 className="font-display font-700 text-bathala-teal-bright text-sm">Phase 2 · B2B Infrastructure</h3>
            </div>
            <ul className="space-y-2.5">
              {[
                <><span className="text-bathala-mint font-semibold">Free</span> MIT (ZeroAlloc.*) + <span className="text-bathala-mint font-semibold">Apache 2.0</span> (UltraGate, Lakas, MetaState, Observability) builds <span className="text-bathala-teal-bright font-semibold">zero-CAC</span> developer trust.</>,
                <>Echoes of Bathala serves as <span className="text-bathala-teal-bright font-semibold">live production proof</span> &amp; server cost case study.</>,
                <>Monetize commercial <span className="text-bathala-mint font-semibold">6-tool Unity Workbench</span>, UPM client bridge, and studio SLA support.</>,
              ].map((pt, i) => (
                <li key={i} className="flex items-start gap-2 text-bathala-ivory/70 text-xs font-body leading-relaxed list-none">
                  <span className="text-bathala-mint mt-0.5 shrink-0">·</span>
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </SlideSection>
  );
}
