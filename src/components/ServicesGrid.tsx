import React, { useState } from 'react';
import { SERVICES } from '../data/mockData';
import { ServiceItem, PageType } from '../types';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import { 
  Code2, 
  MessageSquareText, 
  Handshake, 
  Zap, 
  CloudCog, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  ChevronRight
} from 'lucide-react';

interface ServicesGridProps {
  onNavigate: (page: PageType) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onNavigate }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case 'Code2': return <Code2 className="w-6 h-6 text-indigo-600" />;
      case 'MessageSquareText': return <MessageSquareText className="w-6 h-6 text-emerald-600" />;
      case 'ServerHandshake': return <Handshake className="w-6 h-6 text-amber-600" />;
      case 'Zap': return <Zap className="w-6 h-6 text-indigo-600" />;
      case 'CloudCog': return <CloudCog className="w-6 h-6 text-indigo-600" />;
      default: return <ShieldCheck className="w-6 h-6 text-rose-600" />;
    }
  };

  const getServiceImage = (id: string) => {
    switch (id) {
      case 'custom-dev': return techHeroBanner;
      case 'whatsapp-api': return connect360Hero;
      case 'saas-erp': return edupulseHero;
      case 'cloud-devops': return logitrackHero;
      case 'ai-automation': return techHeroBanner;
      case 'it-consulting': return carematrixHero;
      default: return techHeroBanner;
    }
  };

  return (
    <section id="services-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Full-Spectrum Service Offerings
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            End-to-End Enterprise Software & IT Consulting
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Whether you require bespoke software development, custom WhatsApp API integration, or 24/7 managed cloud infrastructure, ManageMax Solutions Pvt Ltd provides expert engineering partners for your team.
          </p>
        </div>

        {/* Services Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-xl group"
            >
              {/* Card Photo Banner */}
              <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                <img
                  src={getServiceImage(service.id)}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-white/20 backdrop-blur-sm text-white border border-white/30">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-xs font-bold">{service.title}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-slate-900/60 backdrop-blur-sm px-2 py-0.5 rounded text-slate-300">
                    #0{SERVICES.indexOf(service) + 1}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-xs text-slate-600 leading-relaxed">
                  {service.shortDesc}
                </p>

                {/* Key Deliverables Bullet List */}
                <div className="space-y-1.5 pt-2">
                  <span className="text-[11px] font-bold text-slate-800 uppercase tracking-wider block">
                    Key Deliverables:
                  </span>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {service.deliverables.slice(0, 3).map((item, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                        <span className="text-[11px]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Badges */}
                <div className="flex flex-wrap gap-1 pt-2">
                  {service.techStack.map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-600 border border-slate-200 font-mono">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                <button
                  onClick={() => setSelectedService(service)}
                  className="text-xs text-indigo-600 font-semibold hover:text-indigo-700 flex items-center gap-1 cursor-pointer"
                >
                  <span>Detailed Scope</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>

                <button
                  onClick={() => onNavigate('contact')}
                  className="px-3 py-1.5 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors cursor-pointer"
                >
                  Request Proposal
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 text-center space-y-3">
          <h3 className="text-xl font-bold text-slate-900">
            Unsure Which Architecture Fits Your Institution Best?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Use our AI Solutions Advisor or interactive Project Estimator to generate a complete technology roadmap, timeline, and preliminary cost projection in under 2 minutes.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('estimator')}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-xs shadow-md cursor-pointer"
            >
              Open Interactive Estimator
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-semibold text-xs transition-colors cursor-pointer"
            >
              Book Architect Call
            </button>
          </div>
        </div>

      </div>

      {/* Service Scope Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 shadow-2xl relative space-y-5 animate-in zoom-in-95 duration-200 text-slate-900">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 pr-10">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                {getServiceIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold text-indigo-600 uppercase">Detailed Service Scope</span>
                <h3 className="text-2xl font-extrabold text-slate-900">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              {selectedService.detailedDesc}
            </p>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Comprehensive Deliverables Package:
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {selectedService.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-slate-50 p-2 rounded border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-xs">
              <span className="font-bold text-slate-800 block mb-1">Ideal Client Profile:</span>
              <p className="text-slate-600">{selectedService.idealFor}</p>
            </div>

            <div className="pt-2 flex justify-end gap-3 border-t border-slate-100">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 rounded-lg bg-slate-100 text-slate-700 text-xs font-medium cursor-pointer border border-slate-200"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  onNavigate('contact');
                }}
                className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                Discuss This Service with ManageMax Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
