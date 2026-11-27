'use client';

import { motion } from 'framer-motion';
import { Globe, Shield, Coins, Server } from 'lucide-react';
import Image from 'next/image';

const features = [
  {
    icon: Globe,
    title: 'Systemic World Simulation',
    description:
      'Persistent Light vs. Void Ash chunk control driven by collective player action (powered by MetaState).',
  },
  {
    icon: Shield,
    title: 'Distinct IP',
    description:
      'Pre-colonial Philippine mythology standing out from generic Western fantasy ARPGs.',
  },
  {
    icon: Coins,
    title: 'Steam-Compliant Economy',
    description:
      'Closed, server-authoritative Perlas <-> Baku loop via ISteamMicroTxn (zero crypto/NFTs, modeled on EVE Online\'s ISK/PLEX compliance).',
  },
];

const demoPlaceholders = [
  {
    title: 'Quest Design Tool',
    description: 'Visual quest flow editor with branching dialogues',
  },
  {
    title: 'VFX Timeline Editor',
    description: 'Real-time particle and effect sequencing',
  },
  {
    title: 'Collision Authoring',
    description: 'Physics collision box assignment to character armatures',
  },
];

export default function Game() {
  return (
    <section id="game" className="relative bg-bathala-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Flagship Game: Echoes of Bathala
          </h2>
          <p className="text-xl text-bathala-light/80">
            Proving the Stack in Live Production
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h3 className="font-display text-2xl font-semibold text-bathala-lightGold mb-6">
              Game Design Built to Showcase the Stack
            </h3>
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 p-3 rounded-lg bg-bathala-gold/10">
                    <feature.icon className="w-6 h-6 text-bathala-gold" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-bathala-lightGold mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-bathala-light/80 text-sm leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-bathala-lightGold mb-6">
              Clean Architectural Split
            </h3>
            <div className="space-y-6">
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Server className="w-5 h-5 text-bathala-gold" />
                  <h4 className="font-semibold text-bathala-light">Client (Unity)</h4>
                </div>
                <p className="text-bathala-light/80 text-sm leading-relaxed pl-7">
                  Pure presentation shell (HotPresentationBridge) + 6-tool authoring
                  workbench.
                </p>
              </div>
              <div>
                <div className="flex items-center space-x-2 mb-2">
                  <Server className="w-5 h-5 text-bathala-gold" />
                  <h4 className="font-semibold text-bathala-light">
                    Server (Bare-Metal .NET 10)
                  </h4>
                </div>
                <p className="text-bathala-light/80 text-sm leading-relaxed pl-7">
                  7-phase DefaultServerPipeline owning combat, physics, loot, and
                  economy.
                </p>
              </div>
              <div className="border-t border-bathala-gold/20 pt-4">
                <p className="text-bathala-gold font-semibold text-sm">
                  Result: Cheat-resistant gameplay and zero Unity server licensing
                  exposure.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Unity Workbench Demo Placeholders */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h3 className="font-display text-3xl font-semibold text-center gradient-text mb-8">
            Unity Workbench Tools in Action
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {demoPlaceholders.map((demo, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="glass overflow-hidden"
              >
                <div className="aspect-video bg-bathala-void/50 flex items-center justify-center border-b border-bathala-gold/20">
                  <div className="text-center p-6">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-bathala-gold/10 flex items-center justify-center">
                      <Wrench className="w-8 h-8 text-bathala-gold" />
                    </div>
                    <p className="text-bathala-light/60 text-sm">
                      [GIF Demo Placeholder]
                    </p>
                  </div>
                </div>
                <div className="p-6">
                  <h4 className="font-display text-lg font-semibold text-bathala-lightGold mb-2">
                    {demo.title}
                  </h4>
                  <p className="text-bathala-light/70 text-sm">{demo.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Wrench({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
      />
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={2}
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
      />
    </svg>
  );
}
