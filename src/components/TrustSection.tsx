import { motion } from 'framer-motion';
import { TRUST_LOGOS } from '../constants';

export function TrustSection() {
  return (
    <section className="border-y border-slate-200/70 bg-slate-50/60 py-12" aria-label="Trusted by">
      <div className="container-px mx-auto max-w-7xl">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-8 text-center text-sm font-semibold uppercase tracking-wider text-slate-500"
        >
          Powering global trade for industry leaders
        </motion.p>

        <div className="grid grid-cols-2 items-center gap-x-8 gap-y-6 sm:grid-cols-3 lg:grid-cols-6">
          {TRUST_LOGOS.map((logo, i) => (
            <motion.div
              key={logo.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-center justify-center gap-2 text-slate-400 transition-colors hover:text-slate-600"
            >
              <logo.icon className="h-6 w-6" />
              <span className="font-display text-base font-bold tracking-tight">
                {logo.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
