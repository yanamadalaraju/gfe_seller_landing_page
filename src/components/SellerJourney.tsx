import { motion } from 'framer-motion';
import { JOURNEY_STEPS } from '../constants';
import { SectionHeading } from './SectionHeading';
import { Reveal, fadeUp } from './animations';

export function SellerJourney() {
  return (
    <section
      id="journey"
      className="section-py relative overflow-hidden bg-slate-50/70"
    >
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-50" />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="The Seller Journey"
          title="From signup to your first"
          highlight="global order"
          description="A clear, five-step path that takes you from listing your products to shipping them across the world."
        />

        <div className="relative mt-16">
          {/* Connecting line (desktop) */}
          <div className="pointer-events-none absolute left-0 right-0 top-8 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent lg:block" />

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-5">
            {JOURNEY_STEPS.map((step, i) => (
              <Reveal key={step.id} variants={fadeUp} delay={i * 0.1}>
                <div className="group relative flex flex-col items-center text-center">
                  {/* Step number circle */}
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 18 }}
                    className="relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl bg-white shadow-card ring-1 ring-slate-200/70 transition-all duration-300 group-hover:bg-gradient-to-br group-hover:from-brand-600 group-hover:to-accent-500 group-hover:ring-transparent"
                  >
                    <step.icon className="h-7 w-7 text-brand-600 transition-colors duration-300 group-hover:text-white" />
                    <span className="absolute -right-2 -top-2 flex h-6 w-6 items-center justify-center rounded-full bg-brand-600 text-xs font-bold text-white shadow-md">
                      {step.step}
                    </span>
                  </motion.div>

                  <h3 className="mt-5 font-display text-base font-bold text-slate-900">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
