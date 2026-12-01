'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, TrendingUp } from 'lucide-react';

const shipped = [
  <><span className="text-bathala-teal-bright font-semibold">3 live NuGet packages</span> — ZeroAlloc.Memory, Platform, MacroBench v0.1.0 — with green 4-OS CI.</>,
  <><span className="text-bathala-teal-bright font-semibold">960 commits</span> and <span className="text-bathala-teal-bright font-semibold">2,804 C# files</span> in Echoes of Bathala since August 2025.</>,
  <><span className="text-bathala-teal-bright font-semibold">7-phase authoritative server pipeline</span> + 6-tool Unity Authoring Workbench working end-to-end.</>,
];

const benchmarks = [
  { label: 'Lakas',         value: '3.92 ms',    detail: '55k-entity full tick · 0 B GC · under 24% of 60 Hz frame' },
  { label: 'UltraGate',     value: '10–12 µs',   detail: 'TCP latency · 20–500 µs failover' },
  { label: 'Observability', value: '~0 overhead', detail: 'Native ClickHouse + Grafana · benchmark-verified' },
];

const item = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.2, delay: i * 0.09 } }),
};

export default function Proof() {
  return (
    <section
      id="proof"
      className="h-screen snap-start overflow-hidden bg-bathala-ink flex items-center justify-center px-6 sm:px-10 lg:px-16"
    >
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">07 — Proof</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            R&amp;D Risk Already Retired
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
          {/* Shipped */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <CheckCircle2 className="w-5 h-5 text-bathala-teal" aria-hidden="true" />
              <h3 className="font-display font-700 text-bathala-teal-bright text-sm">Shipped &amp; Verifiable Today</h3>
            </div>
            <ul className="space-y-3">
              {shipped.map((s, i) => (
                <motion.li
                  key={i}
                  custom={i}
                  variants={item}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-start gap-2 text-bathala-ivory/70 text-sm font-body leading-relaxed"
                >
                  <span className="text-bathala-teal mt-1 shrink-0">✓</span>
                  <span>{s}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Benchmarks */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <Cpu className="w-5 h-5 text-bathala-teal" aria-hidden="true" />
              <h3 className="font-display font-700 text-bathala-teal-bright text-sm">Measured Benchmarks</h3>
            </div>
            <p className="text-bathala-ivory/50 text-xs font-body mb-4">Tested on Intel Core i3-1115G4 · 2-core laptop CPU · 2.1 GHz</p>
            <div className="space-y-3 divide-y divide-bathala-teal/10">
              {benchmarks.map((b, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={item}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="pt-3 first:pt-0"
                >
                  <div className="flex items-baseline gap-3 mb-1">
                    <span className="text-bathala-muted text-xs font-body w-24 shrink-0">{b.label}</span>
                    <span className="font-display font-700 text-bathala-teal-bright text-base tabular-nums">{b.value}</span>
                  </div>
                  <p className="text-bathala-ivory/50 text-xs font-body pl-27 leading-relaxed" style={{ paddingLeft: '6.75rem' }}>{b.detail}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Production projection */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.3 }}
          viewport={{ once: true }}
          className="rounded-xl border-l-2 border-bathala-teal bg-bathala-teal/5 px-6 py-4 flex items-start gap-3"
        >
          <TrendingUp className="w-5 h-5 text-bathala-teal shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-bathala-ivory/75 text-sm font-body leading-relaxed">
            <span className="text-bathala-teal-bright font-semibold">Production silicon projection: </span>
            on a dedicated DO c-4 / Xeon / EPYC node — <span className="text-bathala-teal-bright font-semibold">1.8×–3.0× additional tick headroom</span> and player density per $84/mo node.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
