import React from 'react';
import { PageType } from '../types';
import { 
  Workflow, 
  CheckCircle2, 
  Sparkles, 
  PhoneCall, 
  FileText, 
  Cpu, 
  ShieldCheck, 
  BarChart3, 
  ArrowRight
} from 'lucide-react';

interface WorkflowAutomateSectionProps {
  onNavigate: (page: PageType) => void;
}

export const WorkflowAutomateSection: React.FC<WorkflowAutomateSectionProps> = ({ onNavigate }) => {
  return (
    <div id="workflowautomate-product-page" className="bg-slate-50 text-slate-900 min-h-screen pb-20">
      
      {/* Product Hero Banner */}
      <section className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 border-b border-slate-800 relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <button onClick={() => onNavigate('home')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Home</button>
            <span className="text-slate-600">/</span>
            <button onClick={() => onNavigate('products')} className="text-slate-400 hover:text-white transition-colors cursor-pointer">Products</button>
            <span className="text-slate-600">/</span>
            <span className="text-purple-400 font-bold">WorkflowAutomate SME</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-semibold">
                <Workflow className="w-4 h-4 text-purple-400" />
                <span>AI Document Parsing, OCR & Workflow Automation Suite</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-tight">
                AI Document OCR Processing & Process Automation
              </h1>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                WorkflowAutomate SME utilizes AI vision and LLM parsing to instantly extract structured JSON data from PDF invoices, purchase orders, identity documents, and vendor receipts, automatically triggering accounting ERP sync and multi-level approval workflows.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs shadow-lg shadow-purple-600/20 transition-all cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request AI Automation Demo</span>
                </button>
                <button
                  onClick={() => onNavigate('estimator')}
                  className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors cursor-pointer"
                >
                  Calculate Cost Savings
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-800 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-purple-400 block">99.4%</span>
                  <span className="text-slate-400 text-[11px]">OCR Extraction Accuracy</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-400 block">85%</span>
                  <span className="text-slate-400 text-[11px]">Time Saved Per Invoice</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-amber-400 block">&lt; 2 sec</span>
                  <span className="text-slate-400 text-[11px]">Document Parsing Speed</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-indigo-400 block">Tally / ERP</span>
                  <span className="text-slate-400 text-[11px]">Direct Integration</span>
                </div>
              </div>

            </div>

            {/* Right Card */}
            <div className="lg:col-span-5 bg-slate-800/90 border border-slate-700 rounded-2xl p-6 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-slate-700 pb-3">
                <span className="text-xs font-bold text-purple-400">AI OCR Pipeline Monitor</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">Parsed</span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2 text-slate-300">
                <div className="text-purple-400 font-bold">Document: Invoice_Vendor_882.pdf</div>
                <div className="text-emerald-400">✓ Vendor: TechSupply Corp</div>
                <div className="text-emerald-400">✓ Amount: $14,250.00 (Tax ID Match)</div>
                <div className="text-amber-400">⚡ Status: Auto-routed to CFO Approval</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="text-purple-700 text-xs font-bold uppercase tracking-wider bg-purple-50 border border-purple-200 px-3 py-1 rounded-full">
              Intelligent Automation
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              Core Capabilities of WorkflowAutomate SME
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-purple-50 border border-purple-200 text-purple-600">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">AI Optical Character Recognition</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Extract line items, tax breakdown, and vendor details from scanned paper documents, photos, or email PDF attachments automatically.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-600">
                <Workflow className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Multi-Level Approval Matrix</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Route expenses and contracts to department heads, finance leads, and CEOs via automated WhatsApp and email approval buttons.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Direct ERP & Tally Bridge</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Seamlessly push parsed document line items directly into QuickBooks, SAP, Tally Prime, Zoho Books, or custom SQL databases.
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-slate-900 text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-3xl font-extrabold">Automate Your Paperwork & Invoice Processing</h2>
          <p className="text-xs text-slate-300">Contact our automation architects to schedule a custom proof-of-concept with your sample documents.</p>
          <button onClick={() => onNavigate('contact')} className="px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 font-bold text-xs text-white shadow-md cursor-pointer">
            Request Custom Automation POC
          </button>
        </section>

      </div>
    </div>
  );
};
