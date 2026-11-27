'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Target, Award } from 'lucide-react';

export default function Market() {
  return (
    <section id="market" className="relative bg-bathala-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Market Opportunity
          </h2>
          <p className="text-xl text-bathala-light/80">
            Grounded in Publicly Disclosed Data
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8 text-center"
          >
            <TrendingUp className="w-12 h-12 text-bathala-gold mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-bathala-lightGold mb-4">
              TAM — Global PC Gaming
            </h3>
            <div className="mb-6">
              <div className="text-5xl font-bold gradient-text mb-2">$43.6B</div>
              <p className="text-sm text-bathala-light/60">Billion USD</p>
            </div>
            <p className="text-sm text-bathala-light/80 leading-relaxed">
              Newzoo (2025): +12.0% YoY—strongest annual PC growth on record, led by
              25% growth in premium full-game PC revenue.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <Target className="w-12 h-12 text-bathala-gold mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-bathala-lightGold mb-6 text-center">
              SAM — Target Segments
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-bathala-light mb-2">
                  Phase 1 (B2C)
                </h4>
                <p className="text-sm text-bathala-light/80">
                  Steam PC action-RPG & co-op players buying $14.99–$24.99 indie
                  titles.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-bathala-light mb-2">
                  Phase 2 (B2B)
                </h4>
                <p className="text-sm text-bathala-light/80">
                  Unity/C# indie & AA studios needing authoritative servers without CCU
                  rent.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <Award className="w-12 h-12 text-bathala-gold mx-auto mb-4" />
            <h3 className="font-display text-lg font-semibold text-bathala-lightGold mb-6 text-center">
              SOM — 3-Year Pro-Forma
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-bathala-light mb-2">Phase 1</h4>
                <p className="text-sm text-bathala-light/80 mb-1">
                  3,000–15,000 Steam copies
                </p>
                <p className="text-bathala-gold font-semibold">$45k–$225k gross</p>
              </div>
              <div>
                <h4 className="font-semibold text-bathala-light mb-2">Phase 2</h4>
                <p className="text-sm text-bathala-light/80 mb-1">
                  5–25 studio Workbench licenses
                </p>
                <p className="text-bathala-gold font-semibold">
                  $12.5k–$125k recurring B2B
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
