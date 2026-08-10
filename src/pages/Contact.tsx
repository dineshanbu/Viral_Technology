import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { YellowHighlight } from '../components/YellowHighlight';
import { Button } from '../components/Button';
import { COMPANY_INFO } from '../constants/data';
import { Phone, Mail, MessageSquare, MapPin, Clock, Send, CheckCircle2, Navigation, ArrowRight } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: 'Branding & Identity',
    message: '',
    agreeTerms: true
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen">
      <Breadcrumb currentPage="Contact Us" />

      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <p className="font-script text-2xl md:text-3xl text-gray-300 font-bold">
                Let's Connect
              </p>

              <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                Good Ideas Start With <br />
                <YellowHighlight>A Conversation.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Have a project in mind? Want to explore how we can help your brand grow? We'd love to hear from you.
              </p>

              {/* Quick Contact Badges */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <a
                  href={`tel:${COMPANY_INFO.phone}`}
                  className="p-4 bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] rounded-2xl flex items-center gap-3 text-left transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0 group-hover:bg-[#FFC700] group-hover:text-black transition-colors">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Call Us</p>
                    <p className="text-xs font-semibold text-white group-hover:text-[#FFC700] transition-colors">{COMPANY_INFO.phone}</p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="p-4 bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] rounded-2xl flex items-center gap-3 text-left transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-amber-500/20 text-[#FFC700] flex items-center justify-center shrink-0 group-hover:bg-[#FFC700] group-hover:text-black transition-colors">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">Mail Us</p>
                    <p className="text-xs font-semibold text-white group-hover:text-[#FFC700] transition-colors">{COMPANY_INFO.email}</p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/\D/g, '')}`}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] rounded-2xl flex items-center gap-3 text-left transition-colors group"
                >
                  <div className="w-10 h-10 rounded-full bg-purple-600/20 text-purple-400 flex items-center justify-center shrink-0 group-hover:bg-[#FFC700] group-hover:text-black transition-colors">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase">WhatsApp Us</p>
                    <p className="text-xs font-semibold text-white group-hover:text-[#FFC700] transition-colors">{COMPANY_INFO.whatsapp}</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Right Chennai Graphic Note */}
            <div className="lg:col-span-5 relative flex items-center justify-center">
              <div className="relative w-[300px] h-[300px] sm:w-[380px] sm:h-[380px] rounded-full bg-[#FFC700] p-4 flex items-center justify-center shadow-2xl">
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-black bg-black">
                  <img
                    src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=800&q=80"
                    alt="Chennai Landmark"
                    className="w-full h-full object-cover filter contrast-125"
                  />
                  
                  {/* Notepad Note */}
                  <div className="absolute bottom-6 left-4 right-4 bg-white text-black p-4 rounded-xl shadow-2xl font-script text-lg font-bold transform -rotate-3 border border-gray-300">
                    We're based in <span className="text-purple-600">Chennai.</span> <br />
                    But we create for{' '}
                    <span className="bg-[#FFC700] px-1 rounded">the world.</span>
                  </div>
                </div>

                {/* Purple Location Pin Overhead */}
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-purple-700 p-3 rounded-full text-white shadow-2xl animate-bounce">
                  <MapPin className="w-6 h-6 fill-current" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Form & Visit Us Section */}
      <section className="py-16 bg-[#0E0F15] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left Contact Form */}
            <div className="lg:col-span-7 space-y-6 bg-[#161822] border border-[#282b3d] p-6 md:p-8 rounded-3xl shadow-xl">
              <div>
                <h2 className="text-2xl font-bold text-white font-heading">Send us a message</h2>
                <div className="w-12 h-0.5 bg-[#FFC700] mt-1"></div>
              </div>

              {formSubmitted ? (
                <div className="p-8 bg-amber-500/10 border border-[#FFC700] rounded-2xl text-center space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-[#FFC700] mx-auto" />
                  <h3 className="text-xl font-bold text-white font-heading">Message Sent Successfully!</h3>
                  <p className="text-xs text-gray-300">
                    Thank you for contacting Viralup Technologies. Our Chennai studio team will reach out within 24 business hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="text"
                        required
                        placeholder="Your Name *"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        required
                        placeholder="Your Email *"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <input
                        type="tel"
                        placeholder="Phone Number"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        placeholder="Company Name"
                        value={formData.company}
                        onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                        className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FFC700]"
                      />
                    </div>
                  </div>

                  <div>
                    <select
                      value={formData.service}
                      onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                      className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-3 text-sm text-gray-300 focus:outline-none focus:border-[#FFC700]"
                    >
                      <option value="Branding & Identity">What can we help you with?</option>
                      <option value="Branding & Identity">Branding & Identity</option>
                      <option value="Digital Marketing">Digital Marketing</option>
                      <option value="Web & App Development">Web & App Development</option>
                      <option value="Creative Design">Creative Design</option>
                      <option value="Performance Marketing">Performance Marketing</option>
                      <option value="Content & Video">Content & Video Production</option>
                    </select>
                  </div>

                  <div>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us more about your project *"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#0B0C10] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#FFC700] resize-none"
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="privacy"
                      checked={formData.agreeTerms}
                      onChange={(e) => setFormData({ ...formData, agreeTerms: e.target.checked })}
                      className="rounded accent-[#FFC700]"
                    />
                    <label htmlFor="privacy" className="text-xs text-gray-400">
                      I agree to the <span className="text-purple-400 underline">Privacy Policy</span>
                    </label>
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    className="w-full sm:w-auto"
                  >
                    Send Message
                  </Button>
                </form>
              )}
            </div>

            {/* Right Visit Us Details */}
            <div className="lg:col-span-5 space-y-8 bg-[#161822] border border-[#282b3d] p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-between">
              <div>
                <h2 className="text-2xl font-bold text-white font-heading mb-6">Visit us</h2>

                <div className="space-y-6">
                  
                  {/* Location Card */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#FFC700] flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-heading">{COMPANY_INFO.name}</h4>
                      <p className="text-xs text-gray-300 mt-1 leading-relaxed">
                        {COMPANY_INFO.address}
                      </p>
                      <a
                        href="https://maps.google.com/?q=Viralup+Technologies+Chennai"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#FFC700] hover:underline mt-2"
                      >
                        <span>Get Directions</span> <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-6"></div>

                  {/* Business Hours */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-heading">Business Hours</h4>
                      <div className="text-xs text-gray-300 mt-1 space-y-0.5">
                        <p><span className="text-gray-400">Mon – Fri</span> &nbsp;&nbsp; 9:30 AM – 6:30 PM</p>
                        <p><span className="text-gray-400">Sat – Sun</span> &nbsp;&nbsp; Closed</p>
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-white/10 pt-6"></div>

                  {/* Drop us a line */}
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center shrink-0">
                      <Navigation className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-base font-bold text-white font-heading">Drop us a line</h4>
                      <p className="text-xs text-[#FFC700] font-semibold mt-1">
                        {COMPANY_INFO.email}
                      </p>
                    </div>
                  </div>

                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Interactive Map Banner */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          
          <div className="text-center">
            <p className="font-script text-2xl text-gray-300">Big idea or small,</p>
            <h2 className="text-3xl md:text-5xl font-black text-white font-heading">
              <YellowHighlight>WE'RE ALL EARS.</YellowHighlight> 👂
            </h2>
          </div>

          {/* Map Representation Container */}
          <div className="relative h-80 md:h-96 rounded-3xl overflow-hidden border border-[#282b3d] bg-[#111218] p-4 flex items-center justify-center shadow-2xl">
            {/* Dark Styled Map Overlay Graphic */}
            <div className="absolute inset-0 opacity-40 bg-[radial-gradient(#3B82F6_1px,transparent_1px)] [background-size:16px_16px]"></div>
            
            {/* Chennai Map Landmark Points */}
            <div className="relative z-10 w-full h-full flex items-center justify-center">
              
              {/* Central Pin */}
              <div className="bg-[#FFC700] text-black px-4 py-2 rounded-full font-bold text-xs flex items-center gap-2 border-2 border-black shadow-2xl animate-bounce">
                <MapPin className="w-4 h-4 fill-black" />
                <span>Viralup Technologies (Chennai)</span>
              </div>

              {/* Landmark 1 */}
              <div className="absolute top-12 left-1/4 text-xs text-gray-400 bg-black/80 px-2.5 py-1 rounded-full border border-white/10">
                📍 Loyola College
              </div>

              {/* Landmark 2 */}
              <div className="absolute top-16 right-1/4 text-xs text-gray-400 bg-black/80 px-2.5 py-1 rounded-full border border-white/10">
                📍 US Consulate
              </div>

              {/* Landmark 3 */}
              <div className="absolute bottom-12 left-1/3 text-xs text-gray-400 bg-black/80 px-2.5 py-1 rounded-full border border-white/10">
                📍 RG Salai
              </div>

              {/* Landmark 4 */}
              <div className="absolute bottom-16 right-1/3 text-xs text-gray-400 bg-black/80 px-2.5 py-1 rounded-full border border-white/10">
                📍 Express Avenue
              </div>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
};
