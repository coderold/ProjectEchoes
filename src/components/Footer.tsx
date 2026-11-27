'use client';

import { Github, Twitter, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative bg-bathala-void py-12 border-t border-bathala-gold/20">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          <div className="text-center md:text-left">
            <h3 className="font-display text-2xl font-bold gradient-text mb-2">
              Echoes of Bathala
            </h3>
            <p className="text-bathala-light/60 text-sm">
              Eliminating Multiplayer R&D Risk Through Open-Core Innovation
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="#"
              className="p-3 rounded-lg glass hover:border-bathala-gold transition-all duration-300"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5 text-bathala-light" />
            </a>
            <a
              href="#"
              className="p-3 rounded-lg glass hover:border-bathala-gold transition-all duration-300"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5 text-bathala-light" />
            </a>
            <a
              href="mailto:team@echoes.ph"
              className="p-3 rounded-lg glass hover:border-bathala-gold transition-all duration-300"
              aria-label="Email"
            >
              <Mail className="w-5 h-5 text-bathala-light" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-bathala-gold/10 text-center">
          <p className="text-bathala-light/50 text-sm">
            © 2026 Echoes of Bathala Team. TECHNOPRENEURSHIP (BM2506) — Venture Concept
            Pitch.
          </p>
          <p className="text-bathala-light/40 text-xs mt-2">
            Mark Joseph D. Amarille • Andrei Dimasaka • Ron Sherwin Bugarin • Matthew
            Molina
          </p>
        </div>
      </div>
    </footer>
  );
}
