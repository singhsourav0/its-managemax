import React, { useEffect, useRef, useState } from 'react';
import { PageType } from '../types';
import edupulseHero from '../assets/images/edupulse_hero_1786479748518.jpg';
import logitrackHero from '../assets/images/logitrack_hero_1786479773473.jpg';
import connect360Hero from '../assets/images/connect360_hero_1786479784257.jpg';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import {
  ArrowRight,
  GraduationCap,
  Layers,
  Camera,
  FileText,
  MessageSquare,
  Play,
  Check
} from 'lucide-react';

interface PlatformSectionProps {
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}

interface PlatformProject {
  id: string;
  demoId: string;
  route: PageType;
  tag: string;
  title: string;
  summary: string;
  highlights: string[];
  icon: React.ComponentType<{ className?: string }>;
  cardBg: string;
  borderColor: string;
  accentHex: string;
  accentSoftBg: string;
  stickyTop: string;
  img: string;
  previewType: 'image' | 'camera' | 'summary';
}

const PLATFORM_PROJECTS: PlatformProject[] = [
  {
    id: 'platform-education',
    demoId: 'edupulse',
    route: 'edupulse',
    tag: 'Education',
    title: 'EduPulse AI',
    summary: 'Complete cloud ERP for schools, colleges, and university campuses.',
    highlights: [
      'RFID attendance & instant parent alerts',
      'Automated UPI fees & receipts',
      'Board-ready report cards & bus GPS',
    ],
    icon: GraduationCap,
    cardBg: 'bg-[#0B1221]',
    borderColor: 'border-white/10',
    accentHex: '#F94D1E',
    accentSoftBg: 'bg-[#F94D1E]/15 text-[#FF7A55] border-[#F94D1E]/30',
    stickyTop: 'top-[4.5rem] sm:top-20 lg:top-24',
    img: edupulseHero,
    previewType: 'image',
  },
  {
    id: 'platform-textiles',
    demoId: 'texflow',
    route: 'products',
    tag: 'Textiles',
    title: 'TexFlow ERP',
    summary: 'End-to-end production software for spinning, weaving, dyeing, and garment units.',
    highlights: [
      'Yarn lot & loom beam tracking',
      'Dyeing recipe & shade QC control',
      'Cut-to-pack costing & GST dispatch',
    ],
    icon: Layers,
    cardBg: 'bg-[#062C24]',
    borderColor: 'border-emerald-300/15',
    accentHex: '#F59E0B',
    accentSoftBg: 'bg-amber-400/15 text-amber-300 border-amber-400/30',
    stickyTop: 'top-[4.85rem] sm:top-24 lg:top-28',
    img: logitrackHero,
    previewType: 'image',
  },
  {
    id: 'platform-camera',
    demoId: 'visionguard',
    route: 'products',
    tag: 'AI Camera',
    title: 'VisionGuard AI',
    summary: 'Real-time CCTV activity detection, safety compliance, and automated incident clips.',
    highlights: [
      'Human activity & zone detection',
      'PPE & floor safety alerts',
      'Works on existing IP/RTSP cameras',
    ],
    icon: Camera,
    cardBg: 'bg-[#17131C]',
    borderColor: 'border-rose-400/20',
    accentHex: '#FF453A',
    accentSoftBg: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    stickyTop: 'top-[5.2rem] sm:top-28 lg:top-32',
    img: techHeroBanner,
    previewType: 'camera',
  },
  {
    id: 'platform-summary',
    demoId: 'briefmind',
    route: 'workflowautomate',
    tag: 'AI Reports',
    title: 'BriefMind AI',
    summary: 'Turns raw camera logs, PDFs, and daily operations into concise executive summaries.',
    highlights: [
      'Automated daily shift briefings',
      'Fast PDF & GST invoice OCR',
      'Scheduled WhatsApp & email digests',
    ],
    icon: FileText,
    cardBg: 'bg-[#0D1E45]',
    borderColor: 'border-sky-300/20',
    accentHex: '#38BDF8',
    accentSoftBg: 'bg-sky-400/15 text-sky-300 border-sky-400/30',
    stickyTop: 'top-[5.55rem] sm:top-32 lg:top-36',
    img: techHeroBanner,
    previewType: 'summary',
  },
  {
    id: 'platform-ai-suite',
    demoId: 'connect360',
    route: 'connect360',
    tag: 'WhatsApp & AI',
    title: 'Connect360 AI',
    summary: 'Official Meta WhatsApp API and custom AI copilots connected to your workflows.',
    highlights: [
      'Verified WhatsApp alerts & receipts',
      'Shared inbox & AI support bots',
      'Direct ERP & webhook integration',
    ],
    icon: MessageSquare,
    cardBg: 'bg-[#21102E]',
    borderColor: 'border-fuchsia-300/20',
    accentHex: '#FB7185',
    accentSoftBg: 'bg-pink-400/15 text-pink-200 border-pink-400/30',
    stickyTop: 'top-[5.9rem] sm:top-36 lg:top-40',
    img: connect360Hero,
    previewType: 'image',
  },
];

const PlatformCard: React.FC<{
  project: PlatformProject;
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}> = ({ project, onNavigate, onOpenProductDemo }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const Icon = project.icon;

  return (
    <div
      id={project.id}
      ref={cardRef}
      className={`sticky ${project.stickyTop} transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-14 scale-[0.98]'
      }`}
    >
      <div
        className={`${project.cardBg} text-white rounded-3xl sm:rounded-[2rem] border ${project.borderColor} shadow-[0_30px_70px_-20px_rgba(11,18,33,0.45)] overflow-hidden`}
      >
        <div className="p-6 sm:p-10 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Minimalist Left Content */}
          <div className="lg:col-span-6 space-y-5">
            <span
              className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider border ${project.accentSoftBg}`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{project.tag}</span>
            </span>

            <div className="space-y-2.5">
              <h3 className="text-3xl sm:text-4xl font-medium tracking-[-0.03em] leading-[1.15] text-white">
                {project.title}
              </h3>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-md">
                {project.summary}
              </p>
            </div>

            <ul className="space-y-2.5 pt-1">
              {project.highlights.map((item) => (
                <li key={item} className="flex items-center gap-2.5 text-xs sm:text-sm text-white/90">
                  <Check className="w-4 h-4 shrink-0" style={{ color: project.accentHex }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenProductDemo(project.demoId)}
                style={{ backgroundColor: project.accentHex }}
                className="px-5 py-2.5 rounded-full text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 hover:opacity-90 transition-opacity cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Launch Demo</span>
              </button>
              <button
                onClick={() => onNavigate(project.route)}
                className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <span>Explore</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Uncluttered Right Visual */}
          <div className="lg:col-span-6">
            <div className="bg-white/[0.06] border border-white/15 rounded-3xl p-2.5">
              {project.previewType === 'camera' ? (
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black">
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-55"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/25" />
                  <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-black/70 border border-rose-500/40 text-[10px] font-mono text-rose-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                    LIVE VISION
                  </div>
                  <div className="absolute left-[14%] top-[28%] w-[34%] h-[44%] border-2 border-[#FF453A] rounded-md pointer-events-none">
                    <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-[#FF453A] text-white text-[9px] font-mono font-bold whitespace-nowrap">
                      Activity Detected
                    </span>
                  </div>
                  <div className="absolute right-[12%] top-[36%] w-[26%] h-[36%] border-2 border-emerald-400 rounded-md pointer-events-none">
                    <span className="absolute -top-5 left-0 px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 text-[9px] font-mono font-bold whitespace-nowrap">
                      PPE Verified
                    </span>
                  </div>
                </div>
              ) : project.previewType === 'summary' ? (
                <div className="rounded-2xl bg-[#071129] border border-sky-400/20 p-5 sm:p-6 space-y-3">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-sky-300">
                    AI Report Summary
                  </div>
                  <div className="space-y-2.5">
                    {[
                      'Production floor running at 94% capacity',
                      '2 safety events flagged across Shift B',
                      '42 vendor GST invoices synced to ERP',
                    ].map((line) => (
                      <div
                        key={line}
                        className="px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/10 text-xs text-white/90"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-black">
                  <img
                    src={project.img}
                    alt={project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover opacity-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const PlatformSection: React.FC<PlatformSectionProps> = ({
  onNavigate,
  onOpenProductDemo
}) => {
  return (
    <section
      id="home-platform-section"
      className="py-10 sm:py-14 bg-[#F8FAFC] border-b border-slate-200/80"
    >
      {/* Centered 82-84%-width Header */}
      <div className="w-[84%] sm:w-[82%] lg:w-[83%] max-w-[1440px] mx-auto mb-7 sm:mb-9">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 rounded-full bg-[#F94D1E]" />
            <span className="text-[11px] font-black uppercase tracking-[0.35em] text-[#0B1221]">
              Platform
            </span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.14]">
            Core Products Engineered for Real Operations
          </h2>
        </div>
      </div>

      {/* Centered 82-84% Width Stacked Scroll-Up Project Cards */}
      <div className="w-[84%] sm:w-[82%] lg:w-[83%] max-w-[1440px] mx-auto space-y-10 lg:space-y-16">
        {PLATFORM_PROJECTS.map((project) => (
          <PlatformCard
            key={project.id}
            project={project}
            onNavigate={onNavigate}
            onOpenProductDemo={onOpenProductDemo}
          />
        ))}
      </div>
    </section>
  );
};
