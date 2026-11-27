'use client';

import { motion } from 'framer-motion';

const competitors = [
  {
    name: 'SpatialOS (Improbable)',
    funding: '$502M Series B; pivoted to M²; sold MPG ($97M)',
    hosting: 'Elastic cloud bills bankrupted studios (Worlds Adrift, Mavericks)',
    risk: '2019 Unity EULA crisis revoked license keys',
    gtm: 'Abstract middleware without a hit game',
  },
  {
    name: 'Photon Cloud',
    funding: 'Established relay SaaS',
    hosting: 'Metered CCU ($250–$500/mo for 1k–2k CCU)',
    risk: 'Proprietary lock-in',
    gtm: 'SDK first',
  },
  {
    name: 'Our Open-Core Stack',
    funding: 'Bootstrapped; R&D already built',
    hosting: 'Flat-rate commodity VPS ($84/mo DigitalOcean c-4)',
    risk: 'Apache 2.0 + MIT core; no Unity on server',
    gtm: 'Game-first (Echoes of Bathala) -> B2B Workbench',
  },
];

export default function Competition() {
  return (
    <section id="competition" className="relative bg-bathala-navy">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Competitive Reality
          </h2>
          <p className="text-xl text-bathala-light/80">
            Learning From SpatialOS ($502M) & Cloud Relays
          </p>
        </motion.div>

        <div className="overflow-x-auto mb-12">
          <table className="w-full glass">
            <thead>
              <tr className="border-b border-bathala-gold/20">
                <th className="p-4 text-left font-display text-bathala-gold">Dimension</th>
                {competitors.map((comp, i) => (
                  <th
                    key={i}
                    className="p-4 text-left font-display text-bathala-lightGold"
                  >
                    {comp.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-bathala-gold/10">
                <td className="p-4 font-semibold text-bathala-light">Funding / Fate</td>
                {competitors.map((comp, i) => (
                  <td key={i} className="p-4 text-bathala-light/80">
                    {comp.funding}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-bathala-gold/10">
                <td className="p-4 font-semibold text-bathala-light">Hosting Model</td>
                {competitors.map((comp, i) => (
                  <td key={i} className="p-4 text-bathala-light/80">
                    {comp.hosting}
                  </td>
                ))}
              </tr>
              <tr className="border-b border-bathala-gold/10">
                <td className="p-4 font-semibold text-bathala-light">Platform Risk</td>
                {competitors.map((comp, i) => (
                  <td key={i} className="p-4 text-bathala-light/80">
                    {comp.risk}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-semibold text-bathala-light">Go-To-Market</td>
                {competitors.map((comp, i) => (
                  <td key={i} className="p-4 text-bathala-light/80">
                    {comp.gtm}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass p-8 border-l-4 border-bathala-gold text-center"
        >
          <h3 className="font-display text-2xl font-semibold gradient-text mb-4">
            Core MOAT
          </h3>
          <p className="text-bathala-light text-lg leading-relaxed">
            Zero-alloc IP + Apache 2.0 trust + 6-tool Unity Workbench +{' '}
            <strong className="text-bathala-gold">66% lower hosting cost</strong> at
            1,000–2,000 CCU.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
