import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { SAAS_PRODUCTS, SERVICES, CASE_STUDIES, JOB_OPENINGS } from '../data/mockData';
import { Search, X, ChevronRight } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigate,
  onOpenProductDemo
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const q = query.toLowerCase();
  const filteredProducts = SAAS_PRODUCTS.filter(
    (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
  );
  const filteredServices = SERVICES.filter(
    (s) => s.title.toLowerCase().includes(q) || s.shortDesc.toLowerCase().includes(q)
  );
  const filteredStudies = CASE_STUDIES.filter(
    (c) => c.title.toLowerCase().includes(q) || c.clientName.toLowerCase().includes(q)
  );
  const filteredJobs = JOB_OPENINGS.filter(
    (j) => j.title.toLowerCase().includes(q) || j.department.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B1221]/40 flex items-start justify-center pt-16 sm:pt-24 p-4 text-[#0B1221]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Global search"
    >
      <div
        className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-4 shadow-2xl space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative flex items-center border-b border-slate-200 pb-3">
          <Search className="w-4 h-4 text-slate-400 absolute left-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search SaaS products, services, case studies, careers..."
            className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl pl-9 pr-10 py-2.5 text-sm text-[#0B1221] placeholder-slate-400 focus:outline-none focus:border-[#F94D1E]"
          />
          <button
            onClick={onClose}
            aria-label="Close search"
            className="absolute right-3 p-1 rounded-lg text-slate-400 hover:text-[#0B1221] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5 text-xs text-slate-600">
          <span className="text-[10px] uppercase font-bold text-slate-400 self-center mr-1">Quick Pages:</span>
          {[
            { id: 'products', name: 'SaaS Products' },
            { id: 'solutions', name: 'Solutions' },
            { id: 'services', name: 'Services' },
            { id: 'whatsapp', name: 'WhatsApp Sandbox' },
            { id: 'portfolio', name: 'Case Studies' },
            { id: 'careers', name: 'Careers' },
            { id: 'contact', name: 'Contact Us' },
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onClose();
                onNavigate(p.id as PageType);
              }}
              className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] hover:bg-[#FFF4F0] border border-slate-200 hover:border-[#FED7CA] text-[#0B1221] font-medium cursor-pointer transition-colors"
            >
              {p.name}
            </button>
          ))}
        </div>

        <div className="max-h-80 overflow-y-auto space-y-4 text-xs divide-y divide-slate-100 pt-1">
          {filteredProducts.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-[#F94D1E] uppercase tracking-wider block">
                SaaS Products
              </span>
              {filteredProducts.map((p) => (
                <button
                  key={p.id}
                  onClick={() => {
                    onClose();
                    onOpenProductDemo(p.id);
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-[#FFF4F0] border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-[#0B1221] block">{p.name}</span>
                    <span className="text-[11px] text-slate-500">{p.tagline}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-white text-[#F94D1E] font-semibold border border-[#FED7CA] shrink-0">
                    Demo &rarr;
                  </span>
                </button>
              ))}
            </div>
          )}

          {filteredServices.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-[#0B1221] uppercase tracking-wider block">
                Engineering Services
              </span>
              {filteredServices.map((s) => (
                <button
                  key={s.id}
                  onClick={() => {
                    onClose();
                    onNavigate('services');
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-[#0B1221] block">{s.title}</span>
                    <span className="text-[11px] text-slate-500">{s.shortDesc}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}

          {filteredStudies.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-[#F94D1E] uppercase tracking-wider block">
                Case Studies
              </span>
              {filteredStudies.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    onClose();
                    onNavigate('portfolio');
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-[#0B1221] block">{c.clientName}</span>
                    <span className="text-[11px] text-slate-500">{c.title}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                </button>
              ))}
            </div>
          )}

          {filteredJobs.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-emerald-700 uppercase tracking-wider block">
                Careers &amp; Openings
              </span>
              {filteredJobs.map((j) => (
                <button
                  key={j.id}
                  onClick={() => {
                    onClose();
                    onNavigate('careers');
                  }}
                  className="w-full text-left p-2.5 rounded-xl bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-[#0B1221] block">{j.title}</span>
                    <span className="text-[11px] text-slate-500">
                      {j.department} · {j.location}
                    </span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700 shrink-0">{j.salaryRange}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pt-2 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between">
          <span>Press <strong>ESC</strong> or click outside to close</span>
          <span>ManageMax Index</span>
        </div>
      </div>
    </div>
  );
};
