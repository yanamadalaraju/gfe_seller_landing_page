import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CTA_HIGHLIGHTS } from '../constants';
import { Reveal } from './animations';
import { scrollToContact } from '../utils/scroll';

export function CTASection() {
  return (
    <section className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-accent-600 px-6 py-16 text-center shadow-2xl shadow-brand-600/30 sm:px-12 lg:py-20">
            {/* Decorative elements */}
            <div className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-[0.08]" />
            <div className="pointer-events-none absolute -left-10 -top-10 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -right-10 h-56 w-56 rounded-full bg-accent-300/20 blur-3xl" />

            {/* Floating sparkles */}
            <motion.div
              animate={{ y: [0, -12, 0], opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute left-8 top-10 h-3 w-3 rounded-full bg-white/40"
            />
            <motion.div
              animate={{ y: [0, 10, 0], opacity: [0.4, 0.8, 0.4] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              className="pointer-events-none absolute right-12 bottom-12 h-4 w-4 rounded-full bg-white/30"
            />

            <div className="relative">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl"
              >
                Start selling to the world today
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mx-auto mt-4 max-w-xl text-base text-white/80 sm:text-lg"
              >
                Join 250,000+ sellers using TradeBridge to reach verified global
                buyers. Your first export order could be one click away.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
              >
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-7 py-3.5 text-sm font-semibold text-brand-700 shadow-lg transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Become a Seller
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
                <button
                  type="button"
                  onClick={scrollToContact}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-7 py-3.5 text-sm font-semibold text-white ring-1 ring-white/20 backdrop-blur transition-all duration-300 hover:bg-white/20"
                >
                  Talk to Sales
                </button>
              </motion.div>

              {/* Highlights */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
              >
                {CTA_HIGHLIGHTS.map((h) => (
                  <span key={h.id} className="flex items-center gap-1.5 text-sm text-white/80">
                    <h.icon className="h-4 w-4 text-white" />
                    {h.text}
                  </span>
                ))}
              </motion.div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
