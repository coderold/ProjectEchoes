'use client';

import { motion } from 'framer-motion';
import { CheckCircle2, Cpu, TrendingUp } from 'lucide-react';

export default function Proof() {
  return (
    <section id="proof" className="relative bg-bathala-dark">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Proof of Feasibility
          </h2>
          <p className="text-xl text-bathala-light/80">
            R&D Risk Already Retired
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <CheckCircle2 className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                Shipped & Verifiable Today
              </h3>
            </div>
            <ul className="space-y-4">
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2 mt-1">✓</span>
                <span className="text-bathala-light/90">
                  <strong className="text-bathala-lightGold">3 live NuGet packages</strong> (ZeroAlloc.Memory, Platform,
                  MacroBench v0.1.0) with green 4-OS CI.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2 mt-1">✓</span>
                <span className="text-bathala-light/90">
                  <strong className="text-bathala-lightGold">960 commits</strong> and <strong className="text-bathala-lightGold">2,804 C# files</strong> in Echoes of Bathala since
                  August 2025.
                </span>
              </li>
              <li className="flex items-start">
                <span className="text-bathala-gold mr-2 mt-1">✓</span>
                <span className="text-bathala-light/90">
                  <strong className="text-bathala-lightGold">7-phase authoritative server pipeline</strong> + 6-tool Unity
                  Authoring Workbench working end-to-end.
                </span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Cpu className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                Measured Benchmarks
              </h3>
            </div>
            <div className="space-y-4 text-bathala-light/90">
              <p>
                <strong className="text-bathala-lightGold">Tested on a humble 2-core Intel Core i3-1115G4</strong> (2.1 GHz
                laptop CPU):
              </p>
              <ul className="space-y-3 pl-4">
                <li className="flex items-start">
                  <span className="text-bathala-gold mr-2">•</span>
                  <span>
                    <strong className="text-bathala-gold">Lakas:</strong> 55k-entity full tick in <strong>3.92 ms</strong> (under 24% of
                    60 Hz / 16.67 ms frame, 0 B GC)
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-bathala-gold mr-2">•</span>
                  <span>
                    <strong className="text-bathala-gold">UltraGate:</strong> 10–12 µs TCP & 20–500 µs failover
                  </span>
                </li>
                <li className="flex items-start">
                  <span className="text-bathala-gold mr-2">•</span>
                  <span>
                    <strong className="text-bathala-gold">Observability:</strong> Practical performance invisibility with native
                    ClickHouse + Grafana
                  </span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass p-8 border-l-4 border-bathala-gold"
        >
          <div className="flex items-start space-x-4">
            <TrendingUp className="w-6 h-6 text-bathala-gold flex-shrink-0 mt-1" />
            <div>
              <h4 className="font-display text-lg font-semibold text-bathala-lightGold mb-2">
                Production Silicon Projection
              </h4>
              <p className="text-bathala-light/90 leading-relaxed">
                Projected on dedicated production silicon (DO c-4 / Xeon / EPYC):{' '}
                <strong className="text-bathala-gold">1.8x–3.0x additional tick headroom</strong> & player density per $84/mo
                node.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
