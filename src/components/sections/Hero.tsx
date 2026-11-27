'use client';

import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
    >
      {/* Animated background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-bathala-void via-bathala-dark to-bathala-navy opacity-90" />
      
      <div className="container mx-auto px-6 relative z-10 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-6"
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-6 animate-glow leading-tight">
              <span className="gradient-text">Echoes of Bathala</span>
            </h1>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-transparent via-bathala-gold to-transparent mb-6" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-xl sm:text-2xl md:text-4xl font-display font-semibold text-bathala-lightGold mb-8 leading-tight px-4"
          >
            The Vertical Multiplayer Stack
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="text-base sm:text-lg md:text-xl text-bathala-light leading-relaxed mb-12 max-w-3xl mx-auto px-4"
          >
            Eliminating Multiplayer R&D Risk and Cloud CCU Taxes Through an
            Open-Core Bare-Metal C# Stack
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center px-4"
          >
            <a
              href="/pitch"
              className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-bathala-teal to-bathala-teal-bright text-bathala-ink font-semibold rounded-lg hover:shadow-lg hover:shadow-bathala-teal/50 transition-all duration-300 transform hover:scale-105 text-center"
            >
              Explore the Pitch
            </a>
            <a
              href="#team"
              className="w-full sm:w-auto px-8 py-4 glass text-bathala-ivory font-semibold rounded-lg hover:border-bathala-teal transition-all duration-300 text-center"
            >
              Meet the Team
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="mt-16 text-xs sm:text-sm text-bathala-light/60 px-4"
          >
            <p className="mb-2">TECHNOPRENEURSHIP (BM2506) — VENTURE CONCEPT PITCH</p>
            <p>November 27, 2026</p>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.4 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <ChevronDown className="w-6 h-6 text-bathala-teal animate-bounce" />
        </motion.div>
      </div>
    </section>
  );
}
