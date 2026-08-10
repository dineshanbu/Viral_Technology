import React from 'react';
import { Button } from './Button';
import { YellowHighlight } from './YellowHighlight';
import { Megaphone, Lightbulb, Sparkles, Send, PenTool } from 'lucide-react';

interface BottomCTAProps {
  scriptPrefix?: string;
  highlightText: string;
  highlightVariant?: 'yellow' | 'purple';
  subtitle: string;
  buttonText: string;
  onButtonClick?: () => void;
  doodle?: 'megaphone' | 'lightbulb' | 'pencil' | 'badge' | 'sparkles';
}

export const BottomCTA: React.FC<BottomCTAProps> = ({
  scriptPrefix = "Let's build something",
  highlightText = 'VIRAL',
  highlightVariant = 'yellow',
  subtitle = "Have a project in mind? We'd love to hear about it.",
  buttonText = "Let's Talk",
  onButtonClick,
  doodle = 'megaphone'
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="relative bg-[#161822] border border-[#282b3d] rounded-2xl md:rounded-3xl p-8 md:p-12 overflow-hidden shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Ambient Glows */}
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#FFC700]/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Left Side Highlight Text */}
        <div className="relative z-10 max-w-lg text-center md:text-left">
          <p className="font-script text-2xl md:text-3xl text-gray-200 mb-1">
            {scriptPrefix}
          </p>
          <h2 className="text-3xl md:text-5xl font-black text-white font-heading tracking-tight leading-tight">
            <YellowHighlight variant={highlightVariant}>
              {highlightText}
            </YellowHighlight>
          </h2>
        </div>

        {/* Center Subtitle & Action Button */}
        <div className="relative z-10 flex flex-col items-center md:items-start gap-4 text-center md:text-left">
          <p className="text-gray-300 text-sm md:text-base max-w-sm">
            {subtitle}
          </p>
          <Button
            onClick={onButtonClick || (() => window.location.href = '/contact')}
            variant="primary"
          >
            {buttonText}
          </Button>
        </div>

        {/* Right Side Vector Doodle Graphic */}
        <div className="relative z-10 hidden lg:flex items-center justify-center opacity-80 hover:opacity-100 transition-opacity">
          {doodle === 'megaphone' && (
            <div className="relative">
              <Megaphone className="w-20 h-20 text-[#FFC700] transform -rotate-12 stroke-[1.5]" />
              <span className="absolute -top-2 -right-2 text-purple-400 font-bold text-xs">x</span>
              <span className="absolute -bottom-2 -left-2 text-white/40 font-script text-sm">~~</span>
            </div>
          )}
          {doodle === 'lightbulb' && (
            <div className="relative">
              <Lightbulb className="w-20 h-20 text-[#FFC700] stroke-[1.5] animate-pulse" />
              <span className="absolute top-0 right-0 text-white font-script text-xs">*glowing*</span>
            </div>
          )}
          {doodle === 'pencil' && (
            <div className="relative">
              <PenTool className="w-20 h-20 text-[#FFC700] transform rotate-45 stroke-[1.5]" />
              <span className="absolute -bottom-3 -right-2 text-[#FFC700] font-script text-xs">~~ creative line</span>
            </div>
          )}
          {(doodle === 'badge' || doodle === 'sparkles') && (
            <div className="relative p-4 border border-[#FFC700]/30 rounded-2xl bg-[#0B0C10]/60 text-center">
              <Sparkles className="w-8 h-8 text-[#FFC700] mx-auto mb-1" />
              <p className="text-xs font-bold text-white uppercase tracking-wider">Viralup</p>
              <p className="text-[10px] text-gray-400">Chennai Studio</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
