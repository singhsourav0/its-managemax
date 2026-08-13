import React, { useState } from 'react';
import { PageType } from '../types';
import {
  Send,
  CheckCircle2,
  MessageSquare,
  Calendar,
  ArrowRight
} from 'lucide-react';

// ── Paste your Formspree form ID here (formspree.io → New Form → copy the ID) ──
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
  const [selectedMeetingTime, setSelectedMeetingTime] = useState('10:00 AM IST');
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
        setName(''); setEmail(''); setPhone('');
        setCompany(''); setMessage('');
        setInterest('EduPulse School ERP');
      } else {
        setSubmitError('Submission failed. Please email us at sales@managemax.tech');
      }
    } catch {
      setSubmitError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleBookMeeting = (e: React.FormEvent) => {
    e.preventDefault();
    setMeetingBooked(true);
  };

  return (
    <section id="contact-section" className="py-16 bg-slate-50 text-slate-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-indigo-700 text-xs font-semibold uppercase tracking-wider bg-indigo-50 border border-indigo-200 px-3 py-1 rounded-full">
            Contact & Consultation Center
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Connect with ManageMax Solutions Software Leads
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            Request a dedicated product RFP, schedule an architectural discovery call, or explore custom SaaS licensing options for your organization.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Column: Form */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6">

            <div className="border-b border-slate-100 pb-3 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Project Inquiry & RFP Request</h3>
                <p className="text-xs text-slate-500">Our solutions architects respond within 2 business hours.</p>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200 font-semibold">
                2hr SLA Guaranteed
              </span>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-xl font-bold text-slate-900">Inquiry Submitted!</h4>
                <p className="text-xs text-emerald-800">
                  Thank you! A ManageMax Solutions consultant will contact you within 2 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-lg bg-slate-100 text-slate-800 text-xs font-semibold hover:bg-slate-200 border border-slate-200 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitInquiry} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Your Name *</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Dr. Robert Vance / Fr. Thomas"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Corporate / Institution Email *</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@institution.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Company / Institution Name</label>
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Apex Hospital / St. Xavier Academy"
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 font-medium block mb-1">Primary Product or Solution Interest</label>
                  <select
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                  >
                    <option value="EduPulse School ERP">EduPulse School ERP (Education)</option>
                    <option value="CareMatrix Health OS">CareMatrix Health OS (Healthcare)</option>
                    <option value="LogiTrack & Retail 360">LogiTrack & Retail 360 (Retail Logistics)</option>
                    <option value="Connect360 WhatsApp Business API">Connect360 WhatsApp Business API</option>
                    <option value="Custom Enterprise Software">Custom Enterprise Software Engineering</option>
                    <option value="General SLA Inquiry">General SLA & Support Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-700 font-medium block mb-1">Project Details & Scope Notes *</label>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your current software challenges, estimated scale, or target timeline..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-900 placeholder-slate-400 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                {submitError && (
                  <p className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg p-2.5">{submitError}</p>
                )}

                <div className="pt-2 flex items-center justify-between">
                  <span className="text-[10px] text-slate-400">🔒 SSL Encrypted • Privacy Guaranteed</span>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md shadow-indigo-500/20 transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? 'Sending...' : 'Submit Official RFP Inquiry'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5 space-y-6">

            {/* WhatsApp Connect */}
            <div className="bg-white border border-emerald-200 rounded-2xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-emerald-600" />
                <h4 className="text-sm font-bold text-slate-900">Instant WhatsApp Business Connect</h4>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Need urgent technical assistance or live demo walkthrough? Connect directly with our WhatsApp Solutions desk.
              </p>
              <button
                onClick={() => onNavigate('whatsapp')}
                className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-sm transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Launch WhatsApp Live Chat</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Meeting Scheduler */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4 shadow-sm">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                <Calendar className="w-5 h-5 text-indigo-600" />
                <h4 className="text-sm font-bold text-slate-900">Schedule 1-on-1 Architect Session</h4>
              </div>

              {meetingBooked ? (
                <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-center space-y-2">
                  <CheckCircle2 className="w-8 h-8 text-indigo-600 mx-auto" />
                  <h5 className="text-sm font-bold text-slate-900">Consultation Reserved!</h5>
                  <p className="text-xs text-indigo-800">
                    Your 30-min discovery call is confirmed for <strong>{selectedMeetingDate}</strong> at <strong>{selectedMeetingTime}</strong>.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleBookMeeting} className="space-y-3 text-xs">
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Select Date</label>
                    <input
                      type="date"
                      value={selectedMeetingDate}
                      onChange={(e) => setSelectedMeetingDate(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                    />
                  </div>
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Select Time Slot</label>
                    <select
                      value={selectedMeetingTime}
                      onChange={(e) => setSelectedMeetingTime(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-900 focus:outline-none focus:border-indigo-500"
                    >
                      <option value="09:00 AM IST">09:00 AM IST</option>
                      <option value="11:00 AM IST">11:00 AM IST</option>
                      <option value="02:00 PM IST">02:00 PM IST</option>
                      <option value="04:00 PM IST">04:00 PM IST</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs shadow-md transition-colors cursor-pointer"
                  >
                    Confirm Meeting Booking
                  </button>
                </form>
              )}
            </div>

            {/* HQ Contact Info */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 text-xs text-slate-600 shadow-sm">
              <span className="font-bold text-slate-900 block text-sm">ManageMax Solutions Headquarters</span>
              <p>Banka, Bihar, India</p>
              <div className="pt-2 border-t border-slate-100 flex justify-between text-[11px] font-mono">
                <span>Tel: +91 6205208204</span>
                <span className="text-indigo-600">info@managemax.com</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};
