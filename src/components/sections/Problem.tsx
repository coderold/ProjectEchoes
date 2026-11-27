'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, DollarSign, Code, Users } from 'lucide-react';

const problems = [
  {
    icon: AlertTriangle,
    title: 'P2P & Unity Servers Don\'t Scale',
    points: [
      'Peer-to-peer invites cheating and host-disconnect match drops.',
      'Headless Unity servers waste CPU/RAM on visual engine overhead and managed GC pauses.',
    ],
  },
  {
    icon: DollarSign,
    title: 'Metered Cloud CCU Taxes',
    points: [
      'Photon Public Cloud charges $125/mo (500 CCU), $250/mo (1,000 CCU), and $500/mo (2,000 CCU).',
      'As players love the game and stay online longer, server rent eats studio profit.',
    ],
  },
  {
    icon: Code,
    title: 'Prohibitive Custom R&D',
    points: [
      'Building a custom bare-metal backend normally takes 2–3 years and $250k–$1M+ before a playable game ships.',
      'Most teams run out of runway before launch.',
    ],
  },
];

export default function Problem() {
  return (
    <section id="problem" className="relative bg-bathala-forest">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold gradient-text mb-3 md:mb-4">
            The Problem
          </h2>
          <p className="text-lg md:text-xl text-bathala-ivory/80">
            Why Indie & AA Multiplayer Ventures Fail
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 mb-12 md:mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass p-6 md:p-8 hover:border-bathala-teal transition-all duration-300"
            >
              <div className="flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-bathala-teal/10 mb-4 md:mb-6 mx-auto border border-bathala-teal/30">
                <problem.icon className="w-7 h-7 md:w-8 md:h-8 text-bathala-teal-bright" />
              </div>
              <h3 className="font-display text-lg md:text-xl font-semibold text-bathala-teal-bright mb-4 md:mb-6 text-center leading-tight">
                {problem.title}
              </h3>
              <ul className="space-y-3 md:space-y-4">
                {problem.points.map((point, idx) => (
                  <li key={idx} className="flex items-start text-bathala-ivory/90">
                    <span className="text-bathala-teal-bright text-lg mr-3 mt-0.5 flex-shrink-0">•</span>
                    <span className="text-sm md:text-base leading-relaxed">{point}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="glass p-6 md:p-8 border-l-4 border-bathala-teal bg-bathala-teal/5"
        >
          <div className="flex items-start space-x-3 md:space-x-4">
            <Users className="w-6 h-6 md:w-7 md:h-7 text-bathala-teal-bright flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-display text-lg md:text-xl font-semibold text-bathala-teal-bright mb-2 md:mb-3">
                Player-Side Gap
              </h4>
              <p className="text-bathala-ivory/90 text-sm md:text-base leading-relaxed">
                <strong className="text-bathala-teal-bright font-semibold">PC action-RPG players want</strong> skill-based, persistent worlds with fair
                server-authoritative economies—<strong className="text-bathala-lavender font-semibold">not</strong> pay-to-win crypto schemes or
                instanced lobbies.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
