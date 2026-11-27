'use client';

import { motion } from 'framer-motion';
import { Home, ArrowLeft } from 'lucide-react';

export default function EndCard() {
  return (
    <section className="relative bg-bathala-void min-h-screen flex items-center justify-center overflow-hidden">
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-bathala-dark via-bathala-void to-bathala-forest opacity-90" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Main message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold gradient-text mb-6">
              Thank You
            </h2>
            <p className="text-xl md:text-2xl text-bathala-light/80 leading-relaxed">
              For exploring our vision for the future of multiplayer gaming
            </p>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-bathala-teal to-transparent mb-12"
          />

          {/* Call to action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-bathala-light/70 text-lg">
              Ready to return?
            </p>
            
            <a
              href="/"
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-bathala-teal to-bathala-teal-bright text-bathala-ink font-semibold rounded-lg hover:shadow-lg hover:shadow-bathala-teal/50 transition-all duration-300 transform hover:scale-105 group"
            >
              <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
              Back to Home
              <Home className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Footer info */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            viewport={{ once: true }}
            className="mt-16 pt-8 border-t border-bathala-teal/20"
          >
            <h3 className="font-display text-xl font-bold gradient-text mb-2">
              Echoes of Bathala
            </h3>
            <p className="text-bathala-light/60 text-sm mb-4">
              Eliminating Multiplayer R&D Risk Through Open-Core Innovation
            </p>
            <p className="text-bathala-light/50 text-sm mb-2">
              © 2026 Echoes of Bathala Team.
            </p>
            <p className="text-bathala-light/40 text-xs">
              Mark Joseph D. Amarille • Andrei Dimasaka • Ron Sherwin Bugarin • Matthew Molina
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
