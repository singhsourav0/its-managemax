import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  Stethoscope, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles, 
  PhoneCall, 
  ShieldCheck, 
  Users, 
  Activity, 
  FileText, 
  Clock, 
  CreditCard, 
  ChevronDown, 
  ChevronUp,
  Download,
  Building,
  HeartPulse,
  Pill
} from 'lucide-react';

interface CareMatrixSectionProps {
  onNavigate: (page: PageType) => void;
}

export const CareMatrixSection: React.FC<CareMatrixSectionProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'benefits' | 'demo' | 'faq'>('overview');
  const [demoModule, setDemoModule] = useState<'opd' | 'ehr' | 'billing' | 'pharmacy'>('opd');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Is CareMatrix Health OS HIPAA and ISO 27001 compliant?',
      a: 'Yes. CareMatrix Health OS enforces strict role-based data encryption at rest (AES-256) and in transit (TLS 1.3), automated audit trails, and HIPAA compliance for patient Electronic Health Records (EHR).'
    },
    {
      q: 'Can OPD patients receive queue token updates on WhatsApp?',
      a: 'Yes! When a patient registers at the front desk or via online booking, CareMatrix dispatches an automated WhatsApp token alert with real-time queue position updates (e.g., "Doctor is currently consulting Token #12. Your Token is #15").'
    },
    {
      q: 'Does CareMatrix support multi-branch hospital chains and diagnostic labs?',
      a: 'CareMatrix features multi-tenant architecture allowing central management of doctors, OPD queues, IPD beds, ICU rosters, pharmacy inventories, and diagnostic labs across multiple clinical sites.'
    },
    {
      q: 'How does digital prescription and pharmacy billing sync work?',
      a: 'When a doctor writes e-prescriptions on their tablet or computer, the prescription automatically routes to the internal hospital pharmacy queue and lab diagnostic desk with real-time stock verification.'
    }
  ];

  return (
    <div id="carematrix-product-page" className="bg-slate-50 text-slate-900 min-h-screen pb-20">
      
      {/* Product Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-rose-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Home</button>
            <span className="text-slate-600">/</span>
            <button onClick={() => onNavigate('products')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Products</button>
            <span className="text-slate-600">/</span>
            <span className="text-rose-400 font-bold">CareMatrix Health OS</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
                <Stethoscope className="w-4 h-4 text-rose-400" />
                <span>CareMatrix Health OS • HIPAA & ISO 27001 Certified</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Healthcare OS, OPD Queue & Electronic Health Records
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                CareMatrix Health OS is an integrated hospital and clinical management system built for hospitals, polyclinics, and diagnostic labs. Automate doctor appointments, OPD queue WhatsApp tokens, ICD-10 electronic prescriptions, IPD bed management, and pharmacy billing.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setActiveTab('demo');
                    document.getElementById('carematrix-demo-sandbox')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs shadow-lg shadow-rose-600/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Launch Live Hospital Demo</span>
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-rose-400" />
                  <span>Request Hospital RFP</span>
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-rose-400 block">180+</span>
                  <span className="text-slate-400 text-[11px]">Hospitals & Clinics</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-rose-400 block">3.5M+</span>
                  <span className="text-slate-400 text-[11px]">EHR Patient Files</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-400 block">45 min</span>
                  <span className="text-slate-400 text-[11px]">OPD Wait Time Saved</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-indigo-400 block">HIPAA</span>
                  <span className="text-slate-400 text-[11px]">100% Compliant</span>
                </div>
              </div>

            </div>

            {/* Right Card */}
            <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span className="text-xs font-bold text-rose-400">CareMatrix OPD Live Monitor</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">Online</span>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Active OPD Patients Today</span>
                    <span className="text-xl font-bold text-white">412 Patients <span className="text-xs text-emerald-400 font-normal">(Dr. Vance Cardiology)</span></span>
                  </div>
                  <HeartPulse className="w-8 h-8 text-rose-400" />
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      Live WhatsApp Doctor Token
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">Sent</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-800">
                    "Hello Robert, Your Cardiology OPD Token is #18. Doctor is currently consulting Token #15. Estimated consult time: 10:45 AM."
                  </p>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content Sections */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        {/* Features */}
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-rose-700 text-xs font-bold uppercase tracking-wider bg-rose-50 border border-rose-200 px-3 py-1 rounded-full">
              Clinical Workflow Engine
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Key Features & Modules of CareMatrix Health OS
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-rose-50 border border-rose-200 text-rose-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">OPD Queue & Smart Tokens</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated token generation, digital waiting room displays, doctor consultation timer, and instant WhatsApp delay updates for patients.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                <Activity className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Electronic Health Records (EHR)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                ICD-10 coded e-prescriptions, lab history timeline, allergy warnings, vitals tracking, and secure doctor voice-to-text consultation notes.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <Pill className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">IPD Beds & Pharmacy Billing</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Bed occupancy matrix, OT scheduling, nursing charts, automated drug batch expiry alerts, and integrated insurance claim processing.
              </p>
            </div>
          </div>
        </section>

        {/* Demo Sandbox */}
        <section id="carematrix-demo-sandbox" className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl border border-slate-800">
          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <span className="text-rose-400 text-xs font-bold uppercase tracking-wider block">Interactive Hospital Simulator</span>
              <h3 className="text-2xl font-extrabold">CareMatrix Clinical Dashboard</h3>
            </div>
          </div>

          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-4 text-xs">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase">OPD Tokens Issued Today</span>
                <span className="text-xl font-bold text-white">412</span>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase">IPD Bed Occupancy</span>
                <span className="text-xl font-bold text-rose-400">84 / 100 Beds</span>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase">Lab Reports Ready</span>
                <span className="text-xl font-bold text-emerald-400">128 Files</span>
              </div>
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-400 block uppercase">Pharmacy Billing Today</span>
                <span className="text-xl font-bold text-amber-400">$12,850</span>
              </div>
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="space-y-6 max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center text-slate-900">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 space-y-2">
                <h4 className="font-bold text-slate-900 text-sm">{f.q}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{f.a}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-3xl font-extrabold">Upgrade Your Hospital Management System Today</h2>
          <p className="text-xs text-slate-300">Schedule a 1-on-1 discovery session with our Lead Healthcare Systems Architect.</p>
          <button onClick={() => onNavigate('contact')} className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-700 font-bold text-xs text-white shadow-md cursor-pointer">
            Request Hospital RFP & Demo
          </button>
        </section>

      </div>
    </div>
  );
};
