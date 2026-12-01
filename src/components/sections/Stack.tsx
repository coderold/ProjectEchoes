'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, Database, Eye, Settings, Activity } from 'lucide-react';

const subsystems = [
  { icon: Zap,      name: 'ZeroAlloc Core',  license: 'MIT',        note: 'Live on NuGet v0.1.0 · 4-OS CI green' },
  { icon: Activity, name: 'Lakas Physics',   license: 'Apache 2.0', note: '3.92 ms / 16.67 ms tick · 55k entities · 0 B GC' },
  { icon: Shield,   name: 'UltraGate',       license: 'Apache 2.0', note: '10–12 µs TCP · 2.5–3.1 µs SHM · 0 B GC' },
  { icon: Database, name: 'MetaState',       license: 'Apache 2.0', note: 'Real-time world aggregation without DB locks' },
  { icon: Eye,      name: 'Observability',   license: 'Apache 2.0', note: 'Native ClickHouse + Grafana · benchmark-verified' },
  { icon: Settings, name: 'Unity Workbench', license: 'Commercial', note: '6-tool data-driven suite · patch in days, not months' },
];

const item = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.2, delay: i * 0.07 } }),
};

export default function Stack() {
  return (
    <section
      id="stack"
      className="h-screen snap-start overflow-hidden bg-bathala-forest flex items-center justify-center px-6 sm:px-10 lg:px-16"
    >
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">02 — The Stack</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            Why Speed Means Lower Bills &amp; Better Gameplay
          </h2>
        </motion.div>

        {/* 6-subsystem grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
          {subsystems.map((s, i) => (
            <motion.div
              key={i}
              custom={i}
              variants={item}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="rounded-xl border border-bathala-teal/15 bg-bathala-ink/40 p-4 flex gap-3"
            >
              <div className="w-9 h-9 rounded-lg bg-bathala-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                <s.icon className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="font-display font-700 text-bathala-ivory text-sm leading-snug">{s.name}</h3>
                  <span className="text-xs px-2 py-0.5 rounded-full border border-bathala-teal/20 text-bathala-teal font-body shrink-0">{s.license}</span>
                </div>
                <p className="text-bathala-ivory/55 text-xs font-body leading-relaxed">{s.note}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Two callout boxes */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.3 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-ink/40 px-5 py-4"
          >
            <h4 className="font-display font-700 text-bathala-teal-bright text-sm mb-2">60 Hz FPS-Grade Combat</h4>
            <p className="text-bathala-ivory/65 text-xs font-body leading-relaxed">
              Most MMOs run at 10–20 Hz. Lakas runs at 60 Hz — finishing 55k entities in 3.92 ms (24% of frame) on a 2-core laptop CPU with 0 B GC.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.38 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-ink/40 px-5 py-4"
          >
            <h4 className="font-display font-700 text-bathala-teal-bright text-sm mb-2">Data-Driven Design</h4>
            <p className="text-bathala-ivory/65 text-xs font-body leading-relaxed">
              Biomes, loot, and combat rules compile from data — not hardcoded scripts — giving a tiny team live-ops iteration speed.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
