'use client';

import { motion } from 'framer-motion';
import { Globe, Shield, Coins, Server } from 'lucide-react';

const features = [
  {
    icon: Globe,
    title: 'Systemic World Simulation',
    description: 'Persistent Light vs. Void Ash chunk control driven by collective player action — powered by MetaState.',
  },
  {
    icon: Shield,
    title: 'Distinct IP',
    description: 'Pre-colonial Philippine mythology standing out from generic Western fantasy ARPGs.',
  },
  {
    icon: Coins,
    title: 'Steam-Compliant Economy',
    description: "Closed, server-authoritative Perlas ↔ Baku loop via ISteamMicroTxn. Zero crypto/NFTs, modeled on EVE Online's ISK/PLEX compliance.",
  },
];

const tools = [
  { num: '01', name: 'Quest Design Tool',   desc: 'Visual branching flow editor' },
  { num: '02', name: 'VFX Timeline',        desc: 'Real-time particle sequencing' },
  { num: '03', name: 'Collision Authoring', desc: 'Physics boxes on armatures' },
  { num: '04', name: 'Loot Table Editor',   desc: 'Probability distribution UI' },
  { num: '05', name: 'Biome Compiler',      desc: 'Data-driven world gen' },
  { num: '06', name: 'NPC Behaviour',       desc: 'State machine visual editor' },
];

const item = {
  hidden: { opacity: 0, y: 14 },
  show: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.2, delay: i * 0.08 } }),
};

export default function Game() {
  return (
    <section
      id="game"
      className="h-screen snap-start overflow-hidden bg-bathala-ink flex items-center justify-center px-6 sm:px-10 lg:px-16"
    >
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">03 — Flagship Game</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            Echoes of Bathala — Proving the Stack in Production
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Left col */}
          <div className="flex flex-col gap-3">
            {/* Game features */}
            {features.map((f, i) => (
              <motion.div
                key={i}
                custom={i}
                variants={item}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-4 flex gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-bathala-teal/10 flex items-center justify-center shrink-0 mt-0.5">
                  <f.icon className="w-4 h-4 text-bathala-teal" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display font-700 text-bathala-ivory text-sm mb-1">{f.title}</h3>
                  <p className="text-bathala-ivory/60 text-xs font-body leading-relaxed">{f.description}</p>
                </div>
              </motion.div>
            ))}

            {/* Architecture split */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, delay: 0.3 }}
              viewport={{ once: true }}
              className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 px-5 py-4"
            >
              <h3 className="font-display font-700 text-bathala-teal-bright text-sm mb-3">Clean Architectural Split</h3>
              <div className="space-y-2">
                <div className="flex items-start gap-2">
                  <Server className="w-3.5 h-3.5 text-bathala-teal mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-bathala-ivory/70 text-xs font-body"><span className="text-bathala-ivory font-semibold">Client (Unity)</span> — Pure presentation shell + 6-tool authoring workbench.</p>
                </div>
                <div className="flex items-start gap-2">
                  <Server className="w-3.5 h-3.5 text-bathala-teal mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-bathala-ivory/70 text-xs font-body"><span className="text-bathala-ivory font-semibold">Server (.NET 10)</span> — 7-phase pipeline owning combat, physics, loot, and economy.</p>
                </div>
              </div>
              <p className="text-bathala-teal text-xs font-body mt-3 font-semibold">Result: cheat-resistant gameplay, zero Unity server licensing exposure.</p>
            </motion.div>
          </div>

          {/* Right col — Workbench tools */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.15 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/30 p-5 flex flex-col"
          >
            <h3 className="font-display font-700 text-bathala-teal-bright text-sm mb-4">Unity Workbench — 6 Tools</h3>
            <div className="flex-1 space-y-0 divide-y divide-bathala-teal/10">
              {tools.map((t, i) => (
                <motion.div
                  key={t.num}
                  custom={i}
                  variants={item}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex items-center gap-3 py-2.5"
                >
                  <span className="font-display font-700 text-bathala-teal text-xs w-6 shrink-0 tabular-nums">{t.num}</span>
                  <div>
                    <p className="text-bathala-ivory text-xs font-semibold font-body">{t.name}</p>
                    <p className="text-bathala-muted text-xs font-body">{t.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
