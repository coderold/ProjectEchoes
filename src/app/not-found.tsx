'use client';

import { motion } from 'framer-motion';
import { Home, Presentation, Sparkles } from 'lucide-react';
import Link from 'next/link';
import Fireflies from '@/components/Fireflies';

export default function NotFound() {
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
        className="absolute top-20 left-20 w-96 h-96 bg-bathala-teal/20 rounded-full blur-3xl"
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
        className="absolute bottom-20 right-20 w-96 h-96 bg-bathala-mint/20 rounded-full blur-3xl"
      />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mx-auto text-center"
        >
          {/* Animated 404 */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ 
              duration: 0.6, 
              type: "spring",
              stiffness: 200,
              delay: 0.2
            }}
            className="mb-8"
          >
            <h1 className="font-display text-8xl md:text-9xl font-bold gradient-text mb-4">
              404
            </h1>
            <motion.div
              animate={{
                rotate: [0, 5, -5, 0],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="inline-block"
            >
              <Sparkles className="w-12 h-12 text-bathala-teal mx-auto" />
            </motion.div>
          </motion.div>

          {/* Message */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-bathala-lightGold mb-4">
              Lost in the Enchanted Forest
            </h2>
            <p className="text-lg text-bathala-light/80 mb-8">
              The spirits have led you astray. This path does not exist in Bathala's realm.
            </p>
          </motion.div>

          {/* Navigation buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link href="/">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-bathala-teal text-bathala-dark font-semibold rounded-lg hover:bg-bathala-mint transition-colors shadow-lg shadow-bathala-teal/50 flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Home className="w-5 h-5" />
                Return Home
              </motion.button>
            </Link>
            
            <Link href="/pitch">
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 glass border-bathala-teal text-bathala-light font-semibold rounded-lg hover:border-bathala-mint transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
              >
                <Presentation className="w-5 h-5" />
                View Pitch Deck
              </motion.button>
            </Link>
          </motion.div>

          {/* Decorative elements */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="mt-12 text-bathala-light/40 text-sm"
          >
            <p>Perhaps you were seeking one of these?</p>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
