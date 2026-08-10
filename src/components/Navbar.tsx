import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Our Work', path: '/work' },
    { name: 'Insights', path: '/insights' },
    { name: 'Careers', path: '/careers' },
    { name: 'Contact Us', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#0B0C10]/90 backdrop-blur-md border-b border-white/5 transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex flex-col group focus:outline-none">
          <div className="flex items-baseline font-black text-2xl md:text-3xl tracking-tight text-white font-heading">
            <span>viralu</span>
            <span className="relative text-white flex items-center">
              p
              <span className="inline-block text-[#FFC700] ml-0.5 text-xl font-bold transform -translate-y-1">
                ↗
              </span>
            </span>
          </div>
          <span className="text-[9px] uppercase tracking-[0.25em] text-gray-400 font-bold -mt-1">
            TECHNOLOGIES
          </span>
        </Link>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `relative text-sm font-medium transition-colors py-1 ${
                  isActive
                    ? 'text-[#FFC700] font-semibold'
                    : 'text-gray-300 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{link.name}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-4 h-0.5 bg-[#FFC700] rounded-full shadow-sm shadow-amber-400"></span>
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Action Button */}
        <div className="hidden sm:flex items-center">
          <button
            onClick={() => navigate('/contact')}
            className="inline-flex items-center gap-2 bg-[#FFC700] hover:bg-[#e6b300] active:scale-95 text-black font-semibold text-sm px-5 py-2.5 rounded-full transition-all cursor-pointer shadow-md shadow-amber-500/10"
          >
            <span>Let's Talk</span>
            <span className="w-5 h-5 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold">
              <ArrowUpRight className="w-3 h-3 stroke-[3]" />
            </span>
          </button>
        </div>

        {/* Mobile Menu Hamburger */}
        <div className="flex items-center gap-3 lg:hidden">
          <button
            onClick={() => navigate('/contact')}
            className="sm:hidden inline-flex items-center gap-1.5 bg-[#FFC700] text-black font-bold text-xs px-3.5 py-2 rounded-full"
          >
            Talk <ArrowUpRight className="w-3 h-3" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-white transition-colors cursor-pointer border border-white/10"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#111218] border-b border-white/10 px-6 py-6 animate-fadeIn">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `text-base font-semibold py-2 px-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#FFC700] text-black font-bold'
                      : 'text-gray-300 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-white/10 mt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('/contact');
                }}
                className="w-full bg-[#FFC700] text-black font-bold py-3 rounded-full flex items-center justify-center gap-2 text-sm"
              >
                Let's Talk <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
