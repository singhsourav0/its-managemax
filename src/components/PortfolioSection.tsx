import React, { useState } from 'react';
import { CASE_STUDIES } from '../data/mockData';
import { CaseStudy, PageType } from '../types';
import { LazySection } from './LazySection';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import { ArrowRight, X, Quote, Award, ArrowUpRight } from 'lucide-react';

interface PortfolioSectionProps {
  onNavigate: (page: PageType) => void;
}

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({ onNavigate }) => {
  const [selectedSector, setSelectedSector] = useState<string>('All');
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<CaseStudy | null>(null);

  const sectors = ['All', 'Education', 'Retail & Logistics', 'Healthcare', 'Fintech'];

  const filteredStudies = CASE_STUDIES.filter((study) => {
    return selectedSector === 'All' || study.sector === selectedSector;
  });

  const getCaseStudyImage = (study: CaseStudy) => {
    if (study.sector === 'Education') return edupulseHero;
    if (study.sector === 'Healthcare') return carematrixHero;
    if (study.sector === 'Retail & Logistics') return logitrackHero;
    return techHeroBanner;
  };

  const featuredLead = filteredStudies[0];
  const restStudies = filteredStudies.slice(1);

  return (
    <section id="portfolio-section" className="bg-white text-[#0B1221] min-h-screen">
      {/* 1. Editorial Header + Pill Filter Bar */}
      <div className="pt-10 sm:pt-12 pb-8 border-b border-slate-200/80 bg-gradient-to-b from-[#FFFBF6] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="inline-flex items-center gap-2 text-[#F94D1E] text-xs font-semibold uppercase tracking-widest bg-[#FFF4F0] border border-[#FED7CA] px-3.5 py-1 rounded-full">
              <Award className="w-3.5 h-3.5" />
              <span>Key Achievements &amp; Case Studies</span>
            </span>
            <h1 className="text-3xl sm:text-5xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.12]">
              Software Built to Perform{' '}
              <span className="text-[#F94D1E]">Under Pressure</span>
            </h1>
            <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Verified outcomes across 450+ campuses, textile mills, multi-specialty hospitals, retail chains, and high-volume automation pipelines.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-[#F8FAFC] border border-slate-200">
              {sectors.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setSelectedSector(sec)}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-colors cursor-pointer ${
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
        </div>
      </div>

      {/* 2. Featured Spotlight Story */}
      {featuredLead && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
          <div
            onClick={() => setSelectedCaseStudy(featuredLead)}
            className="group rounded-[2rem] bg-[#0B1221] text-white overflow-hidden border border-slate-800 grid grid-cols-1 lg:grid-cols-12 cursor-pointer transition-transform duration-300 hover:-translate-y-0.5"
          >
            <div className="lg:col-span-6 relative min-h-[260px] sm:min-h-[340px] bg-black overflow-hidden">
              <img
                src={getCaseStudyImage(featuredLead)}
                alt={featuredLead.clientName}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-[#0B1221]/90 hidden lg:block" />
              <div className="absolute top-5 left-5 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F94D1E] text-white text-[11px] font-semibold">
                <span>Featured Deployment · {featuredLead.sector}</span>
              </div>
            </div>

            <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between space-y-6">
              <div className="space-y-3">
                <span className="text-xs uppercase tracking-widest text-[#FF8A65] font-semibold block">
                  01 · {featuredLead.clientName}
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-snug">
                  {featuredLead.title}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {featuredLead.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 py-4 border-y border-white/10">
                {featuredLead.metrics.map((m, idx) => (
                  <div key={idx}>
                    <span className="text-lg sm:text-xl font-semibold text-white block">{m.value}</span>
                    <span className="text-[11px] text-slate-400 block">{m.label}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {featuredLead.techUsed.slice(0, 3).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B1221] group-hover:bg-[#F94D1E] group-hover:text-white text-xs font-medium transition-colors shrink-0">
                  <span>Inspect Report</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. Architectural Editorial Case Study Cards (Lazy Mounted on Scroll) */}
      <LazySection minHeight="360px">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-9 sm:py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {restStudies.map((study, idx) => {
              const displayNum = `0${idx + 2}`;
              return (
                <article
                  key={study.id}
                  id={`case-study-card-${study.id}`}
                  className="bg-[#F8FAFC] hover:bg-white rounded-[28px] border border-slate-200/90 hover:border-[#F94D1E]/40 overflow-hidden flex flex-col justify-between transition-all duration-300 group"
                >
                  <div className="relative h-52 w-full overflow-hidden bg-[#0B1221]">
                    <img
                      src={getCaseStudyImage(study)}
                      alt={study.clientName}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/95 via-[#0B1221]/35 to-transparent" />
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/95 text-[#0B1221] text-[11px] font-medium">
                        {study.sector}
                      </span>
                      <span className="text-xs font-semibold text-white/80 bg-[#0B1221]/70 px-2.5 py-0.5 rounded-full">
                        {displayNum}
                      </span>
                    </div>
                    <h3 className="absolute bottom-4 left-5 right-5 text-xl font-medium text-white tracking-tight">
                      {study.clientName}
                    </h3>
                  </div>

                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                    <div className="space-y-4">
                      <h4 className="text-base sm:text-lg font-medium text-[#0B1221] leading-snug">
                        {study.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {study.summary}
                      </p>

                      {/* Clean Hairline KPI Row */}
                      <div className="grid grid-cols-3 divide-x divide-slate-200 py-3 border-y border-slate-200/90 text-center">
                        {study.metrics.map((m, mIdx) => (
                          <div key={mIdx} className="px-2">
                            <span className="text-sm sm:text-base font-semibold text-[#0B1221] block">
                              {m.value}
                            </span>
                            <span className="text-[10px] sm:text-[11px] text-slate-500 block mt-0.5">
                              {m.label}
                            </span>
                          </div>
                        ))}
                      </div>

                      {study.testimonial && (
                        <blockquote className="pl-3.5 border-l-2 border-[#F94D1E] space-y-1 text-xs text-slate-700">
                          <p className="line-clamp-2 italic">&ldquo;{study.testimonial.quote}&rdquo;</p>
                          <footer className="text-[11px] font-medium text-slate-500">
                            {study.testimonial.author} · {study.testimonial.organization}
                          </footer>
                        </blockquote>
                      )}
                    </div>

                    <div className="pt-2 flex items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {study.techUsed.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-0.5 rounded-full bg-white text-[11px] text-slate-600 border border-slate-200"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedCaseStudy(study)}
                        className="px-4 py-2 rounded-full bg-[#0B1221] group-hover:bg-[#F94D1E] text-white text-xs font-medium transition-colors cursor-pointer inline-flex items-center gap-1.5 shrink-0"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </LazySection>

      {/* 4. Case Study Modal */}
      {selectedCaseStudy && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1221]/60 flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedCaseStudy(null)}
        >
          <div
            className="bg-white rounded-3xl border border-slate-200 max-w-3xl w-full p-6 sm:p-8 shadow-2xl relative space-y-6 max-h-[90vh] overflow-y-auto text-[#0B1221]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCaseStudy(null)}
              aria-label="Close case study"
              className="absolute top-5 right-5 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#0B1221] transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-100 pb-4 pr-10 space-y-1.5">
              <span className="text-xs font-semibold text-[#F94D1E] uppercase tracking-widest">
                {selectedCaseStudy.sector} Implementation Report
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium text-[#0B1221] tracking-tight">
                {selectedCaseStudy.clientName}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">{selectedCaseStudy.title}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-xs font-semibold text-[#0B1221] uppercase tracking-wider block">
                  The Challenge
                </span>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {selectedCaseStudy.challenge}
                </p>
              </div>

              <div className="bg-[#FFF4F0] p-5 rounded-2xl border border-[#FED7CA] space-y-2">
                <span className="text-xs font-semibold text-[#F94D1E] uppercase tracking-wider block">
                  The ManageMax Solution
                </span>
                <p className="text-xs sm:text-sm text-[#0B1221] leading-relaxed">
                  {selectedCaseStudy.solutionProvided}
                </p>
              </div>
            </div>

            <div className="space-y-2.5">
              <span className="text-xs font-semibold text-[#0B1221] uppercase tracking-wider block">
                Quantified Business Results
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {selectedCaseStudy.metrics.map((m, idx) => (
                  <div key={idx} className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200 text-center">
                    <span className="text-xl font-semibold text-[#F94D1E] block">{m.value}</span>
                    <span className="text-xs text-slate-600 block mt-0.5">{m.label}</span>
                  </div>
                ))}
              </div>
            </div>

            {selectedCaseStudy.testimonial && (
              <div className="bg-[#FAF6EE] p-5 rounded-2xl border border-[#0B1221]/10 space-y-2 relative">
                <Quote className="w-6 h-6 text-[#F94D1E] absolute top-4 right-4 opacity-30" />
                <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed pr-8">
                  &ldquo;{selectedCaseStudy.testimonial.quote}&rdquo;
                </p>
                <div className="text-xs font-medium text-[#0B1221]">
                  {selectedCaseStudy.testimonial.author} —{' '}
                  <span className="text-slate-500">{selectedCaseStudy.testimonial.organization}</span>
                </div>
              </div>
            )}

            <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-100">
              <span className="text-xs text-slate-500">Want similar operational gains?</span>
              <button
                type="button"
                onClick={() => {
                  setSelectedCaseStudy(null);
                  onNavigate('contact');
                }}
                className="px-6 py-2.5 rounded-full bg-[#0B1221] hover:bg-[#F94D1E] text-white font-medium text-xs transition-colors cursor-pointer"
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
