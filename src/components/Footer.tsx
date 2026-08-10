import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Linkedin, Instagram, Dribbble, Globe, ArrowUpRight, Heart } from 'lucide-react';
import { COMPANY_INFO } from '../constants/data';

export const Footer: React.FC = () => {
  const navigate = useNavigate();

  return (
    <footer className="bg-[#07080B] text-white border-t border-white/10 pt-16 pb-8 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          
          {/* Brand Info Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link to="/" className="inline-block flex-col group">
              <div className="flex items-baseline font-black text-3xl tracking-tight text-white font-heading">
                <span>viralu</span>
                <span className="relative text-white flex items-center">
                  p
                  <span className="inline-block text-[#FFC700] ml-0.5 text-2xl font-bold transform -translate-y-1">
                    ↗
                  </span>
                </span>
              </div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-gray-400 font-bold -mt-1 block">
                TECHNOLOGIES
              </span>
            </Link>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              We are a creative and digital marketing agency crafting ideas, experiences and campaigns that make brands unforgettable.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={COMPANY_INFO.socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#FFC700] hover:text-black hover:border-[#FFC700] flex items-center justify-center transition-colors text-gray-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.instagram}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#FFC700] hover:text-black hover:border-[#FFC700] flex items-center justify-center transition-colors text-gray-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={COMPANY_INFO.socials.behance}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#FFC700] hover:text-black hover:border-[#FFC700] flex items-center justify-center transition-colors text-gray-300 font-bold text-xs"
                aria-label="Behance"
              >
                Bē
              </a>
              <a
                href={COMPANY_INFO.socials.dribbble}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full border border-white/15 bg-white/5 hover:bg-[#FFC700] hover:text-black hover:border-[#FFC700] flex items-center justify-center transition-colors text-gray-300"
                aria-label="Dribbble"
              >
                <Dribbble className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Columns */}
          <div className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-8">
            
            {/* Explore */}
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 font-heading">Explore</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/" className="text-gray-400 hover:text-[#FFC700] transition-colors">Home</Link></li>
                <li><Link to="/about" className="text-gray-400 hover:text-[#FFC700] transition-colors">About Us</Link></li>
                <li><Link to="/services" className="text-gray-400 hover:text-[#FFC700] transition-colors">Services</Link></li>
                <li><Link to="/work" className="text-gray-400 hover:text-[#FFC700] transition-colors">Our Work</Link></li>
                <li><Link to="/insights" className="text-gray-400 hover:text-[#FFC700] transition-colors">Insights</Link></li>
              </ul>
            </div>

            {/* Company */}
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 font-heading">Company</h4>
              <ul className="space-y-2.5 text-sm">
                <li><Link to="/careers" className="text-gray-400 hover:text-[#FFC700] transition-colors">Careers</Link></li>
                <li><Link to="/contact" className="text-gray-400 hover:text-[#FFC700] transition-colors">Contact Us</Link></li>
                <li><a href="#privacy" className="text-gray-400 hover:text-[#FFC700] transition-colors">Privacy Policy</a></li>
                <li><a href="#terms" className="text-gray-400 hover:text-[#FFC700] transition-colors">Terms & Conditions</a></li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="text-white font-bold text-sm tracking-wider uppercase mb-4 font-heading">Services</h4>
              <ul className="space-y-2.5 text-xs text-gray-400">
                <li>Branding & Identity</li>
                <li>Digital Marketing</li>
                <li>Web & App Development</li>
                <li>Creative Design</li>
                <li>Content & Video</li>
                <li>Performance Marketing</li>
              </ul>
            </div>

          </div>

          {/* Callout Section Right */}
          <div className="lg:col-span-3 flex flex-col justify-between space-y-6">
            <div>
              <p className="font-script text-2xl text-white">
                Let's build something
              </p>
              <p className="text-3xl font-black font-heading text-purple-400 tracking-tight">
                <span className="bg-purple-600/30 px-2 py-0.5 rounded border border-purple-500/40 text-purple-300">
                  AMAZING
                </span>{' '}
                <span className="text-white">together!</span>
              </p>
            </div>

            <button
              onClick={() => navigate('/contact')}
              className="inline-flex items-center gap-2 bg-[#FFC700] hover:bg-[#e6b300] text-black font-semibold text-sm px-6 py-3 rounded-full transition-all cursor-pointer w-fit shadow-lg shadow-amber-500/10"
            >
              <span>Let's Talk</span>
              <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">
                <ArrowUpRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

        </div>

        {/* Copyright & Location Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>© 2024 Viralup Technologies. All Rights Reserved.</p>
          
          <div className="flex items-center gap-2 text-gray-300">
            <span>Made with</span>
            <Heart className="w-3.5 h-3.5 fill-purple-500 text-purple-500 inline" />
            <span>in Chennai</span>
            
            {/* Chennai Temple Vector Outline Icon */}
            <svg className="w-5 h-5 text-purple-400 ml-1 inline-block" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L10 6H14L12 2ZM9 7L7 11H17L15 7H9ZM6 12L4 17H20L18 12H6ZM3 18H21V21H3V18Z" />
            </svg>
          </div>
        </div>

      </div>
    </footer>
  );
};
