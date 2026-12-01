'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Target, Award } from 'lucide-react';
import SlideSection from '@/components/SlideSection';

const item = {
  hidden: { opacity: 0, y: 16 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.22, delay: i * 0.1 } }),
};

export default function Market() {
  return (
    <SlideSection id="market" bg="ink">
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-7"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">05 — Market</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.75rem)' }}>
            Market Opportunity — Grounded in Public Data
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <motion.div custom={0} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5 flex flex-col gap-3">
            <div className="w-9 h-9 rounded-lg bg-bathala-teal/10 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bathala-muted text-xs font-body uppercase tracking-widest mb-2">TAM — Global PC Gaming</p>
              <p className="font-display font-800 text-bathala-ivory leading-none mb-1" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>$43.6B</p>
              <p className="text-bathala-teal text-xs font-body font-semibold mb-2">+12.0% YoY · Newzoo 2025</p>
              <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">Strongest annual PC growth on record, led by 25% growth in premium full-game revenue.</p>
            </div>
          </motion.div>

          <motion.div custom={1} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5 flex flex-col gap-3">
            <div className="w-9 h-9 rounded-lg bg-bathala-teal/10 flex items-center justify-center">
              <Target className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bathala-muted text-xs font-body uppercase tracking-widest mb-2">SAM — Target Segments</p>
              <div className="space-y-2.5">
                <div>
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-0.5">Phase 1 · B2C</p>
                  <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">Steam PC action-RPG &amp; co-op players buying $14.99–$24.99 indie titles.</p>
                </div>
                <div className="border-t border-bathala-teal/10 pt-2.5">
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-0.5">Phase 2 · B2B</p>
                  <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">Unity/C# indie &amp; AA studios needing authoritative servers without CCU rent.</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div custom={2} variants={item} initial="hidden" whileInView="show" viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5 flex flex-col gap-3 sm:col-span-2 lg:col-span-1">
            <div className="w-9 h-9 rounded-lg bg-bathala-teal/10 flex items-center justify-center">
              <Award className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
            </div>
            <div>
              <p className="text-bathala-muted text-xs font-body uppercase tracking-widest mb-2">SOM — 3-Year Pro-Forma</p>
              <div className="space-y-2.5">
                <div>
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-0.5">Phase 1</p>
                  <p className="text-bathala-ivory/70 text-xs font-body">3,000–15,000 Steam copies</p>
                  <p className="font-display font-700 text-bathala-ivory text-lg">$45k–$225k</p>
                </div>
                <div className="border-t border-bathala-teal/10 pt-2.5">
                  <p className="text-bathala-teal-bright text-xs font-semibold font-body mb-0.5">Phase 2</p>
                  <p className="text-bathala-ivory/70 text-xs font-body">5–25 studio Workbench licenses</p>
                  <p className="font-display font-700 text-bathala-ivory text-lg">$12.5k–$125k</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </SlideSection>
  );
}
