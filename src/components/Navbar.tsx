import React, { useState } from 'react';
import { PageType } from '../types';
import { 
  Building2, 
  Search, 
  Menu, 
  X, 
  MessageSquare, 
  Sparkles, 
  Calculator, 
  ChevronDown,
  ChevronRight,
  GraduationCap,
  Stethoscope,
  ShoppingBag,
  Zap,
  Code2,
  Server,
  ShieldCheck,
  CloudCog,
  FileText,
  Briefcase,
  Users,
  PhoneCall
} from 'lucide-react';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  onOpenCommandPalette: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenCommandPalette
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<'products' | 'services' | 'solutions' | 'company' | null>(null);

  const handleNavClick = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header id="main-navbar" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-800 shadow-sm">
      {/* Top Institutional Utility Header */}
      <div id="top-announcement-bar" className="bg-slate-900 border-b border-slate-800 px-4 py-1.5 text-xs font-medium text-slate-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center gap-4 text-[11px]">
            <a href="tel:+918040128800" className="flex items-center gap-1.5 hover:text-indigo-300 transition-colors">
              <PhoneCall className="w-3 h-3 text-indigo-400" />
              <span>+91 (80) 4012-8800</span>
            </a>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <a href="mailto:sales@managemax.tech" className="hidden sm:flex items-center gap-1.5 hover:text-indigo-300 transition-colors">
              <span>sales@managemax.tech</span>
            </a>
            <span className="text-slate-600 hidden md:inline">•</span>
            <span className="hidden md:inline text-slate-400 font-normal">ManageMax Solutions Pvt Ltd — Enterprise Management Systems</span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            <button 
              onClick={() => handleNavClick('whatsapp')}
              className="text-emerald-400 hover:text-emerald-300 font-semibold flex items-center gap-1 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3 h-3" />
              <span>WhatsApp API Sandbox</span>
            </button>
            <span className="text-slate-700">|</span>
            <button 
              onClick={() => handleNavClick('contact')}
              className="text-slate-300 hover:text-white transition-colors cursor-pointer"
            >
              Support Portal
            </button>
            <span className="text-slate-700">|</span>
            <button 
              onClick={() => handleNavClick('contact')}
              className="text-indigo-400 hover:text-indigo-300 font-bold transition-colors cursor-pointer"
            >
              Book a Demo
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo */}
          <div className="flex items-center gap-3">
            <button 
              onClick={() => handleNavClick('home')}
              className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
              id="navbar-brand-button"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-600 p-0.5 shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform flex items-center justify-center">
                <div className="w-full h-full bg-indigo-600 rounded-[10px] flex items-center justify-center">
                  <Building2 className="w-5 h-5 text-white" />
                </div>
              </div>
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="font-extrabold text-lg tracking-tight text-slate-900 group-hover:text-indigo-600 transition-colors">
                    ManageMax
                  </span>
                  <span className="font-bold text-[10px] px-1.5 py-0.5 rounded bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Solutions Pvt Ltd
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 block tracking-wide font-medium">
                  Enterprise Software & SaaS Products
                </span>
              </div>
            </button>
          </div>

          {/* Desktop Dropdown Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1">
            
            {/* Home Link */}
            <button
              onClick={() => handleNavClick('home')}
              className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                currentPage === 'home'
                  ? 'text-indigo-600 bg-indigo-50 border border-indigo-200/80'
                  : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100'
              }`}
            >
              Home
            </button>

            {/* Products Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('products')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('products')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  currentPage === 'products' || activeDropdown === 'products'
                    ? 'text-indigo-600 bg-indigo-50 border border-indigo-200/80'
                    : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100'
                }`}
              >
                <span>Products</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'products' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'products' && (
                <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-xl p-3 shadow-xl space-y-1 animate-in fade-in zoom-in-95 duration-150 z-50">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Flagship SaaS Suite</div>
                  <button
                    onClick={() => handleNavClick('edupulse')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">EduPulse School ERP</div>
                      <div className="text-[11px] text-slate-500">RFID attendance, fees, report cards, WhatsApp</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('carematrix')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer"
                  >
                    <Stethoscope className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">CareMatrix Health OS</div>
                      <div className="text-[11px] text-slate-500">OPD tokens, EHR, lab & pharmacy billing</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('logitrack')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">LogiTrack & Retail 360</div>
                      <div className="text-[11px] text-slate-500">Multi-store inventory, POS, fleet tracking</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('connect360')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Connect360 WhatsApp Suite</div>
                      <div className="text-[11px] text-slate-500">Meta Business API, multi-agent inbox & AI bots</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('workflowautomate')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">WorkflowAutomate SME</div>
                      <div className="text-[11px] text-slate-500">AI OCR document parsing & invoice workflows</div>
                    </div>
                  </button>
                  <div className="pt-2 border-t border-slate-100 text-center">
                    <button
                      onClick={() => handleNavClick('products')}
                      className="text-xs font-semibold text-indigo-600 hover:underline flex items-center justify-center gap-1 mx-auto"
                    >
                      <span>View All Products & Demos</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Services Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('services')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('services')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  currentPage === 'services' || activeDropdown === 'services'
                    ? 'text-indigo-600 bg-indigo-50 border border-indigo-200/80'
                    : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100'
                }`}
              >
                <span>Services</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'services' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'services' && (
                <div className="absolute top-full left-0 w-80 bg-white border border-slate-200 rounded-xl p-3 shadow-xl space-y-1 animate-in fade-in zoom-in-95 duration-150 z-50">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Engineering Services</div>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                  >
                    <Code2 className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Custom Enterprise Software</div>
                      <div className="text-[11px] text-slate-500">Tailor-made web, mobile & cloud apps</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">WhatsApp API Integration</div>
                      <div className="text-[11px] text-slate-500">Official Meta Cloud API & conversational bots</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                  >
                    <Server className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Managed SaaS & ERP Setup</div>
                      <div className="text-[11px] text-slate-500">Turnkey data migration, hosting & administration</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                  >
                    <Zap className="w-4 h-4 text-indigo-500 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Process & Workflow Automation</div>
                      <div className="text-[11px] text-slate-500">OCR document parsing & automated billing</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                  >
                    <CloudCog className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">Cloud DevOps & Security</div>
                      <div className="text-[11px] text-slate-500">Auto-scaling hosting, CI/CD & HIPAA compliance</div>
                    </div>
                  </button>
                  <button
                    onClick={() => handleNavClick('services')}
                    className="w-full flex items-start gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left"
                  >
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">24/7 Support & SLA Maintenance</div>
                      <div className="text-[11px] text-slate-500">Guaranteed response contracts & health audits</div>
                    </div>
                  </button>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('solutions')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                onClick={() => handleNavClick('solutions')}
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  currentPage === 'solutions' || activeDropdown === 'solutions'
                    ? 'text-indigo-600 bg-indigo-50 border border-indigo-200/80'
                    : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100'
                }`}
              >
                <span>Solutions</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'solutions' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'solutions' && (
                <div className="absolute top-full left-0 w-72 bg-white border border-slate-200 rounded-xl p-3 shadow-xl space-y-1 animate-in fade-in zoom-in-95 duration-150 z-50">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Industry Solutions</div>
                  <button
                    onClick={() => handleNavClick('solutions-education')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900 cursor-pointer"
                  >
                    <GraduationCap className="w-4 h-4 text-amber-600" />
                    <span>Education & K-12 Schools</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('solutions-healthcare')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900 cursor-pointer"
                  >
                    <Stethoscope className="w-4 h-4 text-rose-600" />
                    <span>Healthcare & Clinics</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('solutions-retail')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900 cursor-pointer"
                  >
                    <ShoppingBag className="w-4 h-4 text-indigo-600" />
                    <span>Retail & Supply Chain</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('solutions-sme')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900 cursor-pointer"
                  >
                    <Zap className="w-4 h-4 text-amber-500" />
                    <span>SMEs & Business Automation</span>
                  </button>
                </div>
              )}
            </div>

            {/* Company / More Dropdown */}
            <div 
              className="relative"
              onMouseEnter={() => setActiveDropdown('company')}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <button
                className={`px-3 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all flex items-center gap-1 cursor-pointer ${
                  activeDropdown === 'company' || currentPage === 'about' || currentPage === 'portfolio' || currentPage === 'careers' || currentPage === 'estimator'
                    ? 'text-indigo-600 bg-indigo-50 border border-indigo-200/80'
                    : 'text-slate-700 hover:text-indigo-600 hover:bg-slate-100'
                }`}
              >
                <span>Company</span>
                <ChevronDown className={`w-3.5 h-3.5 transition-transform ${activeDropdown === 'company' ? 'rotate-180' : ''}`} />
              </button>

              {activeDropdown === 'company' && (
                <div className="absolute top-full right-0 w-72 bg-white border border-slate-200 rounded-xl p-3 shadow-xl space-y-1 animate-in fade-in zoom-in-95 duration-150 z-50">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 py-1">Company & Tools</div>
                  <button
                    onClick={() => handleNavClick('about')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900"
                  >
                    <Users className="w-4 h-4 text-indigo-600" />
                    <span>About ManageMax Solutions</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('portfolio')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900"
                  >
                    <FileText className="w-4 h-4 text-emerald-600" />
                    <span>Case Studies & Client Portfolio</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('whatsapp')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-600" />
                    <span>WhatsApp API Live Sandbox</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('estimator')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900"
                  >
                    <Calculator className="w-4 h-4 text-amber-600" />
                    <span>Project Quote & ROI Estimator</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('careers')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900"
                  >
                    <Briefcase className="w-4 h-4 text-sky-600" />
                    <span>Careers & Hiring</span>
                  </button>
                  <button
                    onClick={() => handleNavClick('contact')}
                    className="w-full flex items-center gap-2.5 p-2 rounded-lg hover:bg-slate-50 transition-colors text-left text-xs font-semibold text-slate-900"
                  >
                    <PhoneCall className="w-4 h-4 text-indigo-600" />
                    <span>Contact & RFP Submission</span>
                  </button>
                </div>
              )}
            </div>

          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2">
            
            {/* Search Command Palette Trigger */}
            <button
              id="search-command-button"
              onClick={onOpenCommandPalette}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 border border-slate-200 transition-colors flex items-center gap-2 text-xs cursor-pointer bg-slate-50"
              title="Search products, services, case studies (Ctrl + K)"
            >
              <Search className="w-4 h-4 text-indigo-600" />
              <span className="hidden md:inline text-slate-600 font-medium">Search...</span>
              <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] bg-white text-slate-500 rounded border border-slate-200 font-mono">
                ⌘K
              </kbd>
            </button>

            {/* Estimator Button */}
            <button
              id="quick-estimator-button"
              onClick={() => handleNavClick('estimator')}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition-colors cursor-pointer"
            >
              <Calculator className="w-3.5 h-3.5 text-indigo-600" />
              <span>Get Quote</span>
            </button>

            {/* Contact RFP Button */}
            <button
              id="cta-contact-button"
              onClick={() => handleNavClick('contact')}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-md shadow-indigo-500/20 transition-all cursor-pointer"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Request Demo</span>
              <span className="sm:hidden">Demo</span>
            </button>

            {/* Mobile Menu Toggle Button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-none"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div id="mobile-navigation-drawer" className="lg:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top duration-200 text-xs">
          <div className="grid grid-cols-1 gap-1">
            <button
              onClick={() => handleNavClick('home')}
              className="w-full text-left px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-bold"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('products')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>SaaS Products (EduPulse, CareMatrix, LogiTrack, Connect360)</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('solutions')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>Industry Solutions</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>Engineering Services</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('whatsapp')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span className="flex items-center gap-2">
                <span>WhatsApp Business API Sandbox</span>
                <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">Live</span>
              </span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('portfolio')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>Client Case Studies & Portfolio</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('estimator')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>Cost & ROI Estimator</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('about')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>About ManageMax Solutions</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('careers')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>Careers</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-lg text-slate-800 hover:bg-slate-100 font-semibold"
            >
              <span>Contact & RFP Portal</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </button>
          </div>

          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-2.5 rounded-lg bg-indigo-600 text-white font-bold text-center"
            >
              Request Official Demo / RFP
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
