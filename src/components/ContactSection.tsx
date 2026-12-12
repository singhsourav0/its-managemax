import React, { useState } from 'react';
import { PageType } from '../types';
import { Send, CheckCircle2, MessageSquare, Calendar, ArrowRight } from 'lucide-react';

const FORMSPREE_ID = 'YOUR_FORMSPREE_ID';

interface ContactSectionProps {
  onNavigate: (page: PageType) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onNavigate }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [interest, setInterest] = useState('EduPulse School ERP');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const [selectedMeetingDate, setSelectedMeetingDate] = useState('2026-08-15');
  const [selectedMeetingTime, setSelectedMeetingTime] = useState('11:00 AM IST');
  const [meetingBooked, setMeetingBooked] = useState(false);

  const handleSubmitInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError('');
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name, email, phone, company, interest, message }),
      });
      if (res.ok) {
        setSubmitted(true);
        setName('');
        setEmail('');
        setPhone('');
        setCompany('');
        setMessage('');
        setInterest('EduPulse School ERP');
      } else {
        setSubmitError('Submission failed. Please email us directly at info@managemax.com');
      }
    } catch {
      setSubmitError('Network error. Please email us directly at info@managemax.com');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    setMeetingBooked(true);
  };

  return (
    <section id="contact-section" className="py-14 sm:py-16 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
            Contact &amp; Consultation
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] tracking-tight">
            Connect with ManageMax Solutions Leads
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Request a dedicated product RFP, schedule an architectural discovery call, or explore custom SaaS licensing for your organization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-[#F8FAFC] rounded-2xl border border-slate-200 p-6 space-y-6">
            <div className="border-b border-slate-200 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0B1221]">Project Inquiry &amp; RFP Request</h3>
                <p className="text-xs text-slate-500">Our solutions architects respond within 2 business hours.</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 font-semibold">
                2hr SLA
              </span>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold text-[#0B1221]">Inquiry Submitted!</h4>
                <p className="text-xs text-emerald-800">
                  Thank you! A ManageMax Solutions consultant will contact you within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-white text-[#0B1221] text-xs font-semibold hover:bg-slate-100 border border-slate-200 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Robert Vance"
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Institution / Work Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@institution.com"
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Organization Name</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Hospital / St. Xavier Academy"
                      className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[#0B1221] font-medium block mb-1">Primary Product Interest</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                  >
                    <option value="EduPulse School ERP">EduPulse School ERP (Education)</option>
                    <option value="CareMatrix Health OS">CareMatrix Health OS (Healthcare)</option>
                    <option value="LogiTrack & Retail 360">LogiTrack &amp; Retail 360 (Retail Logistics)</option>
                    <option value="Connect360 WhatsApp Business API">Connect360 WhatsApp Business API</option>
                    <option value="Custom Enterprise Software">Custom Enterprise Software Engineering</option>
                    <option value="General SLA Inquiry">General SLA &amp; Support Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="text-[#0B1221] font-medium block mb-1">Project Details &amp; Scope *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your current software challenges, scale, or target timeline..."
                    className="w-full bg-white border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] placeholder-slate-400 focus:outline-none focus:border-[#F94D1E]"
                  />
                </div>

                {submitError && (
                  <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-xl p-2.5">{submitError}</p>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500">SSL Encrypted · Privacy Guaranteed</span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Submit Official Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-3 mm-card-shadow">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-bold text-[#0B1221]">Instant WhatsApp Business Connect</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Need urgent technical assistance or a live demo walkthrough? Test our Connect360 WhatsApp sandbox right now.
              </p>
              <button
                onClick={() => onNavigate('whatsapp')}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Launch WhatsApp Sandbox</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 mm-card-shadow">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Calendar className="w-5 h-5 text-[#F94D1E]" />
                <h4 className="text-sm font-bold text-[#0B1221]">Schedule 1-on-1 Architect Session</h4>
              </div>

              {meetingBooked ? (
                <div className="p-4 rounded-xl bg-[#FFF4F0] border border-[#FED7CA] text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-[#F94D1E] mx-auto" />
                  <h5 className="text-sm font-bold text-[#0B1221]">Consultation Reserved!</h5>
                  <p className="text-xs text-slate-700">
                    Your 30-min discovery call is confirmed for <strong>{selectedMeetingDate}</strong> at{' '}
                    <strong>{selectedMeetingTime}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookMeeting} className="space-y-3 text-xs">
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Select Date</label>
                    <input
                      type="date"
                      value={selectedMeetingDate}
                      onChange={(e) => setSelectedMeetingDate(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-2 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Select Time Slot</label>
                    <select
                      value={selectedMeetingTime}
                      onChange={(e) => setSelectedMeetingTime(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-2 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    >
                      <option value="09:00 AM IST">09:00 AM IST</option>
                      <option value="11:00 AM IST">11:00 AM IST</option>
                      <option value="02:00 PM IST">02:00 PM IST</option>
                      <option value="04:00 PM IST">04:00 PM IST</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-[#0B1221] hover:bg-[#F94D1E] text-white font-semibold text-xs transition-colors cursor-pointer"
                  >
                    Confirm Meeting Booking
                  </button>
                </form>
              )}
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl border border-slate-200 p-5 space-y-2 text-xs text-slate-600">
              <span className="font-bold text-[#0B1221] block text-sm">ManageMax Solutions Headquarters</span>
              <p>Banka, Bihar, India</p>
              <div className="pt-2 border-t border-slate-200 flex justify-between text-[11px] font-mono">
                <span>Tel: +91 6205208204</span>
                <span className="text-[#F94D1E]">info@managemax.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
