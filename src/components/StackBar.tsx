'use client';

import { motion } from 'framer-motion';

const subsystems = [
  { name: 'ZeroAlloc Core',  note: '60 Hz headless · 3.92 ms tick',  license: 'MIT'        },
  { name: 'Lakas Physics',   note: '55k entities · 0 B GC',           license: 'Apache 2.0' },
  { name: 'UltraGate',       note: '10–12 µs TCP · 0 B GC',           license: 'Apache 2.0' },
  { name: 'MetaState',       note: 'Real-time world aggregation',      license: 'Apache 2.0' },
  { name: 'Observability',   note: 'ClickHouse + Grafana',             license: 'Apache 2.0' },
  { name: 'Unity Workbench', note: '6-tool data-driven suite',         license: 'Commercial' },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const cardVariant = {
  hidden: { opacity: 0, y: 18 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] as const } },
};

const lineVariant = {
  hidden: { scaleY: 0 },
  show:   { scaleY: 1, transition: { duration: 0.18, ease: 'easeOut' } },
};

export default function StackBar() {
  return (
    <div
      className="w-full border-y border-bathala-teal/15 bg-bathala-forest/50"
      aria-label="Technology stack subsystems"
    >
      <motion.ul
        className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
      >
        {subsystems.map((s, i) => (
          <motion.li
            key={s.name}
            variants={cardVariant}
            className="relative flex flex-col gap-1 py-5 px-4"
          >
            {/* Vertical divider — only between items in the same visual row */}
            {/* On mobile (2-col): show on even indices (right col of each row) */}
            {/* On sm (3-col): show on indices 1,2,4,5 */}
            {/* On lg (6-col): show on all except first */}
            {i > 0 && (
              <motion.span
                variants={lineVariant}
                className={`
                  absolute left-0 top-3 bottom-3 w-px bg-bathala-teal/15 origin-top
                  ${i % 2 === 0 ? 'hidden sm:block' : 'block'}
                  ${i % 3 === 0 ? 'sm:hidden lg:block' : ''}
                `}
                aria-hidden="true"
              />
            )}
            <span className="font-display font-700 text-bathala-ivory text-xs leading-snug">
              {s.name}
            </span>
            <span className="text-bathala-muted text-xs font-body leading-relaxed">
              {s.note}
            </span>
            <span className="text-bathala-teal/60 text-xs font-body mt-0.5">
              {s.license}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </div>
  );
}
