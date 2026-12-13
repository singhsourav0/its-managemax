import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { IndustryDeckSection } from './IndustryDeckSection';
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
  PhoneCall,
  Camera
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

  useEffect(() => {
    setActiveSector(defaultSector);
  }, [defaultSector]);

  const sectors = [
    {
      id: 'Education',
      name: 'Education & Campuses',
      icon: GraduationCap,
      badge: 'EduPulse ERP',
      tagline: 'Complete School, Student & Parent Operations Management',
      overview:
        'ManageMax Solutions provides a unified School ERP that eliminates administrative friction, automates parent communication via WhatsApp, tracks student attendance, and manages fee collections seamlessly.',
      keyModules: [
        { title: 'Student & Staff Database', desc: 'Centralized digital student profiles, RFID attendance tracking, and teacher schedules.' },
        { title: 'Digital Fee Gateways & Receipts', desc: 'Automated fee ledger calculation, online payment links, and instant WhatsApp receipts.' },
        { title: 'Exam & Report Card Generator', desc: 'Custom grading matrices (CBSE, ICSE, IB) with digital report card publishing.' },
        { title: 'Bus GPS & Safety Telemetry', desc: 'Real-time school bus tracking with parent alerts upon pickup and drop-off.' }
      ],
      diagram: {
        step1: 'RFID Student Swipe / Teacher Entry',
        step2: 'ManageMax Cloud ERP Auto-Processing',
        step3: 'WhatsApp Instant Alert to Parents (0.3s)'
      },
      stats: [
        { label: 'Fee Delay Drop', value: '-68%' },
        { label: 'Parent Engagement', value: '94%' },
        { label: 'Admin Time Saved', value: '4+ hrs/d' }
      ]
    },
    {
      id: 'Textiles',
      name: 'Textiles & Mill ERP',
      icon: Layers,
      badge: 'TexFlow ERP',
      tagline: 'Yarn, Looms, Dye-Lots, Cutting & Export Dispatch',
      overview:
        'Built specifically for spinning mills, weaving units, dyeing houses, and garment exporters to eliminate yarn wastage, track dye-lot shade consistency, and automate job-work GST billing.',
      keyModules: [
        { title: 'Yarn & Loom Beam Tracking', desc: 'Live cone inventory, beam allocation, and per-shift loom efficiency analytics.' },
        { title: 'Dyeing Recipe & Shade QC', desc: 'Lab Delta-E batch matching and chemical consumption tracking.' },
        { title: 'Cut-to-Pack Garment Production', desc: 'Order tracking, GSM shrinkage control, and automated piece-rate payroll.' },
        { title: 'Export & Job-Work Challans', desc: 'GST e-invoicing, packing lists, and automated WhatsApp buyer dispatch alerts.' }
      ],
      diagram: {
        step1: 'Yarn Lot Issue & Loom Sensor Data',
        step2: 'TexFlow Batch & Wastage Ledger',
        step3: 'Shade QC Approval & Buyer Dispatch Alert'
      },
      stats: [
        { label: 'Wastage Cut', value: '22%' },
        { label: 'Loom Efficiency', value: '+14%' },
        { label: 'Lot Traceability', value: '100%' }
      ]
    },
    {
      id: 'AI Vision',
      name: 'AI Camera & Report Intelligence',
      icon: Camera,
      badge: 'VisionGuard + BriefMind',
      tagline: 'CCTV Activity Detection, Safety Compliance & AI Summaries',
      overview:
        'Connect existing IP/CCTV cameras and enterprise documents to real-time edge AI. Detect worker activity, PPE compliance, and floor bottlenecks while generating automatic daily executive summaries.',
      keyModules: [
        { title: 'Real-Time Activity Detection', desc: 'Detects posture, restricted zone entry, and equipment proximity at <65ms latency.' },
        { title: 'PPE & Hazard Compliance', desc: 'Instant helmet, vest, and safety triggers dispatched with snapshot proof.' },
        { title: 'Daily AI Report Summaries', desc: 'Compresses 8-hour shift logs and sales data into 4 concise founder takeaways.' },
        { title: 'Multi-Page Document OCR', desc: 'Extracts GST invoices and vendor POs automatically in under 2 seconds.' }
      ],
      diagram: {
        step1: 'RTSP Camera Feed / PDF Upload',
        step2: 'Edge AI Vision & BriefMind Summarizer',
        step3: 'Instant Alert + 8 AM WhatsApp Executive Brief'
      },
      stats: [
        { label: 'Edge Latency', value: '< 65ms' },
        { label: 'Safety Incidents', value: '-41%' },
        { label: 'Reporting Time', value: '-88%' }
      ]
    },
    {
      id: 'Healthcare',
      name: 'Healthcare & Clinics',
      icon: Stethoscope,
      badge: 'CareMatrix OS',
      tagline: 'Clinical Workflows, Patient EHR & Pharmacy Management',
      overview:
        'Transform hospital and clinic workflows with digitized Electronic Health Records (EHR), intelligent OPD token queues, e-prescriptions, and automated patient appointment reminders.',
      keyModules: [
        { title: 'Smart OPD Token Queue', desc: 'Live digital token displays in waiting rooms with automatic WhatsApp queue status updates.' },
        { title: 'Cloud Electronic Health Records (EHR)', desc: 'ICD-10 coded patient histories, digital prescriptions, and diagnostic lab integration.' },
        { title: 'Pharmacy & Diagnostic Billing', desc: 'Barcoded medicine inventory sync, automated lab processing, and instant GST billing.' },
        { title: 'IPD & Bed Allocation', desc: 'Real-time bed occupancy tracking, nursing notes, and discharge summary clearing.' }
      ],
      diagram: {
        step1: 'OPD Desk Token Generation',
        step2: 'Doctor Consultation & e-Prescription',
        step3: 'Automated Pharmacy & Lab Sync'
      },
      stats: [
        { label: 'Queue Wait Cut', value: '55%' },
        { label: 'No-Show Drop', value: '42%' },
        { label: 'Billing Accuracy', value: '99.9%' }
      ]
    },
    {
      id: 'Retail',
      name: 'Retail & Store Logistics',
      icon: ShoppingBag,
      badge: 'LogiTrack 360',
      tagline: 'Multi-Store Inventory, High-Speed POS & Supply Chain',
      overview:
        'Maintain real-time inventory synchronization across physical stores and warehouses, run offline-first POS billing, and dispatch live order tracking to buyers.',
      keyModules: [
        { title: 'Multi-Store Inventory Sync', desc: 'Centralized stock management with automated low-stock re-order purchase orders.' },
        { title: 'Offline-First POS Billing', desc: 'Fast checkout counters that process sales offline and auto-sync when online.' },
        { title: 'Supplier & PO Management', desc: 'Automated vendor purchase orders, GRN verification, and invoice matching.' },
        { title: 'Delivery Fleet GPS Dispatch', desc: 'Vehicle route optimization with WhatsApp tracking links sent to buyers.' }
      ],
      diagram: {
        step1: 'Store POS Sale / Web Order',
        step2: 'Real-time Inventory Ledger Sync',
        step3: 'Automated Vendor PO & Buyer Tracking'
      },
      stats: [
        { label: 'Stockout Cut', value: '75%' },
        { label: 'Billing Speed', value: '3x' },
        { label: 'Dispatch Time', value: '-40%' }
      ]
    },
    {
      id: 'SME',
      name: 'SMEs & Business Automation',
      icon: Zap,
      badge: 'Connect360 Suite',
      tagline: 'Workforce HR, Automated Invoicing & Meta WhatsApp API',
      overview:
        'Tailored for growing businesses to automate employee attendance, generate client invoices, automate lead pipelines, and run WhatsApp customer communications.',
      keyModules: [
        { title: 'Employee HR & Attendance', desc: 'Mobile GPS biometric attendance, leave approvals, and automated payslips.' },
        { title: 'WhatsApp Invoicing & Payment Links', desc: 'Dispatch PDF invoices with click-to-pay UPI/card links directly on WhatsApp.' },
        { title: 'AI Document OCR Parser', desc: 'Extract bill details, receipts, and vendor POs automatically with high accuracy.' },
        { title: 'Lead Management & CRM', desc: 'Centralized multi-agent inbox for sales leads and customer support inquiries.' }
      ],
      diagram: {
        step1: 'Invoice Generation / Attendance Swipe',
        step2: 'AI Validation & Compliance Check',
        step3: 'WhatsApp Dispatch & Payslip Sync'
      },
      stats: [
        { label: 'Collection Speed', value: '2x' },
        { label: 'Manual Entry Cut', value: '85%' },
        { label: 'Response Time', value: '< 1m' }
      ]
    }
  ];

  const currentSectorObj = sectors.find((s) => s.id === activeSector) || sectors[0];
  const IconComponent = currentSectorObj.icon;

  const getSectorImage = (id: string) => {
    switch (id) {
      case 'Education':
        return edupulseHero;
      case 'Healthcare':
        return carematrixHero;
      case 'Retail':
      case 'Textiles':
        return logitrackHero;
      case 'SME':
        return connect360Hero;
      default:
        return techHeroBanner;
    }
  };

  return (
    <div id="solutions-industry-page" className="bg-white text-[#0B1221] min-h-screen">
      {/* 1. 8am-Inspired Rainbow-Fanned Industry Arch Section */}
      <IndustryDeckSection
        onNavigate={onNavigate}
        onSelectSector={(sectorKey) => {
          setActiveSector(sectorKey);
          document.getElementById('sector-architecture-details')?.scrollIntoView({ behavior: 'smooth' });
        }}
        eyebrow="Industry Solutions"
        headline="Solutions that stack the deck in your favor"
        subtitle="Explore 12 production-ready software and AI capabilities spanning Textiles, Education, AI Camera Vision, Report Summaries, Manufacturing, and Logistics."
        ctaLabel="Explore All Solutions"
      />

      {/* 2. Deep-Dive Sector Architecture Selector */}
      <section id="sector-architecture-details" className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-wrap items-center justify-center gap-2 bg-[#F8FAFC] p-2 rounded-2xl border border-slate-200 max-w-5xl mx-auto">
            {sectors.map((sector) => {
              const TabIcon = sector.icon;
              const isActive = activeSector === sector.id;

              return (
                <button
                  key={sector.id}
                  onClick={() => setActiveSector(sector.id)}
                  className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#0B1221] text-white'
                      : 'text-slate-600 hover:text-[#0B1221] hover:bg-white'
                  }`}
                >
                  <TabIcon className={`w-4 h-4 ${isActive ? 'text-[#F94D1E]' : 'text-slate-400'}`} />
                  <span>{sector.name}</span>
                </button>
              );
            })}
          </div>

          <div className="bg-white rounded-3xl overflow-hidden border border-slate-200 mm-card-shadow space-y-8">
            <div className="relative h-56 sm:h-72 w-full overflow-hidden bg-slate-100">
              <img
                src={getSectorImage(currentSectorObj.id)}
                alt={currentSectorObj.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/85 via-[#0B1221]/30 to-transparent flex items-end p-6 sm:p-8">
                <div className="text-white space-y-1.5">
                  <span className="inline-block text-[#F94D1E] text-xs font-bold uppercase tracking-wider bg-white px-2.5 py-0.5 rounded">
                    {currentSectorObj.badge} Architecture
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold">{currentSectorObj.name}</h3>
                  <p className="text-slate-200 text-xs sm:text-sm font-medium">{currentSectorObj.tagline}</p>
                </div>
              </div>
            </div>

            <div className="p-6 sm:p-10 pt-0 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
              <div className="lg:col-span-2 space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#FFF4F0] border border-[#FED7CA] flex items-center justify-center">
                      <IconComponent className="w-5 h-5 text-[#F94D1E]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-[#FED7CA] bg-[#FFF4F0] text-[#F94D1E]">
                        {currentSectorObj.badge}
                      </span>
                      <h3 className="text-2xl font-extrabold text-[#0B1221] mt-1">{currentSectorObj.name}</h3>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-[#F94D1E]">{currentSectorObj.tagline}</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{currentSectorObj.overview}</p>
                </div>

                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Core Management Modules
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {currentSectorObj.keyModules.map((mod, idx) => (
                      <div key={idx} className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-1.5">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#F94D1E] shrink-0" />
                          <h5 className="text-xs font-bold text-[#0B1221]">{mod.title}</h5>
                        </div>
                        <p className="text-[11px] text-slate-600 leading-normal pl-6">{mod.desc}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onNavigate('contact')}
                    className="px-6 py-3 rounded-full bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>Request {currentSectorObj.name} Demo</span>
                  </button>

                  <button
                    onClick={() => onNavigate('products')}
                    className="px-5 py-3 rounded-full bg-white hover:bg-slate-50 text-[#0B1221] border border-slate-300 font-semibold text-xs transition-colors cursor-pointer flex items-center gap-2"
                  >
                    <span>Explore Software Products</span>
                    <ArrowRight className="w-4 h-4 text-[#F94D1E]" />
                  </button>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                    <div className="flex items-center gap-2">
                      <Layers className="w-4 h-4 text-[#F94D1E]" />
                      <span className="text-xs font-bold text-[#0B1221]">System Data Flow</span>
                    </div>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 font-mono font-semibold">
                      REAL-TIME
                    </span>
                  </div>

                  <div className="space-y-3 text-xs">
                    <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1">
                      <span className="text-[10px] font-bold text-[#F94D1E] uppercase">1. Capture &amp; Input</span>
                      <p className="text-[#0B1221] text-[11px] font-medium">{currentSectorObj.diagram.step1}</p>
                    </div>

                    <div className="flex justify-center">
                      <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
                    </div>

                    <div className="p-3 rounded-xl bg-[#FFF4F0] border border-[#FED7CA] space-y-1">
                      <span className="text-[10px] font-bold text-[#F94D1E] uppercase">2. Core Engine</span>
                      <p className="text-[#0B1221] text-[11px] font-medium">{currentSectorObj.diagram.step2}</p>
                    </div>

                    <div className="flex justify-center">
                      <ArrowRight className="w-4 h-4 text-slate-400 rotate-90" />
                    </div>

                    <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                      <span className="text-[10px] font-bold text-emerald-800 uppercase">3. Instant Output</span>
                      <p className="text-[#0B1221] text-[11px] font-medium">{currentSectorObj.diagram.step3}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-[#F8FAFC] rounded-2xl p-5 border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
                    <BarChart3 className="w-4 h-4 text-[#F94D1E]" />
                    <span className="text-xs font-bold text-[#0B1221]">Verified Impact Metrics</span>
                  </div>

                  <div className="grid grid-cols-3 gap-2 text-center">
                    {currentSectorObj.stats.map((st, i) => (
                      <div key={i} className="p-2.5 rounded-xl bg-white border border-slate-200 space-y-1">
                        <span className="text-base font-extrabold text-[#0B1221] block">{st.value}</span>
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
    </div>
  );
};
