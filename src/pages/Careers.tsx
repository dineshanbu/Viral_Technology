import React, { useState } from 'react';
import { Breadcrumb } from '../components/Breadcrumb';
import { YellowHighlight } from '../components/YellowHighlight';
import { Button } from '../components/Button';
import { BottomCTA } from '../components/BottomCTA';
import { ShowreelModal } from '../components/ShowreelModal';
import { JobApplyModal } from '../components/JobApplyModal';
import { JOB_ROLES, PERKS_LIST } from '../constants/data';
import { JobRole } from '../types';
import { Star, Rocket, Users, Heart, Clock, Gift, ChevronRight, ArrowUpRight, CheckCircle } from 'lucide-react';

export const Careers: React.FC = () => {
  const [selectedJob, setSelectedJob] = useState<JobRole | null>(null);
  const [lifeModalOpen, setLifeModalOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <Breadcrumb currentPage="Careers" />

      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <p className="font-script text-2xl md:text-3xl text-gray-300 font-bold">
                Join The Crew
              </p>

              <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                Build What's Next. <br />
                <YellowHighlight>Together.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                At Viralup, we don't just work on projects, we build ideas that create impact. If you're curious, creative and passion-driven, you'll feel right at home here.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button
                  onClick={() => {
                    const el = document.getElementById('open-roles');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  variant="primary"
                >
                  View Open Roles
                </Button>

                <Button
                  onClick={() => setLifeModalOpen(true)}
                  variant="play"
                >
                  Life at Viralup
                </Button>
              </div>
            </div>

            {/* Right Photo Collage Graphic */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-[300px] h-[300px] sm:w-[420px] sm:h-[420px] rounded-3xl bg-purple-900/60 p-4 border-2 border-purple-500/40 flex items-center justify-center shadow-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1000&q=80"
                  alt="Viralup Culture & Team"
                  className="w-full h-full object-cover rounded-2xl filter contrast-125"
                />

                {/* Blackboard Note */}
                <div className="absolute bottom-6 left-6 right-6 bg-black/90 p-3 rounded-xl border border-[#FFC700] text-center font-script text-xl text-[#FFC700] font-bold">
                  Create • Innovate • <span className="underline">Make it viral.</span>
                </div>

                {/* Crown */}
                <div className="absolute top-4 right-6 text-purple-300 text-2xl">
                  👑
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* "Why work at Viralup?" Perks Grid */}
      <section className="py-16 bg-[#0E0F15] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-5xl font-black text-white font-heading">
              <YellowHighlight>Why work at Viralup?</YellowHighlight>
            </h2>
            <p className="text-gray-400 text-xs md:text-sm mt-3">
              We're building a culture where bold ideas thrive and people grow every day.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
            {PERKS_LIST.map((perk, idx) => (
              <div key={idx} className="p-5 bg-[#161822] border border-[#282b3d] hover:border-[#FFC700]/50 rounded-2xl space-y-3 text-center transition-all hover:-translate-y-1">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 text-[#FFC700] flex items-center justify-center mx-auto">
                  {perk.icon === 'star' && <Star className="w-5 h-5 text-[#FFC700]" />}
                  {perk.icon === 'rocket' && <Rocket className="w-5 h-5 text-purple-400" />}
                  {perk.icon === 'users' && <Users className="w-5 h-5 text-emerald-400" />}
                  {perk.icon === 'heart' && <Heart className="w-5 h-5 text-pink-400" />}
                  {perk.icon === 'clock' && <Clock className="w-5 h-5 text-blue-400" />}
                  {perk.icon === 'gift' && <Gift className="w-5 h-5 text-amber-400" />}
                </div>
                <h3 className="text-sm font-bold text-white font-heading">{perk.title}</h3>
                <p className="text-[11px] text-gray-400 leading-relaxed">
                  {perk.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* "Open Roles" Section */}
      <section id="open-roles" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            
            {/* Left Open Roles List */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="font-script text-2xl text-gray-300">Open Roles</p>
                <div className="w-12 h-1 bg-[#FFC700] mt-1 rounded-full"></div>
              </div>

              <div className="space-y-4">
                {JOB_ROLES.map((role) => (
                  <div
                    key={role.id}
                    onClick={() => setSelectedJob(role)}
                    className="group bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] p-4 md:p-5 rounded-2xl flex items-center justify-between gap-4 transition-all duration-200 cursor-pointer shadow-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-xl ${role.iconBg} text-white flex items-center justify-center font-bold text-xs shrink-0 shadow`}>
                        {role.title.charAt(0)}
                      </div>

                      <div>
                        <h3 className="text-base font-bold text-white font-heading group-hover:text-[#FFC700] transition-colors">
                          {role.title}
                        </h3>
                        <p className="text-xs text-gray-400">
                          {role.team} • {role.location}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-white/5 text-gray-300 border border-white/10 text-xs font-semibold">
                        {role.type}
                      </span>
                      <span className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-[#FFC700] group-hover:text-black text-white flex items-center justify-center transition-colors">
                        <ChevronRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Custom Portfolio Box */}
              <div className="p-6 bg-[#161822] border border-[#282b3d] rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <h4 className="text-sm font-bold text-white">Can't find the right role?</h4>
                  <p className="text-xs text-gray-400">We're always looking for amazing people.</p>
                </div>

                <button
                  onClick={() => setSelectedJob(JOB_ROLES[0])}
                  className="inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white border border-white/20 font-bold px-4 py-2.5 rounded-full text-xs transition-colors cursor-pointer shrink-0"
                >
                  <span>Send Us Your Portfolio</span>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[#FFC700]" />
                </button>
              </div>
            </div>

            {/* Right Card: "More Than A Job. A Place to Belong." */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-gradient-to-br from-purple-900/60 to-[#161822] p-8 rounded-3xl border border-purple-500/30 space-y-4">
                <p className="font-script text-2xl text-purple-300">More Than A Job.</p>
                <h3 className="text-3xl font-black text-white font-heading leading-tight">
                  A Place to Belong.
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  Great work happens when people feel inspired, respected and empowered. That's the culture we build. Every day.
                </p>
              </div>

              {/* Team Photos with Tape Overlay */}
              <div className="relative rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=800&q=80"
                  alt="Viralup Work & Fun"
                  className="w-full h-64 object-cover filter contrast-110"
                />
                
                {/* Handwritten tape note overlay */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/80 backdrop-blur-md p-3 rounded-xl border border-[#FFC700] text-center">
                  <p className="font-script text-xl text-white font-bold">
                    Work hard. Have fun. <span className="text-[#FFC700]">Make history.</span>
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>
      </section>

      {/* Bottom CTA Banner */}
      <BottomCTA
        scriptPrefix="Think you'd be a"
        highlightText="great fit?"
        subtitle="We'd love to see your story, your work and what drives you."
        buttonText="Apply Now"
        onButtonClick={() => setSelectedJob(JOB_ROLES[0])}
        doodle="badge"
      />

      {/* Application Modal */}
      <JobApplyModal
        role={selectedJob}
        onClose={() => setSelectedJob(null)}
      />

      {/* Life Modal */}
      <ShowreelModal
        isOpen={lifeModalOpen}
        onClose={() => setLifeModalOpen(false)}
        title="Life at Viralup Technologies — Chennai Studio"
      />

    </div>
  );
};
