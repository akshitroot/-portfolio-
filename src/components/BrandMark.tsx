import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'w-8 h-8' }) => {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="0.75"
        y="0.75"
        width="34.5"
        height="34.5"
        rx="8.5"
        fill="#0A0A0A"
        stroke="rgba(255, 190, 140, 0.28)"
        strokeWidth="1.2"
      />
      {/* Subtle bottom solar arc */}
      <path
        d="M6.5 31.2C10.8 27.6 14.4 26.4 18 26.4C21.6 26.4 25.2 27.6 29.5 31.2"
        stroke="#EE7F20"
        strokeOpacity="0.55"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Minimal Geometric A Monogram */}
      <path
        d="M10.4 24.4L16.6 8.2H19.4L25.6 24.4H22.4L21.0 20.4H15.0L13.6 24.4H10.4ZM15.8 18.0H20.2L18.0 12.2L15.8 18.0Z"
        fill="#FFFFFF"
      />
      {/* Subtle orange eclipse accent dot */}
      <circle cx="18" cy="23.2" r="1.4" fill="#EE7F20" />
    </svg>
  );
};
