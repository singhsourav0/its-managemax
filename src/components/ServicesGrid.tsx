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
      case 'Code2':
        return <Code2 className="w-5 h-5 text-[#F94D1E]" />;
      case 'MessageSquareText':
        return <MessageSquareText className="w-5 h-5 text-emerald-600" />;
      case 'ServerHandshake':
        return <Handshake className="w-5 h-5 text-[#0B1221]" />;
      case 'Zap':
        return <Zap className="w-5 h-5 text-[#F94D1E]" />;
      case 'CloudCog':
        return <CloudCog className="w-5 h-5 text-[#0B1221]" />;
      default:
        return <ShieldCheck className="w-5 h-5 text-[#F94D1E]" />;
    }
  };

  const getServiceImage = (id: string) => {
    switch (id) {
      case 'custom-dev':
        return techHeroBanner;
      case 'whatsapp-api':
        return connect360Hero;
      case 'saas-erp':
        return edupulseHero;
      case 'cloud-devops':
        return logitrackHero;
      case 'ai-automation':
        return techHeroBanner;
      case 'it-consulting':
        return carematrixHero;
      default:
        return techHeroBanner;
    }
  };

  return (
    <section id="services-section" className="py-14 sm:py-16 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
            Engineering &amp; Consulting
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] tracking-tight">
            End-to-End Enterprise Software &amp; Cloud Services
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Bespoke software engineering, official Meta WhatsApp API integration, and 24/7 managed cloud infrastructure tailored to your workflows.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-[#F94D1E]/50 overflow-hidden mm-card-shadow flex flex-col justify-between transition-colors group"
            >
              <div className="relative h-40 w-full overflow-hidden bg-slate-100">
                <img
                  src={getServiceImage(service.id)}
                  alt={service.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/85 via-[#0B1221]/25 to-transparent" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 rounded-lg bg-white text-[#0B1221]">
                      {getServiceIcon(service.iconName)}
                    </div>
                    <span className="text-xs font-bold">{service.title}</span>
                  </div>
                  <span className="text-[10px] font-mono bg-[#0B1221]/80 px-2 py-0.5 rounded text-slate-200">
                    #0{index + 1}
                  </span>
                </div>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <p className="text-xs text-slate-600 leading-relaxed">{service.shortDesc}</p>

                  <div className="space-y-1.5">
                    <span className="text-[11px] font-bold text-[#0B1221] uppercase tracking-wider block">
                      Key Deliverables
                    </span>
                    <ul className="space-y-1 text-xs text-slate-700">
                      {service.deliverables.slice(0, 3).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#F94D1E] shrink-0 mt-0.5" />
                          <span className="text-[11px]">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-1 pt-1">
                    {service.techStack.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#F8FAFC] text-[10px] text-slate-600 border border-slate-200 font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="text-xs text-[#0B1221] font-semibold hover:text-[#F94D1E] flex items-center gap-1 cursor-pointer transition-colors"
                  >
                    <span>Detailed Scope</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onNavigate('contact')}
                    className="px-3 py-1.5 rounded-lg bg-[#FFF4F0] hover:bg-[#F94D1E] text-[#F94D1E] hover:text-white border border-[#FED7CA] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Request Proposal
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#F8FAFC] border border-slate-200 rounded-2xl p-6 sm:p-8 text-center space-y-3">
          <h3 className="text-xl font-bold text-[#0B1221]">
            Unsure Which Architecture Fits Your Institution Best?
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Book a 30-minute architecture call or test our WhatsApp API Sandbox directly to see ManageMax in action.
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              onClick={() => onNavigate('whatsapp')}
              className="px-5 py-2.5 rounded-xl bg-[#0B1221] hover:bg-[#F94D1E] text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              Open WhatsApp API Sandbox
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-[#0B1221] border border-slate-300 font-semibold text-xs transition-colors cursor-pointer"
            >
              Book Architect Call
            </button>
          </div>
        </div>
      </div>

      {selectedService && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1221]/50 flex items-center justify-center p-4"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 shadow-2xl relative space-y-5 text-[#0B1221]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedService(null)}
              aria-label="Close service scope"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#0B1221] transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 border-b border-slate-100 pb-4 pr-10">
              <div className="p-3 rounded-xl bg-[#FFF4F0] border border-[#FED7CA]">
                {getServiceIcon(selectedService.iconName)}
              </div>
              <div>
                <span className="text-xs font-bold text-[#F94D1E] uppercase">Detailed Service Scope</span>
                <h3 className="text-2xl font-extrabold text-[#0B1221]">{selectedService.title}</h3>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{selectedService.detailedDesc}</p>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0B1221] uppercase tracking-wider block">
                Deliverables Package
              </span>
              <ul className="space-y-1.5 text-xs text-slate-700">
                {selectedService.deliverables.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 bg-[#F8FAFC] p-2.5 rounded-lg border border-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-[#F94D1E] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-[#F8FAFC] p-3 rounded-lg border border-slate-200 text-xs">
              <span className="font-bold text-[#0B1221] block mb-1">Ideal Client Profile</span>
              <p className="text-slate-600">{selectedService.idealFor}</p>
            </div>

            <div className="pt-2 flex justify-end gap-3 border-t border-slate-100">
              <button
                onClick={() => setSelectedService(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-[#0B1221] text-xs font-medium cursor-pointer border border-slate-200"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  onNavigate('contact');
                }}
                className="px-4 py-2 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer"
              >
                Discuss With ManageMax Lead
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
