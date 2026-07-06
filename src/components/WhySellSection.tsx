import { motion } from 'framer-motion';
import { WHY_SELL_FEATURES } from '../constants';
import { SectionHeading } from './SectionHeading';
import { StaggerGroup, StaggerItem, fadeUp, fadeLeft, fadeRight } from './animations';

export function WhySellSection() {
  return (
    <section id="why-sell" className="section-py relative overflow-hidden bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Sell on TradeBridge"
          title="Everything you need to"
          highlight="sell globally"
          description="From verified buyer leads to shipment intelligence, we give you the tools, data, and support to win cross-border deals."
        />

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_SELL_FEATURES.map((feature, i) => (
            <StaggerItem
              key={feature.id}
              variants={i % 3 === 0 ? fadeLeft : i % 3 === 2 ? fadeRight : fadeUp}
            >
              <motion.article
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="card-premium group h-full p-7 hover:shadow-glow hover:ring-brand-200"
              >
                <span className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-accent-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:from-brand-600 group-hover:to-accent-500 group-hover:text-white group-hover:ring-transparent">
                  <feature.icon className="h-6 w-6" />
                </span>
                <h3 className="font-display text-lg font-bold text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {feature.description}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
