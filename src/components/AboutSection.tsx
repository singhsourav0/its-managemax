import React from 'react';
import { COMPANY_INFO } from '../data/mockData';
import { PageType } from '../types';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { 
  Globe, 
  Zap, 
  Server, 
  Lock
} from 'lucide-react';

interface AboutSectionProps {
  onNavigate: (page: PageType) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  return (
    <section id="about-company-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Top Hero Banner */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            About ManageMax Solutions Pvt Ltd
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Engineered to Streamline. <br /> Built for Enterprise Scale.
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            ManageMax Solutions Pvt Ltd is a global software solutions and Software-as-a-Service (SaaS) provider dedicated to simplifying complex operational workflows for educational institutions, healthcare providers, retail networks, and growing enterprises.
          </p>
        </div>

        {/* High Quality Office Showcase Banner */}
        <div className="rounded-3xl overflow-hidden border border-slate-200 shadow-lg relative h-72 sm:h-96 w-full">
          <img
            src={techHeroBanner}
            alt="ManageMax Global Innovation Office"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex items-end p-6 sm:p-8">
            <div className="text-white space-y-1">
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block">Corporate Headquarters</span>
              <h3 className="text-xl sm:text-2xl font-extrabold">Where Innovation Meets Enterprise Software Engineering</h3>
              <p className="text-slate-300 text-xs sm:text-sm">Over 150+ engineers, product managers, and cloud architects working across 4 global hubs.</p>
            </div>
          </div>
        </div>

        {/* Global Impact Numbers */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm text-center space-y-1">
              <span className="text-3xl sm:text-4xl font-extrabold text-indigo-600 block">
                {stat.value}
              </span>
              <span className="text-xs text-slate-600 font-medium block">
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        {/* Mission & Engineering Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="p-3 w-fit rounded-xl bg-indigo-50 border border-indigo-200">
              <Zap className="w-6 h-6 text-indigo-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Streamlined Workflows</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              We eradicate administrative bottlenecks. Our EduPulse School ERP and CareMatrix Health OS automate routine data entry, attendance tracking, and billing queues so staff focus on human care and education.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200">
              <Server className="w-6 h-6 text-emerald-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">Official Meta WhatsApp API</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              As a Meta verified tech partner, ManageMax Solutions Pvt Ltd integrates instant WhatsApp notification triggers into every software module, achieving 98% open rates for parent alerts, doctor tokens, and order tracking.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
            <div className="p-3 w-fit rounded-xl bg-purple-50 border border-purple-200">
              <Lock className="w-6 h-6 text-purple-600" />
            </div>
            <h3 className="text-xl font-bold text-slate-900">HIPAA & ISO Compliance</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Security is non-negotiable. Our databases are encrypted at rest and in transit, audited for ISO 27001 compliance, and engineered for HIPAA patient data privacy.
            </p>
          </div>
        </div>

        {/* Global Offices Section */}
        <div className="bg-white rounded-2xl border border-slate-200 p-8 space-y-6 shadow-sm">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-indigo-600 uppercase">Worldwide Technical Presence</span>
            <h3 className="text-2xl font-bold text-slate-900">Global Development & Support Hubs</h3>
            <p className="text-xs text-slate-600">
              Our engineering teams operate round-the-clock across key global innovation hubs to provide 24/7 dedicated system administration and SLA support.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {COMPANY_INFO.offices.map((office, idx) => (
              <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <div className="flex items-center gap-2">
                  <Globe className="w-4 h-4 text-indigo-600" />
                  <span className="font-bold text-slate-900 text-sm">{office.city}</span>
                </div>
                <p className="text-xs text-slate-600">{office.address}</p>
                <div className="pt-2 border-t border-slate-200 text-[11px] text-slate-500 space-y-0.5 font-mono">
                  <div>Tel: {office.phone}</div>
                  <div>Email: {office.email}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center space-y-4 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
          <h3 className="text-2xl font-bold text-slate-900">Partner with ManageMax Solutions Today</h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-xl mx-auto">
            Speak directly with our technical leads to evaluate custom software architecture or deploy our enterprise SaaS products.
          </p>
          <div className="flex justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('contact')}
              className="px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
            >
              Contact Solutions Team
            </button>
            <button
              onClick={() => onNavigate('careers')}
              className="px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors cursor-pointer border border-slate-200"
            >
              Explore Open Careers
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
