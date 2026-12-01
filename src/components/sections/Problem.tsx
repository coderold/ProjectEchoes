'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, DollarSign, Code, Users } from 'lucide-react';
import SlideSection from '@/components/SlideSection';

const problems = [
  {
    icon: AlertTriangle,
    title: "P2P & Unity Servers Don't Scale",
    points: [
      'Peer-to-peer invites cheating and host-disconnect match drops.',
      'Headless Unity servers waste CPU/RAM on visual engine overhead and managed GC pauses.',
    ],
  },
  {
    icon: DollarSign,
    title: 'Metered Cloud CCU Taxes',
    points: [
      'Photon Public Cloud: $125/mo (500 CCU) → $500/mo (2,000 CCU).',
      'As players love the game and stay online longer, server rent eats studio profit.',
    ],
  },
  {
    icon: Code,
    title: 'Prohibitive Custom R&D',
    points: [
      'Building a bare-metal backend normally takes 2–3 years and $250k–$1M+ before a playable game ships.',
      'Most teams run out of runway before launch.',
    ],
  },
];

const item = {
  hidden: { opacity: 0, y: 20 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.25, delay: i * 0.1 } }),
};

export default function Problem() {
  return (
    <SlideSection id="problem" bg="ink">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">01 — Problem</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}>
            Why Indie &amp; AA Multiplayer Ventures Fail
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 mb-4">
          {problems.map((p, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={item}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5"
            >
              <div className="w-9 h-9 rounded-lg bg-bathala-teal/10 flex items-center justify-center mb-3">
                <p.icon className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
              </div>
              <h3 className="font-display font-700 text-bathala-teal-bright text-sm mb-2 leading-snug">{p.title}</h3>
              <ul className="space-y-1.5">
                {p.points.map((pt, j) => (
                  <li key={j} className="flex items-start gap-2 text-bathala-ivory/70 text-xs font-body leading-relaxed">
                    <span className="text-bathala-teal mt-0.5 shrink-0">·</span>
                    {pt}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.3 }}
          viewport={{ once: true }}
          className="rounded-xl border-l-2 border-bathala-teal bg-bathala-teal/5 px-5 py-3 flex items-start gap-3"
        >
          <Users className="w-4 h-4 text-bathala-teal shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-bathala-ivory/80 text-xs font-body leading-relaxed">
            <span className="text-bathala-teal-bright font-semibold">Player-side gap: </span>
            PC action-RPG players want skill-based, persistent worlds with fair server-authoritative economies —
            not pay-to-win crypto schemes or instanced lobbies.
          </p>
        </motion.div>
      </div>
    </SlideSection>
  );
}
