import React, { useState } from 'react';
import { PageType } from '../types';
import { submitToInbox } from '../utils/submitInquiry';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  Send
} from 'lucide-react';

interface ContactSectionProps {
  onNavigate: (page: PageType) => void;
}

const QUICK_GOALS = [
  'Book a 15-min live demo',
  'Request pricing & proposal',
  'Custom software or AI vision',
];

export const ContactSection: React.FC<ContactSectionProps> = () => {
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [goal, setGoal] = useState<string>('');
  const [stepError, setStepError] = useState<string>('');
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [emailDelivered, setEmailDelivered] = useState<boolean>(false);

  const progressPct = submitted ? 100 : step === 1 ? 50 : 100;

  const handleStep1Next = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setStepError('Please enter your name.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setStepError('Please enter your phone number or email address.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStepError('Please enter a valid email address.');
      return;
    }
    setStepError('');
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!goal.trim()) {
      setStepError('Please share 1–2 lines about your goal or tap a quick option above.');
      return;
    }
    setStepError('');
    setSubmitting(true);
    const payload: Record<string, string> = {
      Name: name.trim(),
    };
    if (phone.trim()) payload.Phone = phone.trim();
    if (email.trim()) payload.Email = email.trim();
    payload.Goal = goal.trim();
    payload.Source = 'Website (managemax.in/contact)';

    const ok = await submitToInbox(`New Client Inquiry: ${name.trim()}`, payload);
    setEmailDelivered(ok);
    setSubmitting(false);
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setEmailDelivered(false);
    setStep(1);
    setName('');
    setPhone('');
    setEmail('');
    setGoal('');
    setStepError('');
  };

  const contactDisplay = [phone.trim(), email.trim()].filter(Boolean).join(' · ');

  const summaryMessage = encodeURIComponent(
    `Hello ManageMax Team,\n\nName: ${name || '-'}\nPhone: ${phone || '-'}\nEmail: ${
      email || '-'
    }\nGoal: ${goal || '-'}`
  );

  return (
    <section
      id="contact-section"
      className="relative overflow-hidden py-10 sm:py-12 bg-white text-[#0B1221] min-h-[78vh]"
    >
      {/* Subtle warm radial wash */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 75% 55% at 50% 0%, rgba(255, 244, 240, 0.72) 0%, transparent 72%)',
        }}
      />

      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 space-y-7">
        {/* Clean Editorial Header */}
        <header className="text-center space-y-2.5">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-widest bg-[#FFF4F0] border border-[#FED7CA] px-3.5 py-1 rounded-full">
            Get in Touch
          </span>
          <h1 className="text-3xl sm:text-5xl font-medium text-[#0B1221] tracking-[-0.03em] leading-[1.12]">
            Let&apos;s connect in{' '}
            <span className="bg-gradient-to-r from-[#F94D1E] to-[#C81E1E] bg-clip-text text-transparent">
              seconds
            </span>
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm max-w-md mx-auto">
            Share your name, phone number, email, and 1–2 lines about your goal — our team will contact you right away.
          </p>
        </header>

        {/* Simple & High-Converting 2-Step Card */}
        <div className="rounded-[2rem] bg-white border border-slate-200/90 shadow-[0_24px_70px_-28px_rgba(11,18,33,0.16)] overflow-hidden">
          {!submitted && (
            <div className="px-6 sm:px-8 pt-6 pb-4 border-b border-slate-100 space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-[#0B1221]">
                  Step 0{step} <span className="text-slate-400 font-normal">/ 02</span>
                </span>
                <span className="text-slate-500">
                  {step === 1 ? 'Your contact details' : 'Your 1–2 line goal'}
                </span>
              </div>
              <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#F94D1E] to-[#FF7847] transition-[width] duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          )}

          <div className="p-6 sm:p-8">
            {submitted ? (
              <div className="py-5 text-center space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-[#FFF4F0] border border-[#FED7CA] text-[#F94D1E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-2xl sm:text-3xl font-medium text-[#0B1221] tracking-[-0.025em]">
                    {emailDelivered
                      ? `We submitted your request, ${name}`
                      : `Almost there, ${name}`}
                  </h2>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
                    {emailDelivered
                      ? `Thank you — your details and goal are with our team. We will reach out on `
                      : `Automatic mail delivery hit a temporary snag. Tap WhatsApp or Email below to send it directly, and our team will reply on `}
                    <strong className="font-medium text-[#0B1221]">{contactDisplay}</strong> as soon as possible.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <a
                    href={`https://wa.me/919693149491?text=${summaryMessage}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F94D1E] hover:bg-[#E03D10] text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                  <a
                    href={`mailto:info@managemax.in?subject=${encodeURIComponent(
                      `ManageMax Inquiry from ${name}`
                    )}&body=${summaryMessage}`}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0B1221] hover:bg-slate-800 text-white text-xs sm:text-sm font-medium transition-colors"
                  >
                    <Mail className="w-4 h-4" />
                    <span>Send via Email</span>
                  </a>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-medium text-slate-500 hover:text-[#0B1221] underline cursor-pointer pt-1"
                >
                  Submit another request
                </button>
              </div>
            ) : step === 1 ? (
              <form onSubmit={handleStep1Next} className="space-y-5">
                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-medium text-[#0B1221] block mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      autoFocus
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Aarav Singh"
                      className="w-full bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-2xl px-4 py-3 text-sm text-[#0B1221] focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 sm:gap-4">
                    <div className="min-w-0">
                      <label className="text-[11px] sm:text-xs font-medium text-[#0B1221] block mb-1.5">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98765 43210"
                        className="w-full min-w-0 bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-[#0B1221] focus:outline-none transition-colors"
                      />
                    </div>

                    <div className="min-w-0">
                      <label className="text-[11px] sm:text-xs font-medium text-[#0B1221] block mb-1.5">
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full min-w-0 bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-2xl px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-[#0B1221] focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                {stepError && (
                  <p className="text-xs text-[#F94D1E] font-medium">{stepError}</p>
                )}

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-500">Takes under 15 seconds</span>
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#0B1221] hover:bg-[#F94D1E] text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <span className="inline-block text-[11px] font-medium text-[#0B1221] bg-[#F8FAFC] border border-slate-200 px-3 py-0.5 rounded-full">
                    {name} · {contactDisplay}
                  </span>
                  <h2 className="text-xl sm:text-2xl font-medium text-[#0B1221] tracking-tight pt-1">
                    What would you like us to help with?
                  </h2>
                </div>

                <div className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {QUICK_GOALS.map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => {
                          setGoal(preset);
                          setStepError('');
                        }}
                        className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                          goal === preset
                            ? 'bg-[#FFF4F0] border-[#F94D1E] text-[#F94D1E] font-medium'
                            : 'bg-[#F8FAFC] border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  <textarea
                    rows={2}
                    autoFocus
                    value={goal}
                    onChange={(e) => {
                      setGoal(e.target.value);
                      if (stepError) setStepError('');
                    }}
                    placeholder="Write 1–2 lines about your goal (our team will contact you as soon as possible)..."
                    className="w-full bg-[#F8FAFC] focus:bg-white border border-slate-200 focus:border-[#F94D1E] rounded-2xl px-4 py-3 text-sm text-[#0B1221] placeholder-slate-400 focus:outline-none transition-colors"
                  />
                </div>

                {stepError && (
                  <p className="text-xs text-[#F94D1E] font-medium">{stepError}</p>
                )}

                <div className="flex items-center justify-between pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setStepError('');
                      setStep(1);
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-600 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F94D1E] hover:bg-[#E03D10] disabled:opacity-60 text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer shadow-sm"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Submit Request'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Minimal Patna Headquarters Direct Strip */}
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-600">
          <div className="inline-flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#F94D1E]" />
            <span>Patna, Bihar, India</span>
          </div>
          <a
            href="tel:+919693149491"
            className="inline-flex items-center gap-2 hover:text-[#F94D1E] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#F94D1E]" />
            <span>+91 9693149491</span>
          </a>
          <a
            href="mailto:info@managemax.in"
            className="inline-flex items-center gap-2 hover:text-[#F94D1E] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#F94D1E]" />
            <span>info@managemax.in</span>
          </a>
        </div>
      </div>
    </section>
  );
};
