'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Target, Award } from 'lucide-react';

const item = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.22, delay: i * 0.1 } }),
};

export default function Market() {
  return (
    <section
      id="market"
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
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">05 — Market</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            Market Opportunity — Grounded in Public Data
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* TAM */}
          <motion.div
            custom={0} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-6 flex flex-col gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-bathala-teal/10 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-bathala-teal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bathala-muted text-xs font-body uppercase tracking-widest mb-2">TAM — Global PC Gaming</p>
              <p className="font-display font-800 text-bathala-ivory leading-none mb-1" style={{ fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>$43.6B</p>
              <p className="text-bathala-teal text-xs font-body font-semibold mb-3">+12.0% YoY · Newzoo 2025</p>
              <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">Strongest annual PC growth on record, led by 25% growth in premium full-game revenue.</p>
            </div>
          </motion.div>

          {/* SAM */}
          <motion.div
            custom={1} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-6 flex flex-col gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-bathala-teal/10 flex items-center justify-center">
              <Target className="w-5 h-5 text-bathala-teal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bathala-muted text-xs font-body uppercase tracking-widest mb-3">SAM — Target Segments</p>
              <div className="space-y-3">
                <div>
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-1">Phase 1 · B2C</p>
                  <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">Steam PC action-RPG &amp; co-op players buying $14.99–$24.99 indie titles.</p>
                </div>
                <div className="border-t border-bathala-teal/10 pt-3">
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-1">Phase 2 · B2B</p>
                  <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">Unity/C# indie &amp; AA studios needing authoritative servers without CCU rent.</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* SOM */}
          <motion.div
            custom={2} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-6 flex flex-col gap-4"
          >
            <div className="w-10 h-10 rounded-lg bg-bathala-teal/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-bathala-teal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bathala-muted text-xs font-body uppercase tracking-widest mb-3">SOM — 3-Year Pro-Forma</p>
              <div className="space-y-3">
                <div>
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-1">Phase 1</p>
                  <p className="text-bathala-ivory/70 text-sm font-body">3,000–15,000 Steam copies</p>
                  <p className="font-display font-700 text-bathala-ivory text-lg">$45k–$225k</p>
                </div>
                <div className="border-t border-bathala-teal/10 pt-3">
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-1">Phase 2</p>
                  <p className="text-bathala-ivory/70 text-sm font-body">5–25 studio Workbench licenses</p>
                  <p className="font-display font-700 text-bathala-ivory text-lg">$12.5k–$125k</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
