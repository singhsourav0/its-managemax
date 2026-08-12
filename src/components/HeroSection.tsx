import React, { useState } from 'react';
import { PageType } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import { 
  GraduationCap, 
  ShoppingBag, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Play, 
  Users,
  PhoneCall
} from 'lucide-react';

interface HeroSectionProps {
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenProductDemo
}) => {
  const [activeHeroTab, setActiveHeroTab] = useState<'education' | 'employee' | 'retail' | 'business'>('education');

  const heroTabs = [
    { id: 'education', name: 'School & Students', icon: GraduationCap, color: 'text-amber-600', desc: 'EduPulse ERP for Schools, Teachers & Students' },
    { id: 'employee', name: 'Employee & HR', icon: Users, color: 'text-indigo-600', desc: 'Workforce OS for Employee Attendance & Payroll' },
    { id: 'retail', name: 'Retail & Stores', icon: ShoppingBag, color: 'text-rose-600', desc: 'LogiTrack Inventory, POS & Multi-Store Stock' },
    { id: 'business', name: 'Small Business Suite', icon: Zap, color: 'text-emerald-600', desc: 'Connect360 WhatsApp Invoicing & Workflows' },
  ];

  return (
    <section id="hero-section" className="relative bg-white text-slate-900 overflow-hidden pt-10 pb-16 border-b border-slate-200">
      {/* Background Subtle Decorative Shapes */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-50/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-emerald-50/60 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Announcement Badge */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-100 shadow-sm text-xs font-medium text-slate-700">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-slate-900 font-bold">ManageMax Solutions Pvt Ltd</span>
            <span className="text-slate-300">•</span>
            <span className="text-indigo-600 font-semibold">Enterprise Management Systems</span>
          </div>
        </div>

        {/* Hero Headline & Subtitle */}
        <div className="text-center max-w-4xl mx-auto space-y-5">
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 leading-tight">
            Comprehensive Management Software for <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-indigo-600 via-emerald-600 to-indigo-700 bg-clip-text text-transparent">
              Schools, Employees, Retail & Small Business
            </span>
          </h1>

          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed font-normal">
            ManageMax Solutions Pvt Ltd provides an all-in-one management platform. We engineer modern software solutions that automate student administration, school operations, employee HR workflows, retail inventory, and small business processes.
          </p>

          {/* Clean Primary Action Buttons */}
          <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
            <button
              id="hero-book-demo-button"
              onClick={() => onNavigate('contact')}
              className="px-7 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm shadow-md shadow-indigo-500/20 transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Book a Free Live Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-contact-sales-button"
              onClick={() => onNavigate('contact')}
              className="px-7 py-3.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-semibold text-sm transition-all cursor-pointer flex items-center gap-2"
            >
              <PhoneCall className="w-4 h-4 text-emerald-600" />
              <span>Contact Sales Team</span>
            </button>
          </div>
        </div>

        {/* Hero Interactive Sector Preview Box */}
        <div className="mt-12 max-w-5xl mx-auto bg-slate-50 rounded-2xl border border-slate-200 p-3 sm:p-5 shadow-xl">
          {/* Sector Tabs Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-slate-200 pb-3">
            {heroTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeHeroTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveHeroTab(tab.id as any)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-left ${
                    isActive
                      ? 'bg-white text-slate-900 border border-slate-200 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/50'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${tab.color}`} />
                  <span className="truncate">{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Cards */}
          <div className="pt-5 px-2 sm:px-4 pb-2">
            {activeHeroTab === 'education' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-600" /> EduPulse School Management Software
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Simplify Daily Administrative & Parent Workflows
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Automate RFID student attendance, digital fee collection receipts, exam report cards, and school bus GPS telemetry with instant automated WhatsApp notifications to parents.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> WhatsApp Attendance Alerts</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Digital Fee Receipts</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Report Card Generator</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Live Bus GPS Tracking</div>
                  </div>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onOpenProductDemo('edupulse')}
                      className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> Test EduPulse ERP Interactive Demo
                    </button>
                  </div>
                </div>

                {/* Simulated Card Preview with Real Image */}
                <div className="bg-white rounded-xl overflow-hidden border border-slate-200 space-y-2 text-xs shadow-sm">
                  <img
                    src={edupulseHero}
                    alt="EduPulse Smart Classroom"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="font-semibold text-slate-800">EduPulse Parent Alert</span>
                      <span className="text-[10px] text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded font-mono font-semibold">LIVE API</span>
                    </div>
                    <div className="p-2 rounded-lg bg-amber-50/70 border border-amber-200 text-slate-800 text-[11px] space-y-0.5">
                      <p className="font-bold text-amber-900">🎓 St. Xavier's International School</p>
                      <p>Dear Mrs. Smith, Alexander (Grade 10-A) scanned in at 08:15 AM.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeHeroTab === 'employee' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-800 text-xs font-semibold">
                    <Users className="w-3.5 h-3.5 text-indigo-600" /> Workforce OS & Employee HR Suite
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    End-to-End Employee & HR Lifecycle Management
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Automate biometric employee attendance, leave approvals, automated salary slip generation, shift scheduling, and performance tracking across enterprise offices and remote branches.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Biometric & Mobile Attendance</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Automated Payroll & Payslips</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Employee Self-Service Portal</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Leave & Expense Approval</div>
                  </div>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onNavigate('products')}
                      className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> Explore Workforce Management Demo
                    </button>
                  </div>
                </div>

                {/* Simulated Card Preview with Real Image */}
                <div className="bg-white rounded-xl overflow-hidden border border-slate-200 space-y-2 text-xs shadow-sm">
                  <img
                    src={techHeroBanner}
                    alt="Workforce OS Dashboard"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="font-semibold text-slate-800">HR Attendance Monitor</span>
                      <span className="text-[10px] text-indigo-700 bg-indigo-50 px-1.5 py-0.5 rounded font-mono font-semibold">PAYROLL READY</span>
                    </div>
                    <div className="p-2 rounded-lg bg-indigo-50/70 border border-indigo-200 text-slate-800 text-[11px] space-y-0.5">
                      <p className="font-bold text-indigo-900">👥 ManageMax HR System</p>
                      <p>Employee #E-402 checked in at HQ. Payslip auto-generated.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeHeroTab === 'retail' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                    <ShoppingBag className="w-3.5 h-3.5 text-rose-600" /> LogiTrack Retail & Store Hub
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Multi-Store Inventory, POS & Supplier Management
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Maintain real-time inventory visibility across retail branches, automate re-order POs, run high-speed offline POS billing, and dispatch live order notifications to buyers.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-600" /> Multi-Store Real-Time Stock</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-600" /> High-Speed Offline POS</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-600" /> Supplier Purchase Orders</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-600" /> WhatsApp Customer Bills</div>
                  </div>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onOpenProductDemo('logitrack')}
                      className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> Test Retail Store Dashboard
                    </button>
                  </div>
                </div>

                {/* Simulated Card Preview with Real Image */}
                <div className="bg-white rounded-xl overflow-hidden border border-slate-200 space-y-2 text-xs shadow-sm">
                  <img
                    src={logitrackHero}
                    alt="Retail Store and Logistics Hub"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="font-semibold text-slate-800">Retail Inventory</span>
                      <span className="text-[10px] text-rose-700 bg-rose-50 px-1.5 py-0.5 rounded font-mono font-semibold">STOCK ALERT</span>
                    </div>
                    <div className="p-2 rounded-lg bg-rose-50/70 border border-rose-200 text-slate-800 text-[11px] space-y-0.5">
                      <p className="font-bold text-rose-900">📦 Outlet #03 Stock Alert</p>
                      <p>Store #03 stock threshold reached. Automated PO generated.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeHeroTab === 'business' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold">
                    <Zap className="w-3.5 h-3.5 text-emerald-600" /> Small Business Automation Suite
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-slate-900">
                    Streamline Invoicing, Client Messages & Daily Workflows
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                    Designed specifically for small and medium enterprises (SMEs) to automate client billing, send payment reminders via WhatsApp API, track leads, and manage business documents.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> WhatsApp Automated Invoicing</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Client CRM & Leads Inbox</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> AI Document & Expense OCR</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Payment Link Automation</div>
                  </div>
                  <div className="pt-2 flex items-center gap-3">
                    <button
                      onClick={() => onNavigate('whatsapp')}
                      className="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Play className="w-3.5 h-3.5 fill-white" /> Try Small Business Automation
                    </button>
                  </div>
                </div>

                {/* Simulated Card Preview with Real Image */}
                <div className="bg-white rounded-xl overflow-hidden border border-slate-200 space-y-2 text-xs shadow-sm">
                  <img
                    src={connect360Hero}
                    alt="Small Business Messaging Hub"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-100 pb-1.5">
                      <span className="font-semibold text-slate-800">SME Invoice Bot</span>
                      <span className="text-[10px] text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded font-mono font-semibold">PAID #902</span>
                    </div>
                    <div className="p-2 rounded-lg bg-emerald-50/70 border border-emerald-200 text-slate-800 text-[11px] space-y-0.5">
                      <p className="font-bold text-emerald-900">⚡ Automated Invoice Dispatch</p>
                      <p>Invoice #902 sent via WhatsApp API. Payment confirmed.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Global Impact Metrics Ticker */}
        <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {COMPANY_INFO.stats.map((stat, idx) => (
            <div key={idx} className="bg-white rounded-xl p-4 border border-slate-200 text-center shadow-sm">
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-600">
                {stat.value}
              </div>
              <div className="text-xs text-slate-600 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
