'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, RefreshCcw, AlertTriangle, Sparkles } from 'lucide-react';
import Fireflies from '@/components/Fireflies';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console for debugging
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="relative min-h-screen bg-bathala-dark flex items-center justify-center overflow-hidden">
      <Fireflies />
      
      {/* Background gradient orbs */}
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="absolute top-20 left-20 w-96 h-96 bg-red-500/20 rounded-full blur-3xl"
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
        className="absolute bottom-20 right-20 w-96 h-96 bg-bathala-gold/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Error Icon */}
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ 
              duration: 0.6, 
              type: "spring",
              stiffness: 200,
              delay: 0.2
            }}
            className="mb-8"
          >
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-500/10 border-2 border-red-500/30"
            >
              <AlertTriangle className="w-12 h-12 text-red-400" />
            </motion.div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-bathala-lightGold mb-4">
              The Spirits Are Restless
            </h2>
            <p className="text-lg text-bathala-light/80 mb-4">
              Something unexpected happened in Bathala's realm. The ancient forces need a moment to restore balance.
            </p>
            {error.message && (
              <div className="glass p-4 mb-8 max-w-lg mx-auto">
                <p className="text-sm text-bathala-light/60 font-mono break-words">
                  {error.message}
                </p>
              </div>
            )}
          </motion.div>

          {/* Action buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <motion.button
              onClick={reset}
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-bathala-teal text-bathala-dark font-semibold rounded-lg hover:bg-bathala-mint transition-colors shadow-lg shadow-bathala-teal/50 flex items-center gap-2 w-full sm:w-auto justify-center"
            >
              <RefreshCcw className="w-5 h-5" />
              Try Again
            </motion.button>
            
            <a href="/">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass border-bathala-teal text-bathala-light font-semibold rounded-lg hover:border-bathala-mint transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Home className="w-5 h-5" />
                Return Home
              </motion.button>
            </a>
          </motion.div>

          {/* Decorative sparkle */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12"
          >
            <motion.div
              animate={{
                rotate: [0, 180, 360],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block"
            >
              <Sparkles className="w-8 h-8 text-bathala-gold/40" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
