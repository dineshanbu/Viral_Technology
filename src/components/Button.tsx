import React from 'react';
import { ArrowUpRight, Play, ArrowRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'play' | 'outline' | 'link';
  children: React.ReactNode;
  icon?: boolean;
  className?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  children,
  icon = true,
  className = '',
  onClick,
  ...props
}) => {
  if (variant === 'primary') {
    return (
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-2.5 bg-[#FFC700] hover:bg-[#f0ba00] active:scale-95 text-black font-semibold text-sm md:text-base px-6 py-3 rounded-full transition-all duration-200 cursor-pointer shadow-md shadow-amber-500/10 ${className}`}
        {...props}
      >
        <span>{children}</span>
        {icon && (
          <span className="w-6 h-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </span>
        )}
      </button>
    );
  }

  if (variant === 'play') {
    return (
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-3 text-white hover:text-[#FFC700] font-semibold text-sm md:text-base transition-colors duration-200 cursor-pointer group ${className}`}
        {...props}
      >
        <span className="w-10 h-10 rounded-full border border-white/30 group-hover:border-[#FFC700] bg-white/5 flex items-center justify-center transition-colors">
          <Play className="w-4 h-4 fill-current text-white group-hover:text-[#FFC700] ml-0.5" />
        </span>
        <span className="font-script text-xl tracking-wide underline decoration-white/40 underline-offset-4 group-hover:decoration-[#FFC700]">
          {children}
        </span>
      </button>
    );
  }

  if (variant === 'outline') {
    return (
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-2 bg-transparent hover:bg-white/10 text-white font-medium text-sm md:text-base px-5 py-2.5 rounded-full border border-white/20 transition-all cursor-pointer ${className}`}
        {...props}
      >
        <span>{children}</span>
        {icon && <ArrowUpRight className="w-4 h-4 text-[#FFC700]" />}
      </button>
    );
  }

  if (variant === 'link') {
    return (
      <button
        onClick={onClick}
        className={`inline-flex items-center gap-1.5 text-sm font-semibold text-white/80 hover:text-[#FFC700] transition-colors cursor-pointer group ${className}`}
        {...props}
      >
        <span>{children}</span>
        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
      </button>
    );
  }

  return (
    <button
      onClick={onClick}
      className={`bg-white/10 hover:bg-white/20 text-white font-medium px-5 py-2.5 rounded-full transition-all cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
