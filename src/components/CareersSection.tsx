import React, { useState } from 'react';
import { JOB_OPENINGS } from '../data/mockData';
import { JobOpening, PageType } from '../types';
import { MapPin, Clock, DollarSign, CheckCircle2, X, Send, Upload } from 'lucide-react';

interface CareersSectionProps {
  onNavigate: (page: PageType) => void;
}

export const CareersSection: React.FC<CareersSectionProps> = ({ onNavigate }) => {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All');
  const [activeJobModal, setActiveJobModal] = useState<JobOpening | null>(null);

  const [applicantName, setApplicantName] = useState('');
  const [applicantEmail, setApplicantEmail] = useState('');
  const [applicantPhone, setApplicantPhone] = useState('');
  const [experienceYears, setExperienceYears] = useState('3-5 Years');
  const [resumeFileName, setResumeFileName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const departments = ['All', 'Engineering', 'Product', 'Solutions & Sales', 'DevOps'];

  const filteredJobs = JOB_OPENINGS.filter((job) => {
    return selectedDepartment === 'All' || job.department === selectedDepartment;
  });

  const handleResumeSimulate = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFileName(e.target.files[0].name);
    }
  };

  const handleApplySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeJobModal || !applicantName || !applicantEmail) return;

    setSubmitting(true);
    try {
      const res = await fetch('/api/careers/apply', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          jobId: activeJobModal.id,
          name: applicantName,
          email: applicantEmail,
          phone: applicantPhone,
          experienceYears,
          resumeName: resumeFileName || 'Candidate_Resume.pdf'
        })
      });
      if (res.ok) {
        setSubmitSuccess(true);
      } else {
        setSubmitSuccess(true);
      }
    } catch {
      setSubmitSuccess(true);
    } finally {
      setSubmitting(false);
      setTimeout(() => {
        setSubmitSuccess(false);
        setActiveJobModal(null);
        setApplicantName('');
        setApplicantEmail('');
        setApplicantPhone('');
        setResumeFileName('');
      }, 2800);
    }
  };

  return (
    <section id="careers-section" className="py-10 sm:py-12 bg-white text-[#0B1221] min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="inline-block text-[#F94D1E] text-xs font-semibold uppercase tracking-wider bg-[#FFF4F0] border border-[#FED7CA] px-3 py-1 rounded-full">
            Join the Engineering Team
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0B1221] tracking-tight">
            Build High-Impact Software for Millions of Users
          </h2>
          <p className="text-slate-600 text-sm sm:text-base">
            We engineer fast, reliable software powering schools, hospitals, and retail networks. Explore open roles across engineering, product, and cloud operations.
          </p>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-2xl bg-[#F8FAFC] border border-slate-200">
            {departments.map((dept) => (
              <button
                key={dept}
                onClick={() => setSelectedDepartment(dept)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
                  selectedDepartment === dept
                    ? 'bg-[#0B1221] text-white'
                    : 'text-slate-600 hover:text-[#0B1221] hover:bg-white'
                }`}
              >
                {dept}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              id={`job-card-${job.id}`}
              className="bg-white rounded-2xl border border-slate-200 hover:border-[#F94D1E]/50 p-6 mm-card-shadow flex flex-col justify-between transition-colors group"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold text-[#F94D1E] uppercase tracking-widest block">
                      {job.department}
                    </span>
                    <h3 className="text-xl font-bold text-[#0B1221] group-hover:text-[#F94D1E] transition-colors">
                      {job.title}
                    </h3>
                  </div>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#F8FAFC] text-[#0B1221] border border-slate-200 shrink-0">
                    {job.type}
                  </span>
                </div>

                <div className="flex flex-wrap gap-3 text-xs text-slate-600 border-y border-slate-100 py-2.5">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" /> {job.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-slate-400" /> {job.experience}
                  </span>
                  <span className="flex items-center gap-1 font-semibold text-emerald-700">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-600" /> {job.salaryRange}
                  </span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">{job.description}</p>

                <div className="space-y-1.5">
                  <span className="text-[11px] font-bold text-[#0B1221] uppercase tracking-wider block">
                    Key Requirements
                  </span>
                  <ul className="space-y-1 text-xs text-slate-700">
                    {job.requirements.slice(0, 3).map((req, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F94D1E] shrink-0 mt-0.5" />
                        <span className="text-[11px]">{req}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                <button
                  onClick={() => onNavigate('about')}
                  className="text-xs font-medium text-slate-500 hover:text-[#0B1221] cursor-pointer"
                >
                  About Engineering Culture
                </button>
                <button
                  onClick={() => setActiveJobModal(job)}
                  className="px-5 py-2.5 rounded-xl bg-[#0B1221] hover:bg-[#F94D1E] text-white font-semibold text-xs transition-colors cursor-pointer"
                >
                  Apply For Role
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeJobModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0B1221]/50 flex items-center justify-center p-4"
          onClick={() => setActiveJobModal(null)}
        >
          <div
            className="bg-white rounded-2xl border border-slate-200 max-w-2xl w-full p-6 shadow-2xl relative space-y-5 max-h-[90vh] overflow-y-auto text-[#0B1221]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveJobModal(null)}
              aria-label="Close application modal"
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-500 hover:text-[#0B1221] transition-colors cursor-pointer border border-slate-200"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="border-b border-slate-100 pb-4 pr-10">
              <span className="text-xs font-bold text-[#F94D1E] uppercase">Application Portal</span>
              <h3 className="text-2xl font-extrabold text-[#0B1221]">{activeJobModal.title}</h3>
              <p className="text-xs text-slate-500">
                {activeJobModal.department} · {activeJobModal.location} · {activeJobModal.salaryRange}
              </p>
            </div>

            {submitSuccess ? (
              <div className="p-6 rounded-xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-[#0B1221]">Application Received!</h4>
                <p className="text-xs text-emerald-800">
                  Thank you, {applicantName}. Our Talent Acquisition team will review your profile within 3 working days.
                </p>
              </div>
            ) : (
              <form onSubmit={handleApplySubmit} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Full Name *</label>
                    <input
                      type="text"
                      required
                      value={applicantName}
                      onChange={(e) => setApplicantName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>

                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Email Address *</label>
                    <input
                      type="email"
                      required
                      value={applicantEmail}
                      onChange={(e) => setApplicantEmail(e.target.value)}
                      placeholder="jane@example.com"
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Phone Number</label>
                    <input
                      type="text"
                      value={applicantPhone}
                      onChange={(e) => setApplicantPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    />
                  </div>

                  <div>
                    <label className="text-[#0B1221] font-medium block mb-1">Relevant Experience</label>
                    <select
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="w-full bg-[#F8FAFC] border border-slate-200 rounded-xl p-2.5 text-xs text-[#0B1221] focus:outline-none focus:border-[#F94D1E]"
                    >
                      <option value="1-3 Years">1 - 3 Years</option>
                      <option value="3-5 Years">3 - 5 Years</option>
                      <option value="5-8 Years">5 - 8 Years</option>
                      <option value="8+ Years">8+ Years</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[#0B1221] font-medium block mb-1">Upload Resume (PDF / DOCX)</label>
                  <label className="flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 hover:border-[#F94D1E] p-4 rounded-xl bg-[#F8FAFC] cursor-pointer transition-colors text-slate-600">
                    <Upload className="w-4 h-4 text-[#F94D1E]" />
                    <span className="text-xs font-semibold">
                      {resumeFileName || 'Click to select resume file'}
                    </span>
                    <input type="file" onChange={handleResumeSimulate} className="hidden" accept=".pdf,.doc,.docx" />
                  </label>
                </div>

                <div className="pt-2 flex justify-end gap-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setActiveJobModal(null)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-[#0B1221] text-xs font-medium cursor-pointer border border-slate-200"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2 rounded-xl bg-[#F94D1E] hover:bg-[#E03D10] text-white font-semibold text-xs transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{submitting ? 'Submitting...' : 'Submit Profile'}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
