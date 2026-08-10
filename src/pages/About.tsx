import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { YellowHighlight } from '../components/YellowHighlight';
import { Button } from '../components/Button';
import { BottomCTA } from '../components/BottomCTA';
import { ShowreelModal } from '../components/ShowreelModal';
import { HOME_STATS, VALUES_LIST, TEAM_MEMBERS } from '../constants/data';
import { Lightbulb, Rocket, Heart, TrendingUp, Search, PenTool, Target, Users, ArrowUpRight } from 'lucide-react';

export const About: React.FC = () => {
  const navigate = useNavigate();
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Breadcrumb currentPage="About Us" />

      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Hero Text */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <p className="font-script text-2xl md:text-3xl text-gray-300 font-bold">
                Who We Are
              </p>

              <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                We Aren't Here To Fit In. We're Here To <br />
                <YellowHighlight>Stand Out.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                Viralup Technologies is a creative agency and digital marketing company in Chennai, built for brands that want more than ordinary. We blend strategy, creativity and technology to build ideas that connect, engage and grow.
              </p>

              <div>
                <Button
                  onClick={() => setStoryOpen(true)}
                  variant="play"
                >
                  Watch Our Story
                </Button>
              </div>
            </div>

            {/* Right Chennai Landmark Skateboarder Graphic */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-[320px] h-[320px] sm:w-[420px] sm:h-[420px] rounded-full bg-[#FFC700] p-4 flex items-center justify-center shadow-2xl">
                
                {/* Railway Station Architecture Cutout */}
                <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-black bg-black">
                  <img
                    src="https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=80"
                    alt="Chennai Central Landmark"
                    className="w-full h-full object-cover filter grayscale contrast-125"
                  />
                  
                  {/* Skateboarder overlay */}
                  <div className="absolute top-6 left-1/2 transform -translate-x-1/2 text-white font-bold text-xs bg-black/80 px-3 py-1 rounded-full border border-[#FFC700]">
                    🛹 Viralup Chennai
                  </div>
                </div>

                {/* Cursive Tag */}
                <div className="absolute -top-4 -right-4 font-script text-2xl text-white font-bold transform rotate-6 bg-black/60 px-3 py-1 rounded-lg border border-white/20">
                  Think <span className="text-[#FFC700]">Create</span> Viralup.
                </div>

                {/* Close Button X Icon */}
                <div className="absolute bottom-4 right-4 text-white opacity-80 text-xl font-bold">
                  ✕
                </div>

                {/* Paper Plane */}
                <div className="absolute top-12 -right-6 text-white transform rotate-45">
                  ✈
                </div>

                {/* Crown */}
                <div className="absolute -top-8 left-1/3 text-purple-400">
                  👑
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* "More Than a Agency. A Creative Partner." Section */}
      <section className="py-16 bg-[#0E0F15] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-12">
            
            <div className="lg:col-span-6 space-y-2">
              <p className="font-script text-2xl md:text-3xl text-gray-300">
                More Than a Agency.
              </p>
              <h2 className="text-3xl md:text-5xl font-black text-white font-heading">
                <YellowHighlight>A Creative Partner.</YellowHighlight>
              </h2>
            </div>

            <div className="lg:col-span-6 text-gray-300 text-sm md:text-base leading-relaxed">
              We partner with ambitious brands to solve real problems with creative thinking and measurable strategies. From building iconic brands to running performance-driven campaigns, we do what it takes to make your brand unforgettable.
            </div>

          </div>

          {/* Stats Grid + Right Purple Post-It Paperclip Note */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Stats (4 Columns) */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-6 p-6 bg-[#161822] rounded-2xl border border-[#282b3d]">
              
              <div className="space-y-2 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-[#FFC700] flex items-center justify-center mx-auto sm:mx-0">
                  <Lightbulb className="w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-white font-heading">8+</p>
                <p className="text-xs text-gray-400">Years of Experience</p>
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-purple-500/10 text-purple-400 flex items-center justify-center mx-auto sm:mx-0">
                  <Rocket className="w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-white font-heading">150+</p>
                <p className="text-xs text-gray-400">Projects Delivered</p>
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-400 flex items-center justify-center mx-auto sm:mx-0">
                  <Heart className="w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-white font-heading">75+</p>
                <p className="text-xs text-gray-400">Happy Clients</p>
              </div>

              <div className="space-y-2 text-center sm:text-left">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto sm:mx-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <p className="text-3xl font-black text-white font-heading">∞</p>
                <p className="text-xs text-gray-400">Ideas Unstoppable</p>
              </div>

            </div>

            {/* Right Purple Paperclip Post-It Note */}
            <div className="lg:col-span-4 bg-purple-700 text-white p-6 rounded-2xl border border-purple-400 shadow-2xl relative transform lg:rotate-2">
              <div className="w-2 h-8 bg-gray-300 rounded-full mx-auto -mt-8 mb-3 border border-black shadow"></div>
              <p className="text-lg md:text-xl font-medium leading-snug">
                We don't do average. <br />
                We don't do boring. <br />
                <span className="bg-[#FFC700] text-black font-bold px-2 py-0.5 rounded inline-block mt-1">
                  We make it viral.
                </span>
              </p>
              <div className="text-right text-2xl mt-2">😊</div>
            </div>

          </div>

        </div>
      </section>

      {/* "Our Values" Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-black text-white font-heading">
              <YellowHighlight>Our Values</YellowHighlight>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
            
            {VALUES_LIST.map((val, idx) => (
              <div key={idx} className="pt-6 sm:pt-0 lg:px-4 text-center space-y-3 group">
                <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 group-hover:border-[#FFC700] group-hover:bg-[#FFC700]/10 flex items-center justify-center mx-auto text-[#FFC700] transition-all">
                  {val.icon === 'heart' && <Heart className="w-5 h-5" />}
                  {val.icon === 'search' && <Search className="w-5 h-5" />}
                  {val.icon === 'pencil' && <PenTool className="w-5 h-5" />}
                  {val.icon === 'target' && <Target className="w-5 h-5" />}
                  {val.icon === 'users' && <Users className="w-5 h-5" />}
                </div>
                <h3 className="text-lg font-bold text-white font-heading">{val.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
                  {val.description}
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* "Meet the People Behind the Magic." Section */}
      <section className="py-16 bg-[#0E0F15] border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-4 space-y-6">
              <p className="font-script text-2xl text-gray-300">Meet the People</p>
              <h2 className="text-3xl md:text-5xl font-black text-white font-heading">
                <YellowHighlight>Behind the Magic.</YellowHighlight>
              </h2>
              <p className="text-gray-300 text-sm leading-relaxed">
                Designers. Thinkers. Marketers. Strategists. Doers. Dreamers. We're a team of creatives, united by curiosity and driven by impact.
              </p>

              <Button
                onClick={() => navigate('/careers')}
                variant="primary"
              >
                Join Our Team
              </Button>
            </div>

            {/* Right Team Portrait Cards */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {TEAM_MEMBERS.map((member) => (
                <div key={member.id} className="group relative rounded-2xl overflow-hidden border border-white/10 bg-[#161822] shadow-xl">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.title}
                      className="w-full h-full object-cover filter contrast-125 group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
                    
                    {/* Bottom Cursive Title Overlay */}
                    <div className="absolute bottom-3 left-3 right-3">
                      <p className="font-script text-xl font-bold text-white leading-tight">
                        {member.title}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>
      </section>

      {/* Bottom CTA Banner */}
      <BottomCTA
        scriptPrefix="Let's build something"
        highlightText="VIRAL"
        subtitle="Have a project in mind? We'd love to hear about it."
        buttonText="Let's Talk"
        onButtonClick={() => navigate('/contact')}
        doodle="megaphone"
      />

      {/* Showreel modal */}
      <ShowreelModal
        isOpen={storyOpen}
        onClose={() => setStoryOpen(false)}
        title="Viralup Our Story & Origin"
      />

    </div>
  );
};
