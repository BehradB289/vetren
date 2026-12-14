import { useId } from 'react';

interface VitrineLogoProps {
  size?: number;
  className?: string;
}

export function VitrineLogo({ size = 32, className = '' }: VitrineLogoProps) {
  const uniqueId = useId();
  const frameGradientId = `vitrine-frame-${uniqueId}`;
  const prismGradientId = `vitrine-prism-${uniqueId}`;
  const glowFilterId = `vitrine-glow-${uniqueId}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={frameGradientId}
          x1="4"
          y1="4"
          x2="36"
          y2="36"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="52%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <linearGradient
          id={prismGradientId}
          x1="12"
          y1="11"
          x2="28"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="60%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
        <filter
          id={glowFilterId}
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feGaussianBlur stdDeviation="1.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Outer dark showcase frame */}
      <rect
        x="3"
        y="3"
        width="34"
        height="34"
        rx="10"
        fill="#050508"
        stroke={`url(#${frameGradientId})`}
        strokeWidth="1.5"
        strokeOpacity="0.85"
      />

      {/* Inner glass aperture reflection */}
      <rect
        x="6.5"
        y="6.5"
        width="27"
        height="27"
        rx="7"
        stroke="white"
        strokeOpacity="0.1"
        strokeWidth="1"
      />

      {/* Geometric Vitrine "V" prism emblem */}
      <path
        d="M12.5 13.5L20 27.5L27.5 13.5"
        stroke={`url(#${prismGradientId})`}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter={`url(#${glowFilterId})`}
      />

      {/* Precision top facet accent */}
      <path
        d="M16.2 13.5L20 20.5L23.8 13.5"
        stroke="#22D3EE"
        strokeOpacity="0.65"
        strokeWidth="1.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
