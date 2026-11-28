'use client';

import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function Loading() {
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
        {/* Animated logo/icon */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear"
          }}
          className="mb-8 inline-block"
        >
          <Sparkles className="w-16 h-16 text-bathala-teal" />
        </motion.div>

        {/* Loading text */}
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="font-display text-2xl font-semibold text-bathala-lightGold mb-4"
        >
          Loading...
        </motion.h2>

        {/* Animated dots */}
        <div className="flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -10, 0],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
              className="w-2 h-2 bg-bathala-teal rounded-full"
            />
          ))}
        </div>

        {/* Shimmer effect bar */}
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: "200px" }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="h-1 bg-gradient-to-r from-transparent via-bathala-gold to-transparent mx-auto mt-8 rounded-full"
        />
      </div>
    </div>
  );
}
