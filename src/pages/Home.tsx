import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/Button';
import { YellowHighlight } from '../components/YellowHighlight';
import { ShowreelModal } from '../components/ShowreelModal';
import { MapPin, Lightbulb, Megaphone, PenTool, Code, TrendingUp, Sparkles } from 'lucide-react';

export const Home: React.FC = () => {
  const navigate = useNavigate();
  const [showreelOpen, setShowreelOpen] = useState(false);

  return (
    <div className="min-h-screen">
      
      {/* Hero Section */}
      <section className="relative pt-8 pb-16 md:py-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left z-10">
              
              <p className="font-script text-2xl md:text-3xl text-[#FFC700] tracking-wide font-bold">
                Creative Minds. <span className="underline decoration-yellow-400/50">Digital Impact.</span>
              </p>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                We Don't Follow, <br />
                We <YellowHighlight>Create.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Viralup Technologies is a creative agency & digital marketing company in Chennai that builds brands, drives growth and delivers results through innovation.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-5 pt-2">
                <Button
                  onClick={() => navigate('/work')}
                  variant="primary"
                >
                  Explore Our Work
                </Button>

                <Button
                  onClick={() => setShowreelOpen(true)}
                  variant="play"
                >
                  Watch Showreel
                </Button>
              </div>

              {/* Location Tag */}
              <div className="pt-6 flex items-center justify-center lg:justify-start gap-2 text-xs md:text-sm text-gray-400 font-medium">
                <MapPin className="w-4 h-4 text-[#FFC700]" />
                <span>Based in <strong className="text-white">Chennai, India</strong></span>
              </div>
            </div>

            {/* Right Hero Graphic Section */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              
              {/* Main Yellow Backdrop Circle */}
              <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#FFC700] p-4 flex items-center justify-center shadow-2xl shadow-amber-500/20">
                
                {/* Person holding bulb Cutout Image */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-black bg-black">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80"
                    alt="Creative Minds"
                    className="w-full h-full object-cover filter contrast-125"
                  />
                  
                  {/* Ideas That Stick Badge overlay */}
                  <div className="absolute bottom-6 left-4 right-4 bg-black/90 border border-[#FFC700] p-3 rounded-xl text-center transform -rotate-2 backdrop-blur-md">
                    <p className="font-script text-xl text-[#FFC700] font-bold">
                      Ideas That Stick !
                    </p>
                  </div>
                </div>

                {/* Floating Top Right Purple Oval Badge */}
                <div className="absolute -top-4 -right-4 bg-purple-700 text-white text-xs font-bold px-4 py-3 rounded-full border border-purple-400 shadow-xl max-w-[160px] text-center transform rotate-6 animate-bounce" style={{ animationDuration: '4s' }}>
                  Strategy • Creativity • Technology • Growth
                </div>

                {/* Floating Bottom Right Purple Post-It Paperclip Note */}
                <div className="absolute -bottom-10 -right-6 bg-purple-600 text-white p-4 rounded-xl shadow-2xl border border-purple-400 w-48 transform rotate-3 z-20">
                  <div className="w-2 h-6 bg-gray-300 rounded-full mx-auto -mt-6 mb-2 border border-black shadow"></div>
                  <p className="text-xs font-medium leading-snug">
                    Great Ideas Deserve To Be{' '}
                    <span className="bg-[#FFC700] text-black font-bold px-1 rounded">
                      Viral.
                    </span>
                  </p>
                  <span className="text-right block text-sm mt-1">😊</span>
                </div>

                {/* Paper Plane Doodle */}
                <div className="absolute top-10 -left-6 text-white opacity-80 animate-pulse">
                  <svg className="w-10 h-10 transform -rotate-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </div>

                {/* Overhead Crown Doodle */}
                <div className="absolute -top-12 left-1/2 transform -translate-x-1/2 text-purple-400">
                  <svg className="w-12 h-12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M2 4l3 12h14l3-12-6 7-4-8-4 8-6-7z" />
                  </svg>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom Services Strip: "What We Do" */}
      <section className="bg-[#0e0f15] border-y border-white/10 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 md:grid-cols-6 gap-6 items-center">
            
            {/* Column 0: Label */}
            <div className="md:col-span-1 border-b md:border-b-0 md:border-r border-white/10 pb-4 md:pb-0 md:pr-4 text-center md:text-left">
              <p className="font-script text-2xl text-[#FFC700] font-bold">
                What We Do
              </p>
              <div className="w-8 h-0.5 bg-[#FFC700] mt-1 mx-auto md:mx-0"></div>
            </div>

            {/* 5 Service Columns */}
            <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
              
              <div
                onClick={() => navigate('/services')}
                className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group text-center md:text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-500/10 text-[#FFC700] flex items-center justify-center mb-2 mx-auto md:mx-0 group-hover:scale-110 transition-transform">
                  <Lightbulb className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FFC700] transition-colors">
                  Branding & Identity
                </h4>
              </div>

              <div
                onClick={() => navigate('/services')}
                className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group text-center md:text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-pink-500/10 text-pink-400 flex items-center justify-center mb-2 mx-auto md:mx-0 group-hover:scale-110 transition-transform">
                  <Megaphone className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FFC700] transition-colors">
                  Digital Marketing
                </h4>
              </div>

              <div
                onClick={() => navigate('/services')}
                className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group text-center md:text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 text-purple-400 flex items-center justify-center mb-2 mx-auto md:mx-0 group-hover:scale-110 transition-transform">
                  <PenTool className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FFC700] transition-colors">
                  Creative Design
                </h4>
              </div>

              <div
                onClick={() => navigate('/services')}
                className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group text-center md:text-left"
              >
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 text-blue-400 flex items-center justify-center mb-2 mx-auto md:mx-0 group-hover:scale-110 transition-transform">
                  <Code className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FFC700] transition-colors">
                  Web & App Development
                </h4>
              </div>

              <div
                onClick={() => navigate('/services')}
                className="p-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer group text-center md:text-left col-span-2 sm:col-span-1"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2 mx-auto md:mx-0 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-bold text-white group-hover:text-[#FFC700] transition-colors">
                  Performance Marketing
                </h4>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Video Showreel Modal */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
      />

    </div>
  );
};
