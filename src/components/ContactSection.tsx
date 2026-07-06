import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  User,
  Building2,
  Globe2,
  MessageSquare,
  Loader2,
} from 'lucide-react';
import { SectionHeading } from './SectionHeading';
import { Reveal } from './animations';
import baseurl from '../baseurl';

const BUSINESS_TYPES = [
  'Manufacturer',
  'Trading Company',
  'Export Agent',
  'Distributor',
  'Wholesaler',
  'Other',
];

const INTERESTS = [
  'Buyer Leads',
  'RFQs',
  'Shipment Data',
  'Verified Badge',
  'Dedicated Advisor',
];

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    country: '',
    businessType: BUSINESS_TYPES[0],
    interest: INTERESTS[0],
    message: '',
  });

  const handleChange = (field: keyof typeof form, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setError(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      // Using baseurl from Api folder
      const url = `${baseurl}/api/contact`;
      console.log('📤 Sending request to:', url);
      console.log('📦 Form data:', form);
      console.log('🌐 Base URL:', baseurl);

      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      console.log('📥 Response status:', response.status);

      // Check if response is JSON
      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.error('❌ Non-JSON response:', text.substring(0, 200));
        throw new Error('Server returned non-JSON response. Please check if the server is running.');
      }

      const data = await response.json();

      if (!response.ok) {
        if (data.errors) {
          const errorMessages = data.errors.map((err: any) => err.msg).join(', ');
          throw new Error(errorMessages);
        }
        throw new Error(data.message || 'Something went wrong');
      }

      // Success
      console.log('✅ Form submitted successfully:', data);
      setSubmitted(true);
      setForm({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        country: '',
        businessType: BUSINESS_TYPES[0],
        interest: INTERESTS[0],
        message: '',
      });
      
      setTimeout(() => setSubmitted(false), 5000);
    } catch (err: any) {
      console.error('❌ Form submission error:', err);
      setError(err.message || 'Failed to submit form. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-py relative overflow-hidden bg-slate-50/70">
      <div className="pointer-events-none absolute inset-0 gradient-mesh opacity-40" />
      <div className="container-px relative mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Get in Touch"
          title="Start your"
          highlight="export journey"
          description="Tell us about your business and our trade advisors will reach out within one business day to help you pick the right plan."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Left: contact info */}
          <Reveal className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl bg-slate-900 p-8 text-white shadow-card">
              <div>
                <h3 className="font-display text-xl font-bold">Contact Information</h3>
                <p className="mt-2 text-sm text-slate-300">
                  Reach out directly or fill the form and we'll get back to you
                  within 24 hours.
                </p>

                <ul className="mt-8 space-y-5">
                  <ContactInfoRow
                    icon={Mail}
                    label="Email"
                    value="info@gfebusiness.org"
                  />
                  <ContactInfoRow
                    icon={Phone}
                    label="Phone"
                    value="+91 9211066888"
                  />
                  <ContactInfoRow
                    icon={MapPin}
                    label="Headquarters"
                    value="403/A Shivalik Complex, Panchvati, Ahmedabad, Gujarat-380006"
                  />
                </ul>
              </div>

              <div className="rounded-xl bg-white/5 p-5 ring-1 ring-white/10">
                <div className="flex items-center gap-2 text-sm font-semibold text-white">
                  <Globe2 className="h-4 w-4 text-brand-300" />
                  Serving sellers in 190+ countries
                </div>
                <p className="mt-1.5 text-xs text-slate-400">
                  Multilingual support available across all time zones.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Right: form */}
          <Reveal className="lg:col-span-8" variants={undefined}>
            <div className="card-premium p-8 sm:p-10">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex min-h-[400px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.1 }}
                      className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50"
                    >
                      <CheckCircle2 className="h-8 w-8 text-emerald-600" />
                    </motion.div>
                    <h3 className="mt-5 font-display text-xl font-bold text-slate-900">
                      Thank you! We've received your request.
                    </h3>
                    <p className="mt-2 max-w-md text-sm text-slate-600">
                      A TradeBridge trade advisor will contact you within one
                      business day to help you get started.
                    </p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                  >
                    {/* Error Message */}
                    {error && (
                      <div className="rounded-xl bg-red-50 p-4 text-sm text-red-600 ring-1 ring-red-200">
                        {error}
                      </div>
                    )}

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        icon={User}
                        label="Full Name"
                        type="text"
                        required
                        placeholder="John Doe"
                        value={form.fullName}
                        onChange={(v) => handleChange('fullName', v)}
                        disabled={loading}
                      />
                      <Field
                        icon={Mail}
                        label="Email Address"
                        type="email"
                        required
                        placeholder="john@company.com"
                        value={form.email}
                        onChange={(v) => handleChange('email', v)}
                        disabled={loading}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        icon={Phone}
                        label="Phone Number"
                        type="tel"
                        required
                        placeholder="+91 9876543210"
                        value={form.phone}
                        onChange={(v) => handleChange('phone', v)}
                        disabled={loading}
                      />
                      <Field
                        icon={Building2}
                        label="Company Name"
                        type="text"
                        placeholder="Acme Exports Ltd."
                        value={form.company}
                        onChange={(v) => handleChange('company', v)}
                        disabled={loading}
                      />
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <Field
                        icon={Globe2}
                        label="Country"
                        type="text"
                        placeholder="India"
                        value={form.country}
                        onChange={(v) => handleChange('country', v)}
                        disabled={loading}
                      />
                      <SelectField
                        label="Business Type"
                        options={BUSINESS_TYPES}
                        value={form.businessType}
                        onChange={(v) => handleChange('businessType', v)}
                        disabled={loading}
                      />
                    </div>

                    <SelectField
                      label="Primary Interest"
                      options={INTERESTS}
                      value={form.interest}
                      onChange={(v) => handleChange('interest', v)}
                      disabled={loading}
                    />

                    <TextAreaField
                      icon={MessageSquare}
                      label="Message"
                      placeholder="Tell us about your products and target markets..."
                      value={form.message}
                      onChange={(v) => handleChange('message', v)}
                      disabled={loading}
                    />

                    <motion.button
                      type="submit"
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      className="btn-primary w-full sm:w-auto disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                      disabled={loading}
                    >
                      {loading ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Request
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </motion.button>

                    <p className="text-xs text-slate-400">
                      By submitting this form you agree to our Privacy Policy and
                      Terms of Service. We'll never share your information.
                    </p>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  Sub-components                                                     */
/* ------------------------------------------------------------------ */
function ContactInfoRow({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Mail;
  label: string;
  value: string;
}) {
  return (
    <li className="flex items-start gap-3.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-brand-300">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <div className="text-xs font-medium uppercase tracking-wide text-slate-400">
          {label}
        </div>
        <div className="mt-0.5 text-sm font-semibold text-white">{value}</div>
      </div>
    </li>
  );
}

function Field({
  icon: Icon,
  label,
  type,
  placeholder,
  value,
  onChange,
  required = false,
  disabled = false,
}: {
  icon: typeof Mail;
  label: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  required?: boolean;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label} {required && <span className="text-brand-600">*</span>}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type={type}
          required={required}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full rounded-xl border-0 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 shadow-soft ring-1 ring-slate-200 transition-all placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-60 disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
}

function SelectField({
  label,
  options,
  value,
  onChange,
  disabled = false,
}: {
  label: string;
  options: string[];
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-xl border-0 bg-slate-50 py-3 pl-4 pr-4 text-sm text-slate-800 shadow-soft ring-1 ring-slate-200 transition-all focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function TextAreaField({
  icon: Icon,
  label,
  placeholder,
  value,
  onChange,
  disabled = false,
}: {
  icon: typeof Mail;
  label: string;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-semibold text-slate-700">
        {label}
      </label>
      <div className="relative">
        <Icon className="pointer-events-none absolute left-3.5 top-4 h-4 w-4 text-slate-400" />
        <textarea
          rows={4}
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          disabled={disabled}
          className="w-full resize-none rounded-xl border-0 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 shadow-soft ring-1 ring-slate-200 transition-all placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-500 disabled:opacity-60 disabled:cursor-not-allowed"
        />
      </div>
    </div>
  );
}