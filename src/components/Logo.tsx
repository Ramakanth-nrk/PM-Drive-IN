import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const wrapperSize =
    size === 'sm'
      ? 'h-14 w-14 sm:h-16 sm:w-16'
      : size === 'lg'
        ? 'h-24 w-24 sm:h-28 sm:w-28'
        : 'h-[72px] w-[72px] sm:h-20 sm:w-20';

  const textSize =
    size === 'sm'
      ? 'text-base sm:text-lg'
      : size === 'lg'
        ? 'text-2xl sm:text-[26px]'
        : 'text-lg sm:text-[22px]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`${wrapperSize} shrink-0 overflow-hidden mix-blend-lighten flex items-center justify-center`}
      >
        <img
          src="/images/pm-drive-in-logo.jpg"
          alt="PM Drive-In – Eat & Play Logo"
          className="h-full w-full object-contain scale-[1.35] origin-center pointer-events-none"
        />
      </div>
      <span
        className={`font-display font-extrabold tracking-wide text-white uppercase leading-none ${textSize}`}
      >
        PM <span className="text-[#FF8A00]">DRIVE-IN</span>
      </span>
    </div>
  );
};
