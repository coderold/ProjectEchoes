'use client';

import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

/**
 * FeaturesSection — scroll-sticky two-column layout (Linear signature).
 * Left: sticky visual panel. Right: stacked feature articles.
 * Mobile: inline visuals per feature.
 */

const features = [
  {
    id: 'physics',
    eyebrow: 'Lakas Physics',
    title: 'FPS-grade combat at 60 Hz',
    body:
      'Most MMOs tick at 10–20 Hz. Lakas runs authoritative collision at 60 Hz — 55k entities in 3.92 ms on a 2-core laptop CPU, 0 bytes GC. Skill-based combat becomes possible at MMO scale.',
    metric: '3.92 ms',
    metricLabel: 'full-tick · 55k entities',
    visual: (
      <div className="w-full h-full flex flex-col justify-center items-start p-5">
        <p className="text-bathala-muted text-xs uppercase tracking-widest mb-4 font-body">Tick budget · 60 Hz frame = 16.67 ms</p>
        <div className="w-full space-y-3">
          {/* Bar chart rows — deliberate data visualisation */}
          {[
            { label: 'Lakas (ours)', pct: 24, value: '3.92 ms', highlight: true },
            { label: 'PhysX (Unity)', pct: 68, value: '~11 ms', highlight: false },
            { label: 'Budget ceiling', pct: 100, value: '16.67 ms', highlight: false },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex justify-between mb-1">
                <span className={`text-xs font-body ${row.highlight ? 'text-bathala-teal-bright' : 'text-bathala-muted'}`}>
                  {row.label}
                </span>
                <span className={`text-xs font-body tabular-nums ${row.highlight ? 'text-bathala-teal-bright font-semibold' : 'text-bathala-muted'}`}>
                  {row.value}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-bathala-forest">
                <div
                  className={`h-2 rounded-full transition-all duration-500 ${row.highlight ? 'bg-bathala-teal' : 'bg-bathala-forest-light'}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-bathala-muted text-xs mt-4 font-body">Tested on Intel Core i3-1115G4 · 2-core laptop CPU</p>
      </div>
    ),
  },
  {
    id: 'transport',
    eyebrow: 'UltraGate',
    title: 'Transport without the tax',
    body:
      'Photon Cloud charges $125–$500/mo for 500–2,000 concurrent users. UltraGate runs on a $84/mo DigitalOcean c-4 node — TCP at 10–12 µs, shared-memory at 2.5–3.1 µs. No CCU billing, no lock-in.',
    metric: '$84 / mo',
    metricLabel: 'flat-rate · vs $500 Photon',
    visual: (
      <div className="w-full h-full flex flex-col justify-center items-start p-5">
        <p className="text-bathala-muted text-xs uppercase tracking-widest mb-4 font-body">Monthly hosting at 2,000 CCU</p>
        <div className="w-full space-y-4">
          {[
            { label: 'UltraGate (ours)', cost: '$84', pct: 17, highlight: true },
            { label: 'Photon Cloud', cost: '$500', pct: 100, highlight: false },
            { label: 'SpatialOS (peak)', cost: '$2,000+', pct: 100, highlight: false },
          ].map((row) => (
            <div key={row.label}>
              <div className="flex justify-between mb-1">
                <span className={`text-xs font-body ${row.highlight ? 'text-bathala-teal-bright' : 'text-bathala-muted'}`}>
                  {row.label}
                </span>
                <span className={`text-xs font-body tabular-nums ${row.highlight ? 'text-bathala-teal-bright font-semibold' : 'text-bathala-muted'}`}>
                  {row.cost}
                </span>
              </div>
              <div className="h-2 w-full rounded-full bg-bathala-forest">
                <div
                  className={`h-2 rounded-full ${row.highlight ? 'bg-bathala-teal' : 'bg-bathala-forest-light'}`}
                  style={{ width: `${row.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
        <p className="text-bathala-muted text-xs mt-4 font-body">DigitalOcean c-4 · Apache 2.0 · no vendor lock-in</p>
      </div>
    ),
  },
  {
    id: 'workbench',
    eyebrow: 'Unity Workbench',
    title: 'Patch the game, not the engine',
    body:
      'Six data-driven authoring tools let a small team change biomes, loot tables, quest flow, and combat rules without recompiling the server. Live-ops iteration in days, not months.',
    metric: '6 tools',
    metricLabel: 'quest · VFX · collision · loot · biome · NPC',
    visual: (
      <div className="w-full h-full flex flex-col justify-center p-5 gap-2">
        <p className="text-bathala-muted text-xs uppercase tracking-widest mb-1 font-body">Unity Workbench suite</p>
        {[
          { name: 'Quest Design Tool', desc: 'Visual branching flow editor' },
          { name: 'VFX Timeline', desc: 'Real-time particle sequencing' },
          { name: 'Collision Authoring', desc: 'Physics boxes on armatures' },
          { name: 'Loot Table Editor', desc: 'Probability distribution UI' },
          { name: 'Biome Compiler', desc: 'Data-driven world gen' },
          { name: 'NPC Behaviour', desc: 'State machine visual editor' },
        ].map((tool, i) => (
          <div
            key={tool.name}
            className="flex items-center gap-3 py-2 border-b border-bathala-forest-light last:border-0"
          >
            <span className="text-bathala-teal font-display font-700 text-xs w-5 shrink-0 tabular-nums">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div>
              <p className="text-bathala-ivory text-xs font-semibold font-body">{tool.name}</p>
              <p className="text-bathala-muted text-xs font-body">{tool.desc}</p>
            </div>
          </div>
        ))}
      </div>
    ),
  },
];

export default function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const articleRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute('data-index'));
            if (!isNaN(index)) setActiveIndex(index);
          }
        });
      },
      { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
    );

    articleRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="features"
      className="relative bg-bathala-ink py-24 lg:py-32"
      aria-label="Stack capabilities"
    >
      <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-12 lg:mb-24 max-w-xl"
        >
          <p className="text-bathala-teal text-sm font-medium tracking-widest uppercase mb-3 font-body">
            The Stack
          </p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight"
              style={{ fontSize: 'clamp(1.875rem, 4vw, 3rem)' }}>
            Built for speed.<br />Priced for indie.
          </h2>
        </motion.div>

        {/* Two-column sticky layout */}
        <div className="grid gap-16 lg:grid-cols-[1fr_1fr] lg:items-start">
          {/* Left: sticky visual panel */}
          <div className="hidden lg:block">
            <div className="sticky top-24">
              <div className="rounded-xl border border-bathala-teal/15 bg-bathala-forest/40 overflow-hidden aspect-[4/3]">
                {features.map((f, i) => (
                  <div
                    key={f.id}
                    className="absolute inset-0 transition-opacity duration-200"
                    style={{ opacity: i === activeIndex ? 1 : 0 }}
                    aria-hidden={i !== activeIndex}
                  >
                    {f.visual}
                  </div>
                ))}
              </div>
              {/* Metric callout below sticky panel */}
              <div className="mt-6 flex items-baseline gap-3">
                <span className="font-display font-700 text-bathala-teal-bright text-3xl tabular-nums">
                  {features[activeIndex].metric}
                </span>
                <span className="text-bathala-muted text-xs font-body">
                  {features[activeIndex].metricLabel}
                </span>
              </div>
            </div>
          </div>

          {/* Right: stacked articles */}
          <div className="space-y-14 lg:space-y-36">
            {features.map((feature, i) => (
              <article
                key={feature.id}
                ref={(el) => { articleRefs.current[i] = el; }}
                data-index={i}
                className="scroll-mt-24"
                aria-label={feature.title}
              >
                <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">
                  {feature.eyebrow}
                </p>
                <h3 className="font-display font-700 text-bathala-ivory mb-3 leading-snug"
                    style={{ fontSize: 'clamp(1.25rem, 2.5vw, 1.75rem)' }}>
                  {feature.title}
                </h3>
                <p className="text-bathala-ivory/65 text-sm leading-relaxed font-body max-w-[48ch]">
                  {feature.body}
                </p>

                {/* Mobile-only inline visual */}
                <div className="mt-5 rounded-lg border border-bathala-teal/15 bg-bathala-forest/40 overflow-hidden lg:hidden">
                  <div className="p-4">
                    {feature.visual}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
