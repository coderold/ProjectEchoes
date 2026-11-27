'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Package } from 'lucide-react';

export default function Business() {
  return (
    <section id="business" className="relative bg-bathala-navy">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Business Model & GTM
          </h2>
          <p className="text-xl text-bathala-light/80">
            Two-Stage Open-Core Monetization
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <ShoppingCart className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                Phase 1: B2C Steam Launch
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2">•</span>
                <span className="text-bathala-light/90">
                  Buy-to-play at <strong className="text-bathala-lightGold">$14.99 USD</strong> + optional closed-loop Perlas cosmetics.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2">•</span>
                <span className="text-bathala-light/90">
                  Valve Steamworks terms: $100 recoupable fee; 70% developer / 30%
                  Valve split.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2">•</span>
                <span className="text-bathala-light/90">
                  <strong className="text-bathala-lightGold">Funnel:</strong> Lore/devlogs (TOFU) → Steam Next Fest free demo &
                  wishlists (MOFU) → Early Access launch (BOFU).
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Package className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                Phase 2: B2B Infrastructure
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2">•</span>
                <span className="text-bathala-light/90">
                  <strong className="text-bathala-lightGold">Free</strong> MIT (ZeroAlloc.*) + Apache 2.0 (UltraGate, Lakas,
                  MetaState, Observability) libraries build zero-CAC developer trust.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2">•</span>
                <span className="text-bathala-light/90">
                  Echoes of Bathala serves as live production proof & server cost case
                  study.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2">•</span>
                <span className="text-bathala-light/90">
                  Monetize commercial <strong className="text-bathala-lightGold">6-tool Unity Workbench</strong>, UPM client bridge,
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
