import React from 'react';

interface YellowHighlightProps {
  children: React.ReactNode;
  variant?: 'yellow' | 'purple';
  className?: string;
}

export const YellowHighlight: React.FC<YellowHighlightProps> = ({
  children,
  variant = 'yellow',
  className = ''
}) => {
  if (variant === 'purple') {
    return (
      <span className={`brush-stroke-purple ${className}`}>
        {children}
      </span>
    );
  }

  return (
    <span className={`brush-stroke ${className}`}>
      {children}
    </span>
  );
};
