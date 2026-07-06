import type { LucideIcon } from 'lucide-react';
import {
  Globe2,
  Users,
  PackageCheck,
  ShieldCheck,
  TrendingUp,
  FileText,
  Headphones,
  BadgeCheck,
  Search,
  FileSpreadsheet,
  Handshake,
  Rocket,
  Ship,
  BarChart3,
  Target,
  Zap,
  Award,
  LineChart,
  MessageSquare,
  Mail,
  Building2,
  Factory,
  ShoppingCart,
  Truck,
  Boxes,
  Wheat,
  Cpu,
  Pill,
  Shirt,
  Dumbbell,
  Sparkles,
} from 'lucide-react';

/* ------------------------------------------------------------------ */
/*  Navigation                                                          */
/* ------------------------------------------------------------------ */
export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Why Sell', href: '#why-sell' },
  { label: 'Journey', href: '#journey' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Compare', href: '#compare' },
  { label: 'Categories', href: '#categories' },
  { label: 'FAQ', href: '#faq' },
];

/* ------------------------------------------------------------------ */
/*  Trust / Logos                                                       */
/* ------------------------------------------------------------------ */
export interface TrustLogo {
  name: string;
  icon: LucideIcon;
}

export const TRUST_LOGOS: TrustLogo[] = [
  { name: 'GlobalTrade', icon: Globe2 },
  { name: 'ExportHub', icon: Ship },
  { name: 'MarketPro', icon: BarChart3 },
  { name: 'TradeNet', icon: Building2 },
  { name: 'WorldShip', icon: Truck },
  { name: 'BizConnect', icon: Handshake },
];

/* ------------------------------------------------------------------ */
/*  Why Sell                                                            */
/* ------------------------------------------------------------------ */
export interface WhySellFeature {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const WHY_SELL_FEATURES: WhySellFeature[] = [
  {
    id: 'global-reach',
    icon: Globe2,
    title: 'Reach 190+ Countries',
    description:
      'Put your products in front of verified importers, distributors, and wholesalers across every major market.',
  },
  {
    id: 'verified-buyers',
    icon: ShieldCheck,
    title: 'Verified Buyer Leads',
    description:
      'Every lead is screened for intent and authority so you spend time closing deals, not chasing dead ends.',
  },
  {
    id: 'real-rfqs',
    icon: FileText,
    title: 'Real-Time RFQs',
    description:
      'Respond to live buying requests within minutes and stay ahead of competitors still stuck in email threads.',
  },
  {
    id: 'shipment-intel',
    icon: PackageCheck,
    title: 'Shipment Intelligence',
    description:
      'See who is buying what, from where, and at what volume — then position your offer to win.',
  },
  {
    id: 'growth-insights',
    icon: TrendingUp,
    title: 'Growth Analytics',
    description:
      'Track profile views, lead conversion, and response rates with a dashboard built for exporters.',
  },
  {
    id: 'dedicated-support',
    icon: Headphones,
    title: 'Dedicated Trade Advisor',
    description:
      'Get a named advisor who understands your category and helps you close your first cross-border deal.',
  },
];

/* ------------------------------------------------------------------ */
/*  Seller Journey                                                      */
/* ------------------------------------------------------------------ */
export interface JourneyStep {
  id: string;
  step: number;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const JOURNEY_STEPS: JourneyStep[] = [
  {
    id: 'register',
    step: 1,
    icon: Search,
    title: 'Create Your Seller Profile',
    description:
      'Sign up in minutes, list your products with rich media, and verify your business to build buyer trust.',
  },
  {
    id: 'match',
    step: 2,
    icon: Target,
    title: 'Get Matched with Buyers',
    description:
      'Our AI engine matches your catalog to active buyers and delivers qualified leads straight to your inbox.',
  },
  {
    id: 'respond',
    step: 3,
    icon: MessageSquare,
    title: 'Respond to RFQs',
    description:
      'Reply to real-time requests for quotation, negotiate terms, and send quotes with one click.',
  },
  {
    id: 'ship',
    step: 4,
    icon: Ship,
    title: 'Fulfill & Ship Globally',
    description:
      'Access logistics partners, generate trade documents, and track shipments from factory to destination port.',
  },
  {
    id: 'grow',
    step: 5,
    icon: Rocket,
    title: 'Scale Your Export Business',
    description:
      'Use shipment data and analytics to expand into new markets and multiply your recurring export revenue.',
  },
];

/* ------------------------------------------------------------------ */
/*  Benefits                                                            */
/* ------------------------------------------------------------------ */
export interface Benefit {
  id: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const BENEFITS: Benefit[] = [
  {
    id: 'leads',
    icon: Users,
    title: 'Qualified Buyer Leads',
    description: 'Receive high-intent leads filtered by category, region, and order size.',
  },
  {
    id: 'rfqs',
    icon: FileSpreadsheet,
    title: 'Unlimited RFQ Responses',
    description: 'Never miss an opportunity — respond to as many RFQs as your plan allows.',
  },
  {
    id: 'data',
    icon: LineChart,
    title: 'Shipment Data Access',
    description: 'Unlock import-export records to identify active buyers and market trends.',
  },
  {
    id: 'badge',
    icon: BadgeCheck,
    title: 'Verified Seller Badge',
    description: 'Stand out with a trust badge that signals credibility to every buyer.',
  },
  {
    id: 'support',
    icon: Headphones,
    title: 'Priority Support',
    description: 'Get faster responses from a team that knows cross-border trade inside out.',
  },
  {
    id: 'analytics',
    icon: BarChart3,
    title: 'Performance Analytics',
    description: 'Measure profile views, quote conversion, and revenue with live dashboards.',
  },
];

/* ------------------------------------------------------------------ */
/*  Pricing Plans - Updated with Correct Prices                        */
/* ------------------------------------------------------------------ */
export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  tagline: string;
  buyerLeads: string;
  rfqs: string;
  shipmentData: string;
  support: string;
  verified: boolean;
  recommended: boolean;
  ctaLabel: string;
  accent: string;
}

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    price: 0,
    period: '',
    tagline: 'Best entry plan for beginners exploring global trade',
    buyerLeads: '5 / month',
    rfqs: '5 / month',
    shipmentData: 'Basic',
    support: 'Standard',
    verified: false,
    recommended: false,
    ctaLabel: 'Get a Callback',
    accent: 'slate',
  },
  {
    id: 'launch',
    name: 'Launch',
    price: 40000,
    period: '/year',
    tagline: 'Launch your export-import business with guided setup',
    buyerLeads: '10 / month',
    rfqs: '5 / month',
    shipmentData: 'Standard',
    support: 'Standard',
    verified: false,
    recommended: false,
    ctaLabel: 'Get a Callback',
    accent: 'slate',
  },
  {
    id: 'accelerator',
    name: 'Accelerator',
    price: 150000,
    period: '/year',
    tagline: 'Accelerate exports with buyer access and trade support',
    buyerLeads: '15 / month',
    rfqs: '25 / month',
    shipmentData: 'Advanced',
    support: 'Standard',
    verified: true,
    recommended: true,
    ctaLabel: 'Get a Callback',
    accent: 'brand',
  },
  {
    id: 'gsp',
    name: 'GSP',
    price: 200000,
    period: '/year',
    tagline: 'End-to-end support for your first global shipments',
    buyerLeads: '25 / month',
    rfqs: '25 / month',
    shipmentData: 'Premium',
    support: 'Premium Expert',
    verified: true,
    recommended: false,
    ctaLabel: 'Get a Callback',
    accent: 'slate',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: 400000,
    period: '/year',
    tagline: 'Global brand expansion with full trade execution',
    buyerLeads: '20 / month',
    rfqs: '50 / month',
    shipmentData: 'Premium',
    support: 'Premium Expert',
    verified: true,
    recommended: false,
    ctaLabel: 'Get a Callback',
    accent: 'slate',
  },
  {
    id: 'elite',
    name: 'Elite',
    price: 799999,
    period: '/year',
    tagline: 'Private growth partnership with dedicated team',
    buyerLeads: '50 / month',
    rfqs: 'Custom',
    shipmentData: 'Premium + API',
    support: 'Premium Expert + Dedicated Team',
    verified: true,
    recommended: false,
    ctaLabel: 'Get a Callback',
    accent: 'slate',
  },
];

/* ------------------------------------------------------------------ */
/*  Comparison Table - Updated with Correct Values                    */
/* ------------------------------------------------------------------ */
export interface ComparisonRow {
  feature: string;
  starter: string | boolean;
  launch: string | boolean;
  accelerator: string | boolean;
  gsp: string | boolean;
  growth: string | boolean;
  elite: string | boolean;
}

export const COMPARISON_ROWS: ComparisonRow[] = [
  { 
    feature: 'Price (per year)', 
    starter: 'Free', 
    launch: '₹40,000', 
    accelerator: '₹150,000', 
    gsp: '₹200,000', 
    growth: '₹400,000', 
    elite: '₹799,999' 
  },
  { 
    feature: 'Product Listings', 
    starter: '5', 
    launch: '10', 
    accelerator: '25', 
    gsp: '100', 
    growth: '50', 
    elite: 'Custom' 
  },
  { 
    feature: 'Service Listings', 
    starter: '1', 
    launch: '2', 
    accelerator: '4', 
    gsp: '4', 
    growth: '4', 
    elite: 'Custom' 
  },
  { 
    feature: 'Buyer Leads', 
    starter: '5', 
    launch: '10', 
    accelerator: '15', 
    gsp: '25', 
    growth: '20', 
    elite: '50' 
  },
  { 
    feature: 'RFQs', 
    starter: '5', 
    launch: '5', 
    accelerator: '25', 
    gsp: '25', 
    growth: '50', 
    elite: 'Custom' 
  },
  { 
    feature: 'Shipment Data', 
    starter: '5', 
    launch: '10', 
    accelerator: '15', 
    gsp: '25', 
    growth: '20', 
    elite: '50' 
  },
  { 
    feature: 'TradePulse Insights', 
    starter: 'Basic', 
    launch: '25', 
    accelerator: '50', 
    gsp: '200', 
    growth: '100', 
    elite: '500' 
  },
  { 
    feature: 'LMS Access', 
    starter: 'Beginner', 
    launch: 'Advanced', 
    accelerator: 'Advanced', 
    gsp: 'Advanced', 
    growth: 'Advanced', 
    elite: 'Advanced' 
  },
  { 
    feature: 'Verified Badge', 
    starter: false, 
    launch: false, 
    accelerator: true, 
    gsp: true, 
    growth: true, 
    elite: true 
  },
  { 
    feature: 'Support Level', 
    starter: 'Standard', 
    launch: 'Standard', 
    accelerator: 'Standard', 
    gsp: 'Premium Expert', 
    growth: 'Premium Expert', 
    elite: 'Premium Expert' 
  },
  { 
    feature: 'Live Chat', 
    starter: 'Enabled', 
    launch: 'Enabled', 
    accelerator: 'Enabled', 
    gsp: 'Enabled', 
    growth: 'Enabled', 
    elite: 'Enabled' 
  },
  { 
    feature: 'Execution Support', 
    starter: false, 
    launch: false, 
    accelerator: false, 
    gsp: true, 
    growth: false, 
    elite: true 
  },
  { 
    feature: 'Dedicated Team', 
    starter: false, 
    launch: false, 
    accelerator: false, 
    gsp: false, 
    growth: false, 
    elite: true 
  },
];

export const COMPARISON_PLAN_IDS = ['starter', 'launch', 'accelerator', 'gsp', 'growth', 'elite'] as const;

/* ------------------------------------------------------------------ */
/*  Categories                                                          */
/* ------------------------------------------------------------------ */
export interface Category {
  id: string;
  name: string;
  icon: LucideIcon;
  count: string;
}

export const CATEGORIES: Category[] = [
  { id: 'industrial', name: 'Industrial & Machinery', icon: Factory, count: '12,400+ suppliers' },
  { id: 'electronics', name: 'Electronics & Tech', icon: Cpu, count: '9,800+ suppliers' },
  { id: 'apparel', name: 'Apparel & Textiles', icon: Shirt, count: '15,200+ suppliers' },
  { id: 'agriculture', name: 'Agriculture & Food', icon: Wheat, count: '7,600+ suppliers' },
  { id: 'pharma', name: 'Pharma & Healthcare', icon: Pill, count: '4,300+ suppliers' },
  { id: 'logistics', name: 'Logistics & Packaging', icon: Boxes, count: '6,100+ suppliers' },
  { id: 'construction', name: 'Construction & Materials', icon: Building2, count: '8,900+ suppliers' },
  { id: 'consumer', name: 'Consumer Goods', icon: ShoppingCart, count: '11,500+ suppliers' },
];

/* ------------------------------------------------------------------ */
/*  Statistics                                                          */
/* ------------------------------------------------------------------ */
export interface Stat {
  id: string;
  label: string;
  value: number;
  suffix: string;
  icon: LucideIcon;
}

export const STATS: Stat[] = [
  { id: 'sellers', label: 'Seller Network', value: 250000, suffix: '+', icon: Users },
  { id: 'countries', label: 'Countries', value: 190, suffix: '+', icon: Globe2 },
  { id: 'leads', label: 'Buyer Leads', value: 4800000, suffix: '+', icon: Target },
  { id: 'enquiries', label: 'Trade Enquiries', value: 1200000, suffix: '+', icon: MessageSquare },
];

/* ------------------------------------------------------------------ */
/*  Testimonials                                                        */
/* ------------------------------------------------------------------ */
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Aisha Patel',
    role: 'Founder',
    company: 'Patel Textiles',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    quote:
      'Within three months of joining TradeBridge, we closed our first six-figure export order to Germany. The verified leads are genuinely high quality.',
    rating: 5,
  },
  {
    id: 't2',
    name: 'Marcus Chen',
    role: 'Export Director',
    company: 'Chen Industrial Co.',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    quote:
      'The shipment intelligence feature is a game changer. We can see exactly who is importing our category and reach out before competitors even know there is demand.',
    rating: 5,
  },
  {
    id: 't3',
    name: 'Sofia Ramirez',
    role: 'CEO',
    company: 'Andes Organics',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    quote:
      'Our trade advisor helped us navigate documentation and logistics for our first shipment to Japan. It felt like having an export department on day one.',
    rating: 5,
  },
  {
    id: 't4',
    name: 'David Okafor',
    role: 'Managing Director',
    company: 'Lagos Trade Hub',
    avatar: 'https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    quote:
      'We went from zero international sales to exporting to 14 countries in under a year. The RFQ flow keeps our pipeline full every single week.',
    rating: 5,
  },
  {
    id: 't5',
    name: 'Yuki Tanaka',
    role: 'Procurement Lead',
    company: 'Osaka Components',
    avatar: 'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&fit=crop',
    quote:
      'As a buyer I trust the verified badge. It saves us weeks of due diligence and lets us place orders with confidence on TradeBridge.',
    rating: 5,
  },
];

/* ------------------------------------------------------------------ */
/*  FAQ                                                                 */
/* ------------------------------------------------------------------ */
export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq1',
    question: 'How does TradeBridge verify buyers?',
    answer:
      'Every buyer is screened through business registration checks, trade history verification, and behavioral analysis on our platform. Only buyers who pass all three layers appear in your lead feed.',
  },
  {
    id: 'faq2',
    question: 'Can I upgrade or downgrade my plan later?',
    answer:
      'Yes. You can change your membership plan at any time from your dashboard. Upgrades take effect immediately, and downgrades apply at the next billing cycle with no penalty.',
  },
  {
    id: 'faq3',
    question: 'What is included in shipment data access?',
    answer:
      'Shipment data includes customs records showing importer names, product categories, volumes, origin and destination ports, and shipment dates. Higher tiers add deeper historical data and API access.',
  },
  {
    id: 'faq4',
    question: 'Do you offer a free trial?',
    answer:
      'Yes. The Starter, Launch, and Accelerator plans include a 14-day free trial with no credit card required. You can explore leads and RFQs before committing to a paid subscription.',
  },
  {
    id: 'faq5',
    question: 'How long does seller verification take?',
    answer:
      'Verification typically takes 1 to 3 business days. Once you submit your business documents, our team reviews them and issues your verified badge so you can start receiving leads.',
  },
  {
    id: 'faq6',
    question: 'Is there a setup fee or long-term contract?',
    answer:
      'No. All plans are billed monthly with no setup fee and no long-term contract. You can cancel anytime and retain access until the end of your current billing period.',
  },
];

/* ------------------------------------------------------------------ */
/*  Footer                                                              */
/* ------------------------------------------------------------------ */
export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: 'Platform',
    links: [
      { label: 'Why Sell', href: '#why-sell' },
      { label: 'Seller Journey', href: '#journey' },
      { label: 'Benefits', href: '#benefits' },
      { label: 'Pricing', href: '#pricing' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Export Guide', href: '#' },
      { label: 'Trade Blog', href: '#' },
      { label: 'Webinars', href: '#' },
      { label: 'Help Center', href: '#faq' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
      { label: 'Contact', href: '#contact' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Cookie Policy', href: '#' },
      { label: 'GDPR', href: '#' },
    ],
  },
];

export const SOCIAL_LINKS: NavItem[] = [
  { label: 'Twitter', href: '#' },
  { label: 'LinkedIn', href: '#' },
  { label: 'Facebook', href: '#' },
  { label: 'YouTube', href: '#' },
];

/* ------------------------------------------------------------------ */
/*  Hero floating icons                                                 */
/* ------------------------------------------------------------------ */
export interface FloatingIcon {
  id: string;
  icon: LucideIcon;
  label: string;
  className: string;
  delay: number;
}

export const FLOATING_ICONS: FloatingIcon[] = [
  { id: 'fi1', icon: Globe2, label: 'Global Reach', className: 'top-8 -left-4', delay: 0 },
  { id: 'fi2', icon: ShieldCheck, label: 'Verified Buyers', className: 'top-1/3 -right-6', delay: 0.5 },
  { id: 'fi3', icon: TrendingUp, label: 'Growth', className: 'bottom-20 -left-6', delay: 1 },
  { id: 'fi4', icon: Zap, label: 'Fast RFQs', className: 'bottom-8 right-2', delay: 1.5 },
];

/* ------------------------------------------------------------------ */
/*  CTA highlights                                                      */
/* ------------------------------------------------------------------ */
export interface CTAHighlight {
  id: string;
  icon: LucideIcon;
  text: string;
}

export const CTA_HIGHLIGHTS: CTAHighlight[] = [
  { id: 'c1', icon: Sparkles, text: '14-day free trial' },
  { id: 'c2', icon: BadgeCheck, text: 'No credit card required' },
  { id: 'c3', icon: Award, text: 'Cancel anytime' },
];

/* Re-export commonly used icons for convenience */
export {
  Mail,
  Sparkles,
  Award,
  Zap,
  LineChart,
  BadgeCheck,
  Headphones,
  Rocket,
  Ship,
  Target,
  Globe2,
  Users,
  ShieldCheck,
  TrendingUp,
  FileText,
  PackageCheck,
  BarChart3,
  MessageSquare,
  Search,
  FileSpreadsheet,
  Handshake,
  Building2,
  Factory,
  ShoppingCart,
  Truck,
  Boxes,
  Wheat,
  Cpu,
  Pill,
  Shirt,
  Dumbbell,
};