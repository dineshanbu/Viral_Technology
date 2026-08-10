import React from 'react';
import { X, CheckCircle, ArrowUpRight } from 'lucide-react';
import { Project } from '../types';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#161822] border border-[#282b3d] rounded-2xl overflow-hidden shadow-2xl my-8">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={project.bgImage}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#161822] via-[#161822]/60 to-transparent"></div>
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-6 left-6 right-6">
            <span className="inline-block px-3 py-1 rounded-full bg-[#FFC700] text-black font-bold text-xs uppercase tracking-wider mb-2">
              {project.category}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white font-heading">
              {project.title}
            </h2>
            <p className="text-gray-300 text-sm mt-1">{project.subtitle}</p>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 bg-[#1e202e] rounded-xl border border-white/5">
            <div>
              <p className="text-xs text-gray-400">Client</p>
              <p className="font-semibold text-white text-sm">{project.client || 'Confidential'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Year</p>
              <p className="font-semibold text-white text-sm">{project.year || '2024'}</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Location</p>
              <p className="font-semibold text-white text-sm">Chennai / Global</p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Services</p>
              <p className="font-semibold text-[#FFC700] text-sm">{project.category}</p>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-white mb-2">Overview</h4>
            <p className="text-gray-300 leading-relaxed text-sm md:text-base">{project.description}</p>
          </div>

          {project.challenge && (
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white">The Challenge</h4>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">{project.challenge}</p>
            </div>
          )}

          {project.solution && (
            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white">The Solution</h4>
              <p className="text-gray-300 text-sm md:text-base leading-relaxed">{project.solution}</p>
            </div>
          )}

          {project.stats && project.stats.length > 0 && (
            <div className="space-y-3">
              <h4 className="text-lg font-bold text-white">Measurable Results</h4>
              <div className="grid grid-cols-2 gap-4">
                {project.stats.map((stat, idx) => (
                  <div key={idx} className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl">
                    <p className="text-3xl font-black text-[#FFC700] font-heading">{stat.value}</p>
                    <p className="text-xs text-gray-300 mt-1">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-gray-400">Ready to replicate these results?</span>
            <button
              onClick={() => {
                onClose();
                window.location.href = '/contact';
              }}
              className="inline-flex items-center gap-2 bg-[#FFC700] text-black font-bold px-5 py-2.5 rounded-full text-sm hover:bg-[#e6b300] transition-colors cursor-pointer"
            >
              Start Similar Project <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
