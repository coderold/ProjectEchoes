'use client';

import { motion } from 'framer-motion';
import { ArrowLeft, Home } from 'lucide-react';
import SlideSection from '@/components/SlideSection';

export default function EndCard() {
  return (
    <SlideSection id="end" bg="forest">
      <div className="w-full max-w-3xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          viewport={{ once: true }}
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-8 font-body">10 — Thank You</p>
          <div className="h-px w-16 mx-auto bg-bathala-teal/30 mb-10" aria-hidden="true" />
          <h2
            className="font-display font-800 text-bathala-ivory leading-tight mb-4"
            style={{ fontSize: 'clamp(2.5rem, 6vw, 5rem)' }}
          >
            Thank You
          </h2>
          <p className="text-bathala-ivory/60 text-base font-body mb-10 max-w-[42ch] mx-auto leading-relaxed">
            For exploring our vision for the future of multiplayer gaming infrastructure.
          </p>
          <a
            href="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-bathala-teal text-bathala-ink font-semibold text-sm font-body transition-colors duration-150 hover:bg-bathala-teal-bright focus-visible:ring-2 focus-visible:ring-bathala-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bathala-forest"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to home
            <Home className="w-4 h-4" aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.25, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-bathala-teal/15"
        >
          <p className="font-display font-700 text-bathala-ivory text-sm mb-1">Echoes of Bathala</p>
          <p className="text-bathala-muted text-xs font-body">
            Mark Joseph D. Amarille · Andrei Dimasaka · Ron Sherwin Bugarin · Matthew Molina
          </p>
        </motion.div>
      </div>
    </SlideSection>
  );
}
