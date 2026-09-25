import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRightLeft, Plus, ChevronDown, Check, Sparkles, Package, Crown } from 'lucide-react';
import { SwapCoin } from './SwapCoin';

export const TopNav: React.FC = () => {
  const {
    activeScreen,
    setActiveScreen,
    currentUser,
    allUsers,
    setCurrentUserId,
    setViewingUserId,
    matches,
    chats,
    toys,
  } = useApp();

  const [showUserMenu, setShowUserMenu] = useState(false);

  // Badges count
  const hasActiveMatch = matches.some(
    (m) => m.user_1_id === currentUser.id || m.user_2_id === currentUser.id
  );

  const myToysCount = toys.filter((t) => t.user_id === currentUser.id).length;

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F1] border-b-2 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3 sm:gap-4">
        {/* Logo */}
        <button
          onClick={() => setActiveScreen('landing')}
          className="flex items-center gap-2 text-left group shrink-0"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#DE3178] to-[#F472B6] border-2 border-black flex items-center justify-center text-white shadow-[2px_2px_0px_#000] group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:shadow-[1px_1px_0px_#000] transition-all">
            <ArrowRightLeft className="w-5 h-5 stroke-[2.5]" />
          </div>
          <span className="text-xl sm:text-2xl font-black tracking-tight text-black">
            ToySwap
          </span>
        </button>

        {/* Center Navigation Links (Matching Figma Nav) */}
        <nav className="hidden md:flex items-center gap-6 text-sm font-bold">
          <button
            onClick={() => setActiveScreen('matches')}
            className={`transition-colors relative py-1 flex items-center gap-1.5 ${
              activeScreen === 'matches'
                ? 'text-[#DE3178]'
                : 'text-black hover:text-[#DE3178]'
            }`}
          >
            <span>Взаємні збіги</span>
            {hasActiveMatch && (
              <span className="w-2 h-2 rounded-full bg-[#DE3178] animate-ping" />
            )}
            {activeScreen === 'matches' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveScreen('chat')}
            className={`transition-colors relative py-1 flex items-center gap-1.5 ${
              activeScreen === 'chat'
                ? 'text-[#DE3178]'
                : 'text-black hover:text-[#DE3178]'
            }`}
          >
            <span>Повідомлення</span>
            <span className="px-1.5 py-0.2 bg-[#F6C12C] text-black text-[10px] font-extrabold rounded-full border border-black shadow-[1px_1px_0px_#000]">
              1
            </span>
            {activeScreen === 'chat' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveScreen('wishlist')}
            title="Хотілки вашої дитини (список бажаного)"
            className={`transition-colors relative py-1 ${
              activeScreen === 'wishlist'
                ? 'text-[#DE3178]'
                : 'text-slate-600 hover:text-black'
            }`}
          >
            <span>Хотілки</span>
            {activeScreen === 'wishlist' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveScreen('my_toys')}
            title="Ваша поличка з іграшками для обміну"
            className={`transition-colors relative py-1 flex items-center gap-1.5 ${
              activeScreen === 'my_toys'
                ? 'text-[#DE3178] font-black'
                : 'text-black hover:text-[#DE3178]'
            }`}
          >
            <Package className="w-3.5 h-3.5" />
            <span>Поличка</span>
            {myToysCount > 0 && (
              <span className="px-1.5 py-0.2 bg-[#DCF3E5] text-emerald-950 text-[10px] font-black rounded-full border border-black shadow-[1px_1px_0px_#000]">
                {myToysCount}
              </span>
            )}
            {activeScreen === 'my_toys' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>
        </nav>

        {/* Right Action / Profile */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Currency Balance Button */}
          <button
            type="button"
            onClick={() => setActiveScreen('partners')}
            className="px-2.5 sm:px-3 py-1.5 rounded-2xl bg-white hover:bg-[#FEE2EE] border-2 border-black shadow-[2px_2px_0px_#000] btn-keyboard flex items-center gap-1.5 transition-all cursor-pointer"
            title="Ваш баланс • Натисніть, щоб відкрити партнерський каталог"
          >
            <SwapCoin size="sm" />
            <span className="text-xs sm:text-sm font-black text-black tabular-nums">
              {currentUser.swapyky_balance || 0}
            </span>
          </button>

          {/* Quick CTA button */}
          <button
            onClick={() => setActiveScreen('add_toy')}
            className="hidden lg:flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black btn-keyboard"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Віддати</span>
          </button>

          {/* User profile badge with switcher (Matching Figma user component "Марія / Львів, Сихів") */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-2xl bg-white border-2 border-black shadow-[2px_2px_0px_#000] hover:bg-slate-50 transition-all text-left"
              title="Перемкнути профіль"
            >
              <div className="w-8 h-8 rounded-full bg-[#F6C12C] border-2 border-black flex items-center justify-center font-black text-xs text-black shrink-0">
                {currentUser.full_name.charAt(0)}
              </div>
              <div className="hidden sm:block leading-tight">
                <div className="text-xs font-black text-black flex items-center gap-1">
                  <span>{currentUser.full_name.split(' ')[0]} {currentUser.full_name.split(' ')[1]?.[0]}.</span>
                  {currentUser.is_premium && (
                    <Crown className="w-3 h-3 text-amber-500 fill-amber-400 shrink-0" />
                  )}
                </div>
                <div className="text-[10px] text-slate-500 font-bold truncate max-w-[90px]">
                  {currentUser.city}, {currentUser.district}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-black stroke-[3]" />
            </button>

            {/* Profile Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-60 bg-white border-2 border-black rounded-2xl p-2 shadow-[4px_4px_0px_#000] z-50 animate-in fade-in">
                {/* Balance Summary in Dropdown */}
                <div
                  onClick={() => {
                    setActiveScreen('partners');
                    setShowUserMenu(false);
                  }}
                  className="p-2.5 rounded-xl bg-[#FFF8E7] border border-black cursor-pointer hover:bg-[#FEE2EE] transition-colors mb-2 flex items-center justify-between"
                >
                  <div className="flex items-center gap-2">
                    <SwapCoin size="lg" />
                    <div>
                      <div className="text-[10px] font-bold text-slate-600">Ваш баланс</div>
                      <div className="text-xs font-black text-black">
                        {currentUser.swapyky_balance || 0}
                      </div>
                    </div>
                  </div>
                  <span className="text-[10px] font-black text-[#DE3178] underline">
                    Каталог ➔
                  </span>
                </div>

                <div className="px-3 py-1 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100">
                  Оберіть профіль користувача
                </div>

                <div className="space-y-1 my-1">
                  {allUsers.map((u) => {
                    const isSelected = u.id === currentUser.id;
                    return (
                      <button
                        key={u.id}
                        onClick={() => {
                          setCurrentUserId(u.id);
                          setShowUserMenu(false);
                        }}
                        className={`w-full flex items-center justify-between p-2 rounded-xl text-left text-xs font-bold transition-colors ${
                          isSelected
                            ? 'bg-[#FEE2EE] text-black border border-black'
                            : 'hover:bg-slate-100 text-slate-800'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <div className="w-6 h-6 rounded-full bg-[#F6C12C] border border-black flex items-center justify-center text-[10px] font-black shrink-0">
                            {u.full_name.charAt(0)}
                          </div>
                          <div className="truncate">
                            <span className="block truncate text-black font-black">{u.full_name}</span>
                            <span className="flex items-center gap-1 text-[10px] text-slate-500 font-normal">
                              <SwapCoin size="xs" />
                              <span>{u.swapyky_balance || 0}</span>
                            </span>
                          </div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#DE3178] stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-1 border-t border-slate-100 flex flex-col gap-1">
                  <button
                    onClick={() => {
                      setViewingUserId(null);
                      setActiveScreen('profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-center py-1.5 rounded-xl hover:bg-slate-100 text-xs font-black text-black transition-colors"
                  >
                    Перейти до мого профілю
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
