import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { SAAS_PRODUCTS, SERVICES, CASE_STUDIES, JOB_OPENINGS } from '../data/mockData';
import { 
  Search, 
  X, 
  ChevronRight
} from 'lucide-react';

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
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const filteredProducts = SAAS_PRODUCTS.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase()) ||
    p.description.toLowerCase().includes(query.toLowerCase())
  );

  const filteredServices = SERVICES.filter((s) =>
    s.title.toLowerCase().includes(query.toLowerCase()) ||
    s.shortDesc.toLowerCase().includes(query.toLowerCase())
  );

  const filteredStudies = CASE_STUDIES.filter((c) =>
    c.title.toLowerCase().includes(query.toLowerCase()) ||
    c.clientName.toLowerCase().includes(query.toLowerCase())
  );

  const filteredJobs = JOB_OPENINGS.filter((j) =>
    j.title.toLowerCase().includes(query.toLowerCase()) ||
    j.department.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-start justify-center pt-16 sm:pt-24 p-4 text-slate-900">
      <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-4 shadow-2xl relative space-y-4 animate-in zoom-in-95 duration-150">
        
        {/* Search Input Bar */}
        <div className="relative flex items-center border-b border-slate-200 pb-3">
          <Search className="w-5 h-5 text-slate-400 absolute left-3" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search SaaS products, services, case studies, jobs..."
            className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-10 pr-10 py-2.5 text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
          />
          <button
            onClick={onClose}
            className="absolute right-3 p-1 rounded-lg text-slate-400 hover:text-slate-700 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Nav Shortcuts */}
        <div className="flex flex-wrap gap-1.5 text-xs text-slate-600">
          <span className="text-[10px] uppercase font-bold text-slate-400 self-center mr-1">Quick Pages:</span>
          {[
            { id: 'products', name: 'SaaS Products' },
            { id: 'services', name: 'Services' },
            { id: 'whatsapp', name: 'WhatsApp Sandbox' },
            { id: 'estimator', name: 'Project Estimator' },
            { id: 'portfolio', name: 'Portfolio' },
            { id: 'careers', name: 'Careers' },
            { id: 'contact', name: 'Contact Us' }
          ].map((p) => (
            <button
              key={p.id}
              onClick={() => {
                onClose();
                onNavigate(p.id as PageType);
              }}
              className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-medium cursor-pointer transition-colors"
            >
              {p.name}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="max-h-80 overflow-y-auto space-y-4 text-xs divide-y divide-slate-100 pt-2">
          
          {/* Products Results */}
          {filteredProducts.length > 0 && (
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">SaaS Products</span>
              {filteredProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    onClose();
                    onOpenProductDemo(p.id);
                  }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-indigo-50/50 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-slate-900 block">{p.name}</span>
                    <span className="text-[11px] text-slate-500">{p.tagline}</span>
                  </div>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-indigo-50 text-indigo-700 font-semibold border border-indigo-200">
                    Live Demo &rarr;
                  </span>
                </div>
              ))}
            </div>
          )}

          {/* Services Results */}
          {filteredServices.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">Services & Solutions</span>
              {filteredServices.map((s) => (
                <div
                  key={s.id}
                  onClick={() => {
                    onClose();
                    onNavigate('services');
                  }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-slate-900 block">{s.title}</span>
                    <span className="text-[11px] text-slate-500">{s.shortDesc}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          )}

          {/* Case Studies Results */}
          {filteredStudies.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">Case Studies</span>
              {filteredStudies.map((c) => (
                <div
                  key={c.id}
                  onClick={() => {
                    onClose();
                    onNavigate('portfolio');
                  }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-slate-900 block">{c.clientName}</span>
                    <span className="text-[11px] text-slate-500">{c.title}</span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              ))}
            </div>
          )}

          {/* Careers Results */}
          {filteredJobs.length > 0 && (
            <div className="space-y-1.5 pt-2">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider block">Careers & Openings</span>
              {filteredJobs.map((j) => (
                <div
                  key={j.id}
                  onClick={() => {
                    onClose();
                    onNavigate('careers');
                  }}
                  className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 flex items-center justify-between cursor-pointer transition-colors"
                >
                  <div>
                    <span className="font-bold text-slate-900 block">{j.title}</span>
                    <span className="text-[11px] text-slate-500">{j.department} • {j.location}</span>
                  </div>
                  <span className="text-[10px] font-semibold text-emerald-700">{j.salaryRange}</span>
                </div>
              ))}
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-slate-200 text-[10px] text-slate-400 flex justify-between">
          <span>Press <strong>ESC</strong> or click outside to close</span>
          <span>ManageMax Solutions Index</span>
        </div>

      </div>
    </div>
  );
};
