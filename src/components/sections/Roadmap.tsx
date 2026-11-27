'use client';

import { motion } from 'framer-motion';
import { Calendar, Shield, Rocket } from 'lucide-react';

const milestones = [
  { month: '1–3', title: 'Thesis defense + Apache 2.0 launch of stack' },
  { month: '4–6', title: 'Steam page live + SEA stress test on $84/mo node' },
  { month: '7–10', title: 'Steam Next Fest playable demo & wishlist validation' },
  { month: '11–14', title: '$14.99 Steam Early Access launch + cost post-mortem' },
  { month: '15–18', title: 'Commercial B2B Unity Workbench Beta' },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative bg-bathala-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Roadmap & Risk Control
          </h2>
          <p className="text-xl text-bathala-light/80">
            18-Month Bootstrapped Execution
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Calendar className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                18-Month Milestone Path
              </h3>
            </div>
            <div className="space-y-4">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex items-start space-x-4 pb-4 border-b border-bathala-gold/10 last:border-0"
                >
                  <div className="flex-shrink-0 w-16 h-16 rounded-full bg-bathala-gold/10 flex items-center justify-center">
                    <span className="font-display font-bold text-bathala-gold text-sm">
                      M{milestone.month}
                    </span>
                  </div>
                  <div className="flex-1 pt-3">
                    <p className="text-bathala-light/90">{milestone.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                Surviving the Valley of Death
              </h3>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <Rocket className="w-5 h-5 text-bathala-gold flex-shrink-0 mt-1" />
                  <h4 className="font-semibold text-bathala-light">Zero VC Dependency</h4>
                </div>
                <p className="text-bathala-light/80 text-sm pl-7">
                  Sunk R&D + ₱50k upfront cash + ₱4.9k–₱9.7k/mo hosting keeps burn tiny.
                </p>
              </div>
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <Rocket className="w-5 h-5 text-bathala-gold flex-shrink-0 mt-1" />
                  <h4 className="font-semibold text-bathala-light">Optional Funding Ladder</h4>
                </div>
                <p className="text-bathala-light/80 text-sm pl-7">
                  Self-funded to Steam Next Fest; optional ₱1.5M–₱3.0M
                  publisher/accelerator only <strong className="text-bathala-gold">after wishlist validation</strong>.
                </p>
              </div>
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <Rocket className="w-5 h-5 text-bathala-gold flex-shrink-0 mt-1" />
                  <h4 className="font-semibold text-bathala-light">Dual Resilience</h4>
                </div>
                <p className="text-bathala-light/80 text-sm pl-7">
                  Even conservative game sales validate the open-core B2B stack.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass p-8 border-l-4 border-bathala-gold text-center"
        >
          <h3 className="font-display text-2xl font-semibold gradient-text mb-4">
            Key Risk Mitigation
          </h3>
          <p className="text-bathala-light/90 leading-relaxed max-w-3xl mx-auto">
            By completing R&D before seeking funding and validating demand through Steam
            wishlists before full launch, we de-risk both technical execution and market
            fit—while maintaining the flexibility to pivot into B2B infrastructure if B2C
            underperforms.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
