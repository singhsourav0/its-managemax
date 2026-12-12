import React, { useState, useEffect } from 'react';
import { PageType } from '../types';
import { ManageMaxLogo } from './ManageMaxLogo';
import {
  Menu,
  X,
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  MessageSquare,
  Zap,
  Building2,
  Users,
  PhoneCall,
  Award
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenCommandPalette?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'company' | 'platform' | 'services' | 'solutions' | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setScrolled(window.scrollY > 28);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const isCompanyActive = ['about', 'careers', 'portfolio'].includes(currentPage);
  const isPlatformActive = ['products', 'edupulse', 'carematrix', 'logitrack', 'connect360', 'workflowautomate'].includes(currentPage);
  const isSolutionActive = ['solutions', 'solutions-education', 'solutions-healthcare', 'solutions-retail', 'solutions-sme'].includes(currentPage);

  return (
    <header
      id="main-navbar"
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled ? 'pt-3 px-4 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`mx-auto transition-all duration-300 bg-white/95 ${
          scrolled
            ? 'max-w-5xl rounded-full border border-slate-200/90 shadow-[0_8px_30px_rgba(11,18,33,0.08)] px-5 sm:px-7'
            : 'max-w-full border-b border-slate-200/80 px-4 sm:px-8 lg:px-12'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between h-16 sm:h-[4.25rem]">
          {/* Brand Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="flex items-center shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F94D1E] rounded-lg cursor-pointer py-1"
            id="navbar-brand-button"
            aria-label="ManageMax Home"
          >
            <ManageMaxLogo size="md" />
          </button>

          {/* Desktop Navigation (Right-aligned StackMentalist rhythm) */}
          <nav className="hidden lg:flex items-center gap-7 xl:gap-8" aria-label="Main navigation">
            {/* Company Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('company')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('about')}
                aria-expanded={activeDropdown === 'company'}
                className={`py-2 text-sm font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  isCompanyActive || activeDropdown === 'company'
                    ? 'text-[#F94D1E]'
                    : 'text-[#0B1221] hover:text-[#F94D1E]'
                }`}
              >
                <span>Company</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'company' && (
                <div className="absolute top-full left-0 pt-2 w-56 z-50">
                  <div className="bg-white border border-slate-200 rounded-xl p-2 shadow-xl space-y-1">
                    {[
                      { page: 'about' as PageType, icon: Building2, label: 'About ManageMax' },
                      { page: 'portfolio' as PageType, icon: Award, label: 'Key Achievements' },
                      { page: 'careers' as PageType, icon: Users, label: 'Careers' },
                    ].map(({ page, icon: Icon, label }) => (
                      <button
                        key={page}
                        onClick={() => handleNavClick(page)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[#FFF4F0] text-left text-xs font-medium text-[#0B1221] hover:text-[#F94D1E] transition-colors cursor-pointer"
                      >
                        <Icon className="w-3.5 h-3.5 text-slate-400" />
                        <span>{label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Platform Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('platform')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('products')}
                aria-expanded={activeDropdown === 'platform'}
                className={`py-2 text-sm font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  isPlatformActive || activeDropdown === 'platform'
                    ? 'text-[#F94D1E]'
                    : 'text-[#0B1221] hover:text-[#F94D1E]'
                }`}
              >
                <span>Platform</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === 'platform' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'platform' && (
                <div className="absolute top-full left-0 pt-2 w-72 z-50">
                  <div className="bg-white border border-slate-200 rounded-xl p-2 shadow-xl space-y-1">
                    {[
                      { page: 'edupulse' as PageType, icon: GraduationCap, label: 'EduPulse School ERP' },
                      { page: 'carematrix' as PageType, icon: Stethoscope, label: 'CareMatrix Health OS' },
                      { page: 'logitrack' as PageType, icon: ShoppingBag, label: 'LogiTrack & Retail 360' },
                      { page: 'connect360' as PageType, icon: MessageSquare, label: 'Connect360 WhatsApp API' },
                      { page: 'workflowautomate' as PageType, icon: Zap, label: 'WorkflowAutomate AI' },
                    ].map(({ page, icon: Icon, label }) => (
                      <button
                        key={page}
                        onClick={() => handleNavClick(page)}
                        className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg hover:bg-[#FFF4F0] text-left text-xs font-medium text-[#0B1221] hover:text-[#F94D1E] transition-colors cursor-pointer"
                      >
                        <Icon className="w-3.5 h-3.5 text-slate-400" />
                        <span>{label}</span>
                      </button>
                    ))}
                    <div className="pt-1 border-t border-slate-100">
                      <button
                        onClick={() => handleNavClick('products')}
                        className="w-full py-2 rounded-lg bg-[#0B1221] hover:bg-[#F94D1E] text-white text-xs font-semibold flex items-center justify-center gap-1 transition-colors cursor-pointer"
                      >
                        <span>View All Platforms</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Services */}
            <button
              onClick={() => handleNavClick('services')}
              className={`py-2 text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'services'
                  ? 'text-[#F94D1E]'
                  : 'text-[#0B1221] hover:text-[#F94D1E]'
              }`}
            >
              Services
            </button>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('solutions')}
                aria-expanded={activeDropdown === 'solutions'}
                className={`py-2 text-sm font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer ${
                  isSolutionActive || activeDropdown === 'solutions'
                    ? 'text-[#F94D1E]'
                    : 'text-[#0B1221] hover:text-[#F94D1E]'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'solutions' && (
                <div className="absolute top-full left-0 pt-2 w-64 z-50">
                  <div className="bg-white border border-slate-200 rounded-xl p-2 shadow-xl space-y-1">
                    {[
                      { page: 'solutions' as PageType, label: 'All Industry Solutions' },
                      { page: 'solutions-education' as PageType, label: 'Education & Schools' },
                      { page: 'solutions-healthcare' as PageType, label: 'Healthcare & Clinics' },
                      { page: 'solutions-retail' as PageType, label: 'Textiles & Supply Chain' },
                      { page: 'solutions-sme' as PageType, label: 'AI Vision & Automation' },
                    ].map(({ page, label }) => (
                      <button
                        key={page}
                        onClick={() => handleNavClick(page)}
                        className="w-full px-3 py-2 rounded-lg hover:bg-[#FFF4F0] text-left text-xs font-medium text-[#0B1221] hover:text-[#F94D1E] transition-colors cursor-pointer"
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contact Us */}
            <button
              onClick={() => handleNavClick('contact')}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'contact'
                  ? 'bg-[#F94D1E] text-white'
                  : 'bg-[#0B1221] hover:bg-[#F94D1E] text-white'
              }`}
            >
              Contact Us
            </button>
          </nav>

          {/* Mobile Hamburger */}
          <button
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-[#0B1221] hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 px-4 py-5 space-y-3 shadow-xl">
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'Home', page: 'home' as PageType },
              { label: 'Platform', page: 'products' as PageType },
              { label: 'Services', page: 'services' as PageType },
              { label: 'Solutions', page: 'solutions' as PageType },
              { label: 'EduPulse ERP', page: 'edupulse' as PageType },
              { label: 'CareMatrix OS', page: 'carematrix' as PageType },
              { label: 'LogiTrack 360', page: 'logitrack' as PageType },
              { label: 'Achievements', page: 'portfolio' as PageType },
              { label: 'About Us', page: 'about' as PageType },
              { label: 'Careers', page: 'careers' as PageType },
              { label: 'Contact Us', page: 'contact' as PageType },
            ].map((item) => (
              <button
                key={item.page}
                onClick={() => handleNavClick(item.page)}
                className={`px-3 py-2.5 rounded-xl text-left text-xs font-semibold transition-colors cursor-pointer ${
                  currentPage === item.page
                    ? 'bg-[#FFF4F0] text-[#F94D1E] border border-[#FED7CA]'
                    : 'bg-[#F8FAFC] text-[#0B1221] border border-slate-200/70'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-600">
            <a href="tel:+916205208204" className="inline-flex items-center gap-1.5 font-medium hover:text-[#F94D1E]">
              <PhoneCall className="w-3.5 h-3.5 text-[#F94D1E]" />
              <span>+91 6205208204</span>
            </a>
            <button
              onClick={() => handleNavClick('contact')}
              className="px-3.5 py-1.5 rounded-full bg-[#F94D1E] text-white font-semibold cursor-pointer"
            >
              Let&apos;s Connect
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
