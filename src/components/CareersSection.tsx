import React, { useState } from 'react';
import { PageType } from '../types';
import { submitToInbox } from '../utils/submitInquiry';
import {
  ArrowRight,
  CheckCircle2,
  CloudCog,
  Code2,
  Cpu,
  Mail,
  MapPin,
  MessageSquare,
  Sparkles
} from 'lucide-react';

interface CareersSectionProps {
  onNavigate: (page: PageType) => void;
}

const UPCOMING_TRACKS = [
  {
    icon: Code2,
    title: 'Full-Stack & Domain ERPs',
    desc: 'React, TypeScript, Node.js, and PostgreSQL engineers building EduPulse, TexFlow, and CareMatrix.',
  },
  {
    icon: Cpu,
    title: 'Applied AI & CCTV Vision',
    desc: 'PyTorch, edge video inference, OCR pipelines, and executive LLM report summarization systems.',
  },
  {
    icon: CloudCog,
    title: 'Cloud Infrastructure & WhatsApp API',
    desc: 'High-availability AWS/GCP DevOps, Kubernetes scaling, and Meta Cloud API webhook throughput.',
  },
];

export const CareersSection: React.FC<CareersSectionProps> = ({ onNavigate }) => {
  const [candidateName, setCandidateName] = useState('');
  const [candidateEmail, setCandidateEmail] = useState('');
  const [track, setTrack] = useState('Full-Stack & Domain ERPs');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleNotifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!candidateName.trim() || !candidateEmail.trim()) return;
    setSubmitting(true);
    await submitToInbox(`ManageMax Talent Waitlist: ${candidateName.trim()}`, {
      Candidate: candidateName.trim(),
      'Email / Phone': candidateEmail.trim(),
      Track: track,
      Source: 'managemax.in/careers',
    });
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section
      id="careers-section"
      className="relative overflow-hidden py-10 sm:py-14 bg-white text-[#0B1221] min-h-[82vh]"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(255, 244, 240, 0.72) 0%, transparent 72%)',
        }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Editorial Header */}
        <header className="text-center max-w-3xl mx-auto space-y-4">
          <span className="inline-flex items-center gap-2 text-[#F94D1E] text-xs font-semibold uppercase tracking-widest bg-[#FFF4F0] border border-[#FED7CA] px-3.5 py-1 rounded-full">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Careers · Coming Soon</span>
          </span>
          <h1 className="text-3xl sm:text-5xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.12]">
            New Roles Opening{' '}
            <span className="bg-gradient-to-r from-[#F94D1E] to-[#C81E1E] bg-clip-text text-transparent">
              Very Soon
            </span>
          </h1>
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            We are finalizing our next hiring cohort at ManageMax Solutions Pvt Ltd (Patna HQ &amp; Hybrid/Remote). Formal job openings will be announced here shortly — join our talent network below to hear first.
          </p>
        </header>

        {/* Main Coming Soon + Talent Waitlist Card */}
        <div className="rounded-[2rem] bg-[#0B1221] text-white p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center border border-slate-800 shadow-[0_24px_70px_-28px_rgba(11,18,33,0.45)]">
          <div className="lg:col-span-6 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F94D1E]/20 border border-[#F94D1E]/35 text-[11px] font-semibold uppercase tracking-wider text-[#FF8A65]">
              <MapPin className="w-3.5 h-3.5" />
              <span>Patna HQ · Hybrid &amp; Remote</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-medium tracking-[-0.025em] leading-snug">
              Get Early Access Before Positions Go Public
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              No active openings are published right now, but exceptional builders are always welcome to share their profile directly with our engineering leads.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="mailto:info@managemax.in?subject=Talent%20Pool%20Application%20-%20ManageMax"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#F94D1E]" />
                <span>info@managemax.in</span>
              </a>
              <a
                href="https://wa.me/919693149491?text=Hi%20ManageMax%20Team%2C%20I%27d%20love%20to%20join%20your%20upcoming%20hiring%20talent%20pool."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-medium text-white transition-colors"
              >
                <MessageSquare className="w-3.5 h-3.5 text-[#F94D1E]" />
                <span>+91 9693149491</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white text-[#0B1221] rounded-3xl p-6 sm:p-7">
            {submitted ? (
              <div className="py-6 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-[#F94D1E] mx-auto" />
                <h3 className="text-xl font-medium">You&apos;re on the priority list, {candidateName}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  We&apos;ll notify you at <strong>{candidateEmail}</strong> as soon as roles in{' '}
                  <strong>{track}</strong> open up. You can also email your CV directly to{' '}
                  <a href="mailto:info@managemax.in" className="text-[#F94D1E] font-medium hover:underline">
                    info@managemax.in
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setCandidateName('');
                    setCandidateEmail('');
                  }}
                  className="text-xs font-medium text-slate-500 hover:text-[#0B1221] underline cursor-pointer pt-1"
                >
                  Add another profile
                </button>
              </div>
            ) : (
              <form onSubmit={handleNotifySubmit} className="space-y-4">
                <h3 className="text-lg font-medium tracking-tight">Join Talent Waitlist</h3>
                <div>
                  <label className="text-xs font-medium text-[#0B1221] block mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={candidateName}
                    onChange={(e) => setCandidateName(e.target.value)}
                    placeholder="e.g. Riya Verma"
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#0B1221] block mb-1">Email or Phone *</label>
                  <input
                    type="text"
                    required
                    value={candidateEmail}
                    onChange={(e) => setCandidateEmail(e.target.value)}
                    placeholder="name@email.com or +91 98..."
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-medium text-[#0B1221] block mb-1">Area of Interest</label>
                  <select
                    value={track}
                    onChange={(e) => setTrack(e.target.value)}
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm focus:outline-none"
                  >
                    {UPCOMING_TRACKS.map((t) => (
                      <option key={t.title} value={t.title}>
                        {t.title}
                      </option>
                    ))}
                  </select>
                </div>
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3 rounded-full bg-[#F94D1E] hover:bg-[#E03D10] disabled:opacity-60 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <span>{submitting ? 'Saving...' : 'Notify Me When Roles Open'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Upcoming Engineering Tracks */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F94D1E] block">
                Upcoming Teams
              </span>
              <h2 className="text-2xl font-medium text-[#0B1221] tracking-[-0.025em]">
                Disciplines We&apos;re Expanding
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-xs font-medium text-[#0B1221] hover:text-[#F94D1E] inline-flex items-center gap-1 cursor-pointer self-start sm:self-auto"
            >
              <span>Explore Our Engineering Story</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {UPCOMING_TRACKS.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-[#F8FAFC] rounded-2xl border border-slate-200/90 p-6 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[#F94D1E]">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-medium text-[#0B1221]">{title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
