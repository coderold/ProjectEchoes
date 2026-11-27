'use client';

import { motion } from 'framer-motion';
import { Calendar, Shield, Rocket, CheckCircle2 } from 'lucide-react';

const milestones = [
  {
    months: '1–3',
    title: 'Foundation & Open Source',
    items: [
      'Thesis defense',
      'Apache 2.0 launch of UltraGate, Lakas, MetaState, Observability',
    ],
  },
  {
    months: '4–6',
    title: 'Infrastructure Validation',
    items: [
      'Steam page live',
      'SEA stress test on single $84/mo c4 node',
    ],
  },
  {
    months: '7–10',
    title: 'Market Testing',
    items: [
      'Steam Next Fest playable demo',
      'Wishlist validation',
    ],
  },
  {
    months: '11–14',
    title: 'Revenue Launch',
    items: [
      '$14.99 Steam Early Access launch',
      'Live cost post-mortem',
    ],
  },
  {
    months: '15–18',
    title: 'B2B Pivot Ready',
    items: [
      'Commercial B2B Unity Workbench Beta',
    ],
  },
];

export default function Roadmap() {
  return (
    <section id="roadmap" className="relative bg-bathala-dark py-20 md:py-32">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4">
            Roadmap & Risk Control
          </h2>
          <p className="text-lg sm:text-xl text-bathala-light/80">
            18-Month Bootstrapped Execution
          </p>
        </motion.div>

        {/* Visual Timeline with Nodes */}
        <div className="mb-16 relative">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center space-x-3 mb-6 glass px-6 py-3">
              <Calendar className="w-6 h-6 text-bathala-teal" />
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-bathala-lightGold">
                18-Month Milestone Path
              </h3>
            </div>
          </motion.div>

          {/* Timeline - Desktop */}
          <div className="hidden lg:block relative">
            {/* Connecting line */}
            <div className="absolute top-24 left-0 right-0 h-1 bg-gradient-to-r from-bathala-teal via-bathala-mint to-bathala-sky opacity-30" />
            
            <div className="grid grid-cols-5 gap-4 relative">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col items-center"
                >
                  {/* Node */}
                  <div className="relative z-10 w-20 h-20 rounded-full bg-gradient-to-br from-bathala-teal to-bathala-mint flex items-center justify-center mb-6 shadow-lg shadow-bathala-teal/30 group-hover:scale-110 transition-transform">
                    <div className="text-center">
                      <span className="font-display font-bold text-bathala-ink text-xs block">
                        MONTH
                      </span>
                      <span className="font-display font-bold text-bathala-ink text-sm">
                        {milestone.months}
                      </span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="glass p-4 h-full w-full hover:border-bathala-teal transition-all">
                    <h4 className="font-display text-sm font-semibold text-bathala-teal mb-3 text-center">
                      {milestone.title}
                    </h4>
                    <ul className="space-y-2">
                      {milestone.items.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2 text-xs text-bathala-light/80">
                          <CheckCircle2 className="w-3 h-3 text-bathala-mint flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Timeline - Mobile/Tablet */}
          <div className="lg:hidden relative">
            {/* Vertical connecting line */}
            <div className="absolute left-10 top-0 bottom-0 w-1 bg-gradient-to-b from-bathala-teal via-bathala-mint to-bathala-sky opacity-30" />
            
            <div className="space-y-8 relative">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="relative flex items-start space-x-6"
                >
                  {/* Node */}
                  <div className="relative z-10 w-20 h-20 flex-shrink-0 rounded-full bg-gradient-to-br from-bathala-teal to-bathala-mint flex items-center justify-center shadow-lg shadow-bathala-teal/30">
                    <div className="text-center">
                      <span className="font-display font-bold text-bathala-ink text-xs block">
                        MONTH
                      </span>
                      <span className="font-display font-bold text-bathala-ink text-sm">
                        {milestone.months}
                      </span>
                    </div>
                  </div>

                  {/* Card */}
                  <div className="glass p-5 flex-1 hover:border-bathala-teal transition-all">
                    <h4 className="font-display text-base font-semibold text-bathala-teal mb-3">
                      {milestone.title}
                    </h4>
                    <ul className="space-y-2">
                      {milestone.items.map((item, i) => (
                        <li key={i} className="flex items-start space-x-2 text-sm text-bathala-light/80">
                          <CheckCircle2 className="w-4 h-4 text-bathala-mint flex-shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Risk Mitigation Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Shield className="w-8 h-8 text-bathala-teal" />
              <h3 className="font-display text-xl sm:text-2xl font-semibold text-bathala-lightGold">
                Surviving the Valley of Death
              </h3>
            </div>
            <div className="space-y-6">
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <Rocket className="w-5 h-5 text-bathala-teal flex-shrink-0 mt-1" />
                  <h4 className="font-semibold text-bathala-light">Zero VC Dependency</h4>
                </div>
                <p className="text-bathala-light/80 text-sm pl-7">
                  Sunk R&D + ₱50k upfront cash + ₱4.9k–₱9.7k/mo hosting keeps burn tiny.
                </p>
              </div>
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <Rocket className="w-5 h-5 text-bathala-teal flex-shrink-0 mt-1" />
                  <h4 className="font-semibold text-bathala-light">Optional Funding Ladder</h4>
                </div>
                <p className="text-bathala-light/80 text-sm pl-7">
                  Self-funded to Steam Next Fest; optional ₱1.5M–₱3.0M
                  publisher/accelerator only <strong className="text-bathala-teal">after wishlist validation</strong>.
                </p>
              </div>
              <div>
                <div className="flex items-start space-x-2 mb-2">
                  <Rocket className="w-5 h-5 text-bathala-teal flex-shrink-0 mt-1" />
                  <h4 className="font-semibold text-bathala-light">Dual Resilience</h4>
                </div>
                <p className="text-bathala-light/80 text-sm pl-7">
                  Even conservative game sales validate the open-core B2B stack.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8 border-l-4 border-bathala-teal"
          >
            <h3 className="font-display text-xl sm:text-2xl font-semibold gradient-text mb-4">
              Key Risk Mitigation
            </h3>
            <p className="text-bathala-light/90 leading-relaxed mb-6">
              By completing R&D before seeking funding and validating demand through Steam
              wishlists before full launch, we de-risk both technical execution and market
              fit—while maintaining the flexibility to pivot into B2B infrastructure if B2C
              underperforms.
            </p>
            <div className="space-y-3 mt-6">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-bathala-teal" />
                <span className="text-sm text-bathala-light/80"><strong className="text-bathala-mint">R&D Complete</strong> before funding ask</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-bathala-mint" />
                <span className="text-sm text-bathala-light/80"><strong className="text-bathala-sky">Demand validated</strong> via wishlists</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 rounded-full bg-bathala-sky" />
                <span className="text-sm text-bathala-light/80"><strong className="text-bathala-lavender">B2B pivot</strong> if B2C underperforms</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
