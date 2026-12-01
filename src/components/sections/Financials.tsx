'use client';

import { motion } from 'framer-motion';
import { TrendingUp } from 'lucide-react';

const tableRows = [
  { label: 'B2C Steam',      y1: '$38,975',   y2: '$94,140',   y3: '$159,900',  highlight: false },
  { label: 'B2B Workbench',  y1: '$0',        y2: '$15,000',   y3: '$42,000',   highlight: false },
  { label: 'COGS',           y1: '($13,709)', y2: '($32,274)', y3: '($54,018)', highlight: false, negative: true },
  { label: 'Gross Profit',   y1: '$25,266',   y2: '$76,866',   y3: '$147,882',  highlight: true },
  { label: 'Net Operating',  y1: '$16,766',   y2: '$50,866',   y3: '$95,882',   highlight: true },
];

const unitStats = [
  { label: 'Pre-launch cash',  value: '₱20k–₱50k', sub: 'Full Yr 1: ₱290k / $5,000' },
  { label: 'Net margin / copy', value: '$10.14',    sub: '$14.99 price → 70% Valve split' },
  { label: 'Break-even',       value: '494 copies', sub: 'Steam Early Access' },
  { label: 'CLV:CAC ratio',    value: '> 3.1×',     sub: 'Profitable at 800 copies (+₱80k net)' },
];

export default function Financials() {
  return (
    <section
      id="financials"
      className="h-screen snap-start overflow-hidden bg-bathala-forest flex items-center justify-center px-6 sm:px-10 lg:px-16"
    >
      <div className="w-full max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">08 — Financials</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            Bootstrapped Feasibility &amp; Break-Even
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4">
          {/* Pro-forma table */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.1 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-ink/40 overflow-hidden"
          >
            <div className="px-5 py-3 border-b border-bathala-teal/15">
              <p className="text-bathala-teal-bright text-xs font-display font-700">3-Year Pro-Forma (USD · ₱58 = $1)</p>
            </div>
            <table className="w-full text-xs font-body">
              <thead>
                <tr className="border-b border-bathala-teal/10">
                  <th className="text-left px-5 py-2.5 text-bathala-muted font-medium">Revenue Stream</th>
                  <th className="text-right px-4 py-2.5 text-bathala-muted font-medium">Year 1</th>
                  <th className="text-right px-4 py-2.5 text-bathala-muted font-medium">Year 2</th>
                  <th className="text-right px-5 py-2.5 text-bathala-muted font-medium">Year 3</th>
                </tr>
              </thead>
              <tbody>
                {tableRows.map((row, i) => (
                  <tr key={i} className={`border-b border-bathala-teal/10 last:border-0 ${row.highlight ? 'bg-bathala-teal/5' : ''}`}>
                    <td className={`px-5 py-2.5 font-body ${row.highlight ? 'text-bathala-teal-bright font-semibold' : 'text-bathala-ivory/70'}`}>{row.label}</td>
                    <td className={`px-4 py-2.5 text-right tabular-nums ${row.negative ? 'text-red-400' : row.highlight ? 'text-bathala-teal-bright font-semibold' : 'text-bathala-ivory/70'}`}>{row.y1}</td>
                    <td className={`px-4 py-2.5 text-right tabular-nums ${row.negative ? 'text-red-400' : row.highlight ? 'text-bathala-teal-bright font-semibold' : 'text-bathala-ivory/70'}`}>{row.y2}</td>
                    <td className={`px-5 py-2.5 text-right tabular-nums ${row.negative ? 'text-red-400' : row.highlight ? 'text-bathala-teal-bright font-semibold' : 'text-bathala-ivory/70'}`}>{row.y3}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </motion.div>

          {/* Unit economics */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, delay: 0.2 }}
            viewport={{ once: true }}
            className="rounded-xl border border-bathala-teal/15 bg-bathala-ink/40 p-5 flex flex-col gap-4 lg:w-56"
          >
            <p className="text-bathala-teal-bright text-xs font-display font-700">Unit Economics</p>
            <div className="space-y-4 divide-y divide-bathala-teal/10">
              {unitStats.map((s, i) => (
                <div key={i} className="pt-4 first:pt-0">
                  <p className="font-display font-700 text-bathala-ivory text-base tabular-nums mb-0.5">{s.value}</p>
                  <p className="text-bathala-teal text-xs font-body font-semibold mb-0.5">{s.label}</p>
                  <p className="text-bathala-muted text-xs font-body leading-relaxed">{s.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Margin callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.3 }}
          viewport={{ once: true }}
          className="mt-4 rounded-xl border-l-2 border-bathala-teal bg-bathala-teal/5 px-6 py-3 flex items-center gap-3"
        >
          <TrendingUp className="w-4 h-4 text-bathala-teal shrink-0" aria-hidden="true" />
          <p className="text-bathala-ivory/75 text-sm font-body">
            <span className="text-bathala-teal-bright font-semibold">Gross profit margin: 65–73%</span> — low fixed costs and flat-rate hosting enable high margins even at modest scale.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
