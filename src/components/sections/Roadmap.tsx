'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Shield, Rocket } from 'lucide-react';

const milestones = [
  { months: '1–3',   title: 'Foundation',           items: ['Thesis defense', 'Apache 2.0 launch of UltraGate, Lakas, MetaState, Observability'] },
  { months: '4–6',   title: 'Infrastructure',        items: ['Steam page live', 'SEA stress test on single $84/mo c-4 node'] },
  { months: '7–10',  title: 'Market Testing',        items: ['Steam Next Fest playable demo', 'Wishlist validation'] },
  { months: '11–14', title: 'Revenue Launch',        items: ['$14.99 Steam Early Access launch', 'Live cost post-mortem'] },
  { months: '15–18', title: 'B2B Pivot Ready',       items: ['Commercial B2B Unity Workbench Beta'] },
];

const risks = [
  { label: 'Zero VC Dependency',      body: 'Sunk R&D + ₱50k upfront + ₱4.9k–₱9.7k/mo hosting keeps burn tiny.' },
  { label: 'Optional Funding Ladder', body: 'Self-funded to Steam Next Fest. Optional ₱1.5M–₱3.0M only after wishlist validation.' },
  { label: 'Dual Resilience',         body: 'Conservative game sales still validate the open-core B2B stack.' },
];

const item = {
  hidden: { opacity: 0, y: 12 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.2, delay: i * 0.08 } }),
};

export default function Roadmap() {
  return (
    <section
      id="roadmap"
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
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">09 — Roadmap</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            18-Month Bootstrapped Execution
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
          {/* Timeline */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5"
          >
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-[2.75rem] top-3 bottom-3 w-px bg-bathala-teal/15" aria-hidden="true" />
              <div className="space-y-4">
                {milestones.map((m, i) => (
                  <motion.div
                    key={i}
                    custom={i}
                    variants={item}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="flex gap-4"
                  >
                    {/* Node */}
                    <div className="w-[5.5rem] shrink-0 flex flex-col items-center gap-1">
                      <div className="w-5 h-5 rounded-full bg-bathala-teal flex items-center justify-center z-10">
                        <div className="w-2 h-2 rounded-full bg-bathala-ink" />
                      </div>
                      <span className="text-bathala-teal text-xs font-display font-700 tabular-nums">M {m.months}</span>
                    </div>
                    {/* Content */}
                    <div className="pb-2">
                      <p className="font-display font-700 text-bathala-ivory text-sm mb-1">{m.title}</p>
                      <ul className="space-y-0.5">
                        {m.items.map((it, j) => (
                          <li key={j} className="flex items-start gap-1.5 text-bathala-ivory/60 text-xs font-body">
                            <CheckCircle2 className="w-3 h-3 text-bathala-teal shrink-0 mt-0.5" aria-hidden="true" />
                            {it}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Risk mitigation */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5 flex flex-col gap-4 lg:w-64"
          >
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
              <p className="font-display font-700 text-bathala-teal-bright text-sm">Risk Control</p>
            </div>
            <div className="space-y-4 divide-y divide-bathala-teal/10">
              {risks.map((r, i) => (
                <motion.div
                  key={i}
                  custom={i}
                  variants={item}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="pt-4 first:pt-0"
                >
                  <div className="flex items-start gap-2 mb-1">
                    <Rocket className="w-3.5 h-3.5 text-bathala-teal shrink-0 mt-0.5" aria-hidden="true" />
                    <p className="text-bathala-ivory text-xs font-semibold font-body">{r.label}</p>
                  </div>
                  <p className="text-bathala-ivory/55 text-xs font-body leading-relaxed pl-5">{r.body}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
