'use client';

import { motion } from 'framer-motion';

const rows = [
  { label: 'Funding / Fate',  spatialOS: '$502M Series B · pivoted · sold MPG ($97M)',         photon: 'Established relay SaaS',                                   ours: 'Bootstrapped · R&D already built' },
  { label: 'Hosting Model',   spatialOS: 'Elastic cloud · bankrupted studios (Worlds Adrift)',   photon: 'Metered CCU · $250–$500/mo for 1k–2k CCU',                 ours: 'Flat-rate $84/mo DigitalOcean c-4' },
  { label: 'Platform Risk',   spatialOS: '2019 Unity EULA crisis revoked license keys',          photon: 'Proprietary lock-in',                                      ours: 'Apache 2.0 + MIT core · no Unity on server' },
  { label: 'Go-To-Market',    spatialOS: 'Abstract middleware · no hit game',                    photon: 'SDK first',                                                ours: 'Game first → B2B Workbench' },
];

export default function Competition() {
  return (
    <section
      id="competition"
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
          <p className="text-bathala-teal text-xs font-medium tracking-widest uppercase mb-3 font-body">04 — Competition</p>
          <h2 className="font-display font-800 text-bathala-ivory leading-tight" style={{ fontSize: 'clamp(1.75rem, 3.5vw, 2.75rem)' }}>
            Learning From SpatialOS ($502M) &amp; Cloud Relays
          </h2>
        </motion.div>

        {/* Comparison table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.1 }}
          viewport={{ once: true }}
          className="rounded-xl border border-bathala-teal/15 bg-bathala-ink/40 overflow-hidden mb-4"
        >
          <table className="w-full text-xs font-body">
            <thead>
              <tr className="border-b border-bathala-teal/15">
                <th className="text-left p-3 text-bathala-muted font-medium w-28">Dimension</th>
                <th className="text-left p-3 text-bathala-ivory/70 font-display font-700">SpatialOS</th>
                <th className="text-left p-3 text-bathala-ivory/70 font-display font-700">Photon Cloud</th>
                <th className="text-left p-3 text-bathala-teal-bright font-display font-700">Our Stack</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i} className="border-b border-bathala-teal/10 last:border-0">
                  <td className="p-3 text-bathala-muted font-medium shrink-0">{row.label}</td>
                  <td className="p-3 text-bathala-ivory/55 leading-relaxed">{row.spatialOS}</td>
                  <td className="p-3 text-bathala-ivory/55 leading-relaxed">{row.photon}</td>
                  <td className="p-3 text-bathala-teal-bright leading-relaxed font-medium">{row.ours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* MOAT callout */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, delay: 0.25 }}
          viewport={{ once: true }}
          className="rounded-xl border-l-2 border-bathala-teal bg-bathala-teal/5 px-6 py-4"
        >
          <h3 className="font-display font-700 text-bathala-teal-bright text-sm mb-1">Core MOAT</h3>
          <p className="text-bathala-ivory/75 text-sm font-body">
            Zero-alloc IP + Apache 2.0 trust + 6-tool Unity Workbench +{' '}
            <span className="text-bathala-teal-bright font-semibold">66% lower hosting cost</span> at 1,000–2,000 CCU.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
