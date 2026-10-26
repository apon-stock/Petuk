import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md', showTagline = false }) => {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-2xl',
  };

  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Handcrafted Bati Chalan Bowl & Steam SVG mark */}
      <div className={`relative shrink-0 ${iconSizes[size]} flex items-center justify-center`}>
        <svg
          viewBox="0 0 48 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-sm"
        >
          {/* Bowl base in terracotta / warm saffron */}
          <path
            d="M8 24C8 33.9411 15.1634 42 24 42C32.8366 42 40 33.9411 40 24H8Z"
            fill="#E05328"
          />
          {/* Bowl rim highlight */}
          <path
            d="M6 24C6 22.8954 6.89543 22 8 22H40C41.1046 22 42 22.8954 42 24C42 25.1046 41.1046 26 40 26H8C6.89543 26 6 25.1046 6 24Z"
            fill="#D04218"
          />
          {/* Soulful rising spoon & steam swirl in deep emerald green */}
          <path
            d="M20 20C17.7909 20 16 18.2091 16 16C16 11.5817 21 8 26 8C31 8 36 12 36 17C36 21 32 23 28 23C24 23 24 28 29 28"
            stroke="#10B981"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Spoon head accent dot */}
          <circle cx="21" cy="15" r="2.5" fill="#10B981" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className={`font-bold tracking-tight text-emerald-950 font-serif-brand ${textSizes[size]} leading-none`}
        >
          Bati Chalan
        </span>
        {showTagline && (
          <span className="text-[11px] text-stone-500 font-medium tracking-normal mt-0.5">
            Soulful Bowls on Schedule
          </span>
        )}
      </div>
    </div>
  );
};
