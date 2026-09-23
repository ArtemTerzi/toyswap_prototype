import React from 'react';
import { ArrowRightLeft } from 'lucide-react';

export const HeroCityIllustration: React.FC = () => {
  return (
    <div className="relative w-full aspect-[4/3] rounded-3xl border-2 border-black bg-[#FFE5B4] overflow-hidden shadow-[4px_4px_0px_#000000]">
      {/* Whimsical retro city/toy scene SVG */}
      <svg
        viewBox="0 0 500 380"
        className="w-full h-full object-cover"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Sky background */}
        <rect width="500" height="380" fill="#FFEDD5" />

        {/* Sun / Clouds */}
        <circle cx="430" cy="70" r="45" fill="#FDE047" stroke="#000" strokeWidth="2.5" />
        <path d="M430 15L430 5M430 125L430 135M375 70L365 70M485 70L495 70" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />

        {/* Hot Air Balloon */}
        <g transform="translate(40, 20) scale(0.85)">
          <path
            d="M50 20 C20 20, 10 55, 30 85 L42 105 L58 105 L70 85 C90 55, 80 20, 50 20 Z"
            fill="#F43F5E"
            stroke="#000"
            strokeWidth="2.5"
          />
          <path d="M40 22 C30 40, 32 80, 43 105" stroke="#FDE047" strokeWidth="6" />
          <path d="M60 22 C70 40, 68 80, 57 105" stroke="#38BDF8" strokeWidth="6" />
          <line x1="42" y1="105" x2="40" y2="120" stroke="#000" strokeWidth="2" />
          <line x1="58" y1="105" x2="60" y2="120" stroke="#000" strokeWidth="2" />
          <rect x="38" y="120" width="24" height="16" rx="3" fill="#D97706" stroke="#000" strokeWidth="2" />
        </g>

        {/* Whimsical building blocks & houses in background */}
        <rect x="20" y="180" width="70" height="150" rx="6" fill="#F87171" stroke="#000" strokeWidth="2.5" />
        <circle cx="55" cy="210" r="10" fill="#FEF08A" stroke="#000" strokeWidth="2" />
        <circle cx="55" cy="245" r="10" fill="#FEF08A" stroke="#000" strokeWidth="2" />
        <circle cx="55" cy="280" r="10" fill="#FEF08A" stroke="#000" strokeWidth="2" />

        <rect x="80" y="140" width="90" height="190" rx="8" fill="#60A5FA" stroke="#000" strokeWidth="2.5" />
        <rect x="95" y="160" width="20" height="25" rx="3" fill="#FFF" stroke="#000" strokeWidth="2" />
        <rect x="135" y="160" width="20" height="25" rx="3" fill="#FFF" stroke="#000" strokeWidth="2" />
        <rect x="95" y="200" width="20" height="25" rx="3" fill="#FFF" stroke="#000" strokeWidth="2" />
        <rect x="135" y="200" width="20" height="25" rx="3" fill="#FFF" stroke="#000" strokeWidth="2" />

        <rect x="160" y="110" width="80" height="220" rx="6" fill="#FB923C" stroke="#000" strokeWidth="2.5" />
        <circle cx="200" cy="140" r="8" fill="#FFF" stroke="#000" strokeWidth="2" />
        <circle cx="200" cy="170" r="8" fill="#FFF" stroke="#000" strokeWidth="2" />

        {/* Tall green character on right */}
        <path
          d="M400 90 C370 90, 360 140, 360 260 L450 260 C450 140, 440 90, 400 90 Z"
          fill="#4ADE80"
          stroke="#000"
          strokeWidth="2.5"
        />
        <circle cx="385" cy="130" r="4" fill="#000" />
        <circle cx="415" cy="130" r="4" fill="#000" />
        <path d="M395 145 C400 150, 405 150, 410 145" stroke="#000" strokeWidth="2" strokeLinecap="round" />

        {/* Cute pink gumdrop character climbing */}
        <path
          d="M40 90 C25 90, 20 120, 20 145 C20 165, 30 175, 45 175 C60 175, 70 165, 70 145 C70 120, 55 90, 40 90 Z"
          fill="#F472B6"
          stroke="#000"
          strokeWidth="2.5"
        />
        <circle cx="35" cy="120" r="2.5" fill="#000" />
        <circle cx="48" cy="120" r="2.5" fill="#000" />

        {/* Orange wooden toy train */}
        <g transform="translate(60, 270)">
          <rect x="0" y="20" width="70" height="40" rx="6" fill="#FB923C" stroke="#000" strokeWidth="2.5" />
          <rect x="40" y="0" width="30" height="25" rx="4" fill="#F87171" stroke="#000" strokeWidth="2.5" />
          <rect x="5" y="10" width="16" height="15" fill="#FBBF24" stroke="#000" strokeWidth="2" />
          <circle cx="18" cy="62" r="10" fill="#1F2937" stroke="#000" strokeWidth="2" />
          <circle cx="18" cy="62" r="4" fill="#FFF" />
          <circle cx="54" cy="62" r="10" fill="#1F2937" stroke="#000" strokeWidth="2" />
          <circle cx="54" cy="62" r="4" fill="#FFF" />
        </g>

        {/* Group of playful character toys in foreground */}
        {/* Blue drop character */}
        <g transform="translate(145, 230) scale(0.9)">
          <path
            d="M35 10 C35 10, 10 40, 10 65 C10 85, 22 95, 35 95 C48 95, 60 85, 60 65 C60 40, 35 10, 35 10 Z"
            fill="#38BDF8"
            stroke="#000"
            strokeWidth="2.5"
          />
          <circle cx="28" cy="50" r="2.5" fill="#000" />
          <circle cx="42" cy="50" r="2.5" fill="#000" />
          <path d="M32 58 C35 62, 38 62, 41 58" stroke="#000" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Pink plush bunny */}
        <g transform="translate(290, 225) scale(0.95)">
          {/* Ears */}
          <path d="M22 0 C16 0, 16 30, 22 45" fill="#F472B6" stroke="#000" strokeWidth="2.5" />
          <path d="M38 0 C44 0, 44 30, 38 45" fill="#F472B6" stroke="#000" strokeWidth="2.5" />
          <ellipse cx="30" cy="60" rx="20" ry="24" fill="#F472B6" stroke="#000" strokeWidth="2.5" />
          <circle cx="24" cy="54" r="2.5" fill="#000" />
          <circle cx="36" cy="54" r="2.5" fill="#000" />
          <polygon points="30,59 28,63 32,63" fill="#BE185D" />
        </g>

        {/* Turquoise toy monster / robot */}
        <g transform="translate(370, 250) scale(0.85)">
          <rect x="10" y="10" width="45" height="50" rx="8" fill="#2DD4BF" stroke="#000" strokeWidth="2.5" />
          <circle cx="24" cy="28" r="4" fill="#FFF" stroke="#000" strokeWidth="2" />
          <circle cx="40" cy="28" r="4" fill="#FFF" stroke="#000" strokeWidth="2" />
          <circle cx="24" cy="28" r="1.5" fill="#000" />
          <circle cx="40" cy="28" r="1.5" fill="#000" />
          <rect x="22" y="42" width="20" height="6" rx="2" fill="#FDE047" stroke="#000" strokeWidth="1.5" />
        </g>

        {/* Checkerboard floor at bottom matching Figma design */}
        <g transform="translate(0, 335)">
          <rect x="0" y="0" width="500" height="45" fill="#E5E7EB" stroke="#000" strokeWidth="2" />
          {[0, 40, 80, 120, 160, 200, 240, 280, 320, 360, 400, 440, 480].map((x, i) => (
            <React.Fragment key={i}>
              <rect x={x} y="0" width="20" height="22.5" fill="#1F2937" />
              <rect x={x + 20} y="22.5" width="20" height="22.5" fill="#1F2937" />
            </React.Fragment>
          ))}
        </g>
      </svg>

      {/* Floating Tag matching Figma: Pink pill with black border */}
      <div className="absolute bottom-6 right-6 z-10 bg-[#E33A7D] text-white px-3.5 py-1.5 rounded-full border-2 border-black font-extrabold text-xs flex items-center gap-1.5 shadow-[2px_2px_0px_#000000] animate-bounce">
        <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
          <ArrowRightLeft className="w-2.5 h-2.5 text-white" />
        </div>
        <div className="text-left leading-tight">
          <div className="text-[9px] uppercase tracking-wider text-pink-200">Взаємний Match</div>
          <div className="text-[11px] font-black">Знайдено обмін поруч!</div>
        </div>
      </div>
    </div>
  );
};
