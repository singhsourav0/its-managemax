import React from 'react';
import { PageType } from '../types';
import { pageToPath } from '../routes';

interface PartnerCtaCardProps {
  onNavigate: (page: PageType) => void;
}

export const PartnerCtaCard: React.FC<PartnerCtaCardProps> = ({ onNavigate }) => {
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, page: PageType) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(page);
    }
  };

  return (
    <div className="relative overflow-hidden text-center bg-[#0B1221] text-white p-8 sm:p-14 rounded-3xl">
      {/* Handshake centered mathematically across mobile & wide desktop ratios */}
      <img
        src="/handshake.png"
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover object-[53%_78%] sm:object-[54%_88%] opacity-40 pointer-events-none select-none"
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 80% 90% at 50% 50%, rgba(11,18,33,0.58) 0%, rgba(11,18,33,0.84) 100%)',
        }}
      />

      <div className="relative z-10 space-y-4">
        <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.03em]">
          Partner with ManageMax Solutions Pvt Ltd
        </h2>
        <p className="text-xs sm:text-sm text-slate-300 max-w-xl mx-auto leading-relaxed">
          Schedule an architecture review or live walkthrough with our Patna engineering team for Education, Textiles, AI Camera Vision, Healthcare, or WhatsApp API.
        </p>
        <div className="flex flex-wrap justify-center gap-3 pt-2">
          <a
            href={pageToPath('contact')}
            onClick={(e) => goTo(e, 'contact')}
            className="px-6 py-3 rounded-full bg-[#F94D1E] hover:bg-[#E03D10] text-white font-medium text-xs sm:text-sm transition-colors cursor-pointer"
          >
            Contact Solutions Team
          </a>
          <a
            href={pageToPath('products')}
            onClick={(e) => goTo(e, 'products')}
            className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-xs sm:text-sm transition-colors cursor-pointer border border-white/15"
          >
            Explore All Platforms
          </a>
        </div>
      </div>
    </div>
  );
};
