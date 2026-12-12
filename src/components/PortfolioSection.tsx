import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/mockData';
import { CaseStudy, PageType } from '../types';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { ArrowRight, X, Quote } from 'lucide-react';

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

  const getCaseStudyImage = (sector: string) => {
    switch (sector) {
      case 'Education':
        return edupulseHero;
      case 'Healthcare':
        return carematrixHero;
      case 'Retail & Logistics':
        return logitrackHero;
      default:
        return techHeroBanner;
    }
  };

  return (
    <section id="portfolio-section" className="py-14 sm:py-16 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
            Proven Industry Impact &amp; Case Studies
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] tracking-tight">
            Software Built to Perform Under Pressure
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Explore how ManageMax Solutions delivered measurable efficiency for schools, hospitals, retail networks, and financial organizations.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            {sectors.map((sec) => (
              <button
                key={sec}
                onClick={() => setSelectedSector(sec)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  selectedSector === sec
                    ? 'bg-[#0B1221] text-white'
                    : 'text-slate-600 hover:text-[#0B1221] hover:bg-white'
                }`}
              >
                {sec}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredStudies.map((study) => (
            <div
              key={study.id}
              id={`case-study-card-${study.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-[#F94D1E]/50 overflow-hidden mm-card-shadow flex flex-col justify-between transition-colors group"
            >
              <div className="relative h-44 w-full overflow-hidden bg-slate-100">
                <img
                  src={getCaseStudyImage(study.sector)}
                  alt={study.clientName}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/80 via-transparent to-transparent" />
                <span className="absolute top-3 left-3 text-xs font-semibold text-white bg-[#0B1221]/85 px-2.5 py-1 rounded-md">
                  {study.sector}
                </span>
                {study.featured && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#F94D1E] text-white">
                    Featured Impact
                  </span>
                )}
                <h3 className="absolute bottom-3 left-3 right-3 text-lg font-extrabold text-white">
                  {study.clientName}
                </h3>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-4">
                  <h4 className="text-base font-bold text-[#0B1221] leading-snug">{study.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{study.summary}</p>

                  <div className="grid grid-cols-3 gap-2 bg-[#F8FAFC] p-3 rounded-xl text-center border border-slate-200">
                    {study.metrics.map((m, idx) => (
                      <div key={idx}>
                        <span className="text-xs font-extrabold text-[#0B1221] block">{m.value}</span>
                        <span className="text-[10px] text-slate-500 block">{m.label}</span>
                      </div>
                    ))}
                  </div>

                  {study.testimonial && (
                    <div className="bg-[#F8FAFC] p-3 rounded-xl border border-slate-200 space-y-1 text-xs italic text-slate-700">
                      <p className="line-clamp-2">&ldquo;{study.testimonial.quote}&rdquo;</p>
                      <span className="text-[10px] font-bold text-slate-500 not-italic block text-right">
                        — {study.testimonial.author}, {study.testimonial.organization}
                      </span>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1">
                    {study.techUsed.slice(0, 3).map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded bg-[#F8FAFC] text-[10px] text-slate-600 font-mono border border-slate-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <button
                    onClick={() => setSelectedCaseStudy(study)}
                    className="px-4 py-2 rounded-xl bg-[#FFF4F0] hover:bg-[#F94D1E] text-[#F94D1E] hover:text-white border border-[#FED7CA] text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 shrink-0"
                  >
                    <span>Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedCaseStudy && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1221]/50 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedCaseStudy(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-3xl w-full p-6 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto text-[#0B1221]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedCaseStudy(null)}
              aria-label="Close case study"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#0B1221] transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-100 pb-4 pr-10 space-y-1">
              <span className="text-xs font-bold text-[#F94D1E] uppercase tracking-wider">
                {selectedCaseStudy.sector} Implementation Report
              </span>
              <h3 className="text-2xl font-extrabold text-[#0B1221]">{selectedCaseStudy.clientName}</h3>
              <p className="text-xs text-slate-600 font-medium">{selectedCaseStudy.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-2">
                <span className="text-xs font-bold text-[#0B1221] uppercase block">The Challenge</span>
                <p className="text-xs text-slate-600 leading-relaxed">{selectedCaseStudy.challenge}</p>
              </div>

              <div className="bg-[#FFF4F0] p-4 rounded-xl border border-[#FED7CA] space-y-2">
                <span className="text-xs font-bold text-[#F94D1E] uppercase block">The ManageMax Solution</span>
                <p className="text-xs text-[#0B1221] leading-relaxed">{selectedCaseStudy.solutionProvided}</p>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-bold text-[#0B1221] uppercase tracking-wider block">
                Quantified Business Results
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedCaseStudy.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#F8FAFC] p-3 rounded-xl border border-slate-200 text-center">
                    <span className="text-xl font-extrabold text-[#F94D1E] block">{m.value}</span>
                    <span className="text-xs text-slate-600 font-medium block mt-0.5">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedCaseStudy.testimonial && (
              <div className="bg-[#F8FAFC] p-4 rounded-xl border border-slate-200 space-y-2 relative">
                <Quote className="w-6 h-6 text-[#F94D1E] absolute top-3 right-3 opacity-30" />
                <p className="text-xs italic text-slate-700 leading-relaxed">
                  &ldquo;{selectedCaseStudy.testimonial.quote}&rdquo;
                </p>
                <div className="text-xs font-bold text-[#0B1221]">
                  {selectedCaseStudy.testimonial.author} —{' '}
                  <span className="text-slate-500 font-normal">{selectedCaseStudy.testimonial.organization}</span>
                </div>
              </div>
            )}

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">Want similar operational gains?</span>
              <button
                onClick={() => {
                  setSelectedCaseStudy(null);
                  onNavigate('contact');
                }}
                className="px-5 py-2.5 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer"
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
