import React from 'react';

interface ClickBahrainLogoProps {
  variant?: 'dark' | 'light' | 'white';
  size?: 'sm' | 'lg';
  layout?: 'horizontal' | 'stacked';
  className?: string;
}

/**
 * High-resolution bespoke custom vector emblem & wordmark for Click Bahrain
 * (Bahrain's Beauty, Salon, Spa & Wellness Portal).
 */
export const ClickBahrainLogo: React.FC<ClickBahrainLogoProps> = ({
  variant = 'dark',
  size = 'sm',
  layout = 'horizontal',
  className = '',
}) => {
  const isWhite = variant === 'white';
  const isLight = variant === 'light' || isWhite;
  const primaryText = isLight ? '#FFFFFF' : '#141414';
  const primaryAccent = isWhite ? '#FFFFFF' : isLight ? '#F9A8D4' : '#6E008E';
  const innerStroke = isLight ? '#FFFFFF' : '#6E008E';
  const secondaryStroke = isWhite ? '#FFFFFF' : isLight ? '#FBCFE8' : '#CC007A';
  const pearlFill = isWhite ? '#FFFFFF' : '#D32222';

  const isStacked = layout === 'stacked';
  const emblemSize = isStacked ? 42 : size === 'lg' ? 56 : 28;

  return (
    <div
      className={`inline-flex ${
        isStacked
          ? 'flex-col items-center justify-center text-center gap-1.5'
          : `items-center ${size === 'lg' ? 'gap-4' : 'gap-2.5'}`
      } select-none whitespace-nowrap shrink-0 ${className}`}
    >
      <svg
        width={emblemSize}
        height={emblemSize}
        viewBox="0 0 80 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer Architectural Frame */}
        <circle
          cx="40"
          cy="40"
          r="35"
          stroke={innerStroke}
          strokeWidth="2.5"
          strokeOpacity={isWhite ? 0.45 : isLight ? 0.35 : 0.22}
        />
        {/* Symmetrical Lotus / Bahraini Arch Petals */}
        <path
          d="M40 12C29.5 23 22 33 22 44.5C22 54.7173 30.0589 63 40 63C49.9411 63 58 54.7173 58 44.5C58 33 50.5 23 40 12Z"
          stroke={innerStroke}
          strokeWidth="2.8"
          strokeLinejoin="round"
        />
        <path
          d="M40 21C33.5 28.5 29 35.5 29 43.5C29 49.8513 33.9249 55 40 55C46.0751 55 51 49.8513 51 43.5C51 35.5 46.5 28.5 40 21Z"
          stroke={secondaryStroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        {/* Side Architectural Wings */}
        <path
          d="M15 44C15 35 21 28 28 25"
          stroke={secondaryStroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity={isWhite ? 0.85 : 0.65}
        />
        <path
          d="M65 44C65 35 59 28 52 25"
          stroke={secondaryStroke}
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity={isWhite ? 0.85 : 0.65}
        />
        {/* Center Bahraini Pearl Jewel */}
        <circle
          cx="40"
          cy="43.5"
          r="5.5"
          fill={pearlFill}
          stroke="#FFFFFF"
          strokeWidth={isWhite ? '0' : '1.8'}
        />
      </svg>

      {isStacked ? (
        <span
          className="font-archivo font-extrabold tracking-[0.05em] leading-none text-[16px] sm:text-[18px]"
          style={{ color: primaryText }}
        >
          Bahrain <span style={{ color: primaryAccent }}>Beauty</span>
        </span>
      ) : size === 'lg' ? (
        <span
          className="font-archivo font-extrabold tracking-[0.04em] leading-none text-2xl sm:text-[28px]"
          style={{ color: primaryText }}
        >
          Bahrain <span style={{ color: primaryAccent }}>Beauty</span>
        </span>
      ) : (
        <span
          className="font-archivo font-extrabold uppercase tracking-[0.04em] leading-none text-[15px]"
          style={{ color: primaryText }}
        >
          BAHRAIN <span style={{ color: primaryAccent }}>BEAUTY</span>
        </span>
      )}
    </div>
  );
};
