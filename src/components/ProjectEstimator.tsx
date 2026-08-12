import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  Calculator, 
  GraduationCap, 
  Stethoscope, 
  ShoppingBag, 
  Building2, 
  CheckCircle2, 
  ArrowRight, 
  Sparkles
} from 'lucide-react';

interface ProjectEstimatorProps {
  onNavigate: (page: PageType) => void;
  onApplyEstimatorToContact: (estimateData: any) => void;
}

export const ProjectEstimator: React.FC<ProjectEstimatorProps> = ({
  onNavigate,
  onApplyEstimatorToContact
}) => {
  const [sector, setSector] = useState<'Education' | 'Healthcare' | 'Retail & Logistics' | 'Custom SME'>('Education');
  const [userCount, setUserCount] = useState<number>(1000);
  const [whatsappEnabled, setWhatsappEnabled] = useState<boolean>(true);
  const [aiBotEnabled, setAiBotEnabled] = useState<boolean>(true);
  const [hosting, setHosting] = useState<'Managed Cloud' | 'On-Premise'>('Managed Cloud');
  const [slaLevel, setSlaLevel] = useState<'Standard 8x5' | 'Enterprise 24/7'>('Enterprise 24/7');

  // Sector Specific Modules
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Core Administrative Suite',
    'WhatsApp Notification Trigger',
    'Analytics & Reporting'
  ]);

  const educationModules = [
    'Core Administrative Suite',
    'RFID Attendance & Bus GPS Tracking',
    'Digital Fee Collection & Gateway',
    'Report Card & Exam Grade Engine',
    'Parent-Teacher Portal & WhatsApp Alerts'
  ];

  const healthcareModules = [
    'OPD Registration & Token Queue',
    'Cloud EHR & Electronic Prescriptions',
    'Pharmacy & Diagnostic Lab Billing',
    'IPD Bed Management & Discharge',
    'WhatsApp Appointment Reminders'
  ];

  const retailModules = [
    'Multi-Store Inventory & Stock Sync',
    'High-Speed Offline POS Billing',
    'Route-Optimized Delivery Dispatch',
    'Supplier PO Auto-Generation',
    'WhatsApp Live Order GPS Tracking'
  ];

  const smeModules = [
    'Custom Business Workflow Logic',
    'AI Document OCR & Invoice Parsing',
    'Automated Client Billing & Reminders',
    'Staff Task Allocation & SLA Dashboard',
    'Third-Party API Webhook Bridges'
  ];

  const currentModuleOptions = 
    sector === 'Education' ? educationModules :
    sector === 'Healthcare' ? healthcareModules :
    sector === 'Retail & Logistics' ? retailModules : smeModules;

  const toggleModule = (mod: string) => {
    if (selectedModules.includes(mod)) {
      if (selectedModules.length > 1) {
        setSelectedModules(selectedModules.filter((m) => m !== mod));
      }
    } else {
      setSelectedModules([...selectedModules, mod]);
    }
  };

  // Calculations Logic
  const baseMonthly = 199;
  const scaleCost = Math.floor(userCount / 200) * 40;
  const moduleCost = selectedModules.length * 60;
  const whatsappCost = whatsappEnabled ? 75 : 0;
  const aiBotCost = aiBotEnabled ? 120 : 0;
  const slaCost = slaLevel === 'Enterprise 24/7' ? 150 : 0;

  const totalMonthlyEst = baseMonthly + scaleCost + moduleCost + whatsappCost + aiBotCost + slaCost;
  const estWeeks = Math.max(2, Math.min(8, Math.round(selectedModules.length * 0.8 + (userCount > 3000 ? 2 : 1))));
  const estHoursSaved = Math.round(selectedModules.length * 25 + userCount * 0.05);

  const handleExportToContact = () => {
    const summaryData = {
      sector,
      userCount,
      selectedModules,
      whatsappEnabled,
      aiBotEnabled,
      totalMonthlyEst,
      estWeeks,
      hosting,
      slaLevel
    };
    onApplyEstimatorToContact(summaryData);
    onNavigate('contact');
  };

  return (
    <section id="estimator-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full inline-flex items-center gap-1.5">
            <Calculator className="w-3.5 h-3.5" /> Interactive ROI & Cost Calculator
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tailor Your Software Scope & Estimate Investment
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Configure your sector, user scale, functional modules, and SLA preferences to view an instant itemized scope, timeline, and administrative ROI breakdown.
          </p>
        </div>

        {/* Calculator Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Configurator Controls (7 Cols) */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">
            
            {/* Step 1: Sector Selection */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                1. Choose Sector Vertical:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {[
                  { id: 'Education', icon: GraduationCap, label: 'Education ERP' },
                  { id: 'Healthcare', icon: Stethoscope, label: 'Healthcare OS' },
                  { id: 'Retail & Logistics', icon: ShoppingBag, label: 'Retail & Logistics' },
                  { id: 'Custom SME', icon: Building2, label: 'Custom SME' }
                ].map((s) => {
                  const Icon = s.icon;
                  const isActive = sector === s.id;
                  return (
                    <button
                      key={s.id}
                      onClick={() => {
                        setSector(s.id as any);
                        setSelectedModules([currentModuleOptions[0], currentModuleOptions[1]]);
                      }}
                      className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-indigo-50 border-indigo-400 text-indigo-900 font-bold shadow-sm'
                          : 'bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      <Icon className={`w-5 h-5 mb-1 ${isActive ? 'text-indigo-600' : 'text-slate-500'}`} />
                      <span className="text-xs block font-semibold">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: User / Scale Volume Slider */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <div className="flex justify-between items-center text-xs">
                <label className="font-bold text-slate-700 uppercase tracking-wider">
                  2. Scale ({sector === 'Education' ? 'Students' : sector === 'Healthcare' ? 'Active Patients/Beds' : sector === 'Retail & Logistics' ? 'Monthly Orders/SKUs' : 'Staff Users'}):
                </label>
                <span className="font-extrabold text-indigo-700 text-sm bg-indigo-50 px-2.5 py-0.5 rounded border border-indigo-200">
                  {userCount.toLocaleString()}
                </span>
              </div>
              <input
                type="range"
                min="200"
                max="10000"
                step="200"
                value={userCount}
                onChange={(e) => setUserCount(Number(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>200 Small</span>
                <span>2,500 Mid-size</span>
                <span>10,000+ Enterprise</span>
              </div>
            </div>

            {/* Step 3: Module Selectors */}
            <div className="space-y-2 pt-2 border-t border-slate-100">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                3. Select Required Software Modules:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {currentModuleOptions.map((mod) => {
                  const isChecked = selectedModules.includes(mod);
                  return (
                    <button
                      key={mod}
                      type="button"
                      onClick={() => toggleModule(mod)}
                      className={`p-2.5 rounded-lg border text-left text-xs transition-all flex items-center gap-2 cursor-pointer ${
                        isChecked
                          ? 'bg-indigo-50/60 border-indigo-300 text-slate-900 font-semibold'
                          : 'bg-slate-50 border-slate-200 text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      <CheckCircle2 className={`w-4 h-4 ${isChecked ? 'text-indigo-600' : 'text-slate-300'}`} />
                      <span className="truncate">{mod}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Add-Ons & SLA */}
            <div className="pt-2 border-t border-slate-100 space-y-3">
              <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                4. Integrations & SLA Support Level:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <label className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 cursor-pointer text-slate-700">
                  <input
                    type="checkbox"
                    checked={whatsappEnabled}
                    onChange={(e) => setWhatsappEnabled(e.target.checked)}
                    className="rounded bg-white border-slate-300 text-indigo-600 focus:ring-0"
                  />
                  <span>WhatsApp Business API Auto-Alerts</span>
                </label>

                <label className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 cursor-pointer text-slate-700">
                  <input
                    type="checkbox"
                    checked={aiBotEnabled}
                    onChange={(e) => setAiBotEnabled(e.target.checked)}
                    className="rounded bg-white border-slate-300 text-indigo-600 focus:ring-0"
                  />
                  <span>AI Conversational Bot Integration</span>
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs pt-1">
                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">Hosting Preference:</span>
                  <div className="flex gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                    {['Managed Cloud', 'On-Premise'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setHosting(opt as any)}
                        className={`flex-1 py-1 text-[11px] font-semibold rounded ${
                          hosting === opt ? 'bg-indigo-600 text-white' : 'text-slate-600'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-[11px] text-slate-500 block mb-1">Support SLA:</span>
                  <div className="flex gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                    {['Standard 8x5', 'Enterprise 24/7'].map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setSlaLevel(opt as any)}
                        className={`flex-1 py-1 text-[11px] font-semibold rounded ${
                          slaLevel === opt ? 'bg-indigo-600 text-white' : 'text-slate-600'
                        }`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Instant Live Estimate & ROI Summary (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-6 shadow-md space-y-6 sticky top-24">
            
            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <span className="text-xs font-bold text-indigo-700 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-indigo-600" /> Live Scope Breakdown
              </span>
              <span className="text-[10px] font-mono bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded border border-indigo-200">
                Turn-key Package
              </span>
            </div>

            {/* Pricing Summary Cards */}
            <div className="space-y-3">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                <span className="text-xs text-slate-500 block">Estimated Subscription / Managed Ops:</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl font-black text-slate-900">${totalMonthlyEst}</span>
                  <span className="text-xs text-slate-500">/ month</span>
                </div>
                <span className="text-[10px] text-indigo-600 font-mono block">
                  Includes turn-key server management, updates, & backups
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Deploy Timeline:</span>
                  <span className="text-base font-bold text-slate-900 block mt-0.5">{estWeeks} - {estWeeks + 2} Weeks</span>
                  <span className="text-[9px] text-slate-400">Fast-track onboard</span>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <span className="text-[10px] text-slate-500 block">Admin Hours Saved:</span>
                  <span className="text-base font-bold text-emerald-600 block mt-0.5">{estHoursSaved} hrs/mo</span>
                  <span className="text-[9px] text-emerald-700">~ {Math.round(estHoursSaved / 160 * 10) / 10} FTE Workload</span>
                </div>
              </div>
            </div>

            {/* Itemized Breakdown List */}
            <div className="space-y-1.5 text-xs border-t border-slate-100 pt-3">
              <span className="font-bold text-slate-700 uppercase tracking-wider block text-[11px]">
                Configured Requirements Summary:
              </span>
              <ul className="space-y-1 text-slate-600 text-[11px]">
                <li className="flex justify-between">
                  <span>Sector & Scale:</span>
                  <span className="font-semibold text-slate-800">{sector} ({userCount.toLocaleString()} units)</span>
                </li>
                <li className="flex justify-between">
                  <span>Modules Selected:</span>
                  <span className="font-semibold text-indigo-600">{selectedModules.length} Modules</span>
                </li>
                <li className="flex justify-between">
                  <span>WhatsApp API:</span>
                  <span className="font-semibold text-emerald-600">{whatsappEnabled ? 'Included' : 'None'}</span>
                </li>
                <li className="flex justify-between">
                  <span>SLA Support:</span>
                  <span className="font-semibold text-slate-800">{slaLevel}</span>
                </li>
              </ul>
            </div>

            {/* Action Buttons */}
            <div className="pt-2 space-y-2">
              <button
                onClick={handleExportToContact}
                className="w-full py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Export Estimate to Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('contact')}
                className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs transition-colors cursor-pointer text-center border border-slate-200"
              >
                Book Solutions Architect Proposal Review
              </button>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
