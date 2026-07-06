import { motion } from 'framer-motion';
import { Check, Star, ArrowRight, Users, FileText, PackageCheck, Headphones, BadgeCheck } from 'lucide-react';
import { PRICING_PLANS, type PricingPlan } from '../constants';
import { SectionHeading } from './SectionHeading';
import { StaggerGroup, StaggerItem, fadeUp } from './animations';
import { scrollToContact } from '../utils/scroll';

export function PricingPlans() {
  return (
    <section id="pricing" className="section-py relative overflow-hidden bg-slate-50/70">
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-40" />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Membership Plans"
          title="Choose the plan that"
          highlight="fits your ambition"
          description="From your first international order to enterprise-scale export operations, there is a TradeBridge plan for every stage of growth."
        />

        <StaggerGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PRICING_PLANS.map((plan) => (
            <StaggerItem key={plan.id} variants={fadeUp}>
              <PricingCard plan={plan} />
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-10 text-center text-sm text-slate-500">
          All plans include a 14-day free trial. No credit card required. Cancel anytime.
        </p>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Pricing card                                                        */
/* ------------------------------------------------------------------ */
function PricingCard({ plan }: { plan: PricingPlan }) {
  const isRecommended = plan.recommended;

  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className={`relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300 ${
        isRecommended
          ? 'bg-slate-900 shadow-2xl shadow-brand-900/20 ring-2 ring-brand-500 lg:scale-[1.03]'
          : 'bg-white shadow-card ring-1 ring-slate-200/70 hover:ring-brand-200'
      }`}
    >
      {/* Recommended badge */}
      {isRecommended && (
        <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-brand-600 to-accent-500 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
            <Star className="h-3.5 w-3.5 fill-white" />
            Recommended
          </span>
        </div>
      )}

      {/* Header */}
      <div className="mb-5">
        <div className="flex items-center justify-between">
          <h3
            className={`font-display text-xl font-bold ${
              isRecommended ? 'text-white' : 'text-slate-900'
            }`}
          >
            {plan.name}
          </h3>
          {plan.verified && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                isRecommended
                  ? 'bg-brand-500/20 text-brand-200'
                  : 'bg-brand-50 text-brand-700 ring-1 ring-brand-100'
              }`}
            >
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          )}
        </div>
        <p className={`mt-1 text-sm ${isRecommended ? 'text-slate-300' : 'text-slate-500'}`}>
          {plan.tagline}
        </p>
      </div>

      {/* Price */}
      <div className="mb-6 flex items-baseline gap-1">
        <span className={`text-4xl font-bold font-display ${isRecommended ? 'text-white' : 'text-slate-900'}`}>
          ${plan.price}
        </span>
        <span className={`text-sm font-medium ${isRecommended ? 'text-slate-400' : 'text-slate-500'}`}>
          {plan.period}
        </span>
      </div>

      {/* Features list */}
      <ul className="mb-7 space-y-3.5">
        <FeatureRow icon={Users} label="Buyer Leads" value={plan.buyerLeads} dark={isRecommended} />
        <FeatureRow icon={FileText} label="RFQs" value={plan.rfqs} dark={isRecommended} />
        <FeatureRow icon={PackageCheck} label="Shipment Data" value={plan.shipmentData} dark={isRecommended} />
        <FeatureRow icon={Headphones} label="Support" value={plan.support} dark={isRecommended} />
        <FeatureRow
          icon={BadgeCheck}
          label="Verified Badge"
          value={plan.verified ? 'Included' : 'Not included'}
          dark={isRecommended}
          dimmed={!plan.verified}
        />
      </ul>

      {/* CTA */}
      <div className="mt-auto">
        <button
          type="button"
          onClick={scrollToContact}
          className={`inline-flex w-full items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5 ${
            isRecommended
              ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/30 hover:shadow-xl hover:shadow-brand-500/40'
              : 'bg-brand-600 text-white shadow-lg shadow-brand-600/20 hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-600/25'
          }`}
        >
          {plan.ctaLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </motion.article>
  );
}

/* ------------------------------------------------------------------ */
/*  Feature row                                                         */
/* ------------------------------------------------------------------ */
function FeatureRow({
  icon: Icon,
  label,
  value,
  dark,
  dimmed = false,
}: {
  icon: typeof Check;
  label: string;
  value: string;
  dark: boolean;
  dimmed?: boolean;
}) {
  return (
    <li className="flex items-center gap-3">
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
          dark ? 'bg-white/10 text-brand-200' : 'bg-brand-50 text-brand-600'
        }`}
      >
        <Icon className="h-4 w-4" />
      </span>
      <span className={`text-sm font-medium ${dark ? 'text-slate-300' : 'text-slate-600'}`}>
        {label}
      </span>
      <span
        className={`ml-auto text-sm font-semibold ${
          dimmed
            ? dark
              ? 'text-slate-500'
              : 'text-slate-400'
            : dark
              ? 'text-white'
              : 'text-slate-900'
        }`}
      >
        {value}
      </span>
    </li>
  );
}
