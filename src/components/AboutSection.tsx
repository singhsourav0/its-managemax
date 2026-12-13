import React, { useState } from 'react';
import { COMPANY_INFO, SAAS_PRODUCTS } from '../data/mockData';
import { PageType } from '../types';
import { pageToPath } from '../routes';
import { LazySection } from './LazySection';
import { PartnerCtaCard } from './PartnerCtaCard';
import techHeroBanner from '../assets/images/tech_hero_banner_1786479735808.jpg';
import {
  Globe,
  Zap,
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Layers,
  Plus,
  Minus,
  Search
} from 'lucide-react';

interface AboutSectionProps {
  onNavigate: (page: PageType) => void;
}

interface ProductTheme {
  bg: string;
  border: string;
  accent: string;
  pillBg: string;
  pillBorder: string;
  pillText: string;
  btnText: string;
}

const PRODUCT_THEME_MAP: Record<string, ProductTheme> = {
  edupulse: {
    bg: '#0C1838',
    border: 'rgba(129, 140, 248, 0.28)',
    accent: '#F94D1E',
    pillBg: 'rgba(249, 77, 30, 0.18)',
    pillBorder: 'rgba(249, 77, 30, 0.35)',
    pillText: '#FF8A65',
    btnText: '#FFFFFF',
  },
  carematrix: {
    bg: '#08262C',
    border: 'rgba(34, 211, 238, 0.28)',
    accent: '#22D3EE',
    pillBg: 'rgba(34, 211, 238, 0.16)',
    pillBorder: 'rgba(34, 211, 238, 0.35)',
    pillText: '#67E8F9',
    btnText: '#0B1221',
  },
  logitrack: {
    bg: '#1A1132',
    border: 'rgba(167, 139, 250, 0.28)',
    accent: '#A78BFA',
    pillBg: 'rgba(167, 139, 250, 0.18)',
    pillBorder: 'rgba(167, 139, 250, 0.35)',
    pillText: '#C4B5FD',
    btnText: '#0B1221',
  },
  connect360: {
    bg: '#0E1F1C',
    border: 'rgba(52, 211, 153, 0.28)',
    accent: '#34D399',
    pillBg: 'rgba(52, 211, 153, 0.16)',
    pillBorder: 'rgba(52, 211, 153, 0.35)',
    pillText: '#6EE7B7',
    btnText: '#0B1221',
  },
  'workflow-automate': {
    bg: '#231510',
    border: 'rgba(251, 146, 60, 0.28)',
    accent: '#FB923C',
    pillBg: 'rgba(251, 146, 60, 0.18)',
    pillBorder: 'rgba(251, 146, 60, 0.35)',
    pillText: '#FDBA74',
    btnText: '#0B1221',
  },
  texflow: {
    bg: '#07271C',
    border: 'rgba(34, 197, 94, 0.28)',
    accent: '#22C55E',
    pillBg: 'rgba(34, 197, 94, 0.18)',
    pillBorder: 'rgba(34, 197, 94, 0.35)',
    pillText: '#86EFAC',
    btnText: '#0B1221',
  },
  visionguard: {
    bg: '#1D1120',
    border: 'rgba(255, 69, 58, 0.28)',
    accent: '#FF453A',
    pillBg: 'rgba(255, 69, 58, 0.18)',
    pillBorder: 'rgba(255, 69, 58, 0.35)',
    pillText: '#FDA4AF',
    btnText: '#FFFFFF',
  },
  briefmind: {
    bg: '#0B1A3D',
    border: 'rgba(56, 189, 248, 0.28)',
    accent: '#38BDF8',
    pillBg: 'rgba(56, 189, 248, 0.18)',
    pillBorder: 'rgba(56, 189, 248, 0.35)',
    pillText: '#7DD3FC',
    btnText: '#0B1221',
  },
};

const ABOUT_FAQS = [
  {
    q: 'What does ManageMax Solutions Pvt Ltd specialize in?',
    a: 'ManageMax Solutions Pvt Ltd builds enterprise SaaS ERPs, edge AI CCTV activity recognition, automated executive report intelligence, and Official Meta WhatsApp Business API pipelines—including EduPulse School ERP, TexFlow Textile ERP, VisionGuard AI, BriefMind AI, CareMatrix Health OS, LogiTrack 360, and Connect360.',
  },
  {
    q: 'Where is ManageMax Solutions headquartered and who does it serve?',
    a: 'ManageMax Solutions Pvt Ltd is headquartered in Patna, Bihar, India, and powers over 95 enterprise clients and 100K+ active institutional users across K-12 campuses, textile mills, manufacturing plants, hospitals, diagnostic labs, and retail logistics fleets.',
  },
  {
    q: 'How does VisionGuard AI camera intelligence integrate with existing CCTV?',
    a: 'VisionGuard AI connects directly to your existing RTSP or ONVIF IP cameras without replacing hardware. It detects human activity, PPE helmet and vest compliance, and safety hazards in under 65ms, pushing real-time snapshot alerts to WhatsApp.',
  },
  {
    q: 'Can BriefMind AI summarize daily mill, school, or operational reports automatically?',
    a: 'Yes. BriefMind AI reads ERP transactions, GST invoices (99.4% OCR precision), and camera incident logs to compile 4 concise morning executive takeaways delivered to founders and plant heads automatically via WhatsApp and email.',
  },
  {
    q: 'How quickly can an organization deploy a ManageMax platform or custom build?',
    a: 'Turnkey SaaS modules like EduPulse, TexFlow, and Connect360 WhatsApp API onboard within 5 to 10 business days including legacy data migration, while custom enterprise architectures and VPC deployments follow rapid 2-week sprint milestones.',
  },
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const [selectedProductIdx, setSelectedProductIdx] = useState<number>(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(2);

  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, page: PageType) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  const activeProduct = SAAS_PRODUCTS[selectedProductIdx] || SAAS_PRODUCTS[0];
  const activeTheme = PRODUCT_THEME_MAP[activeProduct.id] || PRODUCT_THEME_MAP.edupulse;

  return (
    <article
      id="about-company-section"
      itemScope
      itemType="https://schema.org/AboutPage"
      className="bg-white text-[#0B1221] min-h-screen"
    >
      {/* 1. Editorial Asymmetric Company Hero + Swiss Hairline Ledger */}
      <section className="relative overflow-hidden pt-10 sm:pt-12 pb-10 border-b border-slate-200/80">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255, 244, 240, 0.75) 0%, transparent 75%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <header className="text-center max-w-4xl mx-auto">
            <h1 className="text-3xl sm:text-5xl lg:text-[3.75rem] font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.12]">
              Engineering Intelligent AI &amp; Software for{' '}
              <span className="bg-gradient-to-r from-[#F94D1E] to-[#C81E1E] bg-clip-text text-transparent">
                Real Operations
              </span>
            </h1>
          </header>

          {/* Swiss Hairline 4-Metric Ledger */}
          <div
            aria-label="Company operational metrics"
            className="grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-3xl border border-slate-200 bg-[#F8FAFC]/85 overflow-hidden"
          >
            {COMPANY_INFO.stats.map((stat, idx) => (
              <div key={idx} className="p-6 sm:p-8 text-center space-y-1.5">
                <span className="text-3xl sm:text-4xl font-semibold text-[#0B1221] tracking-tight block">
                  {stat.value}
                </span>
                <span className="text-xs sm:text-sm text-slate-600 font-medium block">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* Full-Width Balanced Company Summary Strip */}
          <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center shadow-[0_18px_45px_-28px_rgba(11,18,33,0.12)]">
            <div className="lg:col-span-5 space-y-2">
              <a
                href="https://www.google.com/search?q=ManageMax+Solutions+Pvt+Ltd"
                target="_blank"
                rel="noopener noreferrer"
                title="Search ManageMax Solutions Pvt Ltd on Google"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#FFF4F0] border border-[#FED7CA] hover:bg-[#0B1221] hover:border-[#0B1221] text-[#0B1221] hover:text-white text-sm sm:text-base font-medium transition-colors group shadow-2xs"
              >
                <span>ManageMax Solutions Pvt Ltd</span>
                <Search className="w-4 h-4 text-[#F94D1E] group-hover:text-white transition-colors shrink-0" />
              </a>
              <p className="text-xs text-slate-500 pl-1">
                Headquartered in Patna, Bihar, India · Click to search on Google
              </p>
            </div>

            <div className="lg:col-span-7 lg:border-l lg:border-slate-200 lg:pl-10">
              <p className="text-slate-600 text-sm sm:text-base lg:text-[1.0625rem] leading-relaxed">
                An enterprise software, applied AI, and computer vision company engineering high-throughput domain ERPs, real-time CCTV activity vision, executive report summarizers, and official Meta WhatsApp Business API pipelines.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Architectural Banner + 3-Stage Engineering Philosophy */}
      <LazySection minHeight="440px">
        <section className="py-9 sm:py-12 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="rounded-[2rem] overflow-hidden border border-slate-200 relative h-72 sm:h-[26rem] w-full bg-[#0B1221]">
              <img
                src={techHeroBanner}
                alt="ManageMax Solutions Pvt Ltd Engineering Center in Patna"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1221] via-[#0B1221]/50 to-transparent flex items-end p-6 sm:p-10">
                <div className="max-w-3xl space-y-2 text-white">
                  <span className="text-[#F94D1E] text-xs font-semibold uppercase tracking-widest block">
                    Patna Headquarters · National &amp; Global Delivery
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-snug">
                    Replacing Spreadsheets, Paper Registers, and Blind Spots with Clarity
                  </h2>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    From K-12 campuses and textile spinning mills to industrial CCTV networks and hospital OPD counters, ManageMax software runs mission-critical workflows across 95+ organizations with a 99.98% client retention rate.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  step: '01',
                  title: 'Domain-First Engineering',
                  desc: 'Every workflow—from textile dye-lot Delta-E QC to CBSE fee ledgers—is engineered around real floor operations rather than generic templates.',
                },
                {
                  step: '02',
                  title: 'AI That Summarizes & Acts',
                  desc: 'Cameras verify safety compliance in under 65ms while BriefMind condenses dense shift logs and PDF invoices into crisp morning action points.',
                },
                {
                  step: '03',
                  title: 'WhatsApp-Native Adoption',
                  desc: 'Staff, parents, buyers, and founders act directly inside WhatsApp via Connect360 Cloud API, driving 98% open rates from day one.',
                },
              ].map((item) => (
                <div
                  key={item.step}
                  className="bg-[#F8FAFC] rounded-2xl border border-slate-200/90 p-6 space-y-2.5"
                >
                  <span className="text-xs font-semibold text-[#F94D1E] tracking-widest block">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-medium text-[#0B1221]">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </LazySection>

      {/* 3. Interactive Product Ecosystem Switcher (No Repetitive Box Grid) */}
      <LazySection minHeight="460px">
        <section className="py-9 sm:py-12 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="max-w-3xl space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F94D1E] block">
                Product Ecosystem
              </span>
              <h2 className="text-2xl sm:text-4xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.14]">
                Eight Specialized Platforms Engineered Under One Cloud Architecture
              </h2>
              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Select any ManageMax platform below to inspect its capabilities or open its dedicated specification page.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Left Interactive Selector Index */}
              <div className="lg:col-span-5 space-y-2">
                {SAAS_PRODUCTS.map((product, idx) => {
                  const isSelected = idx === selectedProductIdx;
                  const itemTheme = PRODUCT_THEME_MAP[product.id] || PRODUCT_THEME_MAP.edupulse;
                  return (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => setSelectedProductIdx(idx)}
                      style={
                        isSelected
                          ? { backgroundColor: itemTheme.bg, borderColor: itemTheme.border }
                          : undefined
                      }
                      className={`w-full text-left px-4 py-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                        isSelected
                          ? 'text-white shadow-md'
                          : 'bg-[#F8FAFC] border-slate-200/90 text-[#0B1221] hover:bg-white hover:border-slate-300'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className="text-sm font-medium truncate">{product.name}</div>
                        <div
                          className={`text-[11px] truncate ${
                            isSelected ? 'text-slate-300' : 'text-slate-500'
                          }`}
                        >
                          {product.sector}
                        </div>
                      </div>
                      <ArrowRight
                        style={isSelected ? { color: itemTheme.accent } : undefined}
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'translate-x-0.5' : 'text-slate-400'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              {/* Right Color-Themed Spotlight Card (No Extra Empty Vertical Space) */}
              <div
                style={{
                  backgroundColor: activeTheme.bg,
                  borderColor: activeTheme.border,
                }}
                className="lg:col-span-7 lg:sticky lg:top-24 text-white rounded-[2rem] p-7 sm:p-9 space-y-6 border transition-colors duration-300 shadow-[0_24px_60px_-20px_rgba(11,18,33,0.42)]"
              >
                <div className="space-y-4">
                  <span
                    style={{
                      backgroundColor: activeTheme.pillBg,
                      borderColor: activeTheme.pillBorder,
                      color: activeTheme.pillText,
                    }}
                    className="inline-block px-3 py-1 rounded-full border text-[11px] font-semibold uppercase tracking-wider"
                  >
                    {activeProduct.sector} · {activeProduct.badge}
                  </span>

                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em]">
                      {activeProduct.name}
                    </h3>
                    <p style={{ color: activeTheme.pillText }} className="text-xs sm:text-sm font-medium">
                      {activeProduct.tagline}
                    </p>
                    <p className="text-xs sm:text-sm text-white/80 leading-relaxed pt-1">
                      {activeProduct.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {activeProduct.keyFeatures.slice(0, 4).map((feat) => (
                      <div key={feat} className="flex items-start gap-2 text-xs text-white/90">
                        <CheckCircle2
                          style={{ color: activeTheme.accent }}
                          className="w-4 h-4 shrink-0 mt-0.5"
                        />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </LazySection>

      {/* 4. Partner CTA Banner + Engineering Craftsmanship & Security Contrast Strip */}
      <LazySection minHeight="320px">
        <section className="py-9 sm:py-12 border-b border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <PartnerCtaCard onNavigate={onNavigate} />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-3xl bg-[#FFF6F2] border border-[#FED7CA] p-7 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F94D1E] block">
                01 · Edge AI Vision
              </span>
              <h3 className="text-xl font-medium text-[#0B1221]">
                Applied Computer Vision &amp; Report Intelligence
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Low-latency PyTorch/YOLO inference directly on RTSP/ONVIF cameras alongside private LLM + OCR pipelines parsing GST invoices and 8-hour shift logs in seconds.
              </p>
            </div>

            <div className="rounded-3xl bg-[#F2FBF7] border border-emerald-200 p-7 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-emerald-700 block">
                02 · Meta Cloud API
              </span>
              <h3 className="text-xl font-medium text-[#0B1221]">
                Official WhatsApp Automation Engine
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
                Every ManageMax ERP integrates natively with Connect360 WhatsApp API—sending fee receipts, RFID gate scans, OPD clinic tokens, and daily founder digests with 98% open rates.
              </p>
            </div>

            <div className="rounded-3xl bg-[#0B1221] text-white p-7 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#FF8A65] block">
                03 · Enterprise Security
              </span>
              <h3 className="text-xl font-medium">
                ISO 27001, HIPAA &amp; Private VPC Governance
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Enforces AES-256 encryption at rest, TLS 1.3 in transit, strict RBAC permissions, automated multi-region backups, and optional on-premise edge VPC hosting.
              </p>
            </div>
            </div>
          </div>
        </section>
      </LazySection>

      {/* 5. Industries Served Clean Explore Callout */}
      <LazySection minHeight="260px">
        <section className="py-9 sm:py-12 bg-[#F8FAFC] border-b border-slate-200/80">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-[2rem] bg-white border border-slate-200/90 p-8 sm:p-12 text-center space-y-5 shadow-[0_20px_50px_-24px_rgba(11,18,33,0.1)]">
              <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#F94D1E]">
                Industries Served
              </span>
              <h2 className="text-2xl sm:text-4xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.14]">
                Built for High-Volume, Real-World Environments
              </h2>
              <p className="text-xs sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                Engineered from Patna for low-bandwidth regional campuses, noisy factory weaving floors, clinical desks, and nationwide retail chains.
              </p>
              <div className="pt-2">
                <a
                  href={pageToPath('solutions')}
                  onClick={(e) => goTo(e, 'solutions')}
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#0B1221] hover:bg-[#F94D1E] text-white text-xs sm:text-sm font-medium transition-colors"
                >
                  <span>Explore All 12 Industry Verticals</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </LazySection>

      {/* 6. Dribbble-Inspired Interactive Accordion FAQ ("Frequently asked questions") */}
      <LazySection minHeight="520px">
        <section className="relative overflow-hidden py-10 sm:py-14 bg-[#FFFBF4] border-b border-slate-200/80">
          {/* Subtle decorative circular ring ornament matching the design concept */}
          <div
            className="hidden md:block absolute right-[-8%] top-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full border border-dashed border-[#0B1221]/[0.07] pointer-events-none"
            aria-hidden="true"
          />

          <div className="relative max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
            <div className="text-center space-y-3">
              <h2 className="text-3xl sm:text-5xl font-medium tracking-[-0.03em] leading-[1.08] text-[#0B1221]">
                Frequently asked
                <br />
                <span className="bg-gradient-to-r from-[#FF7847] via-[#F94D1E] to-[#B91C1C] bg-clip-text text-transparent">
                  questions
                </span>
              </h2>
              <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                Clear answers about ManageMax platforms, Patna headquarters, security, and onboarding timelines.
              </p>
            </div>

            <div className="rounded-[28px] bg-[#FAF6EE]/95 border border-[#0B1221]/[0.07] shadow-[0_24px_60px_-24px_rgba(11,18,33,0.12)] divide-y divide-[#0B1221]/[0.07]">
              {ABOUT_FAQS.map((faq, idx) => {
                const isOpen = openFaqIdx === idx;
                return (
                  <div key={faq.q} className="px-6 sm:px-8 py-5 sm:py-6">
                    <button
                      type="button"
                      onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <span className="text-sm sm:text-base font-medium text-[#0B1221] group-hover:text-[#F94D1E] transition-colors">
                        {faq.q}
                      </span>
                      <span className="w-7 h-7 rounded-full flex items-center justify-center text-[#0B1221] shrink-0">
                        {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </span>
                    </button>

                    {isOpen && (
                      <p className="mt-3 pr-8 text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {faq.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </LazySection>

      {/* 7. Patna HQ Presence & Action Card */}
      <LazySection minHeight="380px">
        <section className="py-9 sm:py-12 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#F94D1E] uppercase tracking-widest">
                  Operational Presence
                </span>
                <h2 className="text-2xl sm:text-3xl font-medium text-[#0B1221] tracking-[-0.025em] mt-1">
                  Patna Corporate Headquarters &amp; Next Steps
                </h2>
              </div>
              <a
                href="https://www.google.com/search?q=ManageMax+Solutions+Pvt+Ltd"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#0B1221] hover:text-[#F94D1E] bg-[#F8FAFC] hover:bg-[#FFF4F0] px-4 py-2 rounded-full border border-slate-200 hover:border-[#FED7CA] transition-colors self-start sm:self-auto font-medium"
              >
                <ShieldCheck className="w-4 h-4 text-[#F94D1E]" />
                <span>ManageMax Solutions Pvt Ltd on Google</span>
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {COMPANY_INFO.offices.map((office, idx) => (
                <div key={idx} className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 space-y-3">
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#F94D1E]" />
                    <span className="font-semibold text-[#0B1221] text-sm">{office.city}</span>
                  </div>
                  <p className="text-sm font-medium text-[#0B1221]">{office.address}</p>
                  <div className="pt-2 border-t border-slate-200 text-xs text-slate-600 space-y-1">
                    <div>
                      Phone:{' '}
                      <a href={`tel:${office.phone}`} className="font-medium text-[#0B1221] hover:text-[#F94D1E]">
                        {office.phone}
                      </a>
                    </div>
                    <div>
                      Email:{' '}
                      <a href={`mailto:${office.email}`} className="font-medium text-[#0B1221] hover:text-[#F94D1E]">
                        {office.email}
                      </a>
                    </div>
                  </div>
                </div>
              ))}

              <div className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#F94D1E]" />
                    <span className="font-semibold text-[#0B1221] text-sm">Verified Milestones</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Inspect real deployment case studies across schools, textile mills, clinics, and retail networks.
                  </p>
                </div>
                <a
                  href={pageToPath('portfolio')}
                  onClick={(e) => goTo(e, 'portfolio')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F94D1E] hover:underline"
                >
                  <span>Explore Key Achievements</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>

              <div className="bg-[#F8FAFC] p-6 rounded-2xl border border-slate-200 flex flex-col justify-between space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Zap className="w-4 h-4 text-[#F94D1E]" />
                    <span className="font-semibold text-[#0B1221] text-sm">Engineering Careers</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    Join engineers building TypeScript ERPs, Edge AI CCTV vision, and WhatsApp pipelines.
                  </p>
                </div>
                <a
                  href={pageToPath('careers')}
                  onClick={(e) => goTo(e, 'careers')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F94D1E] hover:underline"
                >
                  <span>View Open Roles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </LazySection>
    </article>
  );
};
