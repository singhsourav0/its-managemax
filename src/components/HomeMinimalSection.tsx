import React, { useRef, lazy } from 'react';
import { PageType } from '../types';
import { CASE_STUDIES } from '../data/mockData';
import { LazySection } from './LazySection';
import { PartnerCtaCard } from './PartnerCtaCard';
import { ScrollReveal } from './ScrollReveal';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import carematrixHero from '../assets/images/carematrix_hero_1786479761228.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';

const PlatformSection = lazy(() =>
  import('./PlatformSection').then((m) => ({ default: m.PlatformSection }))
);
const IndustryDeckSection = lazy(() =>
  import('./IndustryDeckSection').then((m) => ({ default: m.IndustryDeckSection }))
);
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Cpu,
  CloudCog,
  MessageSquare,
  Lock,
  Workflow,
  Quote
} from 'lucide-react';

interface HomeMinimalSectionProps {
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}

const KEY_ACHIEVEMENTS = [
  {
    title: '450+ Schools Running EduPulse ERP',
    tag: 'Education',
    metric: '100K+ Students',
    img: edupulseHero,
    page: 'edupulse' as PageType,
  },
  {
    title: 'TexFlow Mill & Dye-Lot Automation',
    tag: 'Textiles',
    metric: '22% Less Wastage',
    img: logitrackHero,
    page: 'products' as PageType,
  },
  {
    title: 'VisionGuard AI Camera Activity Engine',
    tag: 'AI Vision',
    metric: '< 65ms Edge AI',
    img: techHeroBanner,
    page: 'products' as PageType,
  },
  {
    title: 'BriefMind Executive AI Summaries',
    tag: 'AI Reports',
    metric: '99.4% OCR',
    img: carematrixHero,
    page: 'workflowautomate' as PageType,
  },
  {
    title: '4.8M+ Daily WhatsApp Alerts',
    tag: 'Connect360',
    metric: '98% Open Rate',
    img: connect360Hero,
    page: 'connect360' as PageType,
  },
];

export const HomeMinimalSection: React.FC<HomeMinimalSectionProps> = ({
  onNavigate,
  onOpenProductDemo
}) => {
  const testimonials = CASE_STUDIES.filter((c) => c.testimonial);
  const testimonialTrackRef = useRef<HTMLDivElement>(null);

  const scrollTestimonials = (direction: 'left' | 'right') => {
    const el = testimonialTrackRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.85, 420);
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  return (
    <div className="bg-white text-[#0B1221]">
      {/* 1. ZeexAI-style KEY ACHIEVEMENTS */}
      <section className="mm-cv-auto py-8 sm:py-11 bg-[#F8FAFC] border-b border-slate-200/80 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#F94D1E]" />
              <p className="text-[11px] font-black uppercase tracking-[0.35em] text-[#0B1221]">
                Key Achievements
              </p>
            </div>

            <button
              onClick={() => onNavigate('portfolio')}
              className="group inline-flex items-center gap-2 rounded-full border border-[#0B1221]/15 bg-white px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#0B1221] hover:bg-[#0B1221] hover:text-white transition-colors cursor-pointer"
            >
              <span>Know More</span>
              <ArrowRight className="w-3 h-3 text-[#F94D1E] group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </div>

        <div className="mm-marquee-wrap relative w-full overflow-hidden">
          <div className="mm-marquee-track gap-5 px-4">
            {[...KEY_ACHIEVEMENTS, ...KEY_ACHIEVEMENTS].map((item, idx) => (
              <button
                key={`${item.tag}-${idx}`}
                onClick={() => onNavigate(item.page)}
                className="group relative h-36 w-72 sm:w-80 shrink-0 overflow-hidden rounded-xl border border-[#0B1221]/10 bg-white text-left mm-card-shadow cursor-pointer"
              >
                <img
                  src={item.img}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221]/90 via-[#0B1221]/40 to-[#0B1221]/15" />
                <div className="relative z-10 h-full p-4 flex flex-col justify-between text-white">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/15 border border-white/20">
                      {item.tag}
                    </span>
                    <span className="text-[10px] font-bold text-[#F94D1E] bg-white px-2 py-0.5 rounded-full">
                      {item.metric}
                    </span>
                  </div>
                  <div className="text-sm font-bold leading-snug">{item.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Centered 83%-Width Color-Coded Stacked Platform Section (Lazy Mounted) */}
      <LazySection minHeight="720px" rootMargin="420px 0px">
        <PlatformSection
          onNavigate={onNavigate}
          onOpenProductDemo={onOpenProductDemo}
        />
      </LazySection>

      {/* 3. Services We Provide (Lazy Mounted) */}
      <LazySection minHeight="360px" rootMargin="360px 0px">
      <section className="mm-cv-auto py-10 sm:py-12 bg-white border-b border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <ScrollReveal>
            <div className="text-center max-w-2xl mx-auto space-y-2.5">
              <h2 className="text-3xl sm:text-4xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.14]">
                Services We Provide
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Custom software engineering, AI vision systems, and enterprise automation tailored to how your team works.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { icon: Cpu, title: 'AI Camera & Activity Vision', desc: 'Turn existing CCTV feeds into real-time activity detection, safety alerts, and indexed video logs.' },
              { icon: Code2, title: 'Custom Web & ERP Systems', desc: 'Domain-specific platforms for education, textile manufacturing, healthcare, and multi-branch operations.' },
              { icon: Workflow, title: 'AI Report Summary & OCR', desc: 'Automated daily shift summaries, PDF invoice parsing, and WhatsApp executive briefings.' },
              { icon: MessageSquare, title: 'WhatsApp Business API', desc: 'Official Meta Cloud API messaging, multi-agent support inboxes, and instant payment reminders.' },
              { icon: CloudCog, title: 'Cloud & Edge DevOps', desc: 'Scalable AWS/GCP deployments, on-premise edge GPU setups, and zero-downtime CI/CD.' },
              { icon: Lock, title: 'Cybersecurity & Architecture', desc: 'ISO 27001 controls, encrypted data pipelines, and role-based enterprise governance.' },
            ].map(({ icon: Icon, title, desc }, idx) => (
              <ScrollReveal key={title} delayMs={(idx % 3) * 55}>
                <div
                  onClick={() => onNavigate('services')}
                  className="h-full p-6 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-slate-200 hover:border-[#F94D1E]/50 transition-colors space-y-3 cursor-pointer group"
                >
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 group-hover:bg-[#FFF4F0] group-hover:border-[#FED7CA] flex items-center justify-center transition-colors">
                    <Icon className="w-5 h-5 text-[#0B1221] group-hover:text-[#F94D1E] transition-colors" />
                  </div>
                  <h3 className="text-base font-bold text-[#0B1221] group-hover:text-[#F94D1E] transition-colors">
                    {title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
      </LazySection>

      {/* 4. Unified AI & Surveillance Ecosystem — 8am Showcase Fanned Card Arch (Lazy Mounted) */}
      <LazySection minHeight="560px" rootMargin="380px 0px">
        <IndustryDeckSection onNavigate={onNavigate} />
      </LazySection>

      {/* 4.5. Partner CTA Card (Directly Before Client Testimonials) */}
      <LazySection minHeight="220px" rootMargin="340px 0px">
        <section className="mm-cv-auto py-8 sm:py-11 bg-white border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollReveal>
              <PartnerCtaCard onNavigate={onNavigate} />
            </ScrollReveal>
          </div>
        </section>
      </LazySection>

      {/* 5. Client Testimonials (LAST section above Footer) — Manual Left/Right Rounded Controls (Lazy Mounted) */}
      <LazySection minHeight="320px" rootMargin="320px 0px">
      <section className="mm-cv-auto py-10 sm:py-12 bg-white">
        <ScrollReveal>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <h2 className="text-3xl sm:text-4xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.14]">
                Client Testimonials
              </h2>
              <p className="text-slate-600 text-sm sm:text-base">
                Trusted by organizations for dependable delivery and engineering depth.
              </p>
            </div>

            {/* Small Rounded Left / Right Navigation Buttons */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => scrollTestimonials('left')}
                aria-label="Previous testimonial"
                className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#0B1221] hover:border-[#0B1221] text-[#0B1221] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTestimonials('right')}
                aria-label="Next testimonial"
                className="w-9 h-9 rounded-full border border-slate-300 bg-white hover:bg-[#F94D1E] hover:border-[#F94D1E] text-[#0B1221] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div
            ref={testimonialTrackRef}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar pb-2"
          >
            {testimonials.map((study) => (
              <div
                key={study.id}
                className="w-[85vw] sm:w-[360px] lg:w-[390px] shrink-0 snap-start bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-5 mm-card-shadow"
              >
                <div className="space-y-3">
                  <Quote className="w-6 h-6 text-[#F94D1E]/60" />
                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                    &ldquo;{study.testimonial?.quote}&rdquo;
                  </p>
                </div>
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-bold text-[#0B1221]">{study.testimonial?.author}</div>
                    <div className="text-[11px] text-slate-500">
                      {study.testimonial?.role} · {study.testimonial?.organization}
                    </div>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-white border border-slate-200 text-[#F94D1E] shrink-0">
                    {study.sector}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </section>
      </LazySection>
    </div>
  );
};
