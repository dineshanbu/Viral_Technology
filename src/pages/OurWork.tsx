import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { YellowHighlight } from '../components/YellowHighlight';
import { Button } from '../components/Button';
import { BottomCTA } from '../components/BottomCTA';
import { CaseStudyModal } from '../components/CaseStudyModal';
import { ShowreelModal } from '../components/ShowreelModal';
import { PROJECTS, WORK_STATS } from '../constants/data';
import { Project } from '../types';
import { ArrowRight, Trophy, Smile, TrendingUp, Rocket, Filter } from 'lucide-react';

export const OurWork: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<string>('All Work');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showreelOpen, setShowreelOpen] = useState(false);

  const categories = ['All Work', 'Branding', 'Digital Marketing', 'Web & App', 'Creative Campaigns', 'Content & Video'];

  const filteredProjects = activeTab === 'All Work'
    ? PROJECTS
    : PROJECTS.filter(p => p.filterTag === activeTab || p.category === activeTab);

  return (
    <div className="min-h-screen">
      <Breadcrumb currentPage="Our Work" />

      {/* Hero Section */}
      <section className="relative py-12 md:py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <p className="font-script text-2xl md:text-3xl text-gray-300 font-bold">
                Our Work
              </p>

              <h1 className="text-4xl sm:text-6xl font-black text-white font-heading uppercase tracking-tight leading-[0.95]">
                Real Brands. Real Impact. <br />
                <YellowHighlight>Remarkable Results.</YellowHighlight>
              </h1>

              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                We partner with ambitious brands to create ideas, experiences and campaigns that drive measurable growth and leave a lasting impression.
              </p>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button
                  onClick={() => {
                    const el = document.getElementById('projects-grid');
                    el?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  variant="primary"
                >
                  View All Projects
                </Button>

                <Button
                  onClick={() => setShowreelOpen(true)}
                  variant="play"
                >
                  Watch Showreel
                </Button>
              </div>
            </div>

            {/* Right Architectural Cutout Graphic */}
            <div className="lg:col-span-6 relative flex items-center justify-center">
              <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] rounded-3xl bg-amber-500/10 border border-[#FFC700]/30 p-4 flex items-center justify-center shadow-2xl overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80"
                  alt="Our Work Gateway"
                  className="w-full h-full object-cover rounded-2xl filter contrast-125"
                />

                {/* Floating Purple Note */}
                <div className="absolute bottom-6 right-6 bg-purple-700 text-white p-4 rounded-xl shadow-2xl border border-purple-400 font-script text-lg font-bold transform rotate-3">
                  Ideas. Crafted. <br />
                  Impact.{' '}
                  <span className="bg-[#FFC700] text-black px-1.5 py-0.5 rounded font-sans font-bold text-xs">
                    Delivered.
                  </span>
                </div>

                {/* Paper plane */}
                <div className="absolute top-6 left-6 text-white text-2xl transform -rotate-12">
                  ✈
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section with Category Tabs */}
      <section id="projects-grid" className="py-12 bg-[#0E0F15] border-y border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Tabs Bar */}
          <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar border-b border-white/10">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 mr-2 shrink-0">
              <Filter className="w-3.5 h-3.5 text-[#FFC700]" /> Filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveTab(cat)}
                className={`px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  activeTab === cat
                    ? 'bg-[#FFC700] text-black font-bold shadow-md shadow-amber-500/20'
                    : 'bg-white/5 text-gray-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project, idx) => {
              const isLarge = idx === 0;

              return (
                <div
                  key={project.id}
                  onClick={() => setSelectedProject(project)}
                  className={`group relative rounded-2xl overflow-hidden bg-[#161822] border border-[#282b3d] hover:border-[#FFC700] transition-all duration-300 cursor-pointer shadow-xl ${
                    isLarge ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  {/* Background Image Container */}
                  <div className={`relative overflow-hidden ${isLarge ? 'h-72 md:h-96' : 'h-64'}`}>
                    <img
                      src={project.bgImage}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#161822] via-[#161822]/60 to-transparent"></div>

                    {/* Top Category Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 rounded-full bg-black/80 text-[#FFC700] border border-[#FFC700]/30 font-bold text-xs uppercase tracking-wider backdrop-blur-md">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  {/* Details Overlay Card */}
                  <div className="p-6 space-y-3">
                    <p className="text-xs text-[#FFC700] font-bold tracking-wider uppercase">
                      {project.subtitle}
                    </p>
                    <h3 className="text-xl md:text-2xl font-bold text-white font-heading group-hover:text-[#FFC700] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-xs md:text-sm leading-relaxed line-clamp-2">
                      {project.description}
                    </p>

                    <div className="pt-2 flex items-center gap-2 text-xs font-bold text-purple-400 group-hover:text-[#FFC700] transition-colors">
                      <span>View Case Study</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>

                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Statistics Banner */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-[#161822] border border-[#282b3d] rounded-2xl text-center md:text-left">
            
            <div className="space-y-2">
              <Trophy className="w-8 h-8 text-[#FFC700] mx-auto md:mx-0" />
              <p className="text-3xl md:text-4xl font-black text-white font-heading">150+</p>
              <p className="text-xs text-gray-400">Projects Delivered</p>
            </div>

            <div className="space-y-2">
              <Smile className="w-8 h-8 text-purple-400 mx-auto md:mx-0" />
              <p className="text-3xl md:text-4xl font-black text-white font-heading">75+</p>
              <p className="text-xs text-gray-400">Happy Clients</p>
            </div>

            <div className="space-y-2">
              <TrendingUp className="w-8 h-8 text-emerald-400 mx-auto md:mx-0" />
              <p className="text-3xl md:text-4xl font-black text-white font-heading">300%+</p>
              <p className="text-xs text-gray-400">Average Growth Achieved</p>
            </div>

            <div className="space-y-2">
              <Rocket className="w-8 h-8 text-pink-400 mx-auto md:mx-0" />
              <p className="text-3xl md:text-4xl font-black text-white font-heading">8+</p>
              <p className="text-xs text-gray-400">Industries Served</p>
            </div>

          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <BottomCTA
        scriptPrefix="Great work starts with"
        highlightText="A BOLD IDEA!"
        subtitle="Have a project in mind? Let's create something impactful together."
        buttonText="Let's Talk"
        onButtonClick={() => navigate('/contact')}
        doodle="lightbulb"
      />

      {/* Case Study Detail Modal */}
      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Showreel modal */}
      <ShowreelModal
        isOpen={showreelOpen}
        onClose={() => setShowreelOpen(false)}
        title="Viralup Selected Case Studies 2025"
      />

    </div>
  );
};
