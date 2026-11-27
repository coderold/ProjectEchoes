'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Package } from 'lucide-react';

export default function Business() {
  return (
    <section id="business" className="relative bg-bathala-forest-light">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-3 md:mb-4">
            Business Model & GTM
          </h2>
          <p className="text-lg md:text-xl text-bathala-ivory/80">
            Two-Stage Open-Core Monetization
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-6 md:p-8 border-l-4 border-bathala-sky"
          >
            <div className="flex items-center space-x-3 mb-4 md:mb-6">
              <div className="p-2 md:p-3 rounded-lg bg-bathala-sky/10 border border-bathala-sky/30">
                <ShoppingCart className="w-6 h-6 md:w-8 md:h-8 text-bathala-sky" />
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-bathala-teal-bright">
                Phase 1: B2C Steam Launch
              </h3>
            </div>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start">
                <span className="text-bathala-sky text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                <span className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                  Buy-to-play at <strong className="text-bathala-sky font-semibold">$14.99 USD</strong> + optional closed-loop Perlas cosmetics.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-sky text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                <span className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                  Valve Steamworks terms: <strong className="text-bathala-teal-bright">$100</strong> recoupable fee; <strong className="text-bathala-teal-bright">70% developer</strong> / 30%
                  Valve split.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-sky text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                <span className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                  <strong className="text-bathala-sky font-semibold">Funnel:</strong> Lore/devlogs (TOFU) → Steam Next Fest free demo &
                  wishlists (MOFU) → <strong className="text-bathala-teal-bright">Early Access launch</strong> (BOFU).
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-6 md:p-8 border-l-4 border-bathala-mint"
          >
            <div className="flex items-center space-x-3 mb-4 md:mb-6">
              <div className="p-2 md:p-3 rounded-lg bg-bathala-mint/10 border border-bathala-mint/30">
                <Package className="w-6 h-6 md:w-8 md:h-8 text-bathala-mint" />
              </div>
              <h3 className="font-display text-xl md:text-2xl font-semibold text-bathala-teal-bright">
                Phase 2: B2B Infrastructure
              </h3>
            </div>
            <ul className="space-y-3 md:space-y-4">
              <li className="flex items-start">
                <span className="text-bathala-mint text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                <span className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                  <strong className="text-bathala-mint font-semibold">Free</strong> MIT (ZeroAlloc.*) + <strong className="text-bathala-mint font-semibold">Apache 2.0</strong> (UltraGate, Lakas,
                  MetaState, Observability) libraries build <strong className="text-bathala-teal-bright">zero-CAC</strong> developer trust.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-mint text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                <span className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                  Echoes of Bathala serves as <strong className="text-bathala-teal-bright">live production proof</strong> & server cost case
                  study.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-mint text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                <span className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                  Monetize commercial <strong className="text-bathala-mint font-semibold">6-tool Unity Workbench</strong>, UPM client bridge,
                  and studio SLA support.
                </span>
              </li>
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
