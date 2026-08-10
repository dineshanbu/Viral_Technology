import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { YellowHighlight } from '../components/YellowHighlight';
import { Button } from '../components/Button';
import { BottomCTA } from '../components/BottomCTA';
import { ShowreelModal } from '../components/ShowreelModal';
import { SERVICES, PROCESS_STEPS } from '../constants/data';
import { Lightbulb, Megaphone, PenTool, Code, TrendingUp, Video, Search, Rocket, ArrowRight, ArrowUpRight } from 'lucide-react';

export const Services: React.FC = () => {
  const navigate = useNavigate();
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Breadcrumb currentPage="Services" />

      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <p className="font-script text-2xl md:text-3xl text-gray-300 font-bold">
                What We Do
              </p>

              <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                Ideas That <br />
                <YellowHighlight>Drive Impact.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                From brand strategy to performance campaigns, we blend creativity, technology and data to help brands grow, engage and lead.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button
                  onClick={() => navigate('/contact')}
                  variant="primary"
                >
                  Let's Build Something Great
                </Button>

                <Button
                  onClick={() => navigate('/work')}
                  variant="play"
                >
                  See Our Work
                </Button>
              </div>
            </div>

            {/* Right Lightbulb Bulb held by hand Graphic */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-3xl bg-[#7E22CE] p-6 flex items-center justify-center shadow-2xl overflow-hidden border border-purple-400">
                
                {/* City skyline & Lightbulb photo */}
                <img
                  src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80"
                  alt="Ideas That Drive Impact"
                  className="w-full h-full object-cover filter contrast-125 rounded-2xl"
                />

                {/* Yellow lightbulb icon overlay */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-black/80 p-4 rounded-full border-2 border-[#FFC700] text-[#FFC700] shadow-2xl animate-pulse">
                  <Lightbulb className="w-12 h-12" />
                </div>

                {/* Floating post-it note badge */}
                <div className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-xl shadow-xl font-script text-base font-bold transform rotate-3">
                  Strategy meets <span className="text-purple-600">Creativity.</span> <br />
                  Results last.
                </div>

                {/* Paper plane */}
                <div className="absolute top-6 right-6 text-white transform -rotate-12">
                  ✈
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* "Our Services" Grid */}
      <section className="py-16 bg-[#0E0F15] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <p className="font-script text-2xl text-gray-300">Our Services</p>
              <h2 className="text-3xl md:text-4xl font-black text-white font-heading">
                End-to-end solutions designed to solve real business problems and unlock growth.
              </h2>
            </div>

            <button
              onClick={() => navigate('/services')}
              className="inline-flex items-center gap-2 text-xs font-bold text-[#FFC700] hover:underline cursor-pointer uppercase tracking-wider shrink-0"
            >
              All Services <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          {/* 6 Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((srv) => (
              <div
                key={srv.id}
                onClick={() => navigate('/contact')}
                className="group relative bg-[#161822] border border-[#282b3d] hover:border-[#FFC700]/50 p-6 md:p-8 rounded-2xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden flex flex-col justify-between shadow-lg"
              >
                {/* Splatter Background Accent */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${srv.bgSplatter} rounded-bl-full pointer-events-none`}></div>

                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 text-[#FFC700] group-hover:bg-[#FFC700] group-hover:text-black transition-all">
                    {srv.iconName === 'lightbulb' && <Lightbulb className="w-6 h-6" />}
                    {srv.iconName === 'megaphone' && <Megaphone className="w-6 h-6" />}
                    {srv.iconName === 'pencil' && <PenTool className="w-6 h-6" />}
                    {srv.iconName === 'code' && <Code className="w-6 h-6" />}
                    {srv.iconName === 'trending-up' && <TrendingUp className="w-6 h-6" />}
                    {srv.iconName === 'video' && <Video className="w-6 h-6" />}
                  </div>

                  <h3 className="text-xl font-bold text-white font-heading mb-3 group-hover:text-[#FFC700] transition-colors">
                    {srv.title}
                  </h3>

                  <p className="text-gray-300 text-xs md:text-sm leading-relaxed mb-6">
                    {srv.description}
                  </p>

                  {srv.details && (
                    <ul className="space-y-1.5 text-xs text-gray-400 mb-6">
                      {srv.details.map((d, i) => (
                        <li key={i} className="flex items-center gap-2">
                          <span className="w-1 h-1 rounded-full bg-[#FFC700]"></span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex items-center gap-1.5 text-xs font-bold text-[#FFC700] group-hover:translate-x-1 transition-transform">
                  <span>Explore</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* "How We Deliver Impact" Process Timeline */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-16">
            <p className="font-script text-2xl text-gray-300">How We Deliver Impact</p>
            <h2 className="text-3xl md:text-5xl font-black text-white font-heading mt-1">
              A proven creative process that turns ideas into impactful outcomes.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {PROCESS_STEPS.map((step, idx) => (
              <div key={idx} className="relative text-center space-y-4 group">
                
                {/* Numbered Ring */}
                <div className="w-16 h-16 rounded-full bg-[#161822] border-2 border-[#FFC700] flex items-center justify-center mx-auto text-xl font-black text-[#FFC700] font-heading shadow-lg shadow-amber-500/10 group-hover:bg-[#FFC700] group-hover:text-black transition-all">
                  {step.number}
                </div>

                <h3 className="text-lg font-bold text-white font-heading">{step.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                  {step.description}
                </p>

                {/* Connector Arrow (Hidden on mobile or last step) */}
                {idx < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] border-t-2 border-dashed border-white/20 pointer-events-none"></div>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Bottom CTA Banner */}
      <BottomCTA
        scriptPrefix="Ready to create something"
        highlightText="AMAZING?"
        subtitle="Let's turn your ideas into powerful digital experiences that drive results."
        buttonText="Start Your Project"
        onButtonClick={() => navigate('/contact')}
        doodle="pencil"
      />

    </div>
  );
};
