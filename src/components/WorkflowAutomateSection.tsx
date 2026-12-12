import React from 'react';
import { PageType } from '../types';
import { Workflow, Sparkles, FileText, Cpu } from 'lucide-react';

interface WorkflowAutomateSectionProps {
  onNavigate: (page: PageType) => void;
}

export const WorkflowAutomateSection: React.FC<WorkflowAutomateSectionProps> = ({ onNavigate }) => {
  return (
    <div id="workflowautomate-product-page" className="bg-white text-[#0B1221] min-h-screen pb-20">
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
            <span className="text-[#F94D1E] font-semibold">WorkflowAutomate SME</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E] text-xs font-semibold">
                <Workflow className="w-4 h-4" />
                <span>AI Document Parsing, OCR &amp; Process Automation Suite</span>
              </div>

              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0B1221] leading-tight">
                AI Document OCR Processing &amp; Process Automation
              </h1>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                WorkflowAutomate SME extracts structured JSON data from PDF invoices, purchase orders, and vendor receipts in under 2 seconds, triggering accounting ERP sync and multi-level approvals.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Request AI Automation Demo</span>
                </button>
                <button
                  onClick={() => onNavigate('solutions-sme')}
                  className="px-5 py-3 rounded-xl bg-white hover:bg-slate-50 text-[#0B1221] font-semibold text-xs border border-slate-300 transition-colors cursor-pointer"
                >
                  Explore SME Architecture
                </button>
              </div>

              <div className="pt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-slate-200 text-xs">
                <div>
                  <span className="text-2xl font-extrabold text-[#F94D1E] block">99.4%</span>
                  <span className="text-slate-500 text-[11px]">OCR Accuracy</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-emerald-600 block">85%</span>
                  <span className="text-slate-500 text-[11px]">Time Saved / Invoice</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">&lt; 2 sec</span>
                  <span className="text-slate-500 text-[11px]">Parsing Speed</span>
                </div>
                <div>
                  <span className="text-2xl font-extrabold text-[#0B1221] block">Tally / ERP</span>
                  <span className="text-slate-500 text-[11px]">Direct Sync</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-[#0B1221] border border-slate-800 rounded-2xl p-6 text-white space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-xs font-bold text-[#F94D1E]">AI OCR Pipeline Monitor</span>
                <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-mono">
                  Parsed
                </span>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-[11px] space-y-2 text-slate-300">
                <div className="text-[#F94D1E] font-bold">Document: Invoice_Vendor_882.pdf</div>
                <div className="text-emerald-400">✓ Vendor: TechSupply Corp</div>
                <div className="text-emerald-400">✓ Amount: $14,250.00 (Tax ID Match)</div>
                <div className="text-amber-400">⚡ Status: Routed to CFO Approval</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <section className="space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
              Intelligent Automation
            </span>
            <h2 className="text-3xl font-extrabold text-[#0B1221]">Core Capabilities of WorkflowAutomate SME</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E]">
                <FileText className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">AI Optical Character Recognition</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Extract line items, GST breakdown, and vendor details from scanned paper documents, photos, or email PDF attachments.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-[#F8FAFC] border border-slate-200 text-[#0B1221]">
                <Workflow className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Multi-Level Approval Matrix</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Route expenses and contracts to department heads, finance leads, and leadership via WhatsApp and email approval buttons.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 mm-card-shadow space-y-3">
              <div className="p-3 w-fit rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600">
                <Cpu className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-[#0B1221]">Direct ERP &amp; Tally Bridge</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Push parsed document line items into Tally Prime, Zoho Books, SAP, QuickBooks, or custom SQL databases.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-[#0B1221] text-white rounded-3xl p-8 text-center space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Automate Paperwork &amp; Invoice Processing</h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Contact our automation architects to schedule a custom proof-of-concept with your sample documents.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] font-semibold text-xs text-white transition-colors cursor-pointer"
          >
            Request Custom Automation POC
          </button>
        </section>
      </div>
    </div>
  );
};
