'use client';

/**
 * StackBar — horizontal rhythm-break strip listing the 6 stack subsystems.
 * Full-bleed, border-y, no cards. Pure typographic texture.
 */

const subsystems = [
  { name: 'ZeroAlloc Core', note: 'MIT · live on NuGet' },
  { name: 'Lakas Physics', note: 'Apache 2.0 · 60 Hz headless' },
  { name: 'UltraGate', note: 'Apache 2.0 · 10–12 µs TCP' },
  { name: 'MetaState', note: 'Apache 2.0 · real-time world' },
  { name: 'Observability', note: 'Apache 2.0 · ClickHouse + Grafana' },
  { name: 'Unity Workbench', note: 'Commercial · 6-tool suite' },
];

// Duplicate for the continuous ticker loop
const items = [...subsystems, ...subsystems];

export default function StackBar() {
  return (
    <div
      className="w-full border-y border-bathala-teal/15 bg-bathala-forest/50 overflow-hidden py-4"
      aria-label="Technology stack subsystems"
    >
      {/* Static fallback list for screen readers / reduced-motion */}
      <ul className="sr-only">
        {subsystems.map((s) => (
          <li key={s.name}>{s.name} — {s.note}</li>
        ))}
      </ul>

      {/* Animated ticker — hidden from AT via aria-hidden */}
      <div className="ticker-track" aria-hidden="true">
        {items.map((s, i) => (
          <span key={i} className="inline-flex items-center gap-3 px-8 shrink-0">
            <span className="text-bathala-teal-bright font-display font-700 text-sm tracking-tight whitespace-nowrap">
              {s.name}
            </span>
            <span className="text-bathala-muted text-xs font-body whitespace-nowrap">
              {s.note}
            </span>
            <span className="w-1 h-1 rounded-full bg-bathala-teal/40 mx-2" />
          </span>
        ))}
      </div>
    </div>
  );
}
