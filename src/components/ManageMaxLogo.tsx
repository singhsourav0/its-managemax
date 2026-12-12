import React from 'react';

interface ManageMaxLogoProps {
  showWordmark?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ManageMaxLogo: React.FC<ManageMaxLogoProps> = ({
  showWordmark = true,
  size = 'md',
  className = ''
}) => {
  const iconSizes = {
    sm: 'h-6 w-auto',
    md: 'h-7 sm:h-8 w-auto',
    lg: 'h-9 sm:h-10 w-auto',
  };

  const textSizes = {
    sm: 'text-base',
    md: 'text-lg sm:text-[1.25rem]',
    lg: 'text-xl sm:text-2xl',
  };

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      {/* Exact geometric M + ascending Flame Orange chevron mark */}
      <svg
        viewBox="0 0 64 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={iconSizes[size]}
        aria-hidden="true"
      >
        {/* Left navy stem & inner slope */}
        <path d="M4 52V4L25 25L18.5 31.5L13 26V52H4Z" fill="#0B1221" />
        {/* Center V & right navy stem */}
        <path d="M21 34L32 45L51 26V52H60V4L32 32L27.5 27.5L21 34Z" fill="#0B1221" />
        {/* Ascending Flame Orange swoosh & peak */}
        <path
          d="M13 52C13 33 19.5 18.5 31.5 5.5L39 13L33.5 18.5L31.5 16.5C23 26 17.5 37 15.5 52H13Z"
          fill="#F94D1E"
        />
        <path d="M25.5 11.5L31.5 5.5L44 18L38 24L25.5 11.5Z" fill="#F94D1E" />
      </svg>

      {showWordmark && (
        <span className={`${textSizes[size]} tracking-[-0.03em] text-[#0B1221] leading-none`}>
          <span className="font-medium">manage</span>
          <span className="font-extrabold">max</span>
        </span>
      )}
    </span>
  );
};
