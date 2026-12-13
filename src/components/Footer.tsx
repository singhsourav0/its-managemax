import React from 'react';
import { PageType } from '../types';
import { pageToPath } from '../routes';
import { COMPANY_INFO } from '../data/mockData';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { ManageMaxLogo } from './ManageMaxLogo';
import {
  ArrowRight,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Instagram
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="main-footer" className="mm-cv-auto relative overflow-hidden bg-[#0B1221] text-white">
      {/* Background image layer */}
      <img
        src={techHeroBanner}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none select-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(11,18,33,0.62) 0%, rgba(11,18,33,0.78) 55%, rgba(11,18,33,0.95) 100%)',
        }}
      />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#F94D1E]/60 to-transparent" />

      {/* Full-alignment max-w-7xl container with tight vertical spacing */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-2">
        {/* Top CTA strip */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-5 pb-7 border-b border-white/15">
          <div className="max-w-xl">
            <span className="text-[#F94D1E] text-xs font-semibold uppercase tracking-widest block mb-1.5">
              Ready to Accelerate Your Operations?
            </span>
            <h3 className="text-2xl sm:text-3xl font-medium text-white leading-[1.18] tracking-[-0.03em]">
              Let&apos;s Engineer a Solution Scaled to Your Goals
            </h3>
            <p className="text-slate-300 text-sm mt-1.5 leading-relaxed">
              Education ERP, Textiles, AI Camera Vision, or WhatsApp API — our architects are ready.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-full bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-sm transition-colors cursor-pointer inline-flex items-center gap-2 group"
            >
              <span>Schedule Free Demo</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-sm border border-white/20 transition-colors cursor-pointer"
            >
              Contact Sales
            </button>
          </div>
        </div>

        {/* Balanced 4-Column Grid — fills width cleanly with zero dead space */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-8 border-b border-white/10 text-sm">
          {/* Col 1 — Brand & Social */}
          <div className="col-span-2 md:col-span-1 space-y-4">
            <button
              onClick={() => onNavigate('home')}
              className="inline-flex items-center bg-white px-3 py-1.5 rounded-xl cursor-pointer focus:outline-none"
              aria-label="ManageMax Home"
            >
              <ManageMaxLogo size="sm" />
            </button>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-xs">
              Engineering AI systems, domain ERPs, and WhatsApp automation built for real operations.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                {
                  Icon: Linkedin,
                  label: 'ManageMax on LinkedIn',
                  href: 'https://www.linkedin.com/company/manage-max',
                },
                {
                  Icon: Instagram,
                  label: 'ManageMax on Instagram',
                  href: 'https://www.instagram.com/the_managemax/',
                },
                {
                  Icon: Mail,
                  label: 'Email ManageMax',
                  href: 'mailto:info@managemax.in',
                },
              ].map(({ Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-[#F94D1E] border border-white/15 flex items-center justify-center text-slate-200 hover:text-white transition-colors cursor-pointer"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Platform */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Platform</h4>
            <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
              {[
                { label: 'EduPulse School ERP', page: 'edupulse' as PageType },
                { label: 'TexFlow Textile ERP', page: 'products' as PageType },
                { label: 'VisionGuard AI Camera', page: 'solutions-sme' as PageType },
                { label: 'BriefMind AI Reports', page: 'workflowautomate' as PageType },
                { label: 'Connect360 WhatsApp API', page: 'connect360' as PageType },
              ].map(({ label, page }) => (
                <li key={label}>
                  <a
                    href={pageToPath(page)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onNavigate(page);
                      }
                    }}
                    className="hover:text-[#F94D1E] transition-colors text-left cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Company */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Company</h4>
            <ul className="space-y-2 text-slate-300 text-xs sm:text-sm">
              {[
                { label: 'About ManageMax', page: 'about' as PageType },
                { label: 'Services', page: 'services' as PageType },
                { label: 'Solutions', page: 'solutions' as PageType },
                { label: 'Achievements', page: 'portfolio' as PageType },
                { label: 'Careers', page: 'careers' as PageType },
              ].map(({ label, page }) => (
                <li key={label}>
                  <a
                    href={pageToPath(page)}
                    onClick={(e) => {
                      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                        e.preventDefault();
                        onNavigate(page);
                      }
                    }}
                    className="hover:text-[#F94D1E] transition-colors text-left cursor-pointer"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Contact */}
          <div className="col-span-2 md:col-span-1 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest">Contact</h4>
            <div className="space-y-2.5 text-slate-300 text-xs sm:text-sm">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#F94D1E] shrink-0" />
                <span>{COMPANY_INFO.offices[0].address}</span>
              </div>
              <a href={`tel:${COMPANY_INFO.offices[0].phone}`} className="flex items-center gap-2.5 hover:text-[#F94D1E] transition-colors">
                <Phone className="w-4 h-4 text-[#F94D1E] shrink-0" />
                <span>{COMPANY_INFO.offices[0].phone}</span>
              </a>
              <a href={`mailto:${COMPANY_INFO.offices[0].email}`} className="flex items-center gap-2.5 hover:text-[#F94D1E] transition-colors">
                <Mail className="w-4 h-4 text-[#F94D1E] shrink-0" />
                <span>{COMPANY_INFO.offices[0].email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-4 pb-1 text-xs text-slate-400">
          <span>© {new Date().getFullYear()} ManageMax Solutions Pvt Ltd. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
              Privacy Policy
            </button>
            <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">
              Terms
            </button>
          </div>
        </div>
      </div>

      {/* Giant company name at bottom-most */}
      <div className="relative z-10 w-full overflow-hidden select-none pb-2">
        <p
          className="text-center font-black uppercase leading-none whitespace-nowrap"
          style={{
            fontSize: 'clamp(3.5rem, 14vw, 13rem)',
            background: 'linear-gradient(180deg, rgba(255,255,255,0.13) 0%, rgba(249,77,30,0.08) 100%)',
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
