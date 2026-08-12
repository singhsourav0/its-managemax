import React from 'react';
import { PageType } from '../types';
import { COMPANY_INFO } from '../data/mockData';
import { 
  Building2, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight
} from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [newsletterEmail, setNewsletterEmail] = React.useState('');
  const [subscribed, setSubscribed] = React.useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 5000);
      setNewsletterEmail('');
    }
  };

  return (
    <footer id="main-footer" className="bg-white text-slate-600 border-t border-slate-200">
      {/* Top CTA Banner */}
      <div className="bg-slate-50 border-b border-slate-200 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider block mb-1">
              Ready to Accelerate Your Business Operations?
            </span>
            <h3 className="text-2xl font-bold text-slate-900">
              Let's Engineer a Solution Scaled to Your Institutional Goals
            </h3>
            <p className="text-slate-600 text-sm mt-1 max-w-2xl">
              Whether you need turnkey School ERP, Healthcare Management, Retail Logistics Hub, or official WhatsApp API integration, our solutions architects are ready to assist.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => onNavigate('estimator')}
              className="px-5 py-2.5 rounded-lg bg-white hover:bg-slate-100 text-slate-800 font-medium text-sm border border-slate-200 transition-colors cursor-pointer shadow-sm"
            >
              Calculate Project ROI
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-5 py-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
            >
              <span>Schedule Free Demo</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
        {/* Col 1: Brand Info */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 p-0.5">
              <div className="w-full h-full bg-white rounded-[10px] flex items-center justify-center">
                <Building2 className="w-5 h-5 text-indigo-600" />
              </div>
            </div>
            <div>
              <span className="font-extrabold text-lg text-slate-900 tracking-tight">
                ManageMax <span className="text-indigo-600">Solutions</span>
              </span>
              <span className="text-[10px] text-slate-500 block font-medium">Pvt Ltd</span>
            </div>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed max-w-md">
            {COMPANY_INFO.shortDesc}
          </p>

          {/* Compliance & Verification Badges */}
          <div className="pt-2">
            <span className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-2">
              Certifications & Technical Standards
            </span>
            <div className="flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" /> Meta Verified Partner
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> ISO 27001 Certified
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> HIPAA Compliant
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-50 border border-slate-200 text-[11px] text-slate-700 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600" /> SOC2 Type II Ready
              </span>
            </div>
          </div>

          {/* Newsletter Form */}
          <div className="pt-2">
            <span className="text-xs font-semibold text-slate-800 block mb-1.5">
              Subscribe to Tech & Product Release Digest
            </span>
            {subscribed ? (
              <div className="p-2.5 rounded bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Thank you! You are now subscribed to ManageMax Solutions updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Enter your corporate email"
                  required
                  className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500 flex-1"
                />
                <button
                  type="submit"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                >
                  Join
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Col 2: Products */}
        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            SaaS Products
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-600">
            <li>
              <button onClick={() => onNavigate('products')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                EduPulse School ERP
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('products')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                CareMatrix Health OS
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('products')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                LogiTrack & Retail 360
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('whatsapp')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer flex items-center gap-1.5">
                <span>Connect360 WhatsApp API</span>
                <span className="px-1.5 py-0.2 text-[9px] rounded bg-emerald-100 text-emerald-800 font-bold border border-emerald-200">Hot</span>
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('products')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                WorkflowAutomate SME
              </button>
            </li>
          </ul>
        </div>

        {/* Col 3: Services & Solutions */}
        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            Services & Solutions
          </h4>
          <ul className="space-y-2.5 text-xs text-slate-600">
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                Custom Enterprise Software
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                WhatsApp API & AI Bots
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                Managed Business IT
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('services')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer">
                Cloud & DevOps Engineering
              </button>
            </li>
            <li>
              <button onClick={() => onNavigate('estimator')} className="hover:text-indigo-600 transition-colors text-left cursor-pointer text-indigo-600 font-medium">
                Interactive Cost Estimator &rarr;
              </button>
            </li>
          </ul>
        </div>

        {/* Col 4: Corporate Offices */}
        <div>
          <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">
            Global Office Footprint
          </h4>
          <div className="space-y-3 text-xs text-slate-600">
            {COMPANY_INFO.offices.map((office, idx) => (
              <div key={idx} className="bg-slate-50 p-2 rounded border border-slate-200">
                <span className="font-semibold text-slate-900 block text-[11px] text-indigo-600">
                  {office.city}
                </span>
                <p className="text-[10px] text-slate-500 mt-0.5">{office.address}</p>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1 font-mono">
                  <span>{office.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-slate-200 bg-slate-50 py-6 px-4 sm:px-6 lg:px-8 text-xs text-slate-500">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} ManageMax Solutions Pvt Ltd. All rights reserved.</span>
          </div>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('about')} className="hover:text-slate-800 cursor-pointer">About Company</button>
            <button onClick={() => onNavigate('careers')} className="hover:text-slate-800 cursor-pointer">Careers</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-800 cursor-pointer">Privacy Policy</button>
            <button onClick={() => onNavigate('contact')} className="hover:text-slate-800 cursor-pointer">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  );
};
