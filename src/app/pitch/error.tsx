'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Home, RefreshCcw, AlertTriangle, Presentation } from 'lucide-react';
import Fireflies from '@/components/Fireflies';

export default function PitchError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log error to console for debugging
    console.error('Pitch deck error:', error);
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

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Error Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 0.6, 
              type: "spring",
              delay: 0.2
            }}
            className="mb-8"
          >
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-red-500/10 border-2 border-red-500/30">
              <AlertTriangle className="w-12 h-12 text-red-400" />
            </div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-bathala-lightGold mb-4">
              Pitch Deck Interrupted
            </h2>
            <p className="text-lg text-bathala-light/80 mb-8">
              An unexpected error occurred while loading the pitch deck. Let's get you back on track.
            </p>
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
              Reload Pitch Deck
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
        </motion.div>
      </div>
    </div>
  );
}
