import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  GraduationCap, 
  CheckCircle2, 
  MessageSquare, 
  Zap, 
  ShieldCheck, 
  Users, 
  CreditCard, 
  FileText, 
  Bus, 
  BookOpen, 
  Clock, 
  TrendingUp, 
  ArrowRight, 
  PhoneCall, 
  Calendar, 
  ChevronDown, 
  ChevronUp,
  Sparkles,
  Download,
  Send,
  AlertCircle,
  BarChart3,
  UserCheck
} from 'lucide-react';

interface EduPulseSectionProps {
  onNavigate: (page: PageType) => void;
}

export const EduPulseSection: React.FC<EduPulseSectionProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'features' | 'benefits' | 'demo' | 'whatsapp' | 'faq'>('overview');
  const [demoActiveModule, setDemoActiveModule] = useState<'dashboard' | 'attendance' | 'fees' | 'exams' | 'transport'>('dashboard');
  const [expandedFaq, setExpandedFaq] = useState<number | null>(0);

  // Simulated WhatsApp Notification State
  const [simulatedRecipient, setSimulatedRecipient] = useState('+91 98765 43210');
  const [simulatedStudent, setSimulatedStudent] = useState('Rahul Sharma (Class 10-A)');
  const [whatsappSent, setWhatsappSent] = useState(false);

  const handleSendSimulatedWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    setWhatsappSent(true);
    setTimeout(() => setWhatsappSent(false), 4000);
  };

  const faqs = [
    {
      q: 'How long does data migration take from our existing legacy school software or Excel files?',
      a: 'Our technical onboarding team completes full data migration (student records, fee structures, historical marks, teacher data) within 3 to 5 business days with 100% zero data loss guarantee.'
    },
    {
      q: 'Does EduPulse require parents to download an app for fee payments and alerts?',
      a: 'No! EduPulse integrates directly with the official Meta WhatsApp Business API. Parents receive fee reminders, attendance alerts, and exam results directly inside their existing WhatsApp app with embedded instant payment links.'
    },
    {
      q: 'Can EduPulse handle custom CBSE, ICSE, IB, State Board, or International grading systems?',
      a: 'Yes. EduPulse features a highly configurable assessment engine that supports CGPA, percentage marks, letter grades, descriptive rubrics, and custom report card layout designs tailored to your school board requirements.'
    },
    {
      q: 'Is RFID gate attendance hardware included with the software package?',
      a: 'EduPulse seamlessly connects with standard RFID card readers, biometric scanners, and smart AI facial recognition cameras. We provide turnkey hardware packages or integrate with your school\'s existing devices.'
    },
    {
      q: 'What cloud security and privacy standards does EduPulse adhere to?',
      a: 'EduPulse is hosted on ISO 27001 certified cloud infrastructure with automated daily encrypted backups, multi-factor admin authentication, role-based access control, and strict compliance with student data privacy laws.'
    }
  ];

  return (
    <div id="edupulse-product-page" className="bg-slate-50 text-slate-900 min-h-screen pb-20">
      
      {/* Product Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          
          {/* Breadcrumb & Badge */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Home</button>
            <span className="text-slate-600">/</span>
            <button onClick={() => onNavigate('products')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Products</button>
            <span className="text-slate-600">/</span>
            <span className="text-amber-400 font-bold">EduPulse School ERP</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
                <GraduationCap className="w-4 h-4 text-amber-400" />
                <span>EduPulse School ERP v4.8 • Meta Verified WhatsApp Partner</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                Complete School Software & Parent Connect Platform
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                EduPulse is an end-to-end cloud School Management ERP engineered for K-12 schools, colleges, and educational groups. Streamline admissions, RFID attendance, online fee collection, automated report card generation, school bus GPS tracking, and instant WhatsApp parent notifications.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setActiveTab('demo');
                    document.getElementById('edupulse-interactive-sandbox')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Try Interactive School Demo</span>
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors cursor-pointer flex items-center gap-2"
                >
                  <PhoneCall className="w-4 h-4 text-amber-400" />
                  <span>Request School Pricing & RFP</span>
                </button>

                <button
                  onClick={() => onNavigate('estimator')}
                  className="px-5 py-3 rounded-xl bg-slate-900/80 text-slate-300 hover:text-white font-semibold text-xs border border-slate-800 transition-colors cursor-pointer"
                >
                  Calculate ROI
                </button>
              </div>

              {/* Key Highlights Bar */}
              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-amber-400 block">450+</span>
                  <span className="text-slate-400 text-[11px]">Schools Managed</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-amber-400 block">1.2M+</span>
                  <span className="text-slate-400 text-[11px]">Students & Parents</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-400 block">99.8%</span>
                  <span className="text-slate-400 text-[11px]">Parent WhatsApp Open Rate</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-indigo-400 block">15 hrs/wk</span>
                  <span className="text-slate-400 text-[11px]">Saved Per Teacher</span>
                </div>
              </div>

            </div>

            {/* Right Card Graphic Preview */}
            <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500" />
                  <div className="w-3 h-3 rounded-full bg-amber-500" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500" />
                </div>
                <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/20">
                  EduPulse Live ERP Node
                </span>
              </div>

              <div className="space-y-3">
                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Today's Gate Attendance</span>
                    <span className="text-xl font-bold text-white">2,410 / 2,450 <span className="text-xs text-emerald-400 font-normal">(98.3%)</span></span>
                  </div>
                  <UserCheck className="w-8 h-8 text-emerald-400" />
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Online Fees Collected Today</span>
                    <span className="text-xl font-bold text-emerald-400">$18,450 <span className="text-xs text-slate-400 font-normal">(42 UPI/Card txns)</span></span>
                  </div>
                  <CreditCard className="w-8 h-8 text-amber-400" />
                </div>

                <div className="bg-slate-900 p-3 rounded-xl border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-300 font-medium flex items-center gap-1">
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400" />
                      Auto WhatsApp Parent Reminders
                    </span>
                    <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-1.5 py-0.5 rounded">Active</span>
                  </div>
                  <p className="text-[11px] text-slate-400 font-mono bg-slate-950 p-2 rounded border border-slate-800">
                    "Dear Parent, Fee installment for Term-2 ($450) is due. Tap link to pay via UPI: https://pay.edupulse.in/t2/9821"
                  </p>
                </div>
              </div>

              <div className="pt-2 text-center">
                <span className="text-[11px] text-slate-400">
                  🔒 Encrypted • CBSE / ICSE / IB Board Compliant
                </span>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Navigation Sub-Tabs */}
      <div className="sticky top-16 z-30 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex overflow-x-auto no-scrollbar gap-2 py-3 text-xs font-bold">
          {[
            { id: 'overview', label: 'Product Overview' },
            { id: 'features', label: 'Core Modules & Features' },
            { id: 'benefits', label: 'Benefits for Stakeholders' },
            { id: 'demo', label: 'Interactive Live Sandbox' },
            { id: 'whatsapp', label: 'WhatsApp Parent Automation' },
            { id: 'faq', label: 'FAQs & Pricing' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as any);
                document.getElementById(`edupulse-${tab.id}-section`)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`px-4 py-2 rounded-xl shrink-0 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-20">

        {/* Section 1: Overview & Challenges Solved */}
        <section id="edupulse-overview-section" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-amber-700 text-xs font-bold uppercase tracking-wider bg-amber-50 border border-amber-200 px-3 py-1 rounded-full">
              Why Upgrade to EduPulse?
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Eliminate Paper Chaos & Automate Everyday School Workflows
            </h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              Managing a modern school requires coordinating hundreds of students, teachers, parents, exams, fees, and buses. EduPulse replaces fragmented spreadsheets and legacy desktop software with a single unified cloud system.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Legacy vs EduPulse Comparison */}
            <div className="bg-rose-50/60 border border-rose-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-rose-600" />
                <h3 className="text-lg font-bold text-rose-900">Legacy School Management Problems</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Manual attendance taking consumes 15–20 minutes of every class period.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Delayed fee collection notices sent via paper circulars that parents often miss or lose.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Teachers spend late nights manually compiling marks and printing report cards in Excel.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>Anxious parents constantly phone the school office to track school bus delays.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-rose-600 font-bold">✕</span>
                  <span>No single real-time dashboard for the Principal to audit school finances and teacher leaves.</span>
                </li>
              </ul>
            </div>

            <div className="bg-emerald-50/60 border border-emerald-200 rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <h3 className="text-lg font-bold text-emerald-900">EduPulse Cloud ERP Solution</h3>
              </div>
              <ul className="space-y-2.5 text-xs text-slate-700">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Instant RFID Gate Scan:</strong> Parents get WhatsApp SMS within 3 seconds of card swipe.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Automated WhatsApp Fee Links:</strong> 99.8% open rate; parents pay via UPI or card in 2 taps.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>1-Click Report Card PDF Generator:</strong> Auto-calculates CGPA and board grades instantly.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>Real-time School Bus GPS App:</strong> Live bus map location shared safely with parents.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span><strong>360° Management Analytics:</strong> Complete audit-ready revenue, attendance & HR metrics.</span>
                </li>
              </ul>
            </div>

          </div>
        </section>

        {/* Section 2: Core Modules & Features Grid */}
        <section id="edupulse-features-section" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-indigo-700 text-xs font-bold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
              Modular Architecture
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Complete Feature Breakdown of EduPulse School ERP
            </h2>
            <p className="text-slate-600 text-sm">
              Activate only the modules your institution needs today, or deploy the complete enterprise suite across all your branch campuses.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* Module 1 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-amber-300 shadow-sm space-y-3 transition-all hover:shadow-md">
              <div className="p-3 w-fit rounded-xl bg-amber-50 border border-amber-200 text-amber-600">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">1. Student Admissions & Records OS</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Online registration portal, custom admission forms, document digital vault, roll number auto-generation, section allocation, and family linkage for siblings.
              </p>
              <ul className="text-[11px] text-slate-700 space-y-1 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Digital document upload (Aadhaar, Transfer Certificate)</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-amber-600" /> Sibling fee discount configuration</li>
              </ul>
            </div>

            {/* Module 2 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-emerald-300 shadow-sm space-y-3 transition-all hover:shadow-md">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <UserCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">2. RFID & Smart Attendance</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Connect gate RFID card readers or biometric devices. Automatic SMS and WhatsApp alert triggered to parents immediately upon gate entry or exit.
              </p>
              <ul className="text-[11px] text-slate-700 space-y-1 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Subject-wise classroom mobile attendance</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Monthly attendance percentage calculation for exam hall tickets</li>
              </ul>
            </div>

            {/* Module 3 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-indigo-300 shadow-sm space-y-3 transition-all hover:shadow-md">
              <div className="p-3 w-fit rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                <CreditCard className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">3. Fee Management & Payment Gateway</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Flexible fee heads (Tuition, Transport, Hostel, Fine). Automated WhatsApp invoice delivery with instant UPI / NetBanking / Debit Card payment link.
              </p>
              <ul className="text-[11px] text-slate-700 space-y-1 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Automatic digital PDF receipt generation</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> Late fee rule automation & installment tracking</li>
              </ul>
            </div>

            {/* Module 4 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-purple-300 shadow-sm space-y-3 transition-all hover:shadow-md">
              <div className="p-3 w-fit rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">4. Examinations & Gradebook Engine</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Define exam schedules, grade thresholds, subject weightages, and grace marks. Generate professional, board-compliant report cards in PDF format.
              </p>
              <ul className="text-[11px] text-slate-700 space-y-1 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> CBSE, ICSE & IB rubrics predefined</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> 1-Click WhatsApp PDF report card delivery</li>
              </ul>
            </div>

            {/* Module 5 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-sky-300 shadow-sm space-y-3 transition-all hover:shadow-md">
              <div className="p-3 w-fit rounded-xl bg-sky-50 border border-sky-200 text-sky-600">
                <Bus className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">5. School Bus GPS & Fleet Safety</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Live vehicle tracking on parent mobile app, driver assignment, route optimization, speed limit alerts, and boarding/alighting logs.
              </p>
              <ul className="text-[11px] text-slate-700 space-y-1 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> Safe pickup/drop geofence notifications</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-sky-600" /> Emergency SOS button & bus attendance scanner</li>
              </ul>
            </div>

            {/* Module 6 */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 hover:border-rose-300 shadow-sm space-y-3 transition-all hover:shadow-md">
              <div className="p-3 w-fit rounded-xl bg-rose-50 border border-rose-200 text-rose-600">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">6. Timetable & Substitute Teacher AI</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Automated conflict-free master timetable creator. When a teacher marks leave, the system instantly suggests optimal substitute proxy teachers based on free periods.
              </p>
              <ul className="text-[11px] text-slate-700 space-y-1 pt-2 border-t border-slate-100">
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-600" /> Teacher workload balancing rules</li>
                <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-rose-600" /> Room & lab allocation matrix</li>
              </ul>
            </div>

          </div>
        </section>

        {/* Section 3: Benefits for Stakeholders */}
        <section id="edupulse-benefits-section" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-emerald-700 text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Tailored Value Propositions
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Transforming the Experience for Every Role
            </h2>
            <p className="text-slate-600 text-sm">
              Discover how EduPulse benefits management, principals, teachers, parents, and students alike.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-amber-600 font-bold text-xs uppercase tracking-wider block">For Management & Board</span>
              <h4 className="text-lg font-bold text-slate-900">100% Financial Control</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Zero cash leakage, real-time revenue collection charts, multi-branch audit reports, and reduced administrative headcount costs.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-indigo-600 font-bold text-xs uppercase tracking-wider block">For Principals</span>
              <h4 className="text-lg font-bold text-slate-900">360° Campus Oversight</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Live attendance counts, teacher proxy status, academic syllabus progress tracking, and instant emergency broadcasts.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-emerald-600 font-bold text-xs uppercase tracking-wider block">For Teachers</span>
              <h4 className="text-lg font-bold text-slate-900">15+ Hours Saved Weekly</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                30-second digital attendance taking, effortless online mark entry, automated report card creation, and paperless homework sharing.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3 shadow-sm">
              <span className="text-rose-600 font-bold text-xs uppercase tracking-wider block">For Parents</span>
              <h4 className="text-lg font-bold text-slate-900">Instant WhatsApp Updates</h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Real-time gate attendance alerts, 1-click UPI fee payments, live bus tracking, and direct access to exam results on WhatsApp.
              </p>
            </div>

          </div>
        </section>

        {/* Section 4: Interactive Live Sandbox Demo */}
        <section id="edupulse-interactive-sandbox" className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-6 shadow-xl scroll-mt-28 border border-slate-800">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
            <div>
              <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block mb-1">
                Interactive Product Simulator
              </span>
              <h3 className="text-2xl font-extrabold text-white">
                Test-Drive the EduPulse ERP Dashboard
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Switch between core school admin modules to see EduPulse live in action.
              </p>
            </div>

            {/* Sandbox Module Tabs */}
            <div className="flex flex-wrap gap-1.5 p-1 bg-slate-950 rounded-xl border border-slate-800">
              {[
                { id: 'dashboard', label: 'Admin Dashboard' },
                { id: 'attendance', label: 'RFID Attendance' },
                { id: 'fees', label: 'Fees & Invoicing' },
                { id: 'exams', label: 'Marks & Report Cards' },
                { id: 'transport', label: 'Bus GPS Track' }
              ].map((m) => (
                <button
                  key={m.id}
                  onClick={() => setDemoActiveModule(m.id as any)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    demoActiveModule === m.id
                      ? 'bg-amber-500 text-slate-950 shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Module Sandbox View Content */}
          <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 text-xs space-y-4">
            
            {demoActiveModule === 'dashboard' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="font-bold text-amber-400 text-sm">St. Xavier Higher Secondary School — Principal Dashboard</span>
                  <span className="text-[10px] text-slate-500 font-mono">Academic Session 2026-27</span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Total Students</span>
                    <span className="text-xl font-extrabold text-white">2,450</span>
                    <span className="text-[10px] text-emerald-400 block mt-0.5">100% Enrollment Complete</span>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Today's Gate Attendance</span>
                    <span className="text-xl font-extrabold text-emerald-400">96.4%</span>
                    <span className="text-[10px] text-slate-400 block mt-0.5">2,362 Present • 88 Absent</span>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Monthly Fees Collected</span>
                    <span className="text-xl font-extrabold text-amber-400">$184,200</span>
                    <span className="text-[10px] text-emerald-400 block mt-0.5">+12.4% vs Last Month</span>
                  </div>

                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase font-bold">Active School Buses</span>
                    <span className="text-xl font-extrabold text-sky-400">14 / 14</span>
                    <span className="text-[10px] text-emerald-400 block mt-0.5">All Routes On Time</span>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="font-bold text-slate-200 block text-xs">Recent Gate Attendance Swipes (Live Feed):</span>
                  <div className="space-y-1.5 text-[11px] font-mono">
                    <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                      <span>Rohan Mehta (Class 8-B) • RFID Tag #8821</span>
                      <span className="text-emerald-400">Gate-1 In • 07:48 AM • WhatsApp Sent ✓</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                      <span>Ananya Roy (Class 10-A) • Biometric Scanner</span>
                      <span className="text-emerald-400">Gate-2 In • 07:51 AM • WhatsApp Sent ✓</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {demoActiveModule === 'attendance' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="font-bold text-emerald-400 text-sm">Classroom & Gate RFID Attendance Scanner</span>
                  <span className="text-[10px] text-slate-400">Real-Time Meta WhatsApp Gateway API</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                    <span className="font-bold text-slate-200 block">Class 10-A Period 1 (Mathematics)</span>
                    <p className="text-[11px] text-slate-400">Teacher: Mrs. Sunita Verma • Tap to toggle attendance</p>

                    <div className="space-y-2">
                      {[
                        { name: 'Aarav Patel', roll: '1001', status: 'Present' },
                        { name: 'Diya Sengupta', roll: '1002', status: 'Present' },
                        { name: 'Karan Kapoor', roll: '1003', status: 'Absent' },
                        { name: 'Meera Nair', roll: '1004', status: 'Present' }
                      ].map((s, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-950 border border-slate-800">
                          <div>
                            <span className="font-bold text-white block">{s.name}</span>
                            <span className="text-[10px] text-slate-500">Roll No: {s.roll}</span>
                          </div>
                          <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                            s.status === 'Present' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                          }`}>
                            {s.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                    <span className="font-bold text-amber-400 block">Automated Parent WhatsApp Alert Log</span>
                    <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-300 space-y-2">
                      <div className="text-emerald-400 font-bold">🟢 Template: attendance_gate_entry</div>
                      <p>"Dear Parent, Karan Kapoor (10-A) has been marked ABSENT for Period 1 Mathematics at 08:15 AM. Please reply to this WhatsApp message if leave was requested."</p>
                      <div className="text-[10px] text-slate-500">Sent via Official Meta WhatsApp Cloud API • Delivery Status: Delivered (Read)</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {demoActiveModule === 'fees' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="font-bold text-indigo-400 text-sm">Fee Management & Instant WhatsApp Payment Links</span>
                  <span className="text-[10px] text-slate-400">Integrated Razorpay / Paytm / Stripe API</span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Total Term 2 Demand</span>
                    <span className="text-lg font-bold text-white">$240,000</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Collected via UPI/Cards</span>
                    <span className="text-lg font-bold text-emerald-400">$198,500</span>
                  </div>
                  <div className="bg-slate-900 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 block uppercase">Pending Overdue</span>
                    <span className="text-lg font-bold text-rose-400">$41,500</span>
                  </div>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                  <span className="font-bold text-slate-200 block">Pending Fee Installments (Send Instant WhatsApp Reminder)</span>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between p-2.5 rounded bg-slate-950 border border-slate-800">
                      <div>
                        <span className="font-bold text-white block">Aanya Gupta (Class 6-C)</span>
                        <span className="text-[10px] text-slate-400">Term-2 Tuition Fee: $450 • Due Date: Aug 10, 2026</span>
                      </div>
                      <button className="px-3 py-1.5 rounded bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer">
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>Send WhatsApp Payment Link</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {demoActiveModule === 'exams' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="font-bold text-purple-400 text-sm">Automated CBSE / ICSE Report Card Generator</span>
                  <span className="text-[10px] text-slate-400">Gradebook & CGPA Calculator</span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex justify-between items-center">
                    <div>
                      <span className="font-bold text-white text-sm">Student Preview: Rohan Verma (10-A)</span>
                      <span className="text-[10px] text-slate-400 block">Term 1 Examinations 2026</span>
                    </div>
                    <button className="px-3 py-1.5 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-[11px] flex items-center gap-1 cursor-pointer">
                      <Download className="w-3.5 h-3.5" />
                      <span>Download PDF Report Card</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-[11px]">
                    <div className="bg-slate-950 p-2 rounded border border-slate-800">
                      <span className="text-slate-400 block">Mathematics</span>
                      <span className="font-bold text-emerald-400">94 / 100 (A1)</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800">
                      <span className="text-slate-400 block">Physics</span>
                      <span className="font-bold text-emerald-400">88 / 100 (A2)</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800">
                      <span className="text-slate-400 block">Chemistry</span>
                      <span className="font-bold text-emerald-400">91 / 100 (A1)</span>
                    </div>
                    <div className="bg-slate-950 p-2 rounded border border-slate-800">
                      <span className="text-slate-400 block">Overall CGPA</span>
                      <span className="font-extrabold text-amber-400">9.4 / 10.0</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {demoActiveModule === 'transport' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="font-bold text-sky-400 text-sm">School Bus Live GPS Fleet Tracker</span>
                  <span className="text-[10px] text-emerald-400 font-bold">14 Buses Online (GPS Lock)</span>
                </div>

                <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="font-bold text-white">Route #04 — Sector 62 to Main Campus</span>
                      <span className="text-[10px] text-slate-400 block">Driver: Ramesh Kumar • Speed: 32 km/h (Normal)</span>
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold border border-emerald-500/30">
                      On Time (ETA 07:42 AM)
                    </span>
                  </div>

                  {/* Simulated Map Visual */}
                  <div className="bg-slate-950 h-32 rounded-lg border border-slate-800 relative flex items-center justify-center text-slate-500">
                    <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />
                    <div className="relative z-10 flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full border border-sky-500/50 shadow-lg text-sky-300">
                      <Bus className="w-4 h-4 text-sky-400 animate-bounce" />
                      <span className="text-[11px] font-mono font-bold">Bus #04 • 1.2 km from Stop #3</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </section>

        {/* Section 5: WhatsApp Parent Automation Showcase */}
        <section id="edupulse-whatsapp-section" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-emerald-700 text-xs font-bold uppercase tracking-wider bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
              Meta Verified Integration
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Instant WhatsApp Parent Messaging Sandbox
            </h2>
            <p className="text-slate-600 text-sm">
              EduPulse delivers fee reminders, attendance, and exam results straight to parents' WhatsApp with 99.8% open rates. Test the trigger below:
            </p>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Form */}
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-xl font-bold text-slate-900">Simulate WhatsApp Parent Trigger</h3>
              <p className="text-xs text-slate-600">Select a message template and test how EduPulse dispatches notifications instantly.</p>

              <form onSubmit={handleSendSimulatedWhatsApp} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-700 font-medium block mb-1">Student Name & Class</label>
                  <input
                    type="text"
                    value={simulatedStudent}
                    onChange={(e) => setSimulatedStudent(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-medium block mb-1">Parent WhatsApp Number</label>
                  <input
                    type="text"
                    value={simulatedRecipient}
                    onChange={(e) => setSimulatedRecipient(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-500/20 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Dispatch WhatsApp Message</span>
                  </button>
                </div>
              </form>

              {whatsappSent && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2 animate-in zoom-in-95 duration-150">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                  <span><strong>WhatsApp Message Delivered!</strong> Sent via Meta Cloud API Server.</span>
                </div>
              )}
            </div>

            {/* Simulated Mobile Device Preview */}
            <div className="lg:col-span-5 bg-slate-900 rounded-3xl p-4 shadow-2xl border border-slate-800 text-xs space-y-3 max-w-xs mx-auto">
              <div className="bg-emerald-800 text-white p-3 rounded-2xl flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                <div>
                  <span className="font-bold block leading-none">St. Xavier School ERP</span>
                  <span className="text-[10px] text-emerald-200">Official Verified Business Account ✓</span>
                </div>
              </div>

              <div className="bg-[#0b141a] p-3 rounded-2xl space-y-3 text-slate-200 min-h-[220px]">
                <div className="bg-[#202c33] p-3 rounded-xl border border-slate-700/60 text-[11px] space-y-2">
                  <span className="font-bold text-emerald-400 block">Attendance Alert</span>
                  <p className="text-slate-200">
                    Dear Parent, {simulatedStudent} tapped RFID Gate #1 at 07:48 AM today.
                  </p>
                  <div className="bg-[#111b21] p-2 rounded border border-slate-700 text-[10px] text-amber-300 font-mono">
                    Fee Notice: Term 2 installment ($450) is due Aug 15. Tap to pay: https://pay.edupulse.in/t2
                  </div>
                  <span className="text-[9px] text-slate-400 block text-right">07:48 AM ✓✓</span>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* Section 6: FAQs */}
        <section id="edupulse-faq-section" className="space-y-8 scroll-mt-28">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-indigo-700 text-xs font-bold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
              Got Questions?
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              EduPulse School ERP FAQs
            </h2>
            <p className="text-slate-600 text-sm">
              Everything you need to know about implementation, board compliance, and pricing.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm transition-all"
              >
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="w-full text-left p-5 flex items-center justify-between font-bold text-slate-900 text-sm cursor-pointer hover:bg-slate-50"
                >
                  <span>{faq.q}</span>
                  {expandedFaq === idx ? (
                    <ChevronUp className="w-5 h-5 text-amber-600 shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />
                  )}
                </button>
                {expandedFaq === idx && (
                  <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-150">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Section 7: Final CTA */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-2xl relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-4">
            <span className="text-amber-400 text-xs font-bold uppercase tracking-wider bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
              Deploy EduPulse For Your School
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Ready to Upgrade Your Institution to EduPulse Cloud ERP?
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
              Join over 450+ leading schools and educational groups. Schedule a 1-on-1 technical walkthrough with our Lead Solutions Architect today.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all cursor-pointer flex items-center gap-2"
              >
                <PhoneCall className="w-4 h-4" />
                <span>Schedule Personal Demo</span>
              </button>
              <button
                onClick={() => onNavigate('estimator')}
                className="px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs border border-slate-700 transition-colors cursor-pointer"
              >
                Estimate Implementation Cost
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};
