import { motion } from 'framer-motion';
import { BENEFITS } from '../constants';
import { SectionHeading } from './SectionHeading';
import { StaggerGroup, StaggerItem, fadeLeft, fadeRight } from './animations';

export function BenefitsSection() {
  return (
    <section id="benefits" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: heading + highlight card */}
          <div className="lg:col-span-5">
            <SectionHeading
              align="left"
              eyebrow="Member Benefits"
              title="Built to help you"
              highlight="close more deals"
              description="Your membership unlocks a complete toolkit for cross-border selling — from leads to logistics."
            />

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mt-8 overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-accent-500 p-8 text-white shadow-glow"
            >
              <div className="text-4xl font-bold font-display">4.9/5</div>
              <p className="mt-1 text-sm text-white/80">
                Average seller satisfaction across 12,000+ reviews
              </p>
              <div className="mt-6 space-y-3">
                {[
                  'Verified buyer leads delivered daily',
                  'Real-time RFQ notifications',
                  'Shipment data for 190+ countries',
                  'Dedicated trade advisor on Growth+',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5 text-sm">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/20">
                      <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </span>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right: benefits grid */}
          <div className="lg:col-span-7">
            <StaggerGroup className="grid gap-5 sm:grid-cols-2">
              {BENEFITS.map((benefit, i) => (
                <StaggerItem
                  key={benefit.id}
                  variants={i % 2 === 0 ? fadeLeft : fadeRight}
                >
                  <motion.div
                    whileHover={{ y: -4 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="card-premium group h-full p-6 hover:ring-brand-200"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:bg-brand-600 group-hover:text-white group-hover:ring-transparent">
                        <benefit.icon className="h-5 w-5" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-bold text-slate-900">
                          {benefit.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-600">
                          {benefit.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
