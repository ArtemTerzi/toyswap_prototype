import React from 'react';
import { ArrowRightLeft } from 'lucide-react';

interface SwapCoinProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
}

export const SwapCoin: React.FC<SwapCoinProps> = ({ className = '', size = 'md' }) => {
  const sizeMap = {
    xs: {
      box: 'w-4 h-4 border',
      inner: 'w-3 h-3',
      icon: 'w-2 h-2 stroke-[2.5]',
      shadow: 'shadow-[1px_1px_0px_#000]',
    },
    sm: {
      box: 'w-5 h-5 border-[1.5px]',
      inner: 'w-3.5 h-3.5 border border-white/35',
      icon: 'w-2.5 h-2.5 stroke-[2.5]',
      shadow: 'shadow-[1px_1px_0px_#000]',
    },
    md: {
      box: 'w-6 h-6 border-2',
      inner: 'w-4.5 h-4.5 border border-white/40',
      icon: 'w-3 h-3 stroke-[2.5]',
      shadow: 'shadow-[1.5px_1.5px_0px_#000]',
    },
    lg: {
      box: 'w-8 h-8 border-2',
      inner: 'w-6 h-6 border border-white/40',
      icon: 'w-4 h-4 stroke-[2.5]',
      shadow: 'shadow-[2px_2px_0px_#000]',
    },
    xl: {
      box: 'w-10 h-10 border-2',
      inner: 'w-7.5 h-7.5 border-[1.5px] border-white/40',
      icon: 'w-5 h-5 stroke-[2.5]',
      shadow: 'shadow-[2px_2px_0px_#000]',
    },
    '2xl': {
      box: 'w-12 h-12 border-2',
      inner: 'w-9 h-9 border-2 border-white/45',
      icon: 'w-6 h-6 stroke-[2.5]',
      shadow: 'shadow-[3px_3px_0px_#000]',
    },
  };

  const config = sizeMap[size] || sizeMap.md;

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-tr from-[#DE3178] via-[#E8438B] to-[#F472B6] border-black text-white shrink-0 select-none transition-transform hover:scale-105 ${config.box} ${config.shadow} ${className}`}
      title="Монета балансу"
    >
      <span className={`rounded-full flex items-center justify-center ${config.inner}`}>
        <ArrowRightLeft className={config.icon} />
      </span>
    </span>
  );
};

