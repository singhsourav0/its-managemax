import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/mockData';
import { CaseStudy, PageType } from '../types';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { 
  Briefcase, 
  GraduationCap, 
  Stethoscope, 
  ShoppingBag, 
  CheckCircle2, 
  ArrowRight, 
  X, 
  Quote
} from 'lucide-react';

interface PortfolioSectionProps {
  onNavigate: (page: PageType) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onNavigate }) => {
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const sectors = ['All', 'Education', 'Healthcare', 'Retail & Logistics', 'Fintech'];

  const filteredStudies = CASE_STUDIES.filter((study) => {
    return selectedSector === 'All' || study.sector === selectedSector;
  });

  const getSectorIcon = (sector: string) => {
    switch (sector) {
      case 'Education': return <GraduationCap className="w-5 h-5 text-amber-600" />;
      case 'Healthcare': return <Stethoscope className="w-5 h-5 text-rose-600" />;
      case 'Retail & Logistics': return <ShoppingBag className="w-5 h-5 text-indigo-600" />;
      default: return <Briefcase className="w-5 h-5 text-indigo-600" />;
    }
  };

  const getCaseStudyImage = (sector: string) => {
    switch (sector) {
      case 'Education': return edupulseHero;
      case 'Healthcare': return carematrixHero;
      case 'Retail & Logistics': return logitrackHero;
      default: return techHeroBanner;
    }
  };

  return (
    <section id="portfolio-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Proven Industry Impact & Client Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Software Solutions Built to Perform Under Pressure
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Explore how ManageMax Solutions' custom software engineering and enterprise SaaS products delivered measurable operational efficiency for schools, hospitals, retail networks, and financial institutions.
          </p>
        </div>

        {/* Sector Filter Bar */}
        <div className="flex justify-center">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-white border border-slate-200 shadow-sm">
            {sectors.map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  selectedSector === sec
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        {/* Case Studies Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              id={`case-study-card-${study.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-indigo-300 overflow-hidden shadow-sm flex flex-col justify-between transition-all hover:shadow-xl group"
            >
              {/* Card Photo Banner */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={getCaseStudyImage(study.sector)}
                  alt={study.clientName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-xs font-bold text-white bg-slate-900/60 backdrop-blur-sm px-2.5 py-1 rounded-md">
                  {study.sector}
                </span>
                {study.featured && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-400 text-slate-950 shadow-sm">
                    Featured Impact
                  </span>
                )}
                <h3 className="absolute bottom-3 left-3 right-3 text-lg font-extrabold text-white">
                  {study.clientName}
                </h3>
              </div>

              <div className="p-6 space-y-4">
                <h4 className="text-base font-bold text-slate-800 leading-snug">
                  {study.title}
                </h4>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {study.summary}
                </p>

                {/* Key Metrics Highlight Grid */}
                <div className="grid grid-cols-3 gap-2 bg-slate-50 p-3 rounded-xl text-center border border-slate-200">
                  {study.metrics.map((m, idx) => (
                    <div key={idx}>
                      <span className="text-xs font-extrabold text-indigo-700 block">{m.value}</span>
                      <span className="text-[9px] text-slate-500 block">{m.label}</span>
                    </div>
                  ))}
                </div>

                {/* Testimonial Snippet */}
                {study.testimonial && (
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 space-y-1 text-xs italic text-slate-700">
                    <p className="line-clamp-2 font-serif">"{study.testimonial.quote}"</p>
                    <span className="text-[10px] font-bold text-slate-500 not-italic block text-right">
                      — {study.testimonial.author}, {study.testimonial.organization}
                    </span>
                  </div>
                )}
              </div>

              {/* Action Link */}
              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                <div className="flex flex-wrap gap-1">
                  {study.techUsed.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="px-2 py-0.5 rounded bg-slate-100 text-[10px] text-slate-600 font-mono border border-slate-200">
                      {tech}
                    </span>
                  ))}
                </div>

                <button
                  onClick={() => setSelectedCaseStudy(study)}
                  className="px-4 py-2 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
                >
                  <span>Full Case Study</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Full Case Study Modal */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full p-6 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto animate-in zoom-in-95 duration-200 text-slate-900">
            <button
              onClick={() => setSelectedCaseStudy(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-slate-900 transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-100 pb-4 pr-10 space-y-1">
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                {selectedCaseStudy.sector} Implementation Report
              </span>
              <h3 className="text-2xl font-extrabold text-slate-900">{selectedCaseStudy.clientName}</h3>
              <p className="text-xs text-slate-600 font-medium">{selectedCaseStudy.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-slate-800 uppercase block">The Challenge:</span>
                <p className="text-xs text-slate-600 leading-relaxed">{selectedCaseStudy.challenge}</p>
              </div>

              <div className="bg-indigo-50/60 p-4 rounded-xl border border-indigo-200 space-y-2">
                <span className="text-xs font-bold text-indigo-900 uppercase block">The ManageMax Solution:</span>
                <p className="text-xs text-slate-700 leading-relaxed">{selectedCaseStudy.solution}</p>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-800 uppercase tracking-wider block">
                Quantified Business Results:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedCaseStudy.metrics.map((m, idx) => (
                  <div key={idx} className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-center">
                    <span className="text-xl font-extrabold text-indigo-700 block">{m.value}</span>
                    <span className="text-xs text-slate-600 font-medium block mt-0.5">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedCaseStudy.testimonial && (
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2 relative">
                <Quote className="w-6 h-6 text-indigo-300 absolute top-3 right-3 opacity-50" />
                <p className="text-xs italic text-slate-700 font-serif leading-relaxed">
                  "{selectedCaseStudy.testimonial.quote}"
                </p>
                <div className="text-xs font-bold text-slate-900 not-italic">
                  {selectedCaseStudy.testimonial.author} — <span className="text-slate-500 font-normal">{selectedCaseStudy.testimonial.organization}</span>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">
                Want similar operational gains for your organization?
              </span>
              <button
                onClick={() => {
                  setSelectedCaseStudy(null);
                  onNavigate('contact');
                }}
                className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
              >
                Schedule Architecture Consultation
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
