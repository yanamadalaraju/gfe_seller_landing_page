import { Globe2, Mail, Instagram, Youtube, Twitter, Facebook } from 'lucide-react';
import { FOOTER_COLUMNS } from '../constants';

// Import your logo from assets
import logo from '../assets/GFEPLUSE1.png';

// Social media links with icons
const SOCIAL_LINKS = [
  { 
    label: 'Instagram', 
    href: 'https://www.instagram.com/gfe.business/', 
    icon: Instagram,
    color: 'hover:text-pink-400'
  },
  { 
    label: 'YouTube', 
    href: 'https://www.youtube.com/@gfebusiness', 
    icon: Youtube,
    color: 'hover:text-red-400'
  },
  { 
    label: 'Twitter', 
    href: 'https://x.com/gfebusiness', 
    icon: Twitter,
    color: 'hover:text-blue-400'
  },
  { 
    label: 'Facebook', 
    href: 'https://www.facebook.com/GFEbusiness', 
    icon: Facebook,
    color: 'hover:text-blue-400'
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-900">
      <div className="container-px mx-auto max-w-7xl py-14">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a href="#" className="flex items-center gap-2.5" aria-label="TradeBridge home">
              {/* Logo Image */}
              <img 
                src={logo} 
                alt="GFE Plus Logo" 
                className="h-9 w-auto object-contain"
                onError={(e) => {
                  // Fallback if logo fails to load
                  (e.target as HTMLImageElement).style.display = 'none';
                  const parent = (e.target as HTMLImageElement).parentElement;
                  if (parent) {
                    parent.innerHTML = `
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-accent-500 shadow-lg shadow-brand-600/30">
                        <Globe2 className="h-5 w-5 text-white" />
                      </span>
                    `;
                  }
                }}
              />
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-300">
              The global marketplace connecting verified sellers with buyers in
              190+ countries. Grow your export business with real leads, RFQs,
              and shipment intelligence.
            </p>

            {/* Newsletter */}
            <form
              className="mt-6 flex max-w-sm gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <div className="relative flex-1">
                <Mail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="footer-email"
                  type="email"
                  placeholder="Enter your email"
                  className="w-full rounded-xl border-0 bg-white/10 py-2.5 pl-10 pr-3 text-sm text-white placeholder:text-slate-400 shadow-soft ring-1 ring-white/20 transition-all focus:bg-white/20 focus:outline-none focus:ring-2 focus:ring-brand-500"
                />
              </div>
              <button type="submit" className="px-4 py-2.5 rounded-lg bg-white text-navy-900 font-semibold text-sm transition-all hover:bg-white/90 hover:shadow-lg">
                Subscribe
              </button>
            </form>
          </div>

          {/* Link columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="font-display text-sm font-bold text-white">
                  {col.title}
                </h3>
                <ul className="mt-4 space-y-2.5">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-sm text-slate-300 transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} TradeBridge. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {SOCIAL_LINKS.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className={`flex items-center gap-1.5 text-sm font-medium text-slate-300 transition-colors ${social.color}`}
                >
                  <Icon className="h-4 w-4" />
                  <span className="hidden sm:inline">{social.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}