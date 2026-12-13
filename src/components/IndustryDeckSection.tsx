import React, { useEffect, useRef, useState } from 'react';
import { PageType } from '../types';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  Factory,
  Zap,
  HardHat,
  GraduationCap,
  Camera,
  Truck,
  Building2,
  Flame,
  Car,
  Landmark,
  Anchor
} from 'lucide-react';

interface IndustryDeckSectionProps {
  onNavigate: (page: PageType) => void;
  onSelectSector?: (sectorKey: string) => void;
  eyebrow?: string;
  headline?: string;
  subtitle?: string;
  ctaLabel?: string;
  ctaTarget?: PageType;
}

interface ArchCard {
  id: string;
  title: string;
  footerLabel: string;
  detail: string;
  sectorKey: string;
  gradient: string;
  textColor: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ARCH_CARDS: ArchCard[] = [
  {
    id: 'textiles',
    title: 'Textiles',
    footerLabel: 'LOOM & DYE-LOT QC',
    detail: 'Loom monitoring, dye-lot shade matching, and GSM wastage control.',
    sectorKey: 'Textiles',
    gradient: 'linear-gradient(155deg, #F6F7C4 0%, #E7EAA3 100%)',
    textColor: '#0B1221',
    icon: Layers,
  },
  {
    id: 'manufacturing',
    title: 'Manufacturing',
    footerLabel: 'LINE & OEE VISION',
    detail: 'Line monitoring, defect detection, and real-time OEE intelligence.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #FF9AA2 0%, #F45B69 100%)',
    textColor: '#0B1221',
    icon: Factory,
  },
  {
    id: 'energy',
    title: 'Energy & Utilities',
    footerLabel: 'SUBSTATION SAFETY',
    detail: 'Substation safety, perimeter security, and predictive asset health.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #FFEBD2 0%, #F8CCA3 100%)',
    textColor: '#0B1221',
    icon: Zap,
  },
  {
    id: 'construction',
    title: 'Construction',
    footerLabel: 'PPE & FALL VISION',
    detail: 'Worker PPE compliance, fall detection, and live site analytics.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #C7F5ED 0%, #99DEC8 100%)',
    textColor: '#0B1221',
    icon: HardHat,
  },
  {
    id: 'education',
    title: 'Education',
    footerLabel: 'CAMPUS & RFID ERP',
    detail: 'RFID gate attendance, UPI fee automation, and school bus GPS.',
    sectorKey: 'Education',
    gradient: 'linear-gradient(155deg, #3FC1A0 0%, #168F76 100%)',
    textColor: '#FFFFFF',
    icon: GraduationCap,
  },
  {
    id: 'ai-camera',
    title: 'AI Camera Vision',
    footerLabel: 'ACTIVITY & SUMMARY',
    detail: 'Real-time CCTV activity detection with daily executive AI summaries.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #FFF7C8 0%, #F5E79E 100%)',
    textColor: '#0B1221',
    icon: Camera,
  },
  {
    id: 'logistics',
    title: 'Logistics',
    footerLabel: 'YARD, DOCK & ANPR',
    detail: 'Yard management, automated dock bays, and vehicle ANPR logging.',
    sectorKey: 'Retail',
    gradient: 'linear-gradient(155deg, #2790CC 0%, #10659E 100%)',
    textColor: '#FFFFFF',
    icon: Truck,
  },
  {
    id: 'buildings',
    title: 'Smart Buildings',
    footerLabel: 'OCCUPANCY & ACCESS',
    detail: 'Occupancy intelligence, intrusion alerts, and visitor queue analytics.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #FCE7D6 0%, #ECC9B0 100%)',
    textColor: '#0B1221',
    icon: Building2,
  },
  {
    id: 'oil-gas',
    title: 'Oil & Gas',
    footerLabel: 'FLAME & LEAK AI',
    detail: 'Flame and smoke detection, hot-work permits, and leak monitoring.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #FFB02E 0%, #F96316 100%)',
    textColor: '#0B1221',
    icon: Flame,
  },
  {
    id: 'traffic',
    title: 'Traffic Surveillance',
    footerLabel: 'SPEED & INCIDENT AI',
    detail: 'Vehicle counting, speed monitoring, and instant incident detection.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #F3EEFF 0%, #DCD3FE 100%)',
    textColor: '#0B1221',
    icon: Car,
  },
  {
    id: 'smart-cities',
    title: 'Smart Cities',
    footerLabel: 'CROWD & SAFETY AI',
    detail: 'Public safety, crowd density analytics, and municipal monitoring.',
    sectorKey: 'AI Vision',
    gradient: 'linear-gradient(155deg, #E0F2FE 0%, #B3DDF9 100%)',
    textColor: '#0B1221',
    icon: Landmark,
  },
  {
    id: 'ports',
    title: 'Ports & Maritime',
    footerLabel: 'VESSEL & CONTAINER',
    detail: 'Vessel tracking, container handling vision, and perimeter security.',
    sectorKey: 'Retail',
    gradient: 'linear-gradient(155deg, #FFE4E6 0%, #FEC5CC 100%)',
    textColor: '#0B1221',
    icon: Anchor,
  },
];

export const IndustryDeckSection: React.FC<IndustryDeckSectionProps> = ({
  onNavigate,
  onSelectSector,
  eyebrow = 'Unified AI & Surveillance Ecosystem',
  headline = 'One Platform. Every Threat.',
  subtitle = 'ManageMax unifies AI surveillance, smart alerting, and predictive analytics into a single intelligent ecosystem.',
  ctaLabel = 'Explore All Solutions',
  ctaTarget = 'solutions',
}) => {
  // Start near middle so cards fan cleanly left & right like 8am Showcase
  const [activeIdx, setActiveIdx] = useState<number>(5);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [hasDealt, setHasDealt] = useState<boolean>(false);
  const [dealComplete, setDealComplete] = useState<boolean>(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || hasDealt) return;

    const triggerDeal = () => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setHasDealt(true);
        });
      });
    };

    if (typeof IntersectionObserver === 'undefined') {
      triggerDeal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          triggerDeal();
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasDealt]);

  useEffect(() => {
    if (!hasDealt || dealComplete) return;
    const timer = window.setTimeout(() => setDealComplete(true), 1750);
    return () => window.clearTimeout(timer);
  }, [hasDealt, dealComplete]);

  const handlePrev = () => setActiveIdx((prev) => (prev > 0 ? prev - 1 : ARCH_CARDS.length - 1));
  const handleNext = () => setActiveIdx((prev) => (prev < ARCH_CARDS.length - 1 ? prev + 1 : 0));

  const activeCard = ARCH_CARDS[activeIdx];

  return (
    <section
      id="industry-deck-section"
      ref={sectionRef}
      className="relative overflow-hidden py-10 sm:py-14 border-y border-slate-200/80"
      style={{
        background:
          'radial-gradient(ellipse 80% 60% at 50% 45%, #F2EEFF 0%, #FAF8FF 48%, #FFFFFF 100%)',
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F94D1E] block">
            {eyebrow}
          </span>
          <h2 className="text-3xl sm:text-5xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.14]">
            {headline}
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">{subtitle}</p>
        </div>
      </div>

      {/* Wide Horizontal Fanned Rainbow Arch (Exact 8am Showcase Playing-Card Fan) */}
      <div
        className="relative w-full h-[350px] sm:h-[400px] mt-10 sm:mt-14 flex items-center justify-center select-none overflow-hidden"
        onTouchStart={(e) => setTouchStartX(e.touches[0].clientX)}
        onTouchEnd={(e) => {
          if (touchStartX === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX;
          if (dx > 35) handlePrev();
          else if (dx < -35) handleNext();
          setTouchStartX(null);
        }}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') handlePrev();
          if (e.key === 'ArrowRight') handleNext();
        }}
        aria-label="Industry solutions card fan"
      >
        {ARCH_CARDS.map((card, idx) => {
          const offset = idx - activeIdx;
          const absOffset = Math.abs(offset);
          if (absOffset > 5) return null;

          const Icon = card.icon;
          const isCenter = offset === 0;
          const rotateDeg = offset * 6.5;
          const archDropY = offset * offset * 8.5;

          return (
            <div
              key={card.id}
              onClick={() => setActiveIdx(idx)}
              style={{
                background: card.gradient,
                color: card.textColor,
                transform: hasDealt
                  ? `translate3d(calc(${offset} * clamp(56px, 8.2vw, 118px)), ${archDropY}px, 0) rotate(${rotateDeg}deg) scale(${
                      isCenter ? 1.03 : Math.max(0.88, 1 - absOffset * 0.022)
                    })`
                  : 'translate3d(-34vw, 24px, 0) rotate(-14deg) scale(0.86)',
                zIndex: 30 - absOffset,
                opacity: hasDealt ? (absOffset === 5 ? 0.65 : 1) : 0,
                transitionDelay: !dealComplete ? `${(offset + 5) * 85}ms` : '0ms',
              }}
              className={`group absolute top-4 sm:top-6 w-[205px] sm:w-[245px] h-[275px] sm:h-[320px] rounded-[22px] border border-white/60 shadow-[0_18px_42px_-12px_rgba(11,18,33,0.25)] p-5 flex flex-col justify-between overflow-hidden cursor-pointer transition-[transform,opacity] ${
                dealComplete ? 'duration-500' : 'duration-[850ms]'
              } ease-[cubic-bezier(0.22,1,0.36,1)] hover:brightness-[1.02] ${
                isCenter ? 'ring-2 ring-[#0B1221]/15' : ''
              }`}
            >
              {/* Top-left crisp title */}
              <div className="relative z-10 pr-4">
                <h3 className="text-base sm:text-xl font-bold tracking-tight leading-snug">
                  {card.title}
                </h3>
              </div>

              {/* Giant Translucent Watermark Icon (matching 8am Showcase card art) */}
              <Icon
                className="w-32 h-32 sm:w-40 sm:h-40 absolute -right-4 top-1/2 -translate-y-1/2 opacity-[0.16] rotate-6 pointer-events-none"
                aria-hidden="true"
              />

              {/* Bottom-left uppercase label */}
              <div className="relative z-10 space-y-1.5">
                {isCenter && (
                  <p className="text-[11px] leading-snug opacity-85 font-medium line-clamp-2">
                    {card.detail}
                  </p>
                )}
                <div className="text-[10px] font-extrabold uppercase tracking-wider opacity-80">
                  {card.footerLabel}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Controls + High-Contrast Pill CTA Underneath */}
      <div className="max-w-7xl mx-auto px-4 flex flex-col items-center gap-4 mt-2">
        <div className="inline-flex items-center gap-2 rounded-full bg-white border border-slate-200 px-2 py-1 shadow-xs">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous industry card"
            className="w-8 h-8 rounded-full hover:bg-slate-100 text-[#0B1221] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-xs font-bold tabular-nums text-[#0B1221] min-w-[54px] text-center">
            {activeIdx + 1} / {ARCH_CARDS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next industry card"
            className="w-8 h-8 rounded-full hover:bg-slate-100 text-[#0B1221] flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            if (onSelectSector) {
              onSelectSector(activeCard.sectorKey);
            } else {
              onNavigate(ctaTarget);
            }
          }}
          className="px-7 py-3.5 rounded-full bg-[#0B1221] hover:bg-[#F94D1E] text-white font-semibold text-xs sm:text-sm shadow-md transition-colors cursor-pointer inline-flex items-center gap-2 group"
        >
          <span>{ctaLabel}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>
    </section>
  );
};
