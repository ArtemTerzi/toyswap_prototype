import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRightLeft, Plus, ChevronDown, Check, Sparkles } from 'lucide-react';

export const TopNav: React.FC = () => {
  const {
    activeScreen,
    setActiveScreen,
    currentUser,
    allUsers,
    setCurrentUserId,
    matches,
    chats,
  } = useApp();

  const [showUserMenu, setShowUserMenu] = useState(false);

  // Badges count
  const hasActiveMatch = matches.some(
    (m) => m.user_1_id === currentUser.id || m.user_2_id === currentUser.id
  );

  return (
    <header className="sticky top-0 z-40 bg-[#FBF8F1] border-b-2 border-black">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <button
          onClick={() => setActiveScreen('landing')}
          className="flex items-center gap-2 text-left group"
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
            onClick={() => setActiveScreen('landing')}
            className={`transition-colors relative py-1 ${
              activeScreen === 'landing'
                ? 'text-[#DE3178]'
                : 'text-black hover:text-[#DE3178]'
            }`}
          >
            Головна
            {activeScreen === 'landing' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveScreen('matches')}
            className={`transition-colors relative py-1 flex items-center gap-1.5 ${
              activeScreen === 'matches'
                ? 'text-[#DE3178]'
                : 'text-black hover:text-[#DE3178]'
            }`}
          >
            <span>Мої Match</span>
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
            <span className="px-1.5 py-0.2 bg-[#F6C12C] text-black text-[10px] font-extrabold rounded-full border border-black">
              1
            </span>
            {activeScreen === 'chat' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>

          <button
            onClick={() => setActiveScreen('wishlist')}
            className={`transition-colors relative py-1 ${
              activeScreen === 'wishlist'
                ? 'text-[#DE3178]'
                : 'text-slate-600 hover:text-black'
            }`}
          >
            Вішліст (Хочу)
            {activeScreen === 'wishlist' && (
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#DE3178] rounded-full" />
            )}
          </button>
        </nav>

        {/* Right Action / Profile */}
        <div className="flex items-center gap-3">
          {/* Quick CTA button */}
          <button
            onClick={() => setActiveScreen('add_toy')}
            className="hidden sm:flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#DE3178] hover:bg-[#C92268] text-white text-xs font-black border-2 border-black shadow-[2px_2px_0px_#000] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all"
          >
            <Plus className="w-4 h-4 stroke-[3]" />
            <span>Віддати іграшку</span>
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
                <div className="text-xs font-black text-black">
                  {currentUser.full_name.split(' ')[0]} {currentUser.full_name.split(' ')[1]?.[0]}.
                </div>
                <div className="text-[10px] text-slate-500 font-bold truncate max-w-[90px]">
                  {currentUser.city}, {currentUser.district}
                </div>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-black stroke-[3]" />
            </button>

            {/* Profile Dropdown */}
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white border-2 border-black rounded-2xl p-2 shadow-[4px_4px_0px_#000] z-50 animate-in fade-in">
                <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-100">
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
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-[#F6C12C] border border-black flex items-center justify-center text-[10px] font-black">
                            {u.full_name.charAt(0)}
                          </div>
                          <div>
                            <div>{u.full_name}</div>
                            <div className="text-[10px] font-medium text-slate-500">
                              {u.district} · {u.deals_completed} обмінів
                            </div>
                          </div>
                        </div>
                        {isSelected && <Check className="w-4 h-4 text-[#DE3178] stroke-[3]" />}
                      </button>
                    );
                  })}
                </div>

                <div className="pt-1 border-t border-slate-100">
                  <button
                    onClick={() => {
                      setActiveScreen('profile');
                      setShowUserMenu(false);
                    }}
                    className="w-full text-center py-1.5 text-xs font-bold text-slate-700 hover:text-black"
                  >
                    Переглянути повний профіль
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
