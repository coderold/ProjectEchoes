'use client';

import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, PieChart } from 'lucide-react';

export default function Financials() {
  return (
    <section id="financials" className="relative bg-bathala-navy">
      <div className="container mx-auto px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold gradient-text mb-4">
            Financial Plan & Unit Economics
          </h2>
          <p className="text-xl text-bathala-light/80">
            Bootstrapped Feasibility & Break-Even
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass overflow-hidden"
          >
            <div className="bg-bathala-gold/10 p-6 border-b border-bathala-gold/20">
              <div className="flex items-center space-x-3">
                <PieChart className="w-6 h-6 text-bathala-gold" />
                <h3 className="font-display text-xl font-semibold text-bathala-lightGold">
                  3-Year Pro-Forma (USD / PHP at ₱58)
                </h3>
              </div>
            </div>
            <div className="p-6">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-bathala-gold/20">
                    <th className="text-left py-3 text-bathala-light">Revenue Stream</th>
                    <th className="text-right py-3 text-bathala-light">Year 1</th>
                    <th className="text-right py-3 text-bathala-light">Year 2</th>
                    <th className="text-right py-3 text-bathala-light">Year 3</th>
                  </tr>
                </thead>
                <tbody className="text-bathala-light/80">
                  <tr className="border-b border-bathala-gold/10">
                    <td className="py-3">B2C Steam</td>
                    <td className="text-right">$38,975</td>
                    <td className="text-right">$94,140</td>
                    <td className="text-right">$159,900</td>
                  </tr>
                  <tr className="border-b border-bathala-gold/10">
                    <td className="py-3">B2B Workbench</td>
                    <td className="text-right">$0</td>
                    <td className="text-right">$15,000</td>
                    <td className="text-right">$42,000</td>
                  </tr>
                  <tr className="border-b border-bathala-gold/10">
                    <td className="py-3">COGS</td>
                    <td className="text-right text-red-400">($13,709)</td>
                    <td className="text-right text-red-400">($32,274)</td>
                    <td className="text-right text-red-400">($54,018)</td>
                  </tr>
                  <tr className="border-b border-bathala-gold/10 font-semibold">
                    <td className="py-3 text-bathala-lightGold">Gross Profit</td>
                    <td className="text-right text-bathala-gold">$25,266</td>
                    <td className="text-right text-bathala-gold">$76,866</td>
                    <td className="text-right text-bathala-gold">$147,882</td>
                  </tr>
                  <tr className="font-semibold">
                    <td className="py-3 text-bathala-lightGold">Net Operating</td>
                    <td className="text-right text-bathala-gold">$16,766</td>
                    <td className="text-right text-bathala-gold">$50,866</td>
                    <td className="text-right text-bathala-gold">$95,882</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="glass p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <DollarSign className="w-8 h-8 text-bathala-gold" />
              <h3 className="font-display text-2xl font-semibold text-bathala-lightGold">
                Unit Health (₱58 = $1)
              </h3>
            </div>
            <div className="space-y-6">
              <div>
                <h4 className="text-bathala-light font-semibold mb-2">Pre-Launch Cash</h4>
                <p className="text-bathala-light/80 text-sm">
                  <strong className="text-bathala-gold">₱20k–₱50k</strong> upfront (Full Yr 1: ₱290k / $5,000 including 12m
                  servers paid from sales).
                </p>
              </div>
              <div>
                <h4 className="text-bathala-light font-semibold mb-2">Price & Margin</h4>
                <p className="text-bathala-light/80 text-sm">
                  $14.99 (₱870) → <strong className="text-bathala-gold">$10.14 (₱588)</strong> net margin / copy.
                </p>
              </div>
              <div>
                <h4 className="text-bathala-light font-semibold mb-2">Break-Even</h4>
                <p className="text-bathala-light/80 text-sm">
                  Just <strong className="text-bathala-gold">494 Steam copies</strong>.
                </p>
              </div>
              <div>
                <h4 className="text-bathala-light font-semibold mb-2">CLV:CAC Ratio</h4>
                <p className="text-bathala-light/80 text-sm">
                  <strong className="text-bathala-gold">&gt; 3.1x</strong>; profitable even at 800 copies (Conservative:
                  +₱80k net).
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="glass p-8 text-center"
        >
          <TrendingUp className="w-12 h-12 text-bathala-gold mx-auto mb-4" />
          <h3 className="font-display text-2xl font-semibold gradient-text mb-4">
            Gross Profit Margin: 65%–73%
          </h3>
          <p className="text-bathala-light/90 max-w-2xl mx-auto">
            Low fixed costs and flat-rate hosting enable high margins even at modest scale,
            with profitability at just 494 copies sold.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
