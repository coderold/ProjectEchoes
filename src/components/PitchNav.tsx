'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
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

  // Ref mirrors state so callbacks always read the latest value without stale closures
  const currentRef = useRef(0);
  const setCurrentBoth = (idx: number) => {
    currentRef.current = idx;
    setCurrent(idx);
  };

  // Lock flag: ignore observer updates while a programmatic scroll is in flight
  const scrollingRef = useRef(false);
  const lockTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const lockObserver = () => {
    scrollingRef.current = true;
    if (lockTimer.current) clearTimeout(lockTimer.current);
    // 800 ms is enough for smooth scroll to finish on any device
    lockTimer.current = setTimeout(() => {
      scrollingRef.current = false;
    }, 800);
  };

  useEffect(() => {
    const desktopContainer = document.getElementById('pitch-slides');
    const isMobile = () => window.innerWidth < 768;

    const handleIntersect = (entries: IntersectionObserverEntry[]) => {
      if (scrollingRef.current) return; // ignore during programmatic scroll
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = sections.indexOf(entry.target.id);
          if (idx !== -1) setCurrentBoth(idx);
        }
      });
    };

    const viewportObserver = new IntersectionObserver(handleIntersect, {
      root: null,
      rootMargin: '-20% 0px -20% 0px',
      threshold: 0,
    });

    const containerObserver = desktopContainer
      ? new IntersectionObserver(handleIntersect, {
          root: desktopContainer,
          threshold: 0.5,
        })
      : null;

    const attach = () => {
      sections.forEach((id) => {
        const el = document.getElementById(id);
        if (!el) return;
        if (isMobile()) {
          viewportObserver.observe(el);
        } else {
          containerObserver?.observe(el) ?? viewportObserver.observe(el);
        }
      });
    };

    attach();

    const onResize = () => {
      viewportObserver.disconnect();
      containerObserver?.disconnect();
      attach();
    };

    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      viewportObserver.disconnect();
      containerObserver?.disconnect();
      window.removeEventListener('resize', onResize);
      if (lockTimer.current) clearTimeout(lockTimer.current);
    };
  }, [sections]);

  const goTo = useCallback((index: number) => {
    lockObserver();
    setCurrentBoth(index);

    const isMobile = window.innerWidth < 768;
    if (isMobile) {
      const target = document.getElementById(sections[index]);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      const container = document.getElementById('pitch-slides');
      const target = document.getElementById(sections[index]);
      if (container && target) {
        container.scrollTo({ top: target.offsetTop, behavior: 'smooth' });
      }
    }
  }, [sections]);

  // Read from ref so these never go stale
  const prev = useCallback(() => {
    if (currentRef.current > 0) goTo(currentRef.current - 1);
  }, [goTo]);

  const next = useCallback(() => {
    if (currentRef.current < sections.length - 1) goTo(currentRef.current + 1);
  }, [goTo, sections.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') { e.preventDefault(); next(); }
      if (e.key === 'ArrowUp'   || e.key === 'ArrowLeft')  { e.preventDefault(); prev(); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [next, prev]);

  return (
    <>
      {/* Desktop: right-side vertical dot rail */}
      <div className="hidden md:flex fixed right-6 top-1/2 -translate-y-1/2 z-50 flex-col items-center gap-3">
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

      {/* Bottom counter — all screen sizes */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-3 px-4 py-2 rounded-full bg-bathala-forest/80 border border-bathala-teal/15 backdrop-blur-sm">
        <button
          onClick={prev}
          disabled={current === 0}
          aria-label="Previous section"
          className={`md:hidden transition-colors duration-150 ${
            current === 0 ? 'text-bathala-teal/20 cursor-not-allowed' : 'text-bathala-teal/60 hover:text-bathala-teal-bright'
          }`}
        >
          <ChevronUp className="w-4 h-4 -rotate-90" strokeWidth={1.5} />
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

        <button
          onClick={next}
          disabled={current === sections.length - 1}
          aria-label="Next section"
          className={`md:hidden transition-colors duration-150 ${
            current === sections.length - 1 ? 'text-bathala-teal/20 cursor-not-allowed' : 'text-bathala-teal/60 hover:text-bathala-teal-bright'
          }`}
        >
          <ChevronDown className="w-4 h-4 -rotate-90" strokeWidth={1.5} />
        </button>
      </div>
    </>
  );
}
