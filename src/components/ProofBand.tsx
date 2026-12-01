'use client';

import { motion } from 'framer-motion';

/**
 * ProofBand — full-bleed dark section with 3 hard numbers.
 * Rhythm break between Features and Team. Asymmetric typography.
 */

const stats = [
  {
    value: '3.92',
    unit: 'ms',
    label: 'Physics tick',
    sub: '55k entities · 60 Hz · i3-1115G4',
  },
  {
    value: '0',
    unit: 'B',
    label: 'GC allocations',
    sub: 'Zero managed heap pressure per tick',
  },
  {
    value: '960',
    unit: '+',
    label: 'Git commits',
    sub: '2,804 C# files since Aug 2025',
  },
];

export default function ProofBand() {
  return (
    <div
      className="w-full bg-bathala-forest border-y border-bathala-teal/15 py-16 overflow-hidden"
      aria-label="Verified benchmarks"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Label */}
        <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-10 font-body">
          Measured benchmarks — not projected
        </p>

        {/* Stats — deliberately asymmetric sizes */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-0 divide-y divide-bathala-teal/15 sm:divide-y-0 sm:divide-x sm:divide-bathala-teal/15">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="sm:px-8 first:pl-0 last:pr-0 py-6 sm:py-0"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: i * 0.08 }}
              viewport={{ once: true }}
            >
              <div className="flex items-baseline gap-1 mb-2">
                <span
                  className="font-display font-800 text-bathala-ivory tabular-nums leading-none"
                  style={{ fontSize: i === 0 ? 'clamp(3rem, 6vw, 5rem)' : 'clamp(2.5rem, 5vw, 4rem)' }}
                >
                  {stat.value}
                </span>
                <span className="font-display font-700 text-bathala-teal text-2xl">{stat.unit}</span>
              </div>
              <p className="text-bathala-ivory text-sm font-semibold mb-1 font-body">{stat.label}</p>
              <p className="text-bathala-muted text-xs font-body leading-relaxed">{stat.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
