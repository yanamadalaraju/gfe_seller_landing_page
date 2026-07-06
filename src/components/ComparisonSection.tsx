import { motion } from 'framer-motion';
import { Check, Minus } from 'lucide-react';
import { COMPARISON_ROWS, COMPARISON_PLAN_IDS, PRICING_PLANS } from '../constants';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './animations';

export function ComparisonSection() {
  const plans = PRICING_PLANS;

  return (
    <section id="compare" className="section-py bg-white">
      <div className="container-px mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Plan Comparison"
          title="Compare every plan"
          highlight="side by side"
          description="A detailed breakdown of what is included in each TradeBridge membership tier."
        />

        <Reveal className="mt-14 overflow-x-auto">
          <div className="min-w-[760px]">
            {/* Header row */}
            <div className="grid grid-cols-7 gap-2 border-b-2 border-slate-200 pb-4">
              <div className="flex items-end">
                <span className="text-sm font-semibold uppercase tracking-wider text-slate-400">
                  Features
                </span>
              </div>
              {plans.map((plan) => (
                <div key={plan.id} className="text-center">
                  <div
                    className={`font-display text-base font-bold ${
                      plan.recommended ? 'text-brand-600' : 'text-slate-900'
                    }`}
                  >
                    {plan.name}
                  </div>
                  <div className="mt-1 text-lg font-bold text-slate-900">
                    {plan.price === 0 ? 'Free' : `₹${plan.price.toLocaleString()}`}
                    <span className="text-xs font-medium text-slate-400">
                      {plan.price === 0 ? '' : '/year'}
                    </span>
                  </div>
                  {plan.recommended && (
                    <span className="mt-1.5 inline-block rounded-full bg-brand-50 px-2.5 py-0.5 text-[10px] font-bold text-brand-700 ring-1 ring-brand-100">
                      POPULAR
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Data rows */}
            {COMPARISON_ROWS.map((row, i) => (
              <motion.div
                key={row.feature}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className={`grid grid-cols-7 items-center gap-2 border-b border-slate-100 py-3.5 text-sm transition-colors hover:bg-slate-50/60 ${
                  i % 2 === 0 ? 'bg-transparent' : 'bg-slate-50/30'
                }`}
              >
                <div className="font-medium text-slate-700">{row.feature}</div>
                {COMPARISON_PLAN_IDS.map((planId) => {
                  const value = row[planId];
                  return (
                    <div key={planId} className="text-center">
                      <CellValue value={value} recommended={planId === 'accelerator'} />
                    </div>
                  );
                })}
              </motion.div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Cell value renderer                                                 */
/* ------------------------------------------------------------------ */
function CellValue({ value, recommended }: { value: string | boolean; recommended: boolean }) {
  if (typeof value === 'boolean') {
    return value ? (
      <span
        className={`inline-flex h-6 w-6 items-center justify-center rounded-full ${
          recommended ? 'bg-brand-100 text-brand-700' : 'bg-emerald-50 text-emerald-600'
        }`}
      >
        <Check className="h-4 w-4" />
      </span>
    ) : (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-slate-300">
        <Minus className="h-4 w-4" />
      </span>
    );
  }
  return (
    <span
      className={`text-sm font-medium ${
        recommended ? 'font-bold text-brand-700' : 'text-slate-600'
      }`}
    >
      {value}
    </span>
  );
}