import React, { useState } from 'react';
import { X, Send, CheckCircle, Upload } from 'lucide-react';
import { JobRole } from '../types';

interface JobApplyModalProps {
  role: JobRole | null;
  onClose: () => void;
}

export const JobApplyModal: React.FC<JobApplyModalProps> = ({ role, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    portfolio: '',
    experience: '2-4 years',
    coverLetter: ''
  });

  if (!role) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-2xl bg-[#161822] border border-[#282b3d] rounded-2xl overflow-hidden shadow-2xl my-8 p-6 md:p-8">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 bg-[#FFC700] rounded-full flex items-center justify-center mx-auto text-black">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold text-white font-heading">Application Received!</h3>
            <p className="text-gray-300 text-sm max-w-md mx-auto">
              Thank you for applying for <span className="text-[#FFC700] font-semibold">{role.title}</span> at Viralup Technologies. Our hiring team will review your portfolio and reach out shortly!
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold text-white ${role.iconBg}`}>
                  {role.type}
                </span>
                <span className="text-xs text-gray-400">{role.team} • {role.location}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-black text-white font-heading">
                Apply for {role.title}
              </h2>
              <p className="text-gray-400 text-xs md:text-sm mt-1">{role.description}</p>
            </div>

            <div className="p-4 bg-[#1e202e] rounded-xl border border-white/5 space-y-2 text-xs md:text-sm">
              <h4 className="font-bold text-[#FFC700]">Key Requirements:</h4>
              <ul className="list-disc list-inside text-gray-300 space-y-1">
                {role.requirements.map((req, idx) => (
                  <li key={idx}>{req}</li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Portfolio / Behance / GitHub Link *</label>
                <input
                  type="url"
                  required
                  placeholder="https://behance.net/yourprofile"
                  value={formData.portfolio}
                  onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                  className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-1">Why do you want to join Viralup?</label>
              <textarea
                rows={3}
                placeholder="Tell us about your superpower..."
                value={formData.coverLetter}
                onChange={(e) => setFormData({ ...formData, coverLetter: e.target.value })}
                className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#FFC700] resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-[#FFC700] hover:bg-[#e6b300] text-black font-bold py-3 rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer text-sm shadow-lg shadow-amber-500/20"
            >
              <Send className="w-4 h-4" /> Submit Application
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
