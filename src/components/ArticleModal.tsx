import React from 'react';
import { X, Clock, Calendar, User, Share2 } from 'lucide-react';
import { Article } from '../types';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({ article, onClose }) => {
  if (!article) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md overflow-y-auto">
      <div className="relative w-full max-w-3xl bg-[#161822] border border-[#282b3d] rounded-2xl overflow-hidden shadow-2xl my-8">
        <div className="relative h-64 md:h-80 overflow-hidden">
          <img
            src={article.image}
            alt={article.title}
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
              {article.category}
            </span>
            <h2 className="text-2xl md:text-3xl font-black text-white font-heading">
              {article.title}
            </h2>
          </div>
        </div>

        <div className="p-6 md:p-8 space-y-6">
          <div className="flex flex-wrap items-center gap-4 text-xs text-gray-400 border-b border-white/10 pb-4">
            <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5 text-[#FFC700]" /> {article.author}</span>
            <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-[#FFC700]" /> {article.date}</span>
            <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#FFC700]" /> {article.readTime}</span>
          </div>

          <p className="text-lg font-semibold text-[#FFC700] italic">"{article.summary}"</p>

          <div className="space-y-4 text-gray-300 text-sm md:text-base leading-relaxed">
            {article.content ? (
              article.content.map((p, idx) => <p key={idx}>{p}</p>)
            ) : (
              <>
                <p>
                  As digital ecosystems evolve, brands operating in competitive hubs like Chennai and globally must transform static marketing funnels into dynamic, content-driven experiences.
                </p>
                <p>
                  At Viralup Technologies, we leverage multi-channel creative storytelling, high-performing Web/App architectures, and data-backed performance marketing to keep brands ahead of the curve.
                </p>
                <p>
                  Focusing on authentic visual identity and customer resonance ensures sustainable, viral brand growth.
                </p>
              </>
            )}
          </div>

          <div className="pt-4 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-gray-400">Enjoyed this perspective?</span>
            <button
              onClick={() => {
                alert('Article link copied to clipboard!');
              }}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold px-4 py-2 rounded-full text-xs transition-colors cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5 text-[#FFC700]" /> Share Article
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
