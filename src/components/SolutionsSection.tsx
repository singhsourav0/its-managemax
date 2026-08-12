import React, { useState } from 'react';
import { PageType } from '../types';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { 
  GraduationCap, 
  Stethoscope, 
  ShoppingBag, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Layers, 
  BarChart3, 
  PhoneCall
} from 'lucide-react';

interface SolutionsSectionProps {
  onNavigate: (page: PageType) => void;
  defaultSector?: string;
}

export const SolutionsSection: React.FC<SolutionsSectionProps> = ({
  onNavigate,
  defaultSector = 'Education'
}) => {
  const [activeSector, setActiveSector] = useState<string>(defaultSector);

  const sectors = [
    {
      id: 'Education',
      name: 'Education & K-12 Schools',
      icon: GraduationCap,
      color: 'text-amber-700',
      bg: 'bg-amber-50',
      border: 'border-amber-200',
      badge: 'EduPulse ERP',
      tagline: 'Complete School, Student & Parent Operations Management',
      overview: 'ManageMax Solutions provides a unified School ERP that eliminates administrative friction, automates parent communication via WhatsApp, tracks student attendance, and manages fee collections seamlessly.',
      keyModules: [
        { title: 'Student & Staff Database', desc: 'Centralized digital student profiles, RFID attendance tracking, and teacher schedule assignment.' },
        { title: 'Digital Fee Gateways & Receipts', desc: 'Automated fee ledger calculation, online payment links, and instant WhatsApp receipts.' },
        { title: 'Exam & Report Card Generator', desc: 'Custom grading matrices (CBSE, ICSE, IB) with digital report card generation.' },
        { title: 'Bus GPS & Safety Telemetry', desc: 'Real-time school bus tracking with parent notifications upon pickup and drop-off.' }
      ],
      diagram: {
        step1: 'RFID Student Swipe / Teacher Entry',
        step2: 'ManageMax Cloud ERP Auto-Processing',
        step3: 'WhatsApp Instant Alert to Parents (0.3s)'
      },
      stats: [
        { label: 'Fee Collection Delay', value: '-68%' },
        { label: 'Parent Engagement', value: '94%' },
        { label: 'Daily Admin Time Saved', value: '4+ Hours' }
      ]
    },
    {
      id: 'Healthcare',
      name: 'Healthcare & Clinics',
      icon: Stethoscope,
      color: 'text-rose-700',
      bg: 'bg-rose-50',
      border: 'border-rose-200',
      badge: 'CareMatrix OS',
      tagline: 'Clinical Workflows, Patient EHR & Pharmacy Management',
      overview: 'Transform hospital and clinic workflows with digitized Electronic Health Records (EHR), intelligent OPD token queues, e-prescriptions, and automated patient appointment reminders.',
      keyModules: [
        { title: 'Smart OPD Token Queue', desc: 'Live digital token displays in waiting rooms with automatic WhatsApp token status updates.' },
        { title: 'Cloud Electronic Health Records (EHR)', desc: 'ICD-10 coded patient health histories, digital prescription creation, and lab reports.' },
        { title: 'Pharmacy & Diagnostic Billing', desc: 'Barcoded medicine inventory sync, automated lab result processing, and invoice generation.' },
        { title: 'IPD & Bed Allocation', desc: 'Real-time bed occupancy tracking, nursing notes, and discharge summary clearing.' }
      ],
      diagram: {
        step1: 'OPD Desk Token Generation',
        step2: 'Doctor Consultation & e-Prescription',
        step3: 'Automated Pharmacy & Lab Sync'
      },
      stats: [
        { label: 'Queue Wait Time Cut', value: '55%' },
        { label: 'Patient No-Show Drop', value: '42%' },
        { label: 'Billing Accuracy', value: '99.9%' }
      ]
    },
    {
      id: 'Retail',
      name: 'Retail & Store Logistics',
      icon: ShoppingBag,
      color: 'text-indigo-700',
      bg: 'bg-indigo-50',
      border: 'border-indigo-200',
      badge: 'LogiTrack 360',
      tagline: 'Multi-Store Inventory, High-Speed POS & Supply Chain',
      overview: 'Maintain real-time inventory synchronization across physical stores and warehouses, run high-speed offline POS billing, and dispatch live order delivery tracking to customers.',
      keyModules: [
        { title: 'Multi-Store Inventory Sync', desc: 'Centralized stock management with automated low-stock re-order purchase orders.' },
        { title: 'Offline-First POS Billing', desc: 'Lightning-fast checkout counters that process sales offline and auto-sync when online.' },
        { title: 'Supplier & PO Management', desc: 'Automated vendor purchase orders, GRN verification, and invoice matching.' },
        { title: 'Delivery Fleet GPS Dispatch', desc: 'Vehicle route optimization with WhatsApp tracking links sent to buyers.' }
      ],
      diagram: {
        step1: 'Store POS Sale / Web Order',
        step2: 'Real-time Inventory Ledger Sync',
        step3: 'Automated Vendor PO & Buyer Tracking'
      },
      stats: [
        { label: 'Stockout Reduction', value: '75%' },
        { label: 'Billing Speed Improvement', value: '3x' },
        { label: 'Delivery Dispatch Time', value: '-40%' }
      ]
    },
    {
      id: 'SME',
      name: 'SMEs & Business Automation',
      icon: Zap,
      color: 'text-emerald-700',
      bg: 'bg-emerald-50',
      border: 'border-emerald-200',
      badge: 'Connect360 Suite',
      tagline: 'Workforce HR, Automated Invoicing & Meta WhatsApp API',
      overview: 'Tailored for growing small and medium businesses to automate employee attendance, generate client invoices, automate lead management, and run WhatsApp customer communications.',
      keyModules: [
        { title: 'Employee HR & Attendance', desc: 'Mobile selfie/GPS biometric attendance, leave approvals, and automated payslips.' },
        { title: 'WhatsApp Invoicing & Payment Links', desc: 'Dispatch PDF invoices with click-to-pay UPI/credit links directly on WhatsApp.' },
        { title: 'AI Document OCR Parser', desc: 'Extract bill details, receipts, and vendor POs automatically with high AI accuracy.' },
        { title: 'Lead Management & CRM', desc: 'Centralized multi-agent inbox for sales leads and customer support inquiries.' }
      ],
      diagram: {
        step1: 'Invoice Generation / Attendance Swipe',
        step2: 'AI Validation & Compliance Check',
        step3: 'WhatsApp Dispatch & Payslip Sync'
      },
      stats: [
        { label: 'Payment Collection Speed', value: '2x Faster' },
        { label: 'Manual Data Entry Cut', value: '85%' },
        { label: 'Customer Inquiry Response', value: '< 1 min' }
      ]
    }
  ];

  const currentSectorObj = sectors.find(s => s.id === activeSector) || sectors[0];
  const IconComponent = currentSectorObj.icon;

  const getSectorImage = (id: string) => {
    switch (id) {
      case 'Education': return edupulseHero;
      case 'Healthcare': return carematrixHero;
      case 'Retail': return logitrackHero;
      case 'SME': return connect360Hero;
      default: return techHeroBanner;
    }
  };

  return (
    <section id="solutions-industry-page" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Industry Solutions Architecture
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            Tailored Management Platforms for Every Industry
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            ManageMax Solutions Pvt Ltd configures modular software suites that address the specific operational and regulatory needs of your sector.
          </p>
        </div>

        {/* Sector Navigation Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 bg-white p-2.5 rounded-2xl border border-slate-200 max-w-4xl mx-auto shadow-sm">
          {sectors.map((sector) => {
            const TabIcon = sector.icon;
            const isActive = activeSector === sector.id;

            return (
              <button
                key={sector.id}
                onClick={() => setActiveSector(sector.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <TabIcon className={`w-4 h-4 ${isActive ? 'text-white' : sector.color}`} />
                <span>{sector.name}</span>
              </button>
            );
          })}
        </div>

        {/* Active Industry Solution Overview */}
        <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 shadow-md space-y-8">
          
          {/* Solution Photo Banner */}
          <div className="relative h-64 sm:h-80 w-full overflow-hidden bg-slate-100">
            <img
              src={getSectorImage(currentSectorObj.id)}
              alt={currentSectorObj.name}
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/30 to-transparent flex items-end p-6 sm:p-8">
              <div className="text-white space-y-2">
                <span className="text-amber-400 text-xs font-bold uppercase tracking-wider bg-slate-900/60 backdrop-blur-sm px-2.5 py-1 rounded">
                  {currentSectorObj.badge} Enterprise Architecture
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold">{currentSectorObj.name}</h3>
                <p className="text-slate-200 text-xs sm:text-sm font-medium">{currentSectorObj.tagline}</p>
              </div>
            </div>
          </div>

          <div className="p-6 sm:p-10 pt-0 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            
            {/* Left Content Column */}
            <div className="lg:col-span-2 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${currentSectorObj.bg} border ${currentSectorObj.border} flex items-center justify-center`}>
                    <IconComponent className={`w-5 h-5 ${currentSectorObj.color}`} />
                  </div>
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border ${currentSectorObj.border} ${currentSectorObj.bg} ${currentSectorObj.color}`}>
                      {currentSectorObj.badge}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                      {currentSectorObj.name}
                    </h3>
                  </div>
                </div>

                <p className="text-sm font-semibold text-indigo-600">
                  {currentSectorObj.tagline}
                </p>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {currentSectorObj.overview}
                </p>
              </div>

              {/* Key Feature Modules */}
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Core Management Modules Included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {currentSectorObj.keyModules.map((mod, idx) => (
                    <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1.5">
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className={`w-4 h-4 ${currentSectorObj.color} shrink-0`} />
                        <h5 className="text-xs font-bold text-slate-900">{mod.title}</h5>
                      </div>
                      <p className="text-[11px] text-slate-600 leading-normal pl-6">
                        {mod.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Action */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Request {currentSectorObj.name} Demo</span>
                </button>

                <button
                  onClick={() => onNavigate('products')}
                  className="px-5 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-bold text-xs transition-all cursor-pointer flex items-center gap-2"
                >
                  <span>Explore Software Products</span>
                  <ArrowRight className="w-4 h-4 text-indigo-600" />
                </button>
              </div>
            </div>

            {/* Right Visual Architecture & Metrics Diagram */}
            <div className="space-y-6">
              
              {/* Architecture Workflow Card */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-indigo-600" />
                    <span className="text-xs font-bold text-slate-900">System Data Flow</span>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono font-semibold">
                    REAL-TIME SYNC
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1 shadow-sm">
                    <span className="text-[10px] font-bold text-indigo-600 uppercase">1. Data Capture & Input</span>
                    <p className="text-slate-800 text-[11px] font-medium">{currentSectorObj.diagram.step1}</p>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
                  </div>

                  <div className="p-3 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-1 shadow-sm">
                    <span className="text-[10px] font-bold text-indigo-800 uppercase">2. Core Platform Engine</span>
                    <p className="text-slate-800 text-[11px] font-medium">{currentSectorObj.diagram.step2}</p>
                  </div>

                  <div className="flex justify-center">
                    <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
                  </div>

                  <div className="p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1 shadow-sm">
                    <span className="text-[10px] font-bold text-emerald-800 uppercase">3. Automated Output & Alert</span>
                    <p className="text-slate-800 text-[11px] font-medium">{currentSectorObj.diagram.step3}</p>
                  </div>
                </div>
              </div>

              {/* Proven Impact Metrics */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-200 space-y-3 shadow-sm">
                <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                  <BarChart3 className="w-4 h-4 text-amber-600" />
                  <span className="text-xs font-bold text-slate-900">Verified Impact Metrics</span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  {currentSectorObj.stats.map((st, i) => (
                    <div key={i} className="p-2 rounded-lg bg-white border border-slate-200 space-y-1 shadow-sm">
                      <span className="text-base font-extrabold text-indigo-600 block">{st.value}</span>
                      <span className="text-[10px] text-slate-500 block leading-tight">{st.label}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
