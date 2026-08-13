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
  PhoneCall,
  Sparkles,
  ShieldCheck,
  Activity,
  Layers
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
  const videoRef = React.useRef<HTMLVideoElement>(null);

  React.useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.75;
    }
  }, []);

  const heroTabs = [
    { id: 'education', name: 'School & Students', icon: GraduationCap, color: 'text-amber-600', desc: 'EduPulse ERP for Schools, Teachers & Students' },
    { id: 'employee', name: 'Employee & HR', icon: Users, color: 'text-indigo-600', desc: 'Workforce OS for Employee Attendance & Payroll' },
    { id: 'retail', name: 'Retail & Stores', icon: ShoppingBag, color: 'text-rose-600', desc: 'LogiTrack Inventory, POS & Multi-Store Stock' },
    { id: 'business', name: 'Small Business Suite', icon: Zap, color: 'text-emerald-600', desc: 'Connect360 WhatsApp Invoicing & Workflows' },
  ];

  return (
    <section id="hero-section" className="relative bg-slate-950 text-slate-100 overflow-hidden pt-8 pb-16 border-b border-slate-800">
      {/* Dynamic Background Ambient Light Orbs */}
      <div className="absolute -top-24 left-1/4 w-[500px] h-[500px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/2 right-0 w-[450px] h-[450px] bg-emerald-500/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-purple-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 2-Column Split: Content Left, 16:9 Video Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-4">
          
          {/* Left Column: Hero Content & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Main Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15]">
              Next-Gen Management Systems for <br className="hidden sm:inline" />
              <span className="gradient-text-hero">
                Schools, Healthcare & Enterprises
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-slate-300 text-base sm:text-lg max-w-2xl leading-relaxed font-normal">
              ManageMax Solutions Pvt Ltd engineers turnkey SaaS platforms and custom enterprise software. Automate student administration, hospital operations, retail inventory, and Meta WhatsApp Business API workflows with bank-grade security.
            </p>

            {/* Key Value Bullets */}
            <div className="grid grid-cols-2 gap-3 text-xs sm:text-sm text-slate-300 pt-1 max-w-xl">
              <div className="flex items-center gap-2 font-medium">
                <div className="p-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <GraduationCap className="w-4 h-4" />
                </div>
                <span>EduPulse School ERP</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <div className="p-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-400">
                  <Activity className="w-4 h-4" />
                </div>
                <span>CareMatrix Health OS</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <div className="p-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <ShoppingBag className="w-4 h-4" />
                </div>
                <span>LogiTrack Retail & Stock</span>
              </div>
              <div className="flex items-center gap-2 font-medium">
                <div className="p-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <span>WhatsApp API Engine</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="pt-3 flex items-center gap-2 sm:gap-3">
              <button
                id="hero-book-demo-button"
                onClick={() => onNavigate('contact')}
                className="flex-1 sm:flex-none px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs sm:text-sm shadow-xl shadow-indigo-500/25 transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 group"
              >
                <span>Request Live Demo</span>
                <ArrowRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                id="hero-contact-sales-button"
                onClick={() => onNavigate('products')}
                className="flex-1 sm:flex-none px-3 sm:px-6 py-2.5 sm:py-3.5 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-slate-700/80 font-semibold text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 sm:gap-2 backdrop-blur-md"
              >
                <Layers className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400" />
                <span>Explore All Products</span>
              </button>
            </div>

            {/* Institutional Trust Badges */}
            <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-6 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Meta Verified Partner</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-indigo-400" />
                <span>ISO 27001 Certified</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-purple-400" />
                <span>99.99% Uptime SLA</span>
              </div>
            </div>

          </div>

          {/* Right Column: Ultra-Modern 16:9 Video Frame (Always Looping, Silent) */}
          <div className="lg:col-span-5 w-full self-center lg:-mt-6">
            <div className="relative group">
              
              {/* Outer Glowing Ambient Aura */}
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500/30 via-purple-500/20 to-emerald-500/30 rounded-3xl blur-md opacity-20 group-hover:opacity-40 transition duration-500 pointer-events-none" />

              {/* 16:9 Aspect Ratio Outer Frame */}
              <div className="relative w-full aspect-video rounded-2xl bg-slate-900 p-1 border border-slate-700/80 shadow-2xl overflow-hidden">
                
                {/* Continuous Infinite Looping Silent Video Stream Container */}
                <div className="relative w-full h-full rounded-xl overflow-hidden bg-slate-950">
                  <video
                    ref={videoRef}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onLoadedMetadata={() => {
                      if (videoRef.current) videoRef.current.playbackRate = 0.75;
                    }}
                    className="w-full h-full object-cover pointer-events-none opacity-95 scale-[1.08] group-hover:scale-[1.12] transition-transform duration-700"
                    poster={techHeroBanner}
                  >
                    <source src="/hero.mp4" type="video/mp4" />
                    {/* Fallback image rendering if browser restricts autoplay */}
                    <img 
                      src={techHeroBanner} 
                      alt="ManageMax Company Overview" 
                      className="w-full h-full object-cover" 
                    />
                  </video>

                  {/* Dark Glass Overlay Gradients */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent pointer-events-none" />

                  {/* Bottom Right Animated Icon Only */}
                  <div className="absolute bottom-3 right-3 p-2 rounded-full bg-slate-950/70 backdrop-blur-md border border-slate-800/80 z-10 flex items-center gap-1 pointer-events-none shadow-lg">
                    <div className="w-1 h-3 bg-indigo-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                    <div className="w-1 h-4 bg-emerald-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-1 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>

                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Hero Interactive Sector Preview Box */}
        <div className="mt-14 max-w-5xl mx-auto bg-slate-900/70 backdrop-blur-xl rounded-2xl border border-slate-800 p-3 sm:p-5 shadow-2xl">
          {/* Sector Tabs Bar */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 border-b border-slate-800 pb-3">
            {heroTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeHeroTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveHeroTab(tab.id as any)}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer text-left ${
                    isActive
                      ? 'bg-slate-800 text-white border border-slate-700 shadow-md'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/40'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${tab.color}`} />
                  <span className="truncate">{tab.name}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content Cards */}
          <div className="pt-5 px-2 sm:px-4 pb-2 text-left">
            {activeHeroTab === 'education' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-semibold">
                    <GraduationCap className="w-3.5 h-3.5 text-amber-400" /> EduPulse School Management Software
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Simplify Daily Administrative & Parent Workflows
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Automate RFID student attendance, digital fee collection receipts, exam report cards, and school bus GPS telemetry with instant automated WhatsApp notifications to parents.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> WhatsApp Attendance Alerts</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Digital Fee Receipts</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Report Card Generator</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-400" /> Live Bus GPS Tracking</div>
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
                <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 space-y-2 text-xs shadow-md">
                  <img
                    src={edupulseHero}
                    alt="EduPulse Smart Classroom"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                      <span className="font-semibold text-slate-200">EduPulse Parent Alert</span>
                      <span className="text-[10px] text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded font-mono font-semibold">LIVE API</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] space-y-0.5">
                      <p className="font-bold text-amber-300">🎓 St. Xavier's International School</p>
                      <p>Dear Mrs. Smith, Alexander (Grade 10-A) scanned in at 08:15 AM.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeHeroTab === 'employee' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-semibold">
                    <Users className="w-3.5 h-3.5 text-indigo-400" /> Workforce OS & Employee HR Suite
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    End-to-End Employee & HR Lifecycle Management
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Automate biometric employee attendance, leave approvals, automated salary slip generation, shift scheduling, and performance tracking across enterprise offices and remote branches.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Biometric & Mobile Attendance</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Automated Payroll & Payslips</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Employee Self-Service Portal</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-400" /> Leave & Expense Approval</div>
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
                <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 space-y-2 text-xs shadow-md">
                  <img
                    src={techHeroBanner}
                    alt="Workforce OS Dashboard"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                      <span className="font-semibold text-slate-200">HR Attendance Monitor</span>
                      <span className="text-[10px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-mono font-semibold">PAYROLL READY</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] space-y-0.5">
                      <p className="font-bold text-indigo-300">👥 ManageMax HR System</p>
                      <p>Employee #E-402 checked in at HQ. Payslip auto-generated.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeHeroTab === 'retail' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs font-semibold">
                    <ShoppingBag className="w-3.5 h-3.5 text-rose-400" /> LogiTrack Retail & Store Hub
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Multi-Store Inventory, POS & Supplier Management
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Maintain real-time inventory visibility across retail branches, automate re-order POs, run high-speed offline POS billing, and dispatch live order notifications to buyers.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> Multi-Store Real-Time Stock</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> High-Speed Offline POS</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> Supplier Purchase Orders</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-400" /> WhatsApp Customer Bills</div>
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
                <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 space-y-2 text-xs shadow-md">
                  <img
                    src={logitrackHero}
                    alt="Retail Store and Logistics Hub"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                      <span className="font-semibold text-slate-200">Retail Inventory</span>
                      <span className="text-[10px] text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded font-mono font-semibold">STOCK ALERT</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] space-y-0.5">
                      <p className="font-bold text-rose-300">📦 Outlet #03 Stock Alert</p>
                      <p>Store #03 stock threshold reached. Automated PO generated.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeHeroTab === 'business' && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                <div className="md:col-span-2 space-y-3">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-semibold">
                    <Zap className="w-3.5 h-3.5 text-emerald-400" /> Small Business Automation Suite
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white">
                    Streamline Invoicing, Client Messages & Daily Workflows
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                    Designed specifically for small and medium enterprises (SMEs) to automate client billing, send payment reminders via WhatsApp API, track leads, and manage business documents.
                  </p>
                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 pt-1">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> WhatsApp Automated Invoicing</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Client CRM & Leads Inbox</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> AI Document & Expense OCR</div>
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Payment Link Automation</div>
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
                <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 space-y-2 text-xs shadow-md">
                  <img
                    src={connect360Hero}
                    alt="Small Business Messaging Hub"
                    className="w-full h-36 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-3 space-y-2">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                      <span className="font-semibold text-slate-200">SME Invoice Bot</span>
                      <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-mono font-semibold">PAID #902</span>
                    </div>
                    <div className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 text-[11px] space-y-0.5">
                      <p className="font-bold text-emerald-300">⚡ Automated Invoice Dispatch</p>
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
            <div key={idx} className="bg-slate-900/80 backdrop-blur-md rounded-xl p-4 border border-slate-800 text-center shadow-lg">
              <div className="text-2xl sm:text-3xl font-extrabold text-indigo-400">
                {stat.value}
              </div>
              <div className="text-xs text-slate-400 mt-1 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
