'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * Fireflies with scroll parallax.
 * Each firefly has a depth factor (0.03–0.18); faster = closer to viewer.
 * Uses a passive scroll listener + requestAnimationFrame for perf.
 * Fully static under prefers-reduced-motion.
 */

const FIREFLIES = [
  { left: 18, top: 22, depth: 0.06 },
  { left: 25, top: 55, depth: 0.12, delay: '-1s' },
  { left: 34, top: 37, depth: 0.08, delay: '-2s' },
  { left: 40, top: 67, depth: 0.15 },
  { left: 46, top: 28, depth: 0.05, delay: '-1.5s' },
  { left: 52, top: 48, depth: 0.10, delay: '-2.5s' },
  { left: 58, top: 22, depth: 0.18, delay: '-1s' },
  { left: 63, top: 60, depth: 0.07, delay: '-2s' },
  { left: 72, top: 34, depth: 0.13 },
  { left: 80, top: 62, depth: 0.09, delay: '-1.5s' },
  { left: 68, top: 74, depth: 0.16, delay: '-2.5s' },
  { left: 31, top: 76, depth: 0.04, delay: '-1s' },
  { left: 87, top: 42, depth: 0.11, delay: '-2s' },
  { left: 12, top: 46, depth: 0.14 },
  { left: 56, top: 70, depth: 0.06, delay: '-1.5s' },
  { left: 76, top: 18, depth: 0.17, delay: '-2.5s' },
  { left: 43, top: 54, depth: 0.09, delay: '-1s' },
  { left: 22, top: 68, depth: 0.12, delay: '-2s' },
];

export default function Fireflies() {
  const [mounted, setMounted] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const offsetsRef = useRef<number[]>(FIREFLIES.map(() => 0));
  const rafRef = useRef<number | null>(null);
  const flyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (!mounted || reducedMotion) return;

    let scrollY = window.scrollY;

    const onScroll = () => {
      scrollY = window.scrollY;
      if (rafRef.current === null) {
        rafRef.current = requestAnimationFrame(applyParallax);
      }
    };

    const applyParallax = () => {
      rafRef.current = null;
      FIREFLIES.forEach((fly, i) => {
        const el = flyRefs.current[i];
        if (!el) return;
        const offset = -(scrollY * fly.depth);
        el.style.transform = `translateY(${offset}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [mounted, reducedMotion]);

  if (!mounted) return null;

  return (
    <>
      {FIREFLIES.map((fly, i) => (
        <div
          key={i}
          ref={(el) => { flyRefs.current[i] = el; }}
          className="firefly"
          style={{
            left: `${fly.left}%`,
            top: `${fly.top}%`,
            animationDelay: fly.delay ?? '0s',
            // Reduced opacity vs original
            opacity: reducedMotion ? 0.25 : undefined,
          }}
          aria-hidden="true"
        />
      ))}
    </>
  );
}
