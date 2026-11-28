'use client';

import { motion } from 'framer-motion';
import { Presentation, Sparkles } from 'lucide-react';

export default function PitchLoading() {
  return (
    <div className="relative min-h-screen bg-bathala-dark flex items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-bathala-teal/30 rounded-full blur-3xl"
      />

      <div className="relative z-10 text-center">
        {/* Animated presentation icon */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="mb-8 inline-flex items-center justify-center w-24 h-24 rounded-full bg-bathala-teal/10 border-2 border-bathala-teal/30"
        >
          <Presentation className="w-12 h-12 text-bathala-teal" />
        </motion.div>

        {/* Loading text */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-display text-2xl font-semibold text-bathala-lightGold mb-2"
        >
          Loading Pitch Deck
        </motion.h2>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-bathala-light/60 mb-6"
        >
          Preparing your presentation...
        </motion.p>

        {/* Animated progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.div
              key={i}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.15,
                ease: "easeInOut"
              }}
              className="w-2 h-2 bg-bathala-teal rounded-full"
            />
          ))}
        </div>

        {/* Sparkle decorations */}
        <div className="flex justify-center gap-8">
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              animate={{
                rotate: [0, 180, 360],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 1.5,
                ease: "easeInOut"
              }}
            >
              <Sparkles className="w-5 h-5 text-bathala-gold/40" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
