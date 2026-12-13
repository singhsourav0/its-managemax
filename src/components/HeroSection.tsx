import React from 'react';
import { PageType } from '../types';

interface HeroSectionProps {
  onNavigate: (page: PageType) => void;
  onOpenProductDemo: (productId: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
}) => {
  return (
    <section
      id="hero-section"
      className="relative w-full min-h-[76vh] flex flex-col items-center justify-center bg-white text-[#0B1221] overflow-hidden px-4 sm:px-6 pt-10 pb-12 border-b border-slate-200/80"
    >
      {/* Active smooth GPU-composited logo color gradient waves (no filter:blur lag) */}
      <div
        className="mm-hero-orb-a absolute -top-24 -left-16 w-[65vw] max-w-[780px] h-[520px] pointer-events-none"
        style={{
          background:
            'radial-gradient(closest-side, rgba(249, 77, 30, 0.16) 0%, rgba(255, 128, 72, 0.08) 48%, transparent 100%)',
        }}
      />
      <div
        className="mm-hero-orb-b absolute -bottom-24 -right-16 w-[65vw] max-w-[820px] h-[540px] pointer-events-none"
        style={{
          background:
            'radial-gradient(closest-side, rgba(11, 18, 33, 0.09) 0%, rgba(249, 77, 30, 0.08) 45%, transparent 100%)',
        }}
      />

      {/* Subtle top-center ambient wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 20%, rgba(255, 244, 240, 0.65) 0%, transparent 75%)',
        }}
      />

      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 mm-grid-bg pointer-events-none"
        style={{
          maskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 75% at 50% 45%, #000 35%, transparent 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto text-center flex flex-col items-center">
        {/* Announcement Quote */}
        <p className="text-sm md:text-base font-bold text-[#0B1221] tracking-tight mb-4">
          &ldquo;You imagine it, we engineer it.&rdquo;
        </p>

        {/* Monumental Centered StackMentalist-Style Headline */}
        <h1 className="text-4xl sm:text-5xl lg:text-[4.35rem] font-medium tracking-[-0.03em] leading-[1.14] text-center max-w-5xl mx-auto pb-5">
          <span className="bg-gradient-to-r from-[#0B1221] via-[#1E293B] to-[#F94D1E] bg-clip-text text-transparent">
            Company with intelligent AI &amp; Software for
          </span>
          <br className="hidden sm:inline" />{' '}
          <span className="relative inline-block px-3 py-0.5 mx-1 group align-baseline">
            <span className="absolute inset-0 bg-[#FFF4F0] border border-[#FED7CA] rounded-md transition-colors duration-200 group-hover:bg-[#0B1221] group-hover:border-[#0B1221]" />
            <span className="absolute -top-1 -left-1 w-2 h-2 rounded-full bg-[#F94D1E]" />
            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-[#0B1221] group-hover:bg-[#F94D1E] transition-colors" />
            <span className="absolute -bottom-1 -left-1 w-2 h-2 rounded-full bg-[#0B1221] group-hover:bg-[#F94D1E] transition-colors" />
            <span className="absolute -bottom-1 -right-1 w-2 h-2 rounded-full bg-[#F94D1E]" />
            <span className="relative z-10 font-semibold text-[#F94D1E] group-hover:text-white transition-colors">
              fast growing
            </span>
          </span>{' '}
          <span className="bg-gradient-to-r from-[#0B1221] to-[#1E293B] bg-clip-text text-transparent">
            organizations
          </span>
        </h1>

        {/* Clean Centered Subtitle */}
        <p className="text-sm md:text-base lg:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed">
          We engineer custom AI automation, enterprise ERPs, and official WhatsApp systems so you can focus on vision and growth—moving your operations forward effortlessly.
        </p>

        {/* Centered Pill Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mt-7">
          <button
            id="hero-book-demo-button"
            onClick={() => onNavigate('contact')}
            className="bg-[#0B1221] hover:bg-[#F94D1E] text-white px-7 py-3.5 rounded-full font-medium text-sm transition-colors cursor-pointer"
          >
            Let&apos;s Connect
          </button>

          <button
            id="hero-contact-sales-button"
            onClick={() => onNavigate('about')}
            className="border border-slate-300 bg-white/80 hover:bg-slate-100 text-[#0B1221] rounded-full px-7 py-3.5 font-medium text-sm transition-colors cursor-pointer"
          >
            Know More
          </button>
        </div>

        {/* Clean Centered Numbers Strip */}
        <div className="mt-16 md:mt-20 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14 md:gap-20">
          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0B1221] tracking-tight">
              250<span className="text-[#F94D1E]">+</span>
            </div>
            <div className="text-sm md:text-base text-slate-600 mt-1.5">
              Enterprise Deployments
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0B1221] tracking-tight">
              1.2M<span className="text-[#F94D1E]">+</span>
            </div>
            <div className="text-sm md:text-base text-slate-600 mt-1.5">
              Active Platform Users
            </div>
          </div>

          <div className="text-center">
            <div className="text-3xl md:text-4xl lg:text-5xl font-semibold text-[#0B1221] tracking-tight">
              99.98<span className="text-[#F94D1E]">%</span>
            </div>
            <div className="text-sm md:text-base text-slate-600 mt-1.5">
              Production Uptime SLA
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
