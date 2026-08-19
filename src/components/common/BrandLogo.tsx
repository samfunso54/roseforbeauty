import React, { useState } from 'react';
import logoImg from '../../assets/images/biarose_luxury_logo_1786955843321.jpg';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  showBorder?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  className = '',
  showBorder = true,
}) => {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10 sm:w-11 sm:h-11',
    lg: 'w-12 h-12 sm:w-14 sm:h-14',
    xl: 'w-16 h-16 sm:w-20 sm:h-20',
  };

  const borderClass = showBorder
    ? 'border border-[#C5A059]/60 shadow-[0_2px_12px_rgba(197,160,89,0.25)]'
    : '';

  return (
    <div
      className={`relative rounded-full overflow-hidden shrink-0 flex items-center justify-center bg-[#0D0D0D] select-none ${sizeClasses[size]} ${borderClass} ${className}`}
    >
      {!imageError ? (
        <img
          src={logoImg}
          alt="Accessories by Rose Haute Joaillerie Emblem"
          className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          loading="eager"
        />
      ) : (
        /* Luxury Golden Rose Crest SVG Fallback */
        <div className="w-full h-full flex items-center justify-center bg-[#111111] p-1.5">
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full text-[#C5A059]"
          >
            {/* Outer Diamond/Rose Ring */}
            <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
            <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="1" opacity="0.4" />
            
            {/* Stylized Rose Petals / Gem Facets */}
            <path
              d="M50 20C55 30 70 35 70 50C70 63 60 74 50 78C40 74 30 63 30 50C30 35 45 30 50 20Z"
              stroke="currentColor"
              strokeWidth="1.5"
              fill="rgba(197, 160, 89, 0.15)"
            />
            <path
              d="M50 30C58 38 64 45 62 55C60 63 54 68 50 70C46 68 40 63 38 55C36 45 42 38 50 30Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="rgba(197, 160, 89, 0.25)"
            />
            {/* Diamond Center Star */}
            <path
              d="M50 42L52.5 47.5L58 50L52.5 52.5L50 58L47.5 52.5L42 50L47.5 47.5L50 42Z"
              fill="#E5C378"
            />
            {/* Elegant Monogram accent */}
            <text
              x="50"
              y="87"
              textAnchor="middle"
              fill="#E5C378"
              fontSize="8"
              fontFamily="Cormorant Garamond, serif"
              letterSpacing="1.5"
            >
              ROSE
            </text>
          </svg>
        </div>
      )}
    </div>
  );
};
