import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizeClasses = {
    sm: 'text-lg tracking-[0.25em]',
    md: 'text-2xl tracking-[0.35em]',
    lg: 'text-4xl tracking-[0.4em]'
  };

  const iconSizes = {
    sm: 'w-4 h-4 text-xs',
    md: 'w-6 h-6 text-sm',
    lg: 'w-9 h-9 text-lg'
  };

  return (
    <div className={`flex items-center gap-2.5 font-sans select-none shrink-0 ${className}`}>
      {/* Avant-garde Minimal Geometric Icon integrated with V */}
      <div 
        id="velora-icon"
        className={`${iconSizes[size]} bg-black dark:bg-white text-white dark:text-black flex items-center justify-center font-bold aspect-square tracking-tighter relative overflow-hidden`}
        style={{ clipPath: 'polygon(50% 100%, 0 0, 100% 0)' }}
      >
        <span className="relative -top-1 font-mono select-none">V</span>
        {/* Subtle Luxury Overlay Accent Line */}
        <div className="absolute top-0 right-0 w-[2px] h-full bg-[#C9A96E] rotate-45 transform origin-top-right"></div>
      </div>
      
      {/* Typographic Luxury Logo name */}
      <span 
        id="velora-text"
        className={`font-semibold text-black dark:text-white ${sizeClasses[size]}`}
        style={{ fontFamily: 'Georgia, ui-serif, Cambria, "Times New Roman", Times, serif' }}
      >
        VELORA
      </span>
    </div>
  );
};
