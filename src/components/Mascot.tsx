import React from 'react';

interface MascotProps {
  variant?: 'box' | 'puzzle' | 'blocks' | 'happy';
  className?: string;
}

export const Mascot: React.FC<MascotProps> = ({ variant = 'box', className = 'w-24 h-28' }) => {
  return (
    <svg
      viewBox="0 0 100 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Legs */}
      <line x1="42" y1="104" x2="42" y2="114" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="58" y1="104" x2="58" y2="114" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="38" y1="114" x2="46" y2="114" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="54" y1="114" x2="62" y2="114" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />

      {/* Main Droplet Body (Sky Blue with bold outline) */}
      <path
        d="M50 16C50 16 22 52 22 76C22 93 34 105 50 105C66 105 78 93 78 76C78 52 50 16 50 16Z"
        fill="#4FB8F3"
        stroke="#000"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />

      {/* Cheeks */}
      <circle cx="34" cy="74" r="3.5" fill="#FFA5C8" opacity="0.9" />
      <circle cx="66" cy="74" r="3.5" fill="#FFA5C8" opacity="0.9" />

      {/* Eyes */}
      <circle cx="41" cy="68" r="2.5" fill="#000" />
      <circle cx="59" cy="68" r="2.5" fill="#000" />
      <circle cx="42" cy="67" r="0.8" fill="#FFF" />
      <circle cx="60" cy="67" r="0.8" fill="#FFF" />

      {/* Smile */}
      <path
        d="M47 75C48.5 77.5 51.5 77.5 53 75"
        stroke="#000"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {variant === 'box' && (
        <g>
          {/* Hands holding the box */}
          <line x1="30" y1="80" x2="42" y2="88" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" y1="80" x2="58" y2="88" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />

          {/* Yellow Gift Box with black border */}
          <rect
            x="41"
            y="82"
            width="18"
            height="16"
            rx="2"
            fill="#F6C12C"
            stroke="#000"
            strokeWidth="2"
          />
          {/* Ribbon */}
          <line x1="50" y1="82" x2="50" y2="98" stroke="#000" strokeWidth="1.5" />
          <line x1="41" y1="90" x2="59" y2="90" stroke="#000" strokeWidth="1.5" />
          {/* Ribbon Bow */}
          <circle cx="50" cy="80" r="2" fill="#E33A7D" stroke="#000" strokeWidth="1.5" />
        </g>
      )}

      {variant === 'puzzle' && (
        <g>
          {/* Hand holding puzzle */}
          <line x1="30" y1="80" x2="42" y2="86" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" y1="80" x2="62" y2="86" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          {/* Puzzle piece */}
          <rect x="42" y="80" width="16" height="16" rx="2" fill="#FFA5C8" stroke="#000" strokeWidth="2" />
          <circle cx="50" cy="79" r="3" fill="#FFA5C8" stroke="#000" strokeWidth="2" />
        </g>
      )}

      {variant === 'blocks' && (
        <g>
          <line x1="30" y1="80" x2="40" y2="88" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="70" y1="80" x2="60" y2="88" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="40" y="85" width="11" height="11" rx="1.5" fill="#38BDF8" stroke="#000" strokeWidth="2" />
          <rect x="49" y="80" width="11" height="11" rx="1.5" fill="#4ADE80" stroke="#000" strokeWidth="2" />
        </g>
      )}

      {variant === 'happy' && (
        <g>
          {/* Waving hand */}
          <path d="M72 74C78 68 84 62 82 58" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="28" y1="78" x2="22" y2="84" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};
