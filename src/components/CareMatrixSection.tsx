import React, { useState } from 'react';
import { PageType } from '../types';
import {
  Stethoscope,
  MessageSquare,
  Sparkles,
  PhoneCall,
  Activity,
  Clock,
  HeartPulse,
  Pill
} from 'lucide-react';

interface CareMatrixSectionProps {
  onNavigate: (page: PageType) => void;
}

export const CareMatrixSection: React.FC<CareMatrixSectionProps> = ({ onNavigate }) => {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is CareMatrix Health OS HIPAA and ISO 27001 compliant?',
      a: 'Yes. CareMatrix Health OS enforces strict role-based data encryption at rest (AES-256) and in transit (TLS 1.3), automated audit trails, and HIPAA compliance for patient Electronic Health Records (EHR).'
    },
    {
      q: 'Can OPD patients receive queue token updates on WhatsApp?',
      a: 'Yes! When a patient registers at the front desk or online, CareMatrix dispatches an automated WhatsApp token alert with live queue position updates.'
    },
    {
      q: 'Does CareMatrix support multi-branch hospital chains and diagnostic labs?',
      a: 'CareMatrix features multi-tenant architecture allowing central management of doctors, OPD queues, IPD beds, ICU rosters, pharmacy inventories, and diagnostic labs across sites.'
    },
    {
      q: 'How does digital prescription and pharmacy billing sync work?',
      a: 'When a doctor writes e-prescriptions on tablet or desktop, the prescription routes directly to the pharmacy queue and lab diagnostic desk with real-time stock verification.'
    }
  ];

  return (
    <div id="carematrix-product-page" className="bg-white text-[#0B1221] min-h-screen pb-20">
      <section className="relative bg-white py-12 sm:py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-200 overflow-hidden">
        <div className="absolute inset-0 mm-grid-bg pointer-events-none opacity-60" />
        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
            <button onClick={() => onNavigate('home')} className="hover:text-[#0B1221] cursor-pointer">
              Home
            </button>
            <span>/</span>
            <button onClick={() => onNavigate('products')} className="hover:text-[#0B1221] cursor-pointer">
              Products
            </button>
            <span>/</span>
            <span className="text-[#F94D1E] font-semibold">CareMatrix Health OS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E] text-xs font-semibold">
                <Stethoscope className="w-4 h-4" />
                <span>CareMatrix Health OS · HIPAA &amp; ISO 27001 Ready</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
                Healthcare OS, OPD Queue &amp; Electronic Health Records
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                CareMatrix Health OS unifies OPD queue WhatsApp tokens, ICD-10 electronic prescriptions, IPD bed management, diagnostic lab reporting, and pharmacy billing.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => document.getElementById('carematrix-demo-sandbox')?.scrollIntoView({ behavior: 'smooth' })}
                  className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>View Live Hospital Dashboard</span>
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0B1221] font-semibold text-xs border border-slate-300 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-[#F94D1E]" />
                  <span>Request Hospital RFP</span>
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">180+</span>
                  <span className="text-slate-500 text-[11px]">Hospitals &amp; Clinics</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#F94D1E] block">3.5M+</span>
                  <span className="text-slate-500 text-[11px]">EHR Patient Files</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-600 block">45 min</span>
                  <span className="text-slate-500 text-[11px]">OPD Wait Saved</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">HIPAA</span>
                  <span className="text-slate-500 text-[11px]">100% Compliant</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 mm-hero-frame-shadow space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-bold text-[#0B1221]">CareMatrix OPD Live Monitor</span>
                <span className="text-[10px] text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 font-semibold">
                  Online
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-500 block uppercase font-bold">Active OPD Patients Today</span>
                    <span className="text-xl font-extrabold text-[#0B1221]">
                      412 Patients <span className="text-xs text-emerald-600 font-medium">(Cardiology)</span>
                    </span>
                  </div>
                  <HeartPulse className="w-8 h-8 text-[#F94D1E]" />
                </div>

                <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#0B1221] font-semibold flex items-center gap-1.5">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                      Live WhatsApp Doctor Token
                    </span>
                    <span className="text-[10px] text-emerald-700 font-bold bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded">
                      Sent
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-mono bg-white p-2.5 rounded-lg border border-slate-200">
                    &ldquo;Hello Robert, your Cardiology OPD Token is #18. Doctor is currently consulting Token #15. Est. time: 10:45 AM.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
              Clinical Workflow Engine
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1221]">Key Modules of CareMatrix Health OS</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E]">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">OPD Queue &amp; Smart Tokens</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated token generation, waiting room displays, consultation timers, and instant WhatsApp queue updates.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0B1221]">
                <Activity className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Electronic Health Records (EHR)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ICD-10 coded e-prescriptions, lab history timeline, allergy warnings, vitals tracking, and clinical notes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <Pill className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">IPD Beds &amp; Pharmacy Billing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bed occupancy matrix, OT scheduling, nursing charts, batch expiry alerts, and integrated TPA claim workflows.
              </p>
            </div>
          </div>
        </section>

        <section id="carematrix-demo-sandbox" className="bg-[#0B1221] text-white rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex justify-between items-center border-b border-white/10 pb-4">
            <div>
              <span className="text-[#F94D1E] text-xs font-bold uppercase tracking-wider block">
                Clinical Telemetry Snapshot
              </span>
              <h3 className="text-2xl font-extrabold">CareMatrix Clinical Dashboard</h3>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block uppercase">OPD Tokens Today</span>
              <span className="text-xl font-bold text-white mt-1 block">412</span>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block uppercase">IPD Bed Occupancy</span>
              <span className="text-xl font-bold text-[#F94D1E] mt-1 block">84 / 100 Beds</span>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block uppercase">Lab Reports Ready</span>
              <span className="text-xl font-bold text-emerald-400 mt-1 block">128 Files</span>
            </div>
            <div className="bg-white/5 p-4 rounded-xl border border-white/10">
              <span className="text-[10px] text-slate-400 block uppercase">Pharmacy Billing</span>
              <span className="text-xl font-bold text-white mt-1 block">$12,850</span>
            </div>
          </div>
        </section>

        <section className="space-y-4 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-[#0B1221]">Frequently Asked Questions</h2>
          <div className="space-y-2.5">
            {faqs.map((f, i) => (
              <div key={i} className="bg-[#F8FAFC] rounded-xl border border-slate-200 overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                  className="w-full p-4 text-left font-bold text-[#0B1221] text-sm flex items-center justify-between cursor-pointer"
                >
                  <span>{f.q}</span>
                  <span className="text-[#F94D1E] font-mono">{expandedFaq === i ? '−' : '+'}</span>
                </button>
                {expandedFaq === i && (
                  <p className="px-4 pb-4 text-xs text-slate-600 leading-relaxed">{f.a}</p>
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="bg-[#0B1221] text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Upgrade Your Hospital Management System</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Schedule a 1-on-1 discovery session with our Healthcare Systems Architect.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] font-semibold text-xs text-white transition-colors cursor-pointer"
          >
            Request Hospital RFP &amp; Demo
          </button>
        </section>
      </div>
    </div>
  );
};
