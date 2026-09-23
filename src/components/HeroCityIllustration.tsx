import React from 'react';
import { ArrowRightLeft } from 'lucide-react';
import heroImage from '../assets/images/hero.png';

export const HeroCityIllustration: React.FC = () => {
  return (
    <div className="relative w-full aspect-[4/3] rounded-3xl border-2 border-black bg-[#FFE5B4] overflow-hidden shadow-[4px_4px_0px_#000000]">
      <img
        src={heroImage}
        alt="Яскравий світ іграшок ToySwap"
        className="w-full h-full object-cover"
      />

      <div className="absolute bottom-6 right-6 z-10 bg-[#E33A7D] text-white px-3.5 py-1.5 rounded-full border-2 border-black font-extrabold text-xs flex items-center gap-1.5 shadow-[2px_2px_0px_#000000] animate-bounce">
        <div className="w-4 h-4 rounded-full bg-white/20 flex items-center justify-center text-[10px]">
          <ArrowRightLeft className="w-2.5 h-2.5 text-white" />
        </div>
        <div className="text-left leading-tight">
          <div className="text-[9px] uppercase tracking-wider text-pink-200">
            Взаємний Match
          </div>
          <div className="text-[11px] font-black">Знайдено обмін поруч!</div>
        </div>
      </div>
    </div>
  );
};
