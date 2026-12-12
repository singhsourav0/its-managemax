import React from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { PageType } from '../types';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { Globe, Zap, Server, Lock } from 'lucide-react';

interface AboutSectionProps {
  onNavigate: (page: PageType) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section id="about-company-section" className="py-14 sm:py-16 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
            About ManageMax Solutions Pvt Ltd
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0B1221] tracking-tight">
            Engineered to Streamline. <br /> Built for Enterprise Scale.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            ManageMax Solutions Pvt Ltd builds enterprise SaaS products and custom automation platforms that simplify daily operations for schools, hospitals, retail networks, and growing businesses.
          </p>
        </div>

        <div className="rounded-3xl overflow-hidden border border-slate-200 mm-card-shadow relative h-72 sm:h-96 w-full bg-slate-100">
          <img
            src={techHeroBanner}
            alt="ManageMax Engineering Hub"
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/90 via-[#0B1221]/30 to-transparent flex items-end p-6 sm:p-8">
            <div className="text-white space-y-1">
              <span className="text-[#F94D1E] text-xs font-bold uppercase tracking-wider block">
                Corporate Headquarters
              </span>
              <h3 className="text-xl sm:text-2xl font-extrabold">
                Where Minimalist Craft Meets Enterprise Software Engineering
              </h3>
              <p className="text-slate-300 text-xs sm:text-sm">
                Dedicated product engineers, cloud architects, and solutions specialists powering 250+ organizations.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div key={idx} className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] block">{stat.value}</span>
              <span className="text-xs text-slate-600 font-medium block">{stat.label}</span>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
            <div className="p-3 w-fit rounded-xl bg-[#FFF4F0] border border-[#FED7CA]">
              <Zap className="w-5 h-5 text-[#F94D1E]" />
            </div>
            <h3 className="text-lg font-bold text-[#0B1221]">Streamlined Workflows</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              EduPulse School ERP and CareMatrix Health OS automate attendance tracking, billing queues, and reporting so staff focus on education and care.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
            <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200">
              <Server className="w-5 h-5 text-emerald-600" />
            </div>
            <h3 className="text-lg font-bold text-[#0B1221]">Official Meta WhatsApp API</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              As a Meta verified tech partner, ManageMax integrates instant WhatsApp triggers into every workflow with 98% message open rates.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
            <div className="p-3 w-fit rounded-xl bg-slate-100 border border-slate-200">
              <Lock className="w-5 h-5 text-[#0B1221]" />
            </div>
            <h3 className="text-lg font-bold text-[#0B1221]">HIPAA &amp; ISO Compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Databases are encrypted at rest and in transit, audited for ISO 27001 controls, and engineered for HIPAA patient privacy.
            </p>
          </div>
        </div>

        <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-[#F94D1E] uppercase">Operational Presence</span>
            <h3 className="text-2xl font-bold text-[#0B1221]">Headquarters &amp; Support Desk</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 justify-center">
            {COMPANY_INFO.offices.map((office, idx) => (
              <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-[#F94D1E]" />
                  <span className="font-bold text-[#0B1221] text-sm">{office.city}</span>
                </div>
                <p className="text-xs text-slate-600">{office.address}</p>
                <div className="pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-0.5 font-mono">
                  <div>Tel: {office.phone}</div>
                  <div>Email: {office.email}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center space-y-4 bg-[#0B1221] text-white p-8 rounded-3xl">
          <h3 className="text-2xl font-bold">Partner with ManageMax Solutions Today</h3>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto">
            Speak directly with our technical leads to evaluate custom software architecture or deploy our enterprise SaaS suite.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Contact Solutions Team
            </button>
            <button
              onClick={() => onNavigate('careers')}
              className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs transition-colors cursor-pointer border border-white/15"
            >
              Explore Open Careers
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
