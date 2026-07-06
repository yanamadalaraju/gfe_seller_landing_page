import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { SectionHeading } from './SectionHeading';
import { StaggerGroup, StaggerItem, fadeUp } from './animations';
import { scrollToContact } from '../utils/scroll';

export function CategoriesSection() {
  return (
    <section
      id="categories"
      className="section-py relative overflow-hidden bg-slate-50/70"
    >
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Trade Categories"
          title="Sell across every"
          highlight="major category"
          description="From industrial machinery to consumer goods, TradeBridge connects sellers and buyers across the full spectrum of global trade."
        />

        <StaggerGroup className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CATEGORIES.map((category) => (
            <StaggerItem key={category.id} variants={fadeUp}>
              <motion.button
                type="button"
                onClick={scrollToContact}
                whileHover={{ y: -6 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="card-premium group block h-full p-6 hover:ring-brand-200"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-accent-50 text-brand-600 ring-1 ring-brand-100 transition-all duration-300 group-hover:from-brand-600 group-hover:to-accent-500 group-hover:text-white group-hover:ring-transparent">
                    <category.icon className="h-6 w-6" />
                  </span>
                  <ArrowUpRight className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:text-brand-600 group-hover:rotate-45" />
                </div>
                <h3 className="mt-5 font-display text-base font-bold text-slate-900">
                  {category.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">{category.count}</p>
              </motion.button>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
