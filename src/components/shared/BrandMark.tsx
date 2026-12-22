import React from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
  strokeColor?: string;
  accentColor?: string;
  animated?: boolean;
}

/**
 * Architectural brand symbol built from three thin intersecting structural lines.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  size = 24,
  className = '',
  strokeColor = 'currentColor',
  accentColor = '#B78A72',
  animated = false,
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Left ascending architectural beam */}
      <line
        x1="7"
        y1="30"
        x2="20"
        y2="5"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="square"
        style={
          animated
            ? {
                strokeDasharray: 40,
                strokeDashoffset: 40,
                animation: 'drawLine 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.1s forwards',
              }
            : undefined
        }
      />
      {/* Right descending architectural beam */}
      <line
        x1="16"
        y1="5"
        x2="29"
        y2="30"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="square"
        style={
          animated
            ? {
                strokeDasharray: 40,
                strokeDashoffset: 40,
                animation: 'drawLine 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards',
              }
            : undefined
        }
      />
      {/* Horizontal datum line in muted copper */}
      <line
        x1="4"
        y1="22"
        x2="32"
        y2="22"
        stroke={accentColor}
        strokeWidth="1.5"
        strokeLinecap="square"
        style={
          animated
            ? {
                strokeDasharray: 40,
                strokeDashoffset: 40,
                animation: 'drawLine 0.85s cubic-bezier(0.22, 1, 0.36, 1) 0.55s forwards',
              }
            : undefined
        }
      />
    </svg>
  );
};

export const AetherWordmark: React.FC<{
  light?: boolean;
  size?: 'sm' | 'md' | 'lg';
}> = ({ light = false, size = 'md' }) => {
  const iconSize = size === 'sm' ? 20 : size === 'lg' ? 28 : 22;
  const textClass =
    size === 'sm'
      ? 'text-[13px] tracking-[0.22em]'
      : size === 'lg'
        ? 'text-[17px] tracking-[0.28em]'
        : 'text-[14px] tracking-[0.24em]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <BrandMark
        size={iconSize}
        strokeColor={light ? '#F5F4F0' : 'var(--text-primary)'}
        accentColor="#B78A72"
      />
      <span
        className={`font-medium uppercase ${textClass} ${
          light ? 'text-[#F5F4F0]' : 'text-[var(--text-primary)]'
        }`}
      >
        AETHER
      </span>
    </span>
  );
};
