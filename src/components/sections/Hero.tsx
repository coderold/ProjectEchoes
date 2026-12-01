'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// OVERRIDE: canonical motion limit → 400ms [craft tier §5] — hero choreography only
const heroFade = {
  hidden: { opacity: 0, y: 24 },
  show: (delay: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, delay, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden bg-bathala-ink"
      aria-label="Introduction"
    >
      {/* ─── Decorative oversized editorial type — craft tier §3 ─── */}
      {/* OVERRIDE: ambient one section → viewport-wide, still max one per page [craft tier §5] */}
      <div
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span
          className="font-display font-900 leading-none tracking-tighter text-[clamp(96px,22vw,340px)] text-bathala-forest whitespace-nowrap"
          style={{ opacity: 0.18, letterSpacing: '-0.04em' }}
        >
          BATHALA
        </span>
      </div>

      {/* ─── Noise grain overlay ─── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
          backgroundSize: '180px 180px',
        }}
      />

      {/* ─── Radial glow — single colour accent, not gradient text ─── */}
      <div
        className="pointer-events-none absolute top-0 left-1/4 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(circle, rgba(110,182,166,0.08) 0%, transparent 70%)',
        }}
      />

      {/* ─── Main content — left-aligned, asymmetric split ─── */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 py-32">
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <motion.p
            className="text-bathala-teal text-sm font-medium tracking-widest uppercase mb-6 font-body"
            variants={heroFade}
            initial="hidden"
            animate="show"
            custom={0.1}
          >
            Open-Core Multiplayer Infrastructure
          </motion.p>

          {/* Main headline — solid, no gradient */}
          <motion.h1
            className="font-display font-800 leading-[1.05] tracking-tight text-bathala-ivory mb-6"
            style={{ fontSize: 'clamp(2.75rem, 6vw, 5rem)' }}
            variants={heroFade}
            initial="hidden"
            animate="show"
            custom={0.2}
          >
            The Vertical
            <br />
            <span className="text-bathala-teal-bright">Multiplayer Stack.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            className="text-bathala-ivory/70 text-lg leading-relaxed mb-10 max-w-[52ch] font-body"
            variants={heroFade}
            initial="hidden"
            animate="show"
            custom={0.3}
          >
            Open-core bare-metal C# infrastructure that eliminates multiplayer R&amp;D risk
            and cloud CCU billing — proven by a live Philippine-mythology action-RPG.
          </motion.p>

          {/* CTAs — one primary, one text link */}
          <motion.div
            className="flex items-center gap-6 flex-wrap"
            variants={heroFade}
            initial="hidden"
            animate="show"
            custom={0.4}
          >
            <a
              href="/pitch"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-bathala-teal text-bathala-ink font-semibold text-sm transition-colors duration-150 hover:bg-bathala-teal-bright focus-visible:ring-2 focus-visible:ring-bathala-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bathala-ink"
            >
              Explore the pitch
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="#team"
              className="text-bathala-ivory/60 text-sm font-medium hover:text-bathala-teal-bright transition-colors duration-150 underline underline-offset-4 decoration-bathala-teal/40 hover:decoration-bathala-teal"
            >
              Meet the team
            </a>
          </motion.div>

          {/* ─── Mobile-only inline stats (hidden on md+) ─── */}
          <motion.div
            className="flex items-center gap-6 mt-10 md:hidden"
            variants={heroFade}
            initial="hidden"
            animate="show"
            custom={0.5}
          >
            {[
              { value: '3.92 ms', label: 'physics tick' },
              { value: '0 B',     label: 'GC allocs' },
              { value: '494',     label: 'break-even' },
            ].map((s, i) => (
              <div key={i}>
                <p className="font-display font-700 text-bathala-teal-bright text-lg leading-none">{s.value}</p>
                <p className="text-bathala-muted text-xs font-body mt-0.5">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ─── Bottom-right floating stats — asymmetric anchor ─── */}
        <motion.div
          className="absolute bottom-10 right-6 sm:right-10 lg:right-16 hidden md:flex flex-col items-end gap-4"
          variants={heroFade}
          initial="hidden"
          animate="show"
          custom={0.6}
        >
          <div className="text-right">
            <p className="text-bathala-teal-bright text-2xl font-display font-700 leading-none">3.92 ms</p>
            <p className="text-bathala-muted text-xs mt-1">55k-entity physics tick</p>
          </div>
          <div className="w-px h-8 bg-bathala-teal/20 self-end" aria-hidden="true" />
          <div className="text-right">
            <p className="text-bathala-teal-bright text-2xl font-display font-700 leading-none">0 B</p>
            <p className="text-bathala-muted text-xs mt-1">GC allocations</p>
          </div>
          <div className="w-px h-8 bg-bathala-teal/20 self-end" aria-hidden="true" />
          <div className="text-right">
            <p className="text-bathala-teal-bright text-2xl font-display font-700 leading-none">494</p>
            <p className="text-bathala-muted text-xs mt-1">copies to break even</p>
          </div>
        </motion.div>
      </div>

      {/* ─── Bottom fade-out into next section ─── */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 right-0 h-32"
        aria-hidden="true"
        style={{ background: 'linear-gradient(to bottom, transparent, #07110f)' }}
      />
    </section>
  );
}
