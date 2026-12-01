'use client';

import { useState, useEffect } from 'react';
import { PITCH_SECTIONS } from '@/lib/pitchSections';
import { ChevronUp, ChevronDown } from 'lucide-react';

const SECTION_LABELS: Record<string, string> = {
  problem:     'Problem',
  stack:       'The Stack',
  game:        'Flagship Game',
  competition: 'Competition',
  market:      'Market',
  business:    'Business Model',
  proof:       'Proof',
  financials:  'Financials',
  roadmap:     'Roadmap',
  end:         'Thank You',
};

interface PitchNavProps {
  sections: string[];
}

export default function PitchNav({ sections }: PitchNavProps) {
  const [current, setCurrent] = useState(0);

  /* Track which slide is in view via IntersectionObserver */
  useEffect(() => {
    const container = document.getElementById('pitch-slides');
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = sections.indexOf(entry.target.id);
            if (idx !== -1) setCurrent(idx);
          }
        });
      },
      {
        root: container,
        threshold: 0.5,
      }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [sections]);

  const goTo = (index: number) => {
    const container = document.getElementById('pitch-slides');
    const target = document.getElementById(sections[index]);
    if (container && target) {
      container.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
    }
  };

  const prev = () => { if (current > 0) goTo(current - 1); };
  const next = () => { if (current < sections.length - 1) goTo(current + 1); };

  /* Keyboard arrow navigation */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); next(); }
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [current]);

  return (
    /* Desktop: right-side vertical controls */
    <>
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-3">
        {/* Up */}
        <button
          onClick={prev}
          disabled={current === 0}
          aria-label="Previous slide"
          className={`p-1.5 rounded-md transition-colors duration-150 ${
            current === 0
              ? 'text-bathala-teal/20 cursor-not-allowed'
              : 'text-bathala-teal/60 hover:text-bathala-teal-bright hover:bg-bathala-teal/10'
          }`}
        >
          <ChevronUp className="w-5 h-5" strokeWidth={1.5} />
        </button>

        {/* Dot indicators */}
        <div className="flex flex-col gap-2">
          {sections.map((id, i) => (
            <button
              key={id}
              onClick={() => goTo(i)}
              aria-label={`Go to slide: ${SECTION_LABELS[id] ?? id}`}
              aria-current={i === current ? 'true' : undefined}
              className={`rounded-full transition-all duration-150 ${
                i === current
                  ? 'w-1.5 h-4 bg-bathala-teal-bright'
                  : 'w-1.5 h-1.5 bg-bathala-teal/30 hover:bg-bathala-teal'
              }`}
            />
          ))}
        </div>

        {/* Down */}
        <button
          onClick={next}
          disabled={current === sections.length - 1}
          aria-label="Next slide"
          className={`p-1.5 rounded-md transition-colors duration-150 ${
            current === sections.length - 1
              ? 'text-bathala-teal/20 cursor-not-allowed'
              : 'text-bathala-teal/60 hover:text-bathala-teal-bright hover:bg-bathala-teal/10'
          }`}
        >
          <ChevronDown className="w-5 h-5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Slide counter — bottom center on all sizes */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2 rounded-full bg-bathala-forest/80 border border-bathala-teal/15 backdrop-blur-sm">
        {/* Mobile prev */}
        <button
          onClick={prev}
          disabled={current === 0}
          aria-label="Previous slide"
          className={`md:hidden transition-colors duration-150 ${
            current === 0 ? 'text-bathala-teal/20 cursor-not-allowed' : 'text-bathala-teal/60 hover:text-bathala-teal-bright'
          }`}
        >
          <ChevronUp className="w-4 h-4 rotate-[-90deg]" strokeWidth={1.5} />
        </button>

        <span className="text-bathala-teal text-xs font-body tabular-nums">
          {String(current + 1).padStart(2, '0')}
        </span>
        <span className="text-bathala-teal/30 text-xs">/</span>
        <span className="text-bathala-muted text-xs font-body tabular-nums">
          {String(sections.length).padStart(2, '0')}
        </span>
        <span className="text-bathala-ivory/60 text-xs font-body hidden sm:inline">
          — {SECTION_LABELS[sections[current]] ?? ''}
        </span>

        {/* Mobile next */}
        <button
          onClick={next}
          disabled={current === sections.length - 1}
          aria-label="Next slide"
          className={`md:hidden transition-colors duration-150 ${
            current === sections.length - 1 ? 'text-bathala-teal/20 cursor-not-allowed' : 'text-bathala-teal/60 hover:text-bathala-teal-bright'
          }`}
        >
          <ChevronDown className="w-4 h-4 rotate-[-90deg]" strokeWidth={1.5} />
        </button>
      </div>
    </>
  );
}
