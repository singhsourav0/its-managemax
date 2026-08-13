import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import {
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Twitter,
  Github,
  Youtube
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer id="main-footer" className="relative overflow-hidden bg-slate-950">

      {/* ── Background image layer ── */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${techHeroBanner})` }}
      />
      {/* dark cinematic overlay */}
      <div className="absolute inset-0 bg-slate-950/80" />
      {/* gradient fade: transparent top → solid bottom */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/75 to-slate-950" />
      {/* subtle top separator glow */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      {/* ── Main footer content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-6">

        {/* Top CTA strip */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pb-12 border-b border-white/10">
          <div className="max-w-xl">
            <span className="text-indigo-400 text-xs font-semibold uppercase tracking-widest block mb-2">
              Ready to Accelerate Your Operations?
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Let's Engineer a Solution Scaled<br className="hidden sm:inline" /> to Your Institutional Goals
            </h3>
            <p className="text-slate-400 text-sm mt-2 leading-relaxed">
              School ERP, Healthcare OS, Retail Logistics, or WhatsApp API — our architects are ready.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 transition-all cursor-pointer flex items-center gap-2 group"
            >
              <span>Schedule Free Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-xl bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/15 transition-all cursor-pointer backdrop-blur-sm"
            >
              Contact Sales
            </button>
          </div>
        </div>

        {/* 4-column link grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-white/10">

          {/* Col 1 — Brand */}
          <div className="col-span-2 md:col-span-1 space-y-5">
            <div className="flex items-center gap-2.5">
              <img src="/logo.png" alt="ManageMax Logo" className="h-10 w-auto object-contain" />
            </div>
            <p className="text-slate-400 text-xs leading-relaxed">
              {COMPANY_INFO.shortDesc}
            </p>
            {/* Trust badges */}
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-300 font-medium">
                <ShieldCheck className="w-3 h-3 text-indigo-400" /> Meta Partner
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-300 font-medium">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" /> ISO 27001
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-300 font-medium">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> HIPAA
              </span>
              <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[10px] text-slate-300 font-medium">
                <CheckCircle2 className="w-3 h-3 text-indigo-400" /> SOC2
              </span>
            </div>
            {/* Social icons */}
            <div className="flex items-center gap-3 pt-1">
              {[
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Github, label: 'GitHub' },
                { Icon: Youtube, label: 'YouTube' },
              ].map(({ Icon, label }) => (
                <button
                  key={label}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/5 hover:bg-indigo-600/80 border border-white/10 hover:border-indigo-500/50 flex items-center justify-center text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              ))}
            </div>
          </div>

          {/* Col 2 — Products */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Products</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                { label: 'EduPulse School ERP', page: 'edupulse' as PageType },
                { label: 'CareMatrix Health OS', page: 'carematrix' as PageType },
                { label: 'LogiTrack & Retail 360', page: 'logitrack' as PageType },
                { label: 'Connect360 WhatsApp API', page: 'connect360' as PageType },
                { label: 'WorkflowAutomate SME', page: 'workflowautomate' as PageType },
              ].map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="hover:text-indigo-400 transition-colors text-left cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Services & Company */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Company</h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                { label: 'About ManageMax', page: 'about' as PageType },
                { label: 'Services', page: 'services' as PageType },
                { label: 'Solutions', page: 'solutions' as PageType },
                { label: 'Case Studies', page: 'portfolio' as PageType },
                { label: 'Careers', page: 'careers' as PageType },
                { label: 'WhatsApp Sandbox', page: 'whatsapp' as PageType },
              ].map(({ label, page }) => (
                <li key={label}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="hover:text-indigo-400 transition-colors text-left cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact + Newsletter */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Get in Touch</h4>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.offices[0].address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <a href={`tel:${COMPANY_INFO.offices[0].phone}`} className="hover:text-indigo-400 transition-colors">
                  {COMPANY_INFO.offices[0].phone}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <a href={`mailto:${COMPANY_INFO.offices[0].email}`} className="hover:text-indigo-400 transition-colors">
                  {COMPANY_INFO.offices[0].email}
                </a>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="pt-2">
              <p className="text-[11px] font-semibold text-slate-300 mb-2">Product Release Digest</p>
              {subscribed ? (
                <div className="p-2.5 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>You're subscribed!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="your@email.com"
                    required
                    className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 flex-1 min-w-0"
                  />
                  <button
                    type="submit"
                    className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold px-3 py-2 rounded-lg transition-colors cursor-pointer shrink-0"
                  >
                    Join
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Bottom legal bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 pb-4 text-[11px] text-slate-500">
          <span>© {new Date().getFullYear()} ManageMax Solutions Pvt Ltd. All rights reserved.</span>
          <div className="flex items-center gap-4">
            {['About Company', 'Privacy Policy', 'Terms of Service', 'Careers'].map((item, i) => (
              <button
                key={item}
                onClick={() => onNavigate(i === 0 ? 'about' : i === 3 ? 'careers' : 'contact')}
                className="hover:text-slate-300 transition-colors cursor-pointer"
              >
                {item}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Giant company name ── */}
      <div className="relative z-10 w-full overflow-hidden select-none pb-2 sm:pb-4">
        <p
          className="text-center font-black uppercase leading-none tracking-tighter whitespace-nowrap"
          style={{
            fontSize: 'clamp(3.5rem, 14vw, 13rem)',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.07) 0%, rgba(255,255,255,0.03) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            letterSpacing: '-0.03em',
          }}
        >
          ManageMax
        </p>
      </div>

    </footer>
  );
};
