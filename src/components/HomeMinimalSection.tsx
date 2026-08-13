import React from 'react';
import { PageType } from '../types';
import { SAAS_PRODUCTS } from '../data/mockData';
import { 
  GraduationCap, 
  Stethoscope, 
  ShoppingBag, 
  MessageSquare, 
  Zap, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Server, 
  Sparkles, 
  Calculator, 
  PhoneCall,
  Play
} from 'lucide-react';

interface HomeMinimalSectionProps {
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}

export const HomeMinimalSection: React.FC<HomeMinimalSectionProps> = ({
  onNavigate,
  onOpenProductDemo
}) => {
  const productIcons: Record<string, any> = {
    edupulse: GraduationCap,
    carematrix: Stethoscope,
    logitrack: ShoppingBag,
    connect360: MessageSquare,
    'workflow-automate': Zap,
  };

  const productColors: Record<string, { bg: string; border: string; text: string; badge: string }> = {
    edupulse: { bg: 'bg-amber-500/10', border: 'border-amber-500/30', text: 'text-amber-400', badge: 'bg-amber-500/15 text-amber-300 border-amber-500/30' },
    carematrix: { bg: 'bg-rose-500/10', border: 'border-rose-500/30', text: 'text-rose-400', badge: 'bg-rose-500/15 text-rose-300 border-rose-500/30' },
    logitrack: { bg: 'bg-indigo-500/10', border: 'border-indigo-500/30', text: 'text-indigo-400', badge: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30' },
    connect360: { bg: 'bg-emerald-500/10', border: 'border-emerald-500/30', text: 'text-emerald-400', badge: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30' },
    'workflow-automate': { bg: 'bg-sky-500/10', border: 'border-sky-500/30', text: 'text-sky-400', badge: 'bg-sky-500/15 text-sky-300 border-sky-500/30' },
  };

  return (
    <div className="space-y-16 pb-12 bg-slate-950 text-slate-100">
      
      {/* Focused Products Section */}
      <section id="home-featured-products" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" /> Complete Management Platforms
          </div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight">
            Intelligent Management Systems Built for Scale
          </h2>
          <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
            ManageMax Solutions Pvt Ltd delivers specialized, modular management platforms for schools & students, enterprise employees, retail stores, and growing small businesses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SAAS_PRODUCTS.slice(0, 4).map((product) => {
            const IconComponent = productIcons[product.id] || Zap;
            const style = productColors[product.id] || productColors.edupulse;

            return (
              <div
                key={product.id}
                className="bg-slate-900/80 backdrop-blur-md rounded-2xl p-6 border border-slate-800 hover:border-indigo-500/50 transition-all duration-300 flex flex-col justify-between group shadow-xl hover:shadow-indigo-500/10"
              >
                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-xl ${style.bg} border ${style.border} flex items-center justify-center`}>
                      <IconComponent className={`w-5 h-5 ${style.text}`} />
                    </div>
                    <span className={`text-[10px] px-2.5 py-1 rounded-full font-bold border ${style.badge}`}>
                      {product.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">
                    {product.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                    {product.tagline}
                  </p>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed line-clamp-3">
                    {product.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
                    {product.keyFeatures.slice(0, 3).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                        <CheckCircle2 className={`w-3.5 h-3.5 ${style.text} shrink-0 mt-0.5`} />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action Button */}
                <div className="pt-6 mt-4 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenProductDemo(product.id)}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    <Play className="w-3 h-3 text-indigo-400 fill-indigo-400" />
                    <span>Test Demo</span>
                  </button>

                  <button
                    onClick={() => onNavigate('products')}
                    className="text-xs font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={() => onNavigate('products')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/20 transition-all cursor-pointer"
          >
            <span>Explore All Products & Solutions</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Why ManageMax Solutions Section */}
      <section id="home-value-pillars" className="bg-slate-900/60 border-y border-slate-800/80 py-16 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest block">
              Why ManageMax Solutions Pvt Ltd
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Institutional Trust, High Scalability & SLA Assurance
            </h2>
            <p className="text-slate-400 text-sm">
              Architected from the ground up for mission-critical operations where reliability, security, and real-time connectivity are non-negotiable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-3 shadow-lg">
              <div className="w-10 h-10 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                <Server className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Modular ERP Architecture</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Easily configure custom modules for attendance, fee structures, OPD billing, or fleet GPS tracking without bloated legacy code.
              </p>
            </div>

            <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-3 shadow-lg">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <MessageSquare className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Meta WhatsApp Cloud API</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                Direct integration with Meta Cloud API for instant 0.3s parent alerts, appointment tokens, e-invoices, and delivery updates.
              </p>
            </div>

            <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-3 shadow-lg">
              <div className="w-10 h-10 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">Bank-Grade Compliance</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                ISO 27001, HIPAA compliant data encryption in transit and at rest with role-based access control and detailed audit trails.
              </p>
            </div>

            <div className="bg-slate-900/80 p-6 rounded-xl border border-slate-800 space-y-3 shadow-lg">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                <Zap className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white">24/7 SLA & Managed Support</h3>
              <p className="text-xs text-slate-400 leading-relaxed">
                End-to-end setup, legacy data migration, staff training, and guaranteed 15-minute response times for critical incidents.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* High Impact Call To Action Banner */}
      <section id="home-cta-banner" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 text-white border border-slate-800 p-8 sm:p-12 overflow-hidden shadow-2xl">
          <div className="relative z-10 max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
              <PhoneCall className="w-3.5 h-3.5 text-indigo-400" /> Direct Solutions Consultation
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight">
              Ready to Upgrade Your Institution with ManageMax Solutions?
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Book a live walkthrough with our enterprise architects, request a formal RFP, or estimate your deployment cost and return on investment in minutes.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onNavigate('contact')}
                className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm shadow-lg shadow-indigo-500/25 transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Schedule Demo / Request RFP</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => onNavigate('estimator')}
                className="px-6 py-3 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700 transition-all cursor-pointer flex items-center gap-2"
              >
                <Calculator className="w-4 h-4 text-amber-400" />
                <span>Calculate Cost & ROI</span>
              </button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};
