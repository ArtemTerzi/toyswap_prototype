import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, ArrowRightLeft, MessageCircle, PlusCircle, User, Heart } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeScreen, setActiveScreen, matches, currentUser } = useApp();

  const hasMatch = matches.some(
    (m) =>
      (m.user_1_id === currentUser.id || m.user_2_id === currentUser.id) &&
      m.status !== 'declined'
  );

  return (
    <nav className="md:hidden sticky bottom-0 z-30 bg-[#FBF8F1] border-t-2 border-black px-2 py-1.5 flex items-center justify-around shadow-[0_-2px_0px_#000]">
      {/* 1. Home */}
      <button
        onClick={() => setActiveScreen('landing')}
        className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all min-w-[54px] ${
          activeScreen === 'landing'
            ? 'text-[#DE3178] font-black'
            : 'text-black font-bold opacity-80 hover:opacity-100'
        }`}
      >
        <Home className="w-5 h-5 stroke-[2.5]" />
        <span className="text-[10px] mt-0.5">Головна</span>
      </button>

      {/* 2. Matches */}
      <button
        onClick={() => setActiveScreen('matches')}
        className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all min-w-[54px] relative ${
          activeScreen === 'matches'
            ? 'text-[#DE3178] font-black'
            : 'text-black font-bold opacity-80 hover:opacity-100'
        }`}
      >
        {hasMatch && (
          <span className="absolute top-1 right-2 w-2.5 h-2.5 bg-[#DE3178] rounded-full border border-black animate-pulse" />
        )}
        <ArrowRightLeft className="w-5 h-5 stroke-[2.5]" />
        <span className="text-[10px] mt-0.5">Match</span>
      </button>

      {/* 3. Add Toy (Center Primary) */}
      <button
        onClick={() => setActiveScreen('add_toy')}
        className="flex flex-col items-center justify-center -mt-4 bg-[#DE3178] text-white p-2.5 rounded-2xl border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
        aria-label="Додати іграшку"
      >
        <PlusCircle className="w-6 h-6 stroke-[2.5]" />
        <span className="text-[9px] font-black mt-0.5">Віддати</span>
      </button>

      {/* 4. Chat */}
      <button
        onClick={() => setActiveScreen('chat')}
        className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all min-w-[54px] relative ${
          activeScreen === 'chat'
            ? 'text-[#DE3178] font-black'
            : 'text-black font-bold opacity-80 hover:opacity-100'
        }`}
      >
        <span className="absolute top-1 right-2 px-1 text-[9px] font-black bg-[#F6C12C] text-black rounded-full border border-black">
          1
        </span>
        <MessageCircle className="w-5 h-5 stroke-[2.5]" />
        <span className="text-[10px] mt-0.5">Чати</span>
      </button>

      {/* 5. Wishlist / Profile */}
      <button
        onClick={() => setActiveScreen('profile')}
        className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition-all min-w-[54px] ${
          activeScreen === 'profile'
            ? 'text-[#DE3178] font-black'
            : 'text-black font-bold opacity-80 hover:opacity-100'
        }`}
      >
        <User className="w-5 h-5 stroke-[2.5]" />
        <span className="text-[10px] mt-0.5">Кабінет</span>
      </button>
    </nav>
  );
};
