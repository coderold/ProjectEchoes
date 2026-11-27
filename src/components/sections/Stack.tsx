'use client';

import { motion } from 'framer-motion';
import { Zap, Shield, Database, Eye, Wrench, Activity } from 'lucide-react';

const subsystems = [
  {
    icon: Zap,
    name: 'ZeroAlloc Core',
    role: 'Memory, Platform, MacroBench',
    license: 'MIT',
    reality: 'Live on NuGet v0.1.0; 4-OS CI green',
  },
  {
    icon: Activity,
    name: 'Lakas Physics',
    role: 'Headless 60 Hz collision',
    license: 'Apache 2.0',
    reality: '3.92 ms / 16.67 ms tick (55k entities); 0 B GC',
  },
  {
    icon: Shield,
    name: 'UltraGate',
    role: '4-tier transport & failover',
    license: 'Apache 2.0',
    reality: '10–12 µs TCP; 2.5–3.1 µs SHM; 0 B GC',
  },
  {
    icon: Database,
    name: 'MetaState',
    role: 'In-memory world aggregation',
    license: 'Apache 2.0',
    reality: 'Real-time world state without DB locks',
  },
  {
    icon: Eye,
    name: 'Observability',
    role: 'Practically invisible telemetry',
    license: 'Apache 2.0',
    reality: 'Benchmark-verified; native ClickHouse + Grafana',
  },
  {
    icon: Wrench,
    name: 'Unity Workbench',
    role: '6-tool data-driven suite',
    license: 'Commercial',
    reality: 'Patch & rebalance game in days, not months',
  },
];

export default function Stack() {
  return (
    <section id="stack" className="relative bg-bathala-navy">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            The Vertical Stack
          </h2>
          <p className="text-xl text-bathala-light/80">
            Why Speed Means Lower Bills & Better Gameplay
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {subsystems.map((subsystem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass p-6 hover:border-bathala-gold transition-all duration-300 hover:transform hover:scale-105"
            >
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 rounded-lg bg-bathala-gold/10">
                  <subsystem.icon className="w-6 h-6 text-bathala-gold" />
                </div>
                <h3 className="font-display text-lg font-semibold text-bathala-lightGold">
                  {subsystem.name}
                </h3>
              </div>
              <p className="text-sm text-bathala-light/80 mb-2">{subsystem.role}</p>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs px-3 py-1 rounded-full bg-bathala-gold/20 text-bathala-gold font-medium">
                  {subsystem.license}
                </span>
              </div>
              <p className="text-sm text-bathala-light/70 leading-relaxed border-t border-bathala-gold/20 pt-3">
                {subsystem.reality}
              </p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-bathala-gold mb-4">
              60 Hz FPS-Grade Combat
            </h3>
            <p className="text-bathala-light/80 mb-4">Why Lakas Beats PhysX</p>
            <div className="space-y-3 text-bathala-light/90">
              <p>
                Most MMOs run at sluggish 10–20 Hz. <strong className="text-bathala-lightGold">We run at 60 Hz
                (16.67 ms budget)</strong>, matching competitive FPS games for skill-based
                combat.
              </p>
              <p>
                PhysX wastes CPU on desktop ragdolls; Lakas runs pure authoritative
                collision—finishing 55k entities in 3.92 ms (under 24% of a 60 Hz frame)
                on a 2-core laptop CPU.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <h3 className="font-display text-2xl font-semibold text-bathala-gold mb-4">
              Data-Driven Design
            </h3>
            <p className="text-bathala-light/80 mb-4">Why It Matters to Players</p>
            <p className="text-bathala-light/90 leading-relaxed">
              Biomes, loot, and combat rules compile from data rather than hardcoded
              scripts—giving a tiny team live-ops iteration speed.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
