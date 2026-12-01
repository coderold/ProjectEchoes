'use client';

import { ArrowRight } from 'lucide-react';

/**
 * SiteFooter — dark CTA band + minimal footer info.
 * Full-bleed bg-bathala-forest, no decorative cards.
 */
export default function Footer() {
  return (
    <footer className="bg-bathala-forest" aria-label="Site footer">
      {/* CTA band */}
      <div className="border-t border-bathala-teal/15 py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row sm:items-end gap-8 justify-between">
          <div>
            <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">
              Ready to explore?
            </p>
            <h2 className="font-display font-800 text-bathala-ivory leading-tight"
                style={{ fontSize: 'clamp(1.5rem, 3.5vw, 2.5rem)' }}>
              See the full pitch deck.
            </h2>
          </div>
          <a
            href="/pitch"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-bathala-teal text-bathala-ink font-semibold text-sm transition-colors duration-150 hover:bg-bathala-teal-bright focus-visible:ring-2 focus-visible:ring-bathala-teal-bright focus-visible:ring-offset-2 focus-visible:ring-offset-bathala-forest shrink-0"
          >
            Explore the pitch
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Minimal footer info */}
      <div className="border-t border-bathala-teal/10 py-8">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 lg:px-16 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <div>
            <p className="font-display font-700 text-bathala-ivory text-sm mb-1">Echoes of Bathala</p>
            <p className="text-bathala-muted text-xs font-body">
              Mark Joseph D. Amarille · Andrei Dimasaka · Ron Sherwin Bugarin · Matthew Molina
            </p>
          </div>
          <p className="text-bathala-muted text-xs font-body shrink-0">
            © 2026 Echoes of Bathala Team · TECHNOPRENEURSHIP BM2506
          </p>
        </div>
      </div>
    </footer>
  );
}
