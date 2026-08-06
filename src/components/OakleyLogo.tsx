import React from 'react';
import logoEmblem from '../assets/images/oakley-logo-emblem.png';

interface OakleyLogoProps {
  variant?: 'light' | 'dark' | 'color';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
  className?: string;
}

export const OakleyLogo: React.FC<OakleyLogoProps> = ({
  variant = 'color',
  size = 'md',
  showTagline = true,
  className = ''
}) => {
  const iconSizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14'
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  const taglineSizes = {
    sm: 'text-[9px]',
    md: 'text-[11px]',
    lg: 'text-[12px]'
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Oakley Emblem Badge */}
      <div className={`relative flex items-center justify-center shrink-0 ${iconSizes[size]}`}>
        <img
          src={logoEmblem}
          alt="Oakley Trees & Green emblem"
          className="w-full h-full object-contain drop-shadow-sm"
        />
      </div>

      {/* Brand Name Typography */}
      <div className="flex flex-col justify-center leading-tight">
        <span className={`font-black tracking-wider uppercase font-serif ${textSizes[size]} ${
          variant === 'light' ? 'text-white' : 'text-emerald-950'
        }`}>
          Oakley <span className={variant === 'light' ? 'text-emerald-300' : 'text-emerald-700'}>Trees & Green</span>
        </span>
        {showTagline && (
          <span className={`font-medium tracking-widest uppercase ${taglineSizes[size]} ${
            variant === 'light' ? 'text-emerald-200/80' : 'text-stone-600'
          }`}>
            Certified Arborist & Garden Specialist
          </span>
        )}
      </div>
    </div>
  );
};
