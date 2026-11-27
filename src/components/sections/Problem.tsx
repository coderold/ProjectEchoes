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
    <section id="problem" className="relative bg-bathala-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            The Problem
          </h2>
          <p className="text-xl text-bathala-light/80">
            Why Indie & AA Multiplayer Ventures Fail
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="glass p-8 hover:border-bathala-gold transition-all duration-300"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-bathala-gold/10 mb-6 mx-auto">
                <problem.icon className="w-8 h-8 text-bathala-gold" />
              </div>
              <h3 className="font-display text-xl font-semibold text-bathala-lightGold mb-6 text-center">
                {problem.title}
              </h3>
              <ul className="space-y-4">
                {problem.points.map((point, idx) => (
                  <li key={idx} className="flex items-start text-bathala-light/90">
                    <span className="text-bathala-gold mr-2 mt-1">•</span>
                    <span className="text-sm leading-relaxed">{point}</span>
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
          className="glass p-8 border-l-4 border-bathala-gold"
        >
          <div className="flex items-start space-x-4">
            <Users className="w-6 h-6 text-bathala-gold flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-display text-lg font-semibold text-bathala-lightGold mb-2">
                Player-Side Gap
              </h4>
              <p className="text-bathala-light/90 leading-relaxed">
                PC action-RPG players want skill-based, persistent worlds with fair
                server-authoritative economies—not pay-to-win crypto schemes or
                instanced lobbies.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
